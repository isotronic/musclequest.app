import { afterEach, describe, expect, test, vi } from "vitest";
import { collectPayload, eventForResponse, fillThanks, initialState, readSource, reduce, errorsToKeep, splitAtAddress, loadTurnstileWhenNeeded, createSubmitGate, turnstileSize, type FormState, type Payload } from "./requestForm";
import { coach } from "../content/coach/en";

const messages = coach.form.errors;

function form(overrides: Record<string, string | undefined> = {}): FormData {
  const values: Record<string, string | undefined> = {
    name: "  Sam Trainer ",
    email: " Sam@Example.com ",
    coachingSetting: "gym",
    clientCount: "6-15",
    clientPhones: "mixed",
    message: "",
    ...overrides,
  };
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) if (value !== undefined) data.set(key, value);
  return data;
}

const payload: Payload = {
  name: "Sam Trainer",
  email: "Sam@Example.com",
  coachingSetting: "gym",
  clientCount: "6-15",
  clientPhones: "mixed",
  message: null,
  source: null,
  locale: "en",
};

describe("readSource", () => {
  test("reads a valid src parameter", () => {
    expect(readSource("?src=flyer-2026")).toBe("flyer-2026");
  });
  test.each(["", "?", "?other=1", "?src=", "?src=%3Cscript%3E", `?src=${"a".repeat(41)}`, "?src=Flyer"])("drops %s", (search) => {
    expect(readSource(search)).toBeNull();
  });
});

describe("collectPayload", () => {
  test("a valid form gives the trimmed payload, message null when empty and source null when absent", () => {
    expect(collectPayload(form(), null, "en", messages)).toEqual({ ok: true, payload });
  });

  test("keeps the source, the locale and a trimmed message", () => {
    const result = collectPayload(form({ message: " Hi there \n" }), "flyer", "de", messages);
    expect(result).toEqual({ ok: true, payload: { ...payload, message: "Hi there", source: "flyer", locale: "de" } });
  });

  test.each([
    ["name", "nameRequired"],
    ["email", "emailRequired"],
    ["coachingSetting", "coachingSettingRequired"],
    ["clientCount", "clientCountRequired"],
    ["clientPhones", "clientPhonesRequired"],
  ] as const)("a missing %s is an error", (field, key) => {
    expect(collectPayload(form({ [field]: undefined }), null, "en", messages)).toEqual({ ok: false, errors: { [field]: messages[key] } });
  });

  test("a name of only spaces is missing", () => {
    expect(collectPayload(form({ name: "   " }), null, "en", messages)).toEqual({ ok: false, errors: { name: messages.nameRequired } });
  });

  test("a radio value outside the allowed set counts as missing", () => {
    expect(collectPayload(form({ clientCount: "100+" }), null, "en", messages)).toEqual({ ok: false, errors: { clientCount: messages.clientCountRequired } });
  });

  test("name length counts code points: 120 emoji pass, 121 characters fail", () => {
    expect(collectPayload(form({ name: "\u{1F4AA}".repeat(120) }), null, "en", messages).ok).toBe(true);
    expect(collectPayload(form({ name: "a".repeat(121) }), null, "en", messages)).toEqual({ ok: false, errors: { name: messages.nameTooLong } });
  });

  test.each(["sam", "sam@example", "sam @example.com", "@example.com", "sam@@example.com"])("email %s is invalid", (email) => {
    expect(collectPayload(form({ email }), null, "en", messages)).toEqual({ ok: false, errors: { email: messages.emailInvalid } });
  });

  test("an email over 254 characters is too long", () => {
    const email = `${"a".repeat(243)}@example.com`;
    expect(email.length).toBe(255);
    expect(collectPayload(form({ email }), null, "en", messages)).toEqual({ ok: false, errors: { email: messages.emailTooLong } });
  });

  test("a message over 2000 characters is too long, 2000 pass", () => {
    expect(collectPayload(form({ message: "m".repeat(2000) }), null, "en", messages).ok).toBe(true);
    expect(collectPayload(form({ message: "m".repeat(2001) }), null, "en", messages)).toEqual({ ok: false, errors: { message: messages.messageTooLong } });
  });

  test("reports every invalid field at once, in form order", () => {
    const result = collectPayload(new FormData(), null, "en", messages);
    expect(result.ok).toBe(false);
    if (!result.ok) expect(Object.keys(result.errors)).toEqual(["name", "email", "coachingSetting", "clientCount", "clientPhones"]);
  });
});

describe("reduce", () => {
  const sending: FormState = { ...initialState, status: "sending", values: payload };

  test("submit from idle goes to sending with the values and clears errors", () => {
    const before: FormState = { ...initialState, formError: "server", fieldErrors: { name: "nameRequired" }, resetTurnstile: true };
    expect(reduce(before, { type: "submit", values: payload })).toEqual({ status: "sending", values: payload, formError: null, fieldErrors: {}, resetTurnstile: false });
  });

  test("submit from error goes to sending", () => {
    const before: FormState = { ...initialState, status: "error", fieldErrors: { email: "emailInvalid" } };
    expect(reduce(before, { type: "submit", values: payload }).status).toBe("sending");
  });

  test("submit while sending or after sent changes nothing", () => {
    expect(reduce(sending, { type: "submit", values: { ...payload, name: "Other" } })).toBe(sending);
    const sent: FormState = { ...sending, status: "sent" };
    expect(reduce(sent, { type: "submit", values: payload })).toBe(sent);
  });

  test("succeeded goes to sent", () => {
    expect(reduce(sending, { type: "succeeded" })).toEqual({ ...sending, status: "sent" });
  });

  test("failed(turnstile) returns to idle with the turnstile sentence and a widget reset", () => {
    expect(reduce(sending, { type: "failed", kind: "turnstile" })).toEqual({ ...sending, status: "idle", formError: "turnstile", resetTurnstile: true });
  });

  test.each(["network", "server", "rateLimited"] as const)("failed(%s) keeps idle with its sentence, the same values and a widget reset", (kind) => {
    const next = reduce(sending, { type: "failed", kind });
    expect(next).toEqual({ ...sending, status: "idle", formError: kind, resetTurnstile: true });
    expect(next.values).toBe(sending.values);
  });

  test("failed(invalid) on a known field shows that field's message", () => {
    expect(reduce(sending, { type: "failed", kind: "invalid", field: "email" })).toEqual({
      ...sending,
      status: "error",
      fieldErrors: { email: "emailInvalid" },
      formError: null,
      resetTurnstile: true,
    });
  });

  test.each([undefined, "body", "locale", "turnstileToken"])("failed(invalid) on field %s shows the server sentence", (field) => {
    expect(reduce(sending, { type: "failed", kind: "invalid", field })).toEqual({ ...sending, status: "error", formError: "server", resetTurnstile: true });
  });

  test("every failure kind asks for a widget reset", () => {
    for (const kind of ["network", "server", "turnstile", "invalid", "rateLimited"] as const) {
      expect(reduce(sending, { type: "failed", kind }).resetTurnstile).toBe(true);
    }
  });

  test("a response that arrives when not sending changes nothing", () => {
    expect(reduce(initialState, { type: "succeeded" })).toBe(initialState);
    expect(reduce(initialState, { type: "failed", kind: "network" })).toBe(initialState);
  });
});

describe("eventForResponse", () => {
  test("201 succeeded", () => {
    expect(eventForResponse(201, { ok: true })).toEqual({ type: "succeeded" });
  });
  test("400 turnstile_failed is a turnstile failure", () => {
    expect(eventForResponse(400, { ok: false, code: "turnstile_failed" })).toEqual({ type: "failed", kind: "turnstile" });
  });
  test.each([[{ ok: false, code: "rate_limited" }], [null]])("429 %j is rate limited", (body) => {
    expect(eventForResponse(429, body)).toEqual({ type: "failed", kind: "rateLimited" });
  });
  test("400 invalid_body carries the field", () => {
    expect(eventForResponse(400, { ok: false, code: "invalid_body", field: "email" })).toEqual({ type: "failed", kind: "invalid", field: "email" });
  });
  test.each([
    [500, { ok: false, code: "server_error" }],
    [400, null],
    [404, "Not found"],
    [502, null],
  ])("%s %j is a server failure", (status, body) => {
    expect(eventForResponse(status, body)).toEqual({ type: "failed", kind: "server" });
  });
});

describe("fillThanks", () => {
  test("fills the name", () => {
    expect(fillThanks("Thanks, {name}.", "Sam")).toBe("Thanks, Sam.");
  });
  test.each(["$&", "$1", "$$", "$`", "$'", "<b>x</b>"])("keeps %s in a name literally", (name) => {
    expect(fillThanks("Thanks, {name}.", name)).toBe(`Thanks, ${name}.`);
  });
});

describe("splitAtAddress", () => {
  test("splits a sentence around the address", () => {
    expect(splitAtAddress("Try again, or email coach@musclequest.app.", "coach@musclequest.app")).toEqual(["Try again, or email ", "coach@musclequest.app", "."]);
  });
  test("a sentence without the address stays whole", () => {
    expect(splitAtAddress("Please try again.", "coach@musclequest.app")).toEqual(["Please try again.", null, ""]);
  });
  test("an empty address never matches", () => {
    expect(splitAtAddress("Please try again.", "")).toEqual(["Please try again.", null, ""]);
  });
});

describe("turnstileSize", () => {
  test("normal when the container fits the 300 px widget", () => {
    expect(turnstileSize(300)).toBe("normal");
    expect(turnstileSize(486)).toBe("normal");
  });
  test("compact when it does not", () => {
    expect(turnstileSize(299)).toBe("compact");
    expect(turnstileSize(240)).toBe("compact");
  });
});

describe("errorsToKeep", () => {
  const server = "server says no";
  test("a server error stays while its field holds the refused value, even once the client check passes", () => {
    expect(errorsToKeep({ email: server }, {}, { email: "a@b.co" }, { email: "a@b.co", name: "Changed" })).toEqual({ email: server });
  });
  test("a server error goes once its field changes", () => {
    expect(errorsToKeep({ email: server }, {}, { email: "a@b.co" }, { email: "c@d.co" })).toEqual({});
  });
  test("a changed field that is now invalid on the client shows the client error", () => {
    expect(errorsToKeep({ email: server }, { email: "invalid" }, { email: "a@b.co" }, { email: "x" })).toEqual({ email: "invalid" });
  });
  test("a client error stays while the field is invalid and goes once it is valid", () => {
    expect(errorsToKeep({ name: "required", email: "invalid" }, { email: "invalid" }, {}, { name: "Jo", email: "x" })).toEqual({ email: "invalid" });
  });
  test("a field without a shown error gains none", () => {
    expect(errorsToKeep({}, { name: "required" }, {}, { name: "" })).toEqual({});
  });
});

// A hand-made form (an EventTarget) and IntersectionObserver: the suite runs in Node, without a DOM.
class FakeObserver {
  static instances: FakeObserver[] = [];
  disconnected = false;
  observed: unknown[] = [];
  constructor(readonly callback: (entries: { isIntersecting: boolean }[]) => void, readonly options: IntersectionObserverInit) {
    FakeObserver.instances.push(this);
  }
  observe(target: unknown) { this.observed.push(target); }
  disconnect() { this.disconnected = true; }
  fire(isIntersecting: boolean) { this.callback([{ isIntersecting }]); }
}

describe("loadTurnstileWhenNeeded", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    FakeObserver.instances = [];
  });
  const setup = (withObserver = true) => {
    if (withObserver) vi.stubGlobal("IntersectionObserver", FakeObserver);
    else vi.stubGlobal("IntersectionObserver", undefined);
    const target = new EventTarget();
    const insert = vi.fn();
    const load = loadTurnstileWhenNeeded(target as unknown as HTMLFormElement, insert);
    return { target, insert, load };
  };

  test("inserts nothing until the form is near, focused or pressed", () => {
    const { insert } = setup();
    expect(insert).not.toHaveBeenCalled();
    FakeObserver.instances[0].fire(false);
    expect(insert).not.toHaveBeenCalled();
  });

  test("observes the form with a one-screen margin and inserts once when it comes near", () => {
    const { insert, target } = setup();
    const observer = FakeObserver.instances[0];
    expect(observer.options.rootMargin).toBe("100% 0px");
    expect(observer.observed).toEqual([target]);
    observer.fire(true);
    observer.fire(true);
    expect(insert).toHaveBeenCalledTimes(1);
    expect(observer.disconnected).toBe(true);
  });

  test.each(["focusin", "pointerdown"])("inserts once on %s and disconnects everything", (type) => {
    const { insert, target } = setup();
    target.dispatchEvent(new Event(type));
    target.dispatchEvent(new Event("focusin"));
    target.dispatchEvent(new Event("pointerdown"));
    FakeObserver.instances[0].fire(true);
    expect(insert).toHaveBeenCalledTimes(1);
    expect(FakeObserver.instances[0].disconnected).toBe(true);
  });

  test("the returned loader inserts once, even after an event", () => {
    const { insert, load, target } = setup();
    target.dispatchEvent(new Event("focusin"));
    load();
    expect(insert).toHaveBeenCalledTimes(1);
  });

  test("without IntersectionObserver it inserts at once", () => {
    const { insert } = setup(false);
    expect(insert).toHaveBeenCalledTimes(1);
  });
});

describe("createSubmitGate", () => {
  test("a submit while the token is pending waits and sends one request", () => {
    const send = vi.fn();
    const onWaiting = vi.fn();
    const gate = createSubmitGate({ send, onWaiting, onGiveUp: vi.fn() });
    gate.submit("payload-1");
    gate.submit("payload-2");
    expect(send).not.toHaveBeenCalled();
    expect(onWaiting).toHaveBeenCalledTimes(1);
    gate.token("tok");
    gate.token("tok");
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith("payload-2", "tok");
  });

  test("a submit with a token sends at once", () => {
    const send = vi.fn();
    const gate = createSubmitGate({ send, onWaiting: vi.fn(), onGiveUp: vi.fn() });
    gate.token("tok");
    gate.submit("p");
    expect(send).toHaveBeenCalledWith("p", "tok");
  });

  test("a token with no waiting submit sends nothing", () => {
    const send = vi.fn();
    const gate = createSubmitGate({ send, onWaiting: vi.fn(), onGiveUp: vi.fn() });
    gate.token("tok");
    expect(send).not.toHaveBeenCalled();
  });

  test("giving up ends the wait, and a late token sends nothing", () => {
    const send = vi.fn();
    const onGiveUp = vi.fn();
    const gate = createSubmitGate({ send, onWaiting: vi.fn(), onGiveUp });
    gate.submit("p");
    gate.giveUp();
    gate.token("late");
    expect(onGiveUp).toHaveBeenCalledTimes(1);
    expect(send).not.toHaveBeenCalled();
  });

  test("an expired token makes the next submit wait again", () => {
    const send = vi.fn();
    const onWaiting = vi.fn();
    const gate = createSubmitGate({ send, onWaiting, onGiveUp: vi.fn() });
    gate.token("a");
    gate.token(null);
    gate.submit("p");
    expect(onWaiting).toHaveBeenCalledTimes(1);
    gate.token("b");
    expect(send).toHaveBeenCalledWith("p", "b");
  });

  test("after giving up, a submit reports at once instead of waiting", () => {
    const send = vi.fn();
    const onWaiting = vi.fn();
    const onGiveUp = vi.fn();
    const gate = createSubmitGate({ send, onWaiting, onGiveUp });
    gate.giveUp();
    gate.submit("p");
    expect(onGiveUp).toHaveBeenCalledTimes(1);
    expect(onWaiting).not.toHaveBeenCalled();
    expect(gate.waiting).toBe(false);
    expect(gate.failed).toBe(true);
    gate.token("tok");
    expect(send).not.toHaveBeenCalled();
    gate.submit("p2");
    expect(send).toHaveBeenCalledWith("p2", "tok");
  });

  test("a submit while waiting replaces the pending payload", () => {
    const send = vi.fn();
    const gate = createSubmitGate({ send, onWaiting: vi.fn(), onGiveUp: vi.fn() });
    gate.submit("old");
    gate.submit("new");
    gate.token("tok");
    expect(send).toHaveBeenCalledTimes(1);
    expect(send).toHaveBeenCalledWith("new", "tok");
  });

  test("cancelling the wait sends nothing when the token arrives", () => {
    const send = vi.fn();
    const gate = createSubmitGate({ send, onWaiting: vi.fn(), onGiveUp: vi.fn() });
    gate.submit("p");
    gate.cancel();
    gate.token("tok");
    expect(send).not.toHaveBeenCalled();
    expect(gate.waiting).toBe(false);
  });
});
