import { a as e, i as t, o as n, s as r } from "./dist-fQ_55YE0.js";
import { st as i } from "./index-1Vwntnli.js";
function a(e) {
  if (typeof e != `object` || !e || Array.isArray(e)) {
    return false;
  }
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null;
}
function o(e) {
  if (typeof globalThis.reportError == `function`) {
    globalThis.reportError(e);
  } else {
    console.error(e);
  }
}
function s(e) {
  if (Array.isArray(e)) {
    return Object.freeze(e.map(s));
  }
  if (!a(e)) {
    return e;
  }
  let t = {};
  for (let n of Object.keys(e)) {
    t[n] = s(e[n]);
  }
  return Object.freeze(t);
}
function c(e, t = new WeakMap()) {
  let n = e;
  let r = {
    ...n
  };
  if (a(n.source)) {
    r.source = Object.freeze({
      ...n.source
    });
  }
  if (n.type === `tool-call` && a(n.approval)) {
    r.approval = Object.freeze({
      ...n.approval
    });
  }
  if (n.type === `tool-result` && Array.isArray(n.content)) {
    r.content = Object.freeze(n.content.map(e => typeof e == `object` && e ? c(e, t) : e));
  }
  if (`input` in n) {
    r.input = s(n.input);
  }
  if (`output` in n) {
    r.output = s(n.output);
  }
  if (n.type === `subagent` && a(n.subagent)) {
    let e = n.subagent;
    r.subagent = Object.freeze(Array.isArray(e.messages) ? {
      ...e,
      messages: u(t, e.messages)
    } : {
      ...e
    });
  }
  return Object.freeze(r);
}
function l(e, t, n) {
  let r = e.get(t);
  if (!r) {
    r = n(t);
    e.set(t, r);
  }
  return r;
}
function u(e, t) {
  return Object.freeze(t.map(t => l(e, t, () => Object.freeze({
    ...t,
    parts: Object.freeze(t.parts.map(t => l(e, t, () => c(t, e))))
  }))));
}
function d(e, t) {
  e.set(e => {
    let n = false;
    let r = {
      ...e
    };
    for (let i of Object.keys(t)) {
      if (!Object.is(e[i], t[i])) {
        r[i] = t[i];
        n = true;
      }
    }
    if (n) {
      return Object.freeze(r);
    } else {
      return e;
    }
  });
}
var f = 8;
function p(e, t) {
  let {
    unsubscribe: n
  } = e.subscribe(() => {
    let n;
    let r = 0;
    do {
      n = e.get();
      try {
        t();
      } catch (e) {
        o(e);
      }
      r++;
    } while (e.get() !== n && r < f);
  });
  return n;
}
var m = /^[a-z][a-z0-9-]{0,63}$/;
function h(e) {
  return typeof e == `string` && m.test(e);
}
function g(e) {
  if (typeof e != `object` || !e || !(`error` in e)) {
    return false;
  }
  let t = e.error;
  return typeof t == `object` && !!t && !!(`type` in t) && t.type === `byok_missing` && !!(`provider` in t) && typeof t.provider == `string` && !!h(t.provider) && !!(`message` in t) && typeof t.message == `string`;
}
var _ = class extends Error {
  provider;
  constructor(e) {
    super(`Missing ${e} API key`);
    this.name = `ByokMissingError`;
    this.provider = e;
  }
};
var v = class extends Error {
  provider;
  reason;
  constructor(e, t) {
    super(t === `locked` ? `${e} key is locked` : `Missing ${e} API key`);
    this.name = `ByokBlockedError`;
    this.provider = e;
    this.reason = t;
  }
};
var ee = class extends Error {
  constructor() {
    super(`BYOK is enabled but no provider slug was resolved. Pass byokProvider or forwardedProps.provider.`);
    this.name = `ByokUnresolvedProviderError`;
  }
};
var te = new WeakMap();
function ne(e) {
  let t = Object.entries(e.keys()).filter(e => !!e[1]).map(e => e[0]).filter(h);
  if (t.length === 1) {
    return t[0];
  }
  let n = te.get(e) ?? [];
  if (n.length === 1) {
    return n[0];
  }
}
function re(e, ...t) {
  let n = e?.();
  if (h(n)) {
    return n;
  }
  for (let e of t) {
    if (h(e)) {
      return e;
    }
  }
}
async function ie(e, t) {
  if (!t) {
    throw new ee();
  }
  await e.prepare(t);
  return e.headers(t);
}
function ae() {
  let e = globalThis.crypto;
  if (e?.randomUUID) {
    return e.randomUUID();
  } else {
    return Math.random().toString(36).slice(2);
  }
}
var oe;
function se() {
  if (oe === undefined) {
    globalThis.__TANSTACK_AI_DEVTOOLS_RUNTIME_ID__ ||= ae();
    oe = globalThis.__TANSTACK_AI_DEVTOOLS_RUNTIME_ID__;
  }
  return oe;
}
var ce = 0;
function y(e) {
  if (e == null || e === ``) {
    return `missing`;
  } else {
    return `value-${encodeURIComponent(String(e))}`;
  }
}
function b(e) {
  let t = e.runtimeId ?? se();
  let n = e.eventId && e.eventId.length > 0 ? e.eventId : [e.source, e.eventType, y(t), y(e.clientId), y(e.requestId), y(e.streamId), y(e.hookId), y(e.threadId), y(e.runId), y(e.messageId), y(e.toolCallId), y(e.sequence), e.timestamp, se(), ce++].join(`:`);
  return {
    ...e,
    runtimeId: t,
    eventId: n
  };
}
var x = class {
  #e = true;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  #c = 0;
  #l = 5;
  #u = false;
  #d = false;
  #f = null;
  #p = () => {
    this.debugLog(`Connected to event bus`);
    this.#a = true;
    this.#u = false;
    this.debugLog(`Emitting queued events`, this.#i);
    this.#i.forEach(e => this.emitEventToBus(e));
    this.#i = [];
    this.stopConnectLoop();
    this.#n().removeEventListener(`tanstack-connect-success`, this.#p);
  };
  #m = () => {
    if (this.#c < this.#l) {
      this.#c++;
      this.dispatchCustomEvent(`tanstack-connect`, {});
    } else {
      this.#n().removeEventListener(`tanstack-connect`, this.#m);
      this.#d = true;
      this.debugLog(`Max retries reached, giving up on connection`);
      this.stopConnectLoop();
    }
  };
  #h = () => {
    if (!this.#u) {
      this.#u = true;
      this.#n().addEventListener(`tanstack-connect-success`, this.#p);
      this.#m();
    }
  };
  constructor({
    pluginId: e,
    debug: t = false,
    enabled: n = true,
    reconnectEveryMs: r = 300
  }) {
    this.#t = e;
    this.#e = n;
    this.#n = this.getGlobalTarget;
    this.#r = t;
    this.debugLog(` Initializing event subscription for plugin`, this.#t);
    this.#i = [];
    this.#a = false;
    this.#d = false;
    this.#o = null;
    this.#s = r;
  }
  startConnectLoop() {
    if (this.#o === null && !this.#a) {
      this.debugLog(`Starting connect loop (every ${this.#s}ms)`);
      this.#o = setInterval(this.#m, this.#s);
    }
  }
  stopConnectLoop() {
    this.#u = false;
    if (this.#o !== null) {
      clearInterval(this.#o);
      this.#o = null;
      this.#i = [];
      this.debugLog(`Stopped connect loop`);
    }
  }
  debugLog(...e) {
    if (this.#r) {
      console.log(`🌴 [tanstack-devtools:${this.#t}-plugin]`, ...e);
    }
  }
  getGlobalTarget() {
    if (typeof globalThis < `u` && globalThis.__TANSTACK_EVENT_TARGET__) {
      this.debugLog(`Using global event target`);
      return globalThis.__TANSTACK_EVENT_TARGET__;
    }
    if (typeof window < `u` && window.addEventListener !== undefined) {
      this.debugLog(`Using window as event target`);
      return window;
    }
    let e = typeof EventTarget < `u` ? new EventTarget() : undefined;
    if (e === undefined || e.addEventListener === undefined) {
      this.debugLog(`No event mechanism available, running in non-web environment`);
      return {
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false
      };
    } else {
      this.debugLog(`Using new EventTarget as fallback`);
      return e;
    }
  }
  getPluginId() {
    return this.#t;
  }
  dispatchCustomEventShim(e, t) {
    try {
      let n = new Event(e, {
        detail: t
      });
      this.#n().dispatchEvent(n);
    } catch {
      this.debugLog(`Failed to dispatch shim event`);
    }
  }
  dispatchCustomEvent(e, t) {
    try {
      this.#n().dispatchEvent(new CustomEvent(e, {
        detail: t
      }));
    } catch {
      this.dispatchCustomEventShim(e, t);
    }
  }
  emitEventToBus(e) {
    this.debugLog(`Emitting event to client bus`, e);
    this.dispatchCustomEvent(`tanstack-dispatch-event`, e);
  }
  createEventPayload(e, t) {
    return {
      type: `${this.#t}:${e}`,
      payload: t,
      pluginId: this.#t
    };
  }
  emit(e, t) {
    if (!this.#e) {
      this.debugLog(`Event bus client is disabled, not emitting event`, e, t);
    } else {
      if (this.#f) {
        this.debugLog(`Emitting event to internal event target`, e, t);
        this.#f.dispatchEvent(new CustomEvent(`${this.#t}:${e}`, {
          detail: this.createEventPayload(e, t)
        }));
      }
      if (this.#d) {
        this.debugLog(`Previously failed to connect, not emitting to bus`);
      } else if (!this.#a) {
        this.debugLog(`Bus not available, will be pushed as soon as connected`);
        this.#i.push(this.createEventPayload(e, t));
        if (typeof CustomEvent < `u` && !this.#u) {
          this.#h();
          this.startConnectLoop();
        }
      } else {
        return this.emitEventToBus(this.createEventPayload(e, t));
      }
    }
  }
  on(e, t, n) {
    let r = n?.withEventTarget ?? false;
    let i = `${this.#t}:${e}`;
    if (r) {
      this.#f ||= new EventTarget();
      this.#f.addEventListener(i, e => {
        t(e.detail);
      });
    }
    if (!this.#e) {
      this.debugLog(`Event bus client is disabled, not registering event`, i);
      return () => {};
    }
    let a = e => {
      this.debugLog(`Received event from bus`, e.detail);
      t(e.detail);
    };
    this.#n().addEventListener(i, a);
    this.debugLog(`Registered event to bus`, i);
    return () => {
      if (r) {
        this.#f?.removeEventListener(i, a);
      }
      this.#n().removeEventListener(i, a);
    };
  }
  onAll(e) {
    if (!this.#e) {
      this.debugLog(`Event bus client is disabled, not registering event`);
      return () => {};
    }
    let t = t => {
      let n = t.detail;
      e(n);
    };
    this.#n().addEventListener(`tanstack-devtools-global`, t);
    return () => this.#n().removeEventListener(`tanstack-devtools-global`, t);
  }
  onAllPluginEvents(e) {
    if (!this.#e) {
      this.debugLog(`Event bus client is disabled, not registering event`);
      return () => {};
    }
    let t = t => {
      let n = t.detail;
      if (!this.#t || n.pluginId === this.#t) {
        e(n);
      }
    };
    this.#n().addEventListener(`tanstack-devtools-global`, t);
    return () => this.#n().removeEventListener(`tanstack-devtools-global`, t);
  }
};
var le = class extends x {
  constructor() {
    super({
      pluginId: `tanstack-ai-devtools`
    });
  }
};
var ue = Symbol.for(`tanstack.ai.devtools.eventClient`);
function de() {
  let e = globalThis;
  let t = e[ue];
  if (t) {
    return t;
  }
  let n = new le();
  e[ue] = n;
  return n;
}
var S = de();
function C(e, t) {
  S.emit(e, t);
}
var fe = class {
  clientId;
  constructor(e) {
    this.clientId = e;
  }
  clientCreated(e) {
    this.emitEvent(`client:created`, {
      initialMessageCount: e
    });
  }
  loadingChanged(e) {
    this.emitEvent(`client:loading:changed`, {
      isLoading: e
    });
  }
  errorChanged(e) {
    this.emitEvent(`client:error:changed`, {
      error: e
    });
  }
  textUpdated(e, t, n, r) {
    this.emitEvent(`text:chunk:content`, {
      streamId: e,
      messageId: t,
      content: n,
      ...r
    });
  }
  toolCallStateChanged(e, t, n, r, i, a, o) {
    this.emitEvent(`tools:call:updated`, {
      streamId: e,
      messageId: t,
      toolCallId: n,
      toolName: r,
      state: i,
      arguments: a,
      ...o
    });
  }
  thinkingUpdated(e, t, n, r, i) {
    this.emitEvent(`text:chunk:thinking`, {
      streamId: e,
      messageId: t,
      content: n,
      delta: r,
      ...i
    });
  }
  structuredOutputChanged(e, t, n, r, i) {
    this.emitEvent(e, {
      streamId: t,
      messageId: n,
      ...r,
      ...i
    });
  }
  approvalRequested(e, t, n, r, i, a, o) {
    this.emitEvent(`tools:approval:requested`, {
      streamId: e,
      messageId: t,
      toolCallId: n,
      toolName: r,
      input: i,
      approvalId: a,
      ...o
    });
  }
  messageAppended(e, t, n) {
    let r = e.parts.filter(e => e.type === `text`).map(e => e.content).join(` `);
    this.emitEvent(`text:message:created`, {
      streamId: t,
      messageId: e.id,
      role: e.role,
      content: r,
      parts: e.parts,
      ...n
    });
  }
  messageSent(e, t) {
    let n = typeof t == `string` ? t : t.filter(e => e.type === `text`).map(e => e.content).join(``);
    this.emitEvent(`text:message:created`, {
      messageId: e,
      role: `user`,
      content: n,
      ...(Array.isArray(t) && {
        parts: t
      })
    });
    this.emitEvent(`text:message:user`, {
      messageId: e,
      role: `user`,
      content: n,
      ...(Array.isArray(t) && {
        parts: t
      })
    });
  }
  reloaded(e) {
    this.emitEvent(`client:reloaded`, {
      fromMessageIndex: e
    });
  }
  stopped() {
    this.emitEvent(`client:stopped`);
  }
  messagesCleared() {
    this.emitEvent(`client:messages:cleared`);
  }
  toolResultAdded(e, t, n, r, i) {
    this.emitEvent(`tools:result:added`, {
      toolCallId: e,
      toolName: t,
      output: n,
      state: r,
      ...i
    });
  }
  toolFixtureApplied(e) {
    this.emitEvent(`devtools:tool-fixture:applied`, {
      ...e
    });
  }
};
var pe = class extends fe {
  emitEvent(e, t) {
    let n = Date.now();
    let r = e.startsWith(`text:`) || e.startsWith(`tools:`) || e.startsWith(`structured-output:`) || e === `devtools:tool-fixture:applied`;
    let i = e.startsWith(`client:`) || e.startsWith(`tools:`) || e.startsWith(`text:`) || e.startsWith(`structured-output:`) || e === `devtools:tool-fixture:applied`;
    let a = r ? `user-visible` : `client-state`;
    let o = {
      hookId: this.clientId,
      ...(typeof t?.threadId == `string` ? {
        threadId: t.threadId
      } : {}),
      ...(typeof t?.runId == `string` ? {
        runId: t.runId
      } : {}),
      ...(typeof t?.streamId == `string` ? {
        streamId: t.streamId
      } : {}),
      ...(typeof t?.messageId == `string` ? {
        messageId: t.messageId
      } : {}),
      ...(typeof t?.toolCallId == `string` ? {
        toolCallId: t.toolCallId
      } : {})
    };
    if (i) {
      let r = b({
        eventType: e,
        clientId: this.clientId,
        ...o,
        source: `client`,
        visibility: a,
        timestamp: n
      });
      S.emit(e, {
        ...t,
        ...r
      });
    } else {
      let r = b({
        eventType: e,
        source: `client`,
        visibility: `client-state`,
        timestamp: n
      });
      S.emit(e, {
        ...t,
        ...r
      });
    }
  }
};
var me = class extends fe {
  emitEvent() {}
};
var he = class {
  events;
  constructor(e) {
    this.events = new me(e.clientId);
  }
  emitRegistered() {}
  emitUpdated() {}
  emitSnapshot() {}
  emitToolsRegistered() {}
  emitRunLifecycle(e, t, n, r) {}
  deactivate() {}
  supersede() {}
  dispose() {}
  mountWithTools(e) {}
  notifyToolsChanged() {}
  setCurrentStreamId(e) {}
  recordStreamId(e) {}
  getCurrentStreamId() {
    return null;
  }
  getLastStreamId() {
    return null;
  }
  resolveStreamId() {
    return ``;
  }
  observeChunk(e) {}
  recordMemoryState(e) {}
  recordCompactionEvent(e, t) {}
  recordCompactionState(e) {}
  recordSkillsState(e) {}
  beginRun(e, t) {}
  getCurrentRunEventContext() {}
  getCurrentOrLastRunEventContext() {}
  findToolCallContext(e) {
    return {
      toolCallId: e
    };
  }
  async applyFixture(e) {}
};
var ge = e => new he(e);
var _e = class extends Error {
  missingFeature;
  constructor(e) {
    super(ve(e));
    this.name = `UnsupportedResponseStreamError`;
    this.missingFeature = e;
  }
};
function ve(e) {
  return `Streaming fetch responses are not supported in this runtime because ${e} is unavailable. React Native users need a compatible fetch/stream/TextDecoder polyfill, or should use a fetch, XHR, or custom transport that can deliver streaming chunks.`;
}
function ye(e) {
  if (!e.body) {
    throw new _e(`Response.body`);
  }
  if (typeof e.body.getReader != `function`) {
    throw new _e(`Response.body.getReader`);
  }
  return e.body.getReader();
}
function be() {
  if (typeof globalThis.TextDecoder != `function`) {
    throw new _e(`TextDecoder`);
  }
  return new globalThis.TextDecoder();
}
function xe(e) {
  if (!e.startsWith(`data:`)) {
    return e;
  }
  let t = e.slice(5);
  if (t.startsWith(` `)) {
    return t.slice(1);
  } else {
    return t;
  }
}
function Se(e) {
  if (e instanceof Date) {
    if (Number.isNaN(e.getTime())) {
      return undefined;
    } else {
      return e;
    }
  }
  if (typeof e != `string`) {
    return;
  }
  let t = new Date(e);
  if (Number.isNaN(t.getTime())) {
    return undefined;
  } else {
    return t;
  }
}
function Ce(e) {
  let t = Se(e.createdAt);
  let n = e.parts.map(e => {
    if (e.type !== `tool-result`) {
      return e;
    }
    let t = Se(e.createdAt);
    let {
      createdAt: n,
      ...r
    } = e;
    if (t) {
      return {
        ...r,
        createdAt: t
      };
    } else {
      return r;
    }
  });
  let {
    createdAt: r,
    ...i
  } = e;
  if (t) {
    return {
      ...i,
      parts: n,
      createdAt: t
    };
  } else {
    return {
      ...i,
      parts: n
    };
  }
}
function we(e) {
  return e.map(Ce);
}
var Te = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
function w(e, t) {
  return e >>> t | e << 32 - t;
}
function Ee(e) {
  let t = new TextEncoder().encode(e);
  let n = t.length * 8;
  let r = t.length + 1;
  let i = r + (56 - r % 64 + 64) % 64 + 8;
  let a = new Uint8Array(i);
  a.set(t);
  a[t.length] = 128;
  let o = new DataView(a.buffer);
  o.setUint32(i - 8, Math.floor(n / 4294967296));
  o.setUint32(i - 4, n >>> 0);
  let s = 1779033703;
  let c = 3144134277;
  let l = 1013904242;
  let u = 2773480762;
  let d = 1359893119;
  let f = 2600822924;
  let p = 528734635;
  let m = 1541459225;
  let h = new Uint32Array(64);
  for (let e = 0; e < i; e += 64) {
    for (let t = 0; t < 16; t++) {
      h[t] = o.getUint32(e + t * 4);
    }
    for (let e = 16; e < 64; e++) {
      let t = h[e - 15] ?? 0;
      let n = h[e - 2] ?? 0;
      let r = w(t, 7) ^ w(t, 18) ^ t >>> 3;
      let i = w(n, 17) ^ w(n, 19) ^ n >>> 10;
      h[e] = (h[e - 16] ?? 0) + r + (h[e - 7] ?? 0) + i >>> 0;
    }
    let t = s;
    let n = c;
    let r = l;
    let i = u;
    let a = d;
    let g = f;
    let _ = p;
    let v = m;
    for (let e = 0; e < 64; e++) {
      let o = w(a, 6) ^ w(a, 11) ^ w(a, 25);
      let s = a & g ^ ~a & _;
      let c = v + o + s + (Te[e] ?? 0) + (h[e] ?? 0) >>> 0;
      let l = (w(t, 2) ^ w(t, 13) ^ w(t, 22)) + (t & n ^ t & r ^ n & r) >>> 0;
      v = _;
      _ = g;
      g = a;
      a = i + c >>> 0;
      i = r;
      r = n;
      n = t;
      t = c + l >>> 0;
    }
    s = s + t >>> 0;
    c = c + n >>> 0;
    l = l + r >>> 0;
    u = u + i >>> 0;
    d = d + a >>> 0;
    f = f + g >>> 0;
    p = p + _ >>> 0;
    m = m + v >>> 0;
  }
  let g = e => (e >>> 0).toString(16).padStart(8, `0`);
  return g(s) + g(c) + g(l) + g(u) + g(d) + g(f) + g(p) + g(m);
}
function De(e) {
  return `sha256:${Ee(e)}`;
}
function Oe(e, t) {
  if (e === null) {
    return `null`;
  }
  if (typeof e == `string` || typeof e == `boolean` || typeof e == `number` && Number.isFinite(e)) {
    return JSON.stringify(e);
  }
  if (typeof e != `object`) {
    throw TypeError(`Interrupt values must be JSON-compatible.`);
  }
  if (t.has(e)) {
    throw TypeError(`Interrupt values must not cycle.`);
  }
  if (!Array.isArray(e) && Object.getPrototypeOf(e) !== Object.prototype && Object.getPrototypeOf(e) !== null) {
    throw TypeError(`Interrupt values must use plain JSON objects.`);
  }
  t.add(e);
  let n;
  if (Array.isArray(e)) {
    let r = [];
    for (let n = 0; n < e.length; n++) {
      r.push(Oe(e[n], t));
    }
    n = `[${r.join(`,`)}]`;
  } else {
    let r = e;
    n = `{${Object.keys(r).sort().map(e => `${JSON.stringify(e)}:${Oe(r[e], t)}`).join(`,`)}}`;
  }
  t.delete(e);
  return n;
}
function T(e) {
  return Oe(e, new WeakSet());
}
function E(e, t = De) {
  if (typeof e != `string`) {
    throw TypeError(`Interrupt digests require canonical JSON text.`);
  }
  return t(e);
}
function ke(e) {
  if (typeof e == `object` && e && !Object.isFrozen(e)) {
    Object.values(e).forEach(ke);
    Object.freeze(e);
  }
}
function D(e) {
  let t = JSON.parse(T(e));
  ke(t);
  return t;
}
function Ae(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    if (n !== `$schema`) {
      t[n] = r;
    }
  }
  return t;
}
function je(e) {
  return (typeof e == `object` || typeof e == `function`) && e !== null;
}
function O(e) {
  if (!je(e) || !(`~standard` in e)) {
    return false;
  }
  let t = e[`~standard`];
  if (typeof t != `object` || !t || !(`version` in t) || t.version !== 1 || !(`jsonSchema` in t) || typeof t.jsonSchema != `object` || t.jsonSchema === null || !(`input` in t.jsonSchema)) {
    return false;
  } else {
    return typeof t.jsonSchema.input == `function`;
  }
}
function k(e) {
  return je(e) && `~standard` in e && typeof e[`~standard`] == `object` && e[`~standard`] !== null && `version` in e[`~standard`] && e[`~standard`].version === 1 && `validate` in e[`~standard`] && typeof e[`~standard`].validate == `function`;
}
function Me(e) {
  if (Object.keys(e).length > 0) {
    return e;
  } else {
    return undefined;
  }
}
function Ne(e) {
  if (Array.isArray(e)) {
    let t = e.map(e => Pe(e, e.required || []));
    let n = t.map(e => e.nullWidening ?? {});
    return {
      schema: t.map(e => e.schema),
      itemMap: n.some(e => Object.keys(e).length > 0) ? n : undefined
    };
  }
  let t = Pe(e, e.required || []);
  return {
    schema: t.schema,
    itemMap: t.nullWidening
  };
}
function Pe(e, t = []) {
  let n = {
    ...e
  };
  let r = {};
  if (n.type === `object` && n.properties) {
    let e = {
      ...n.properties
    };
    let i = Object.keys(e);
    let a = {};
    for (let n of i) {
      let r = e[n];
      if (!r) {
        continue;
      }
      let i = !t.includes(n);
      let o = false;
      let s;
      if (r.type === `object` && r.properties) {
        let t = Pe(r, r.required || []);
        e[n] = i ? {
          ...t.schema,
          type: [`object`, `null`]
        } : t.schema;
        o = i;
        s = t.nullWidening;
      } else if (r.type === `array` && r.items) {
        let t = Ne(r.items);
        e[n] = {
          ...r,
          items: t.schema,
          ...(i ? {
            type: [`array`, `null`]
          } : {})
        };
        o = i;
        s = t.itemMap ? {
          items: t.itemMap
        } : undefined;
      } else if (i) {
        if (r.type && !Array.isArray(r.type)) {
          e[n] = {
            ...r,
            type: [r.type, `null`]
          };
          o = true;
        } else if (Array.isArray(r.type) && !r.type.includes(`null`)) {
          e[n] = {
            ...r,
            type: [...r.type, `null`]
          };
          o = true;
        }
      }
      if (o || s) {
        a[n] = {
          ...(s ?? {}),
          ...(o ? {
            widened: true
          } : {})
        };
      }
    }
    n.properties = e;
    n.required = i;
    n.additionalProperties = false;
    if (Object.keys(a).length > 0) {
      r.properties = a;
    }
  }
  if (n.type === `array` && n.items) {
    let e = Ne(n.items);
    n.items = e.schema;
    if (e.itemMap) {
      r.items = e.itemMap;
    }
  }
  return {
    schema: n,
    nullWidening: Me(r)
  };
}
function Fe(e, t = `input`) {
  if (O(e)) {
    let n = Ae(e[`~standard`].jsonSchema[t]({
      target: `draft-07`
    }));
    if (`properties` in n && !n.type) {
      n.type = `object`;
    }
    if (n.type === `object` && !(`properties` in n)) {
      n.properties = {};
    }
    if (n.type === `object` && !(`required` in n)) {
      n.required = [];
    }
    return n;
  }
  if (k(e)) {
    throw Error("Schema is a Standard Schema validator but does not expose a JSON Schema converter on `~standard.jsonSchema`. Use Zod v4.2+, ArkType v2.1.28+, or wrap a Valibot schema with `toStandardJsonSchema()` from `@valibot/to-json-schema` before passing it as `outputSchema`.");
  }
  if (typeof e == `object`) {
    return Ae(e);
  } else {
    return e;
  }
}
function Ie(e, t = {}) {
  if (!e) {
    return;
  }
  let {
    forStructuredOutput: n = false,
    io: r
  } = t;
  if (!n && !O(e) && !k(e)) {
    return e;
  }
  let i = Fe(e, r);
  if (!i || typeof i != `object` || !n) {
    return i;
  } else {
    return Pe(i, i.required || []).schema;
  }
}
async function Le(e, t) {
  if (!k(e)) {
    return {
      success: true,
      data: t
    };
  }
  let n = await e[`~standard`].validate(t);
  if (n.issues) {
    return {
      success: false,
      issues: n.issues.map(e => ({
        message: e.message || `Validation failed`,
        path: e.path?.map(String)
      }))
    };
  } else {
    return {
      success: true,
      data: n.value
    };
  }
}
var Re = new Set([`$schema`, `$id`, `$ref`, `$defs`, `type`, `properties`, `required`, `additionalProperties`, `items`, `oneOf`, `anyOf`, `allOf`, `enum`, `const`, `format`, `minimum`, `maximum`, `minLength`, `maxLength`, `pattern`]);
function ze(e) {
  return typeof e == `object` && !!e && !Array.isArray(e) && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
}
function Be(e) {
  return ze(e) && Object.keys(e).some(e => Re.has(e));
}
function Ve(e) {
  return k(e) || O(e) || Be(e);
}
function He(e) {
  if (!ze(e)) {
    return false;
  }
  let t = Object.keys(e);
  return t.length > 0 && t.every(e => e === `approve` || e === `reject`) && t.every(t => Ve(e[t]));
}
function Ue(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    t[n] = r;
  }
  return t;
}
function A(e) {
  if (k(e)) {
    let t = O(e) ? Ue(e[`~standard`].jsonSchema.input({
      target: `draft-2020-12`
    })) : undefined;
    return {
      source: e,
      validator: e,
      ...(t !== undefined && {
        jsonSchema: t
      })
    };
  }
  if (Be(e)) {
    return {
      source: e,
      jsonSchema: e
    };
  }
  throw TypeError(`Expected a supported SchemaInput.`);
}
function We(e) {
  let t = {
    approved: {
      const: e.approved
    }
  };
  let n = [`approved`];
  if (e.approved && e.inputSchema) {
    t.editedArgs = e.inputSchema.jsonSchema ?? {};
  }
  if (e.payload) {
    t.payload = e.payload.jsonSchema ?? {};
    n.push(`payload`);
  }
  return {
    type: `object`,
    properties: t,
    required: n,
    additionalProperties: false
  };
}
function Ge(e, t) {
  let n = t === undefined ? null : A(t);
  let r = null;
  let i = null;
  if (e !== undefined) {
    if (k(e) || Be(e)) {
      r = A(e);
      i = r;
    } else if (He(e)) {
      r = e.approve === undefined ? null : A(e.approve);
      i = e.reject === undefined ? null : A(e.reject);
    } else {
      throw TypeError(`approvalSchema must be a SchemaInput or a nonempty map containing approve or reject.`);
    }
  }
  let a = {
    oneOf: [We({
      approved: true,
      payload: r,
      inputSchema: n
    }), We({
      approved: false,
      payload: i,
      inputSchema: null
    })]
  };
  let o = T(a);
  let s = T({
    approve: r?.jsonSchema ?? null,
    reject: i?.jsonSchema ?? null
  });
  return {
    branches: {
      approve: r,
      reject: i
    },
    responseSchema: a,
    responseSchemaHash: E(o),
    approvalSchemaHash: E(s)
  };
}
function Ke(e) {
  return E(e === undefined ? `undefined` : T(A(e).jsonSchema ?? {
    standardValidator: `unserialized`
  }));
}
function qe(e) {
  let t = e?.metadata;
  if (typeof t == `object` && t && t.providerExecuted === true) {
    return t;
  } else {
    return null;
  }
}
function Je(e) {
  return qe(e) !== null;
}
function Ye(e, t) {
  return e?.startsWith(`${t}-segment-`) === true;
}
var Xe = new Set([`text`, `image`, `audio`, `video`, `document`]);
function Ze(e) {
  return e === `cancelled` || e === `denied`;
}
function Qe(e) {
  if (typeof e != `object` || !e) {
    return false;
  }
  let t = e;
  if (typeof t.type != `string` || !Xe.has(t.type)) {
    return false;
  }
  if (t.type === `text`) {
    return typeof t.content == `string`;
  }
  let n = t.source;
  if (typeof n != `object` || !n) {
    return false;
  }
  let r = n;
  if (typeof r.value == `string`) {
    if (r.type === `file`) {
      return r.value.length > 0 && (r.provider === undefined || typeof r.provider == `string`);
    } else if (r.type === `data`) {
      return typeof r.mimeType == `string`;
    } else {
      return r.type === `url`;
    }
  } else {
    return false;
  }
}
function j(e) {
  return Array.isArray(e) && e.length > 0 && e.every(Qe);
}
function $e(e) {
  if (e && typeof e == `object` && `error` in e && typeof e.error == `string`) {
    return e.error;
  } else if (typeof e == `string`) {
    return e;
  } else {
    return `Tool execution failed`;
  }
}
function et(e) {
  if (typeof e == `string` || j(e)) {
    return e;
  } else {
    return JSON.stringify(e);
  }
}
function tt(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function M(e, t) {
  if (t == null) {
    return e;
  }
  if (e == null) {
    return {
      ...t
    };
  }
  let n = {
    ...e,
    ...t
  };
  if (tt(e.tanstack) && tt(t.tanstack)) {
    n.tanstack = {
      ...e.tanstack,
      ...t.tanstack
    };
  }
  return n;
}
function N(e) {
  if (e == null) {
    return;
  }
  let t = `metadata` in e ? e.metadata : undefined;
  let n = (typeof t == `object` && t && !Array.isArray(t) ? t : e).tanstack;
  if (typeof n == `object` && n && !Array.isArray(n)) {
    return n;
  }
}
function P(e, t) {
  let n = e.metadata;
  let r = N(e) ?? {};
  return {
    ...e,
    metadata: {
      ...(n ?? {}),
      tanstack: {
        ...r,
        ...t
      }
    }
  };
}
var F = function (e) {
  e.TEXT_MESSAGE_START = `TEXT_MESSAGE_START`;
  e.TEXT_MESSAGE_CONTENT = `TEXT_MESSAGE_CONTENT`;
  e.TEXT_MESSAGE_END = `TEXT_MESSAGE_END`;
  e.TEXT_MESSAGE_CHUNK = `TEXT_MESSAGE_CHUNK`;
  e.TOOL_CALL_START = `TOOL_CALL_START`;
  e.TOOL_CALL_ARGS = `TOOL_CALL_ARGS`;
  e.TOOL_CALL_END = `TOOL_CALL_END`;
  e.TOOL_CALL_CHUNK = `TOOL_CALL_CHUNK`;
  e.TOOL_CALL_RESULT = `TOOL_CALL_RESULT`;
  e.STATE_SNAPSHOT = `STATE_SNAPSHOT`;
  e.STATE_DELTA = `STATE_DELTA`;
  e.MESSAGES_SNAPSHOT = `MESSAGES_SNAPSHOT`;
  e.ACTIVITY_SNAPSHOT = `ACTIVITY_SNAPSHOT`;
  e.ACTIVITY_DELTA = `ACTIVITY_DELTA`;
  e.RAW = `RAW`;
  e.CUSTOM = `CUSTOM`;
  e.RUN_STARTED = `RUN_STARTED`;
  e.RUN_FINISHED = `RUN_FINISHED`;
  e.RUN_ERROR = `RUN_ERROR`;
  e.STEP_STARTED = `STEP_STARTED`;
  e.STEP_FINISHED = `STEP_FINISHED`;
  e.REASONING_START = `REASONING_START`;
  e.REASONING_MESSAGE_START = `REASONING_MESSAGE_START`;
  e.REASONING_MESSAGE_CONTENT = `REASONING_MESSAGE_CONTENT`;
  e.REASONING_MESSAGE_END = `REASONING_MESSAGE_END`;
  e.REASONING_MESSAGE_CHUNK = `REASONING_MESSAGE_CHUNK`;
  e.REASONING_END = `REASONING_END`;
  e.REASONING_ENCRYPTED_VALUE = `REASONING_ENCRYPTED_VALUE`;
  e.SUBAGENT_STARTED = `SUBAGENT_STARTED`;
  e.SUBAGENT_FINISHED = `SUBAGENT_FINISHED`;
  e.SUBAGENT_ERROR = `SUBAGENT_ERROR`;
  return e;
}({});
function nt(e) {
  return typeof e == `string` && e.startsWith(`redacted_thinking-`);
}
function rt(e) {
  let t = [];
  let n = 0;
  let r = true;
  for (let i of e) {
    let e = t.at(-1);
    if (i.type === `thinking`) {
      if (e !== undefined && e.type !== `thinking`) {
        r = false;
      }
      t.push({
        type: `thinking`,
        index: n++
      });
    } else if (i.type === `text`) {
      if (i.text === ``) {
        continue;
      }
      if (e?.type === `text`) {
        e.length += i.text.length;
        continue;
      }
      if (e?.type === `tool-call`) {
        r = false;
      }
      t.push({
        type: `text`,
        length: i.text.length
      });
    } else {
      t.push({
        type: `tool-call`,
        id: i.id
      });
    }
  }
  if (r) {
    return undefined;
  } else {
    return t;
  }
}
function it(e) {
  let t = e.blockOrder;
  if (!Array.isArray(t) || t.length === 0) {
    return;
  }
  let n = e.content ?? ``;
  if (typeof n != `string`) {
    return;
  }
  let r = e.thinking ?? [];
  let i = e.toolCalls ?? [];
  let a = new Set();
  let o = new Set();
  let s = [];
  let c = 0;
  for (let e of t) {
    if (typeof e != `object` || !e) {
      return;
    }
    if (e.type === `thinking`) {
      let t = Number.isInteger(e.index) ? r[e.index] : undefined;
      if (t === undefined || a.has(e.index)) {
        return;
      }
      a.add(e.index);
      s.push({
        type: `thinking`,
        thinking: t
      });
    } else if (e.type === `text`) {
      let t = c + e.length;
      if (!Number.isInteger(e.length) || e.length <= 0 || t > n.length) {
        return;
      }
      s.push({
        type: `text`,
        text: n.slice(c, t)
      });
      c = t;
    } else if (e.type === `tool-call`) {
      let t = i.find(t => t.id === e.id);
      if (t === undefined || o.has(e.id)) {
        return;
      }
      o.add(e.id);
      s.push({
        type: `tool-call`,
        toolCall: t
      });
    } else {
      return;
    }
  }
  if (c === n.length && a.size === r.length && o.size === i.length) {
    return s;
  }
}
function I(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var at = `subagentInput`;
function ot(e) {
  if (I(e) && I(e.tanstack)) {
    return e.tanstack[at];
  }
}
function st(e) {
  if (!I(e) || `parts` in e) {
    return;
  }
  let t = e.subagentRunId;
  if (typeof t == `string` && t !== ``) {
    return t;
  } else {
    return undefined;
  }
}
function ct(e) {
  if (!I(e) || !I(e.metadata)) {
    return;
  }
  let t = e.metadata.tanstack;
  if (!I(t) || !I(t.subagent)) {
    return;
  }
  let {
    name: n,
    status: r,
    error: i,
    interruptIds: a
  } = t.subagent;
  if (typeof n != `string` || !lt(r)) {
    return;
  }
  let {
    description: o,
    parentSubagentRunId: s,
    parentToolCallId: c,
    metadata: l,
    placeholder: u
  } = t.subagent;
  return {
    name: n,
    status: r,
    ...(typeof o == `string` && {
      description: o
    }),
    ...(I(i) && typeof i.message == `string` && {
      error: {
        message: i.message,
        ...(typeof i.code == `string` && {
          code: i.code
        })
      }
    }),
    ...(Array.isArray(a) && {
      interruptIds: a.filter(e => typeof e == `string`)
    }),
    ...(typeof s == `string` && {
      parentSubagentRunId: s
    }),
    ...(typeof c == `string` && {
      parentToolCallId: c
    }),
    ...(I(l) && {
      metadata: l
    }),
    ...(u === true && {
      placeholder: true
    })
  };
}
function lt(e) {
  return e === `running` || e === `finished` || e === `error` || e === `suspended`;
}
function ut(e) {
  if (!I(e)) {
    return e;
  }
  let {
    subagentRunId: t,
    ...n
  } = e;
  let r = I(n.metadata) ? n.metadata : undefined;
  let i = I(r?.tanstack) ? r.tanstack : undefined;
  if (!r || !i || !(`subagent` in i)) {
    return n;
  }
  let {
    subagent: a,
    ...o
  } = i;
  return {
    ...n,
    metadata: {
      ...r,
      tanstack: o
    }
  };
}
function dt(e) {
  let t = new Map();
  for (let n of e) {
    let e = st(n);
    if (e !== undefined && !t.has(e)) {
      t.set(e, ct(n)?.parentSubagentRunId);
    }
  }
  let n = e => {
    let n = e;
    for (let e = 0; e < 64; e++) {
      let e = t.get(n);
      if (e === undefined || !t.has(e)) {
        return n;
      }
      n = e;
    }
    return n;
  };
  let r = [];
  let i = new Map();
  for (let t of e) {
    let e = st(t);
    if (e === undefined) {
      r.push(t);
      continue;
    }
    let a = n(e);
    let o = i.get(a);
    if (!o) {
      o = {
        id: a,
        info: {
          name: `subagent`,
          status: `finished`
        },
        messages: [],
        hostIndex: r.length - 1
      };
      i.set(a, o);
    }
    if (e !== a) {
      o.messages.push(t);
      continue;
    }
    let s = ct(t);
    if (s) {
      o.info = s;
    }
    if (!s?.placeholder) {
      o.messages.push(ut(t));
    }
  }
  return {
    top: r,
    groups: [...i.values()]
  };
}
function ft(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function pt(e) {
  return e.type === `text` || e.type === `image` || e.type === `audio` || e.type === `video` || e.type === `document`;
}
function mt(e) {
  try {
    return JSON.stringify(e) ?? ``;
  } catch {
    return ``;
  }
}
function ht(e) {
  if (typeof e == `string` && e !== ``) {
    return e;
  } else {
    return undefined;
  }
}
function gt(e) {
  if (`encryptedValue` in e) {
    let t = ht(e.encryptedValue);
    if (t !== undefined) {
      return t;
    }
  }
  return ht(N(e)?.signature);
}
function _t(e) {
  if (`id` in e && nt(e.id)) {
    return {
      redacted: true
    };
  } else {
    return {};
  }
}
function vt(e) {
  if (e.length === 0) {
    return null;
  } else if (e.every(e => e.type === `text`)) {
    return e.map(e => e.content).join(``) || null;
  } else {
    return e;
  }
}
function yt(e) {
  if (e == null) {
    return ``;
  } else if (typeof e == `string`) {
    return e;
  } else {
    return e.filter(e => e.type === `text`).map(e => e.content).join(``);
  }
}
function bt(e) {
  let t = [];
  for (let n of e) {
    if (n.type === `text` && n.content !== ``) {
      t.push(n.content);
    } else if (n.type === `structured-output` && n.status === `complete` && n.raw !== ``) {
      t.push(n.raw);
    } else if (n.type === `subagent`) {
      let e = xt(n);
      if (e !== ``) {
        t.push(e);
      }
    }
  }
  return t.join(`

`);
}
function xt(e) {
  let t = [];
  for (let n of e.subagent.messages) {
    if (!(`parts` in n)) {
      continue;
    }
    let e = bt(n.parts).trim();
    if (e !== ``) {
      t.push(e);
    }
  }
  if (t.length === 0) {
    return ``;
  } else {
    return `${e.subagent.name}:\n${t.join(`

`)}`;
  }
}
function St(e) {
  if (Array.isArray(e)) {
    return e;
  } else {
    return yt(e);
  }
}
function Ct(e) {
  if (!(`role` in e) || e.role !== `tool`) {
    return e;
  }
  let t = e;
  let n = N(t)?.toolResult;
  if (!ft(n) || `content` in n && !j(n.content)) {
    return e;
  }
  let r = {
    ...e
  };
  if (!(`id` in n)) {
    Reflect.deleteProperty(r, `id`);
  }
  if (!(`createdAt` in n)) {
    Reflect.deleteProperty(r, `createdAt`);
  }
  if (typeof n.id == `string`) {
    Reflect.set(r, `id`, n.id);
  }
  if (typeof n.createdAt == `string`) {
    let e = L(n.createdAt);
    if (e) {
      Reflect.set(r, `createdAt`, e);
    }
  }
  if (j(n.content)) {
    Reflect.set(r, `content`, n.content);
  }
  let i = Reflect.get(t, `metadata`);
  if (ft(i)) {
    let e = i.tanstack;
    if (ft(e)) {
      let {
        toolResult: t,
        ...n
      } = e;
      let a = {
        ...i
      };
      if (Object.keys(n).length) {
        a.tanstack = n;
      } else {
        delete a.tanstack;
      }
      if (Object.keys(a).length) {
        Reflect.set(r, `metadata`, a);
      } else {
        Reflect.deleteProperty(r, `metadata`);
      }
    }
  }
  return r;
}
function L(e) {
  if (e instanceof Date) {
    if (Number.isNaN(e.getTime())) {
      return undefined;
    } else {
      return e;
    }
  }
  if (typeof e != `string`) {
    return;
  }
  let t = new Date(e);
  if (Number.isNaN(t.getTime())) {
    return undefined;
  } else {
    return t;
  }
}
function wt(e) {
  if (e.type !== `tool-result`) {
    return e;
  }
  let t = L(e.createdAt);
  let {
    createdAt: n,
    ...r
  } = e;
  if (t === undefined) {
    return r;
  } else {
    return {
      ...r,
      createdAt: t
    };
  }
}
function Tt(e) {
  return L(N(e)?.createdAt);
}
function Et(e) {
  let t = L(e.createdAt);
  if (t === undefined) {
    return {};
  } else {
    return {
      createdAt: t
    };
  }
}
function Dt(e) {
  if (e.name === undefined) {
    return {};
  } else {
    return {
      name: e.name
    };
  }
}
function Ot(e) {
  if (typeof e != `object` || !e || Array.isArray(e) || !(`type` in e) || e.type !== `ui-resource` || !(`toolCallId` in e) || typeof e.toolCallId != `string` || !(`toolName` in e) || typeof e.toolName != `string` || !(`resource` in e) || e.resource == null || typeof e.resource != `object` || Array.isArray(e.resource)) {
    return false;
  }
  let t = e.resource;
  return `uri` in t && typeof t.uri == `string` && `mimeType` in t && typeof t.mimeType == `string`;
}
function kt(e) {
  return `${e.toolCallId}\0${e.toolName}\0${e.resource.uri}`;
}
function At(e, t) {
  if (t.length === 0) {
    return e;
  }
  let n = new Set(e.parts.filter(Ot).map(e => kt(e)));
  let r = t.filter(e => !n.has(kt(e)));
  if (r.length === 0) {
    return e;
  } else {
    return {
      ...e,
      parts: [...e.parts, ...r]
    };
  }
}
function jt(e) {
  let t = e.parts.filter(Ot);
  let n = e.metadata ?? {};
  let r = {
    ...N(e)
  };
  if (r.run) {
    r.run = {
      ...r.run
    };
    delete r.run.startedAt;
    delete r.run.finishedAt;
  }
  delete r.createdAt;
  delete r.continues;
  delete r.structuredOutput;
  delete r.toolCallMetadata;
  delete r.toolResult;
  delete r.toolResultOutcome;
  delete r.uiResources;
  if (t.length > 0) {
    r.uiResources = t;
  }
  let i = {
    ...n
  };
  if (Object.keys(r).length > 0) {
    i.tanstack = r;
  } else {
    delete i.tanstack;
  }
  if (Object.keys(i).length > 0) {
    return i;
  } else {
    return undefined;
  }
}
function Mt(e) {
  if (e.role === `system` || e.role === `activity`) {
    return [];
  } else if (e.role === `assistant`) {
    return It(e);
  } else {
    return [Nt(e)];
  }
}
function Nt(e) {
  let t = [];
  for (let n of e.parts) {
    if (pt(n)) {
      t.push(n);
    }
  }
  return {
    id: e.id,
    role: e.role,
    content: vt(t),
    ...Dt(e),
    ...Et(e),
    ...(e.metadata !== undefined && {
      metadata: e.metadata
    })
  };
}
function Pt() {
  return {
    contentParts: [],
    toolCalls: [],
    order: []
  };
}
function Ft(e) {
  return e.state === `input-complete` || e.state === `complete` || e.state === `approval-requested` || e.state === `approval-responded` || e.state === `error` || e.output !== undefined;
}
function It(e) {
  let t = [];
  let n = Pt();
  let r = [];
  let i = new Set();
  let a = {
    id: e.id,
    ...Dt(e),
    ...Et(e)
  };
  let o = jt(e);
  let s = {
    ...a,
    ...(o !== undefined && {
      metadata: o
    })
  };
  function c(e = false) {
    let i = vt(n.contentParts);
    let a = i !== null;
    let o = n.toolCalls.length > 0;
    let c = r.length > 0;
    let l = Array.isArray(i) ? undefined : rt(n.order);
    if (e || a || o || c) {
      t.push({
        ...s,
        role: `assistant`,
        content: i,
        ...(o && {
          toolCalls: n.toolCalls
        }),
        ...(c && {
          thinking: r
        }),
        ...(n.structuredOutput && {
          structuredOutput: n.structuredOutput
        }),
        ...(l && {
          blockOrder: l
        })
      });
      r = [];
    }
    n = Pt();
  }
  for (let a of e.parts) {
    switch (a.type) {
      case `text`:
        n.contentParts.push(a);
        n.order.push({
          type: `text`,
          text: a.content
        });
        break;
      case `image`:
      case `audio`:
      case `video`:
      case `document`:
        n.contentParts.push(a);
        break;
      case `tool-call`:
        if (Ft(a)) {
          n.toolCalls.push({
            id: a.id,
            type: `function`,
            function: {
              name: a.name,
              arguments: a.arguments
            },
            ...(a.metadata !== undefined && {
              metadata: a.metadata
            })
          });
          n.order.push({
            type: `tool-call`,
            id: a.id
          });
        }
        break;
      case `tool-result`:
        c(t.length === 0);
        if ((a.state === `complete` || a.state === `error`) && !i.has(a.toolCallId)) {
          let e = a.outcome === undefined ? a.metadata : P(a, {
            toolResultOutcome: a.outcome
          }).metadata;
          t.push({
            ...(a.id !== undefined && {
              id: a.id
            }),
            ...Et(a),
            role: `tool`,
            content: a.content,
            toolCallId: a.toolCallId,
            ...(a.name !== undefined && {
              name: a.name
            }),
            ...(e !== undefined && {
              metadata: e
            }),
            ...(a.error !== undefined && {
              error: a.error
            })
          });
          i.add(a.toolCallId);
        }
        break;
      case `thinking`:
        if (a.content || a.signature) {
          if (n.toolCalls.some(Je)) {
            c();
          }
          r.push({
            content: a.content,
            ...(a.signature && {
              signature: a.signature
            }),
            ...(a.redacted && {
              redacted: true
            })
          });
          n.order.push({
            type: `thinking`
          });
        }
        break;
      case `structured-output`:
        if (a.status === `complete`) {
          let e = a.raw === `` ? a.data === undefined ? `` : mt(a.data) : a.raw;
          if (e !== ``) {
            n.contentParts.push({
              type: `text`,
              content: e
            });
            n.order.push({
              type: `text`,
              text: e
            });
            n.structuredOutput = a;
          }
        }
        break;
      case `ui-resource`:
        break;
      case `activity`:
        break;
      case `subagent`:
        {
          let e = a.subagent.parentToolCallId === undefined ? xt(a) : ``;
          if (e !== ``) {
            let t = `${n.contentParts.length > 0 ? `

` : ``}${e}`;
            n.contentParts.push({
              type: `text`,
              content: t
            });
            n.order.push({
              type: `text`,
              text: t
            });
          }
          break;
        }
    }
  }
  c();
  for (let n of e.parts) {
    if (n.type === `tool-call` && (n.output !== undefined && !i.has(n.id) && (t.push({
      role: `tool`,
      content: et(n.output),
      toolCallId: n.id
    }), i.add(n.id)), n.output === undefined && n.state === `approval-responded` && n.approval?.approved !== undefined && !i.has(n.id))) {
      let e = n.approval.approved;
      t.push({
        role: `tool`,
        content: JSON.stringify({
          approved: e,
          ...(e && {
            pendingExecution: true
          }),
          message: e ? `User approved this action` : `User denied this action`
        }),
        toolCallId: n.id,
        ...(e === false && {
          metadata: {
            tanstack: {
              toolResultOutcome: `denied`
            }
          }
        })
      });
      i.add(n.id);
    }
  }
  if (t.length === 0) {
    t.push({
      ...s,
      role: `assistant`,
      content: null
    });
  }
  return t;
}
function Lt(e) {
  return {
    type: `thinking`,
    content: e.content,
    ...(e.signature && {
      signature: e.signature
    }),
    ...(e.redacted && {
      redacted: true
    })
  };
}
function Rt(e) {
  let t;
  try {
    t = JSON.parse(e.function.arguments);
  } catch {
    t = undefined;
  }
  return {
    type: `tool-call`,
    id: e.id,
    name: e.function.name,
    arguments: e.function.arguments,
    state: `input-complete`,
    ...(t !== undefined && {
      input: t
    }),
    ...(e.metadata !== undefined && {
      metadata: e.metadata
    })
  };
}
function zt(e, t) {
  let n = [];
  let r = L(e.createdAt);
  if (e.role === `assistant` && e.thinking?.length) {
    for (let t of e.thinking) {
      if (t.content || t.signature) {
        n.push(Lt(t));
      }
    }
  }
  let i = e.structuredOutput ?? Vt(N(e)?.structuredOutput);
  if (e.role === `assistant` && i) {
    if (typeof e.content == `string` && e.content && e.content !== i.raw) {
      let t = i.raw;
      let r = t !== `` && e.content.endsWith(t) ? e.content.slice(0, -t.length) : e.content;
      if (r) {
        n.push({
          type: `text`,
          content: r
        });
      }
    }
    n.push(i);
  } else if (e.role === `tool` && e.toolCallId) {
    let t = N(e)?.toolResultOutcome;
    let i = Ze(t) ? t : undefined;
    let a = e.error === undefined && i === undefined ? `complete` : `error`;
    n.push({
      type: `tool-result`,
      toolCallId: e.toolCallId,
      content: St(e.content),
      state: a,
      ...(i !== undefined && {
        outcome: i
      }),
      ...(e.id !== undefined && {
        id: e.id
      }),
      ...(e.name !== undefined && {
        name: e.name
      }),
      ...(e.metadata !== undefined && {
        metadata: e.metadata
      }),
      ...(r !== undefined && {
        createdAt: r
      }),
      ...(e.error !== undefined && {
        error: e.error
      })
    });
  } else if (Array.isArray(e.content)) {
    for (let t of e.content) {
      n.push(t);
    }
  } else {
    let t = yt(e.content);
    if (t) {
      n.push({
        type: `text`,
        content: t
      });
    }
  }
  if (e.toolCalls && e.toolCalls.length > 0) {
    for (let t of e.toolCalls) {
      n.push(Rt(t));
    }
  }
  let a = e.role === `assistant` && i === undefined ? it(e) : undefined;
  if (a) {
    n.splice(0, n.length, ...a.flatMap(e => e.type === `text` ? [{
      type: `text`,
      content: e.text
    }] : e.type === `tool-call` ? [Rt(e.toolCall)] : e.thinking.content || e.thinking.signature ? [Lt(e.thinking)] : []));
  }
  let o = {
    id: t || z(),
    role: e.role === `tool` ? `assistant` : e.role,
    parts: n,
    ...Dt(e),
    ...(r !== undefined && {
      createdAt: r
    }),
    ...(e.metadata !== undefined && {
      metadata: e.metadata
    })
  };
  let s = N(e)?.uiResources;
  return At(o, Array.isArray(s) ? s.filter(Ot) : []);
}
function Bt(e) {
  if (`parts` in e) {
    return R(e, {
      ...e,
      id: e.id || z()
    });
  }
  let t = e.id || z();
  switch (e.role) {
    case `user`:
      return R(e, {
        id: t,
        role: `user`,
        parts: Ht(e.content)
      });
    case `assistant`:
      {
        let n = N(e);
        let r = n?.toolCallMetadata;
        let i = Vt(n?.structuredOutput);
        let a = e.toolCalls?.map(e => {
          let t = typeof r == `object` && r ? r[e.id] : undefined;
          if (t === undefined) {
            return e;
          } else {
            return {
              ...e,
              metadata: t
            };
          }
        });
        return R(e, zt({
          role: `assistant`,
          content: e.content ?? null,
          ...Dt(e),
          ...(a && {
            toolCalls: a
          }),
          ...(i && {
            structuredOutput: i
          })
        }, t));
      }
    case `tool`:
      {
        e = Ct(e);
        let n = L(`createdAt` in e ? e.createdAt : undefined) ?? Tt(e);
        return R(e, zt({
          role: `tool`,
          content: j(e.content) ? e.content : Ut(e.content),
          toolCallId: e.toolCallId,
          ...(`name` in e && typeof e.name == `string` ? {
            name: e.name
          } : {}),
          ...(`id` in e && typeof e.id == `string` ? {
            id: e.id
          } : {}),
          ...(`metadata` in e && e.metadata != null ? {
            metadata: e.metadata
          } : {}),
          ...(n === undefined ? {} : {
            createdAt: n
          }),
          ...(e.error !== undefined && {
            error: e.error
          })
        }, t));
      }
    case `system`:
    case `developer`:
      return R(e, {
        id: t,
        role: `system`,
        parts: e.content ? [{
          type: `text`,
          content: e.content
        }] : []
      });
    case `reasoning`:
      {
        let n = gt(e);
        let r = typeof e.content == `string` ? e.content : ``;
        return R(e, {
          id: t,
          role: `assistant`,
          parts: r || n !== undefined ? [{
            type: `thinking`,
            content: r,
            ...(n === undefined ? {} : {
              signature: n
            }),
            ..._t(e)
          }] : []
        });
      }
    case `activity`:
      return R(e, {
        id: t,
        role: `activity`,
        parts: [{
          type: `activity`,
          activityType: e.activityType,
          content: structuredClone(e.content)
        }]
      });
    default:
      return R(e, {
        id: t,
        role: `assistant`,
        parts: []
      });
  }
}
function R(e, t) {
  let n = t.parts.map(e => wt(e));
  if (n !== t.parts) {
    t = {
      ...t,
      parts: n
    };
  }
  let r = `name` in e && typeof e.name == `string` ? e.name : undefined;
  let i = r === undefined ? t : {
    ...t,
    name: r
  };
  let a;
  if (`metadata` in e) {
    let t = e.metadata;
    if (typeof t == `object` && t && !Array.isArray(t)) {
      a = t;
      i = {
        ...i,
        metadata: a
      };
    }
  }
  let o = L(i.createdAt) ?? (a === undefined ? undefined : Tt(a));
  if (o !== undefined && !Object.is(o, i.createdAt)) {
    i = {
      ...i,
      createdAt: o
    };
  } else if (o === undefined && i.createdAt !== undefined) {
    let {
      createdAt: e,
      ...t
    } = i;
    i = t;
  }
  let s = N(a)?.uiResources;
  let c = Array.isArray(s) ? s.filter(Ot) : [];
  return At(i, c);
}
function Vt(e) {
  if (e == null || e.status !== `streaming` && e.status !== `complete` && e.status !== `error` || typeof e.raw != `string`) {
    return;
  }
  let t = {
    type: `structured-output`,
    raw: e.raw,
    ...(e.partial === undefined ? {} : {
      partial: e.partial
    }),
    ...(e.reasoning ? {
      reasoning: e.reasoning
    } : {}),
    ...(e.errorMessage === undefined ? {} : {
      errorMessage: e.errorMessage
    })
  };
  if (e.status !== `complete`) {
    return {
      ...t,
      status: e.status
    };
  }
  if (e.data !== undefined) {
    return {
      ...t,
      status: `complete`,
      data: e.data
    };
  }
}
function Ht(e) {
  let t = Ut(e);
  if (typeof t == `string`) {
    if (t) {
      return [{
        type: `text`,
        content: t
      }];
    } else {
      return [];
    }
  } else {
    return t;
  }
}
function Ut(e) {
  if (typeof e == `string`) {
    return e;
  } else {
    return e.map(e => {
      if (e.type !== `text`) {
        return e;
      }
      let {
        text: t,
        ...n
      } = e;
      return {
        ...n,
        content: t
      };
    });
  }
}
function Wt(e, t) {
  if (`parts` in e) {
    let n = e.parts.map(e => wt(e));
    return {
      ...e,
      parts: n,
      id: e.id || t(),
      createdAt: L(e.createdAt) ?? new Date()
    };
  }
  return {
    ...zt(e, t()),
    createdAt: L(e.createdAt) ?? new Date()
  };
}
function z() {
  return `msg-${Date.now()}-${Math.random().toString(36).substring(7)}`;
}
var Gt = class {
  shouldEmit(e, t) {
    return true;
  }
};
var Kt = e(e => {
  Object.defineProperty(e, "__esModule", {
    value: true
  });
  e.Allow = e.ALL = e.COLLECTION = e.ATOM = e.SPECIAL = e.INF = e._INFINITY = e.INFINITY = e.NAN = e.BOOL = e.NULL = e.OBJ = e.ARR = e.NUM = e.STR = undefined;
  e.STR = 1;
  e.NUM = 2;
  e.ARR = 4;
  e.OBJ = 8;
  e.NULL = 16;
  e.BOOL = 32;
  e.NAN = 64;
  e.INFINITY = 128;
  e._INFINITY = 256;
  e.INF = e.INFINITY | e._INFINITY;
  e.SPECIAL = e.NULL | e.BOOL | e.INF | e.NAN;
  e.ATOM = e.STR | e.NUM | e.SPECIAL;
  e.COLLECTION = e.ARR | e.OBJ;
  e.ALL = e.ATOM | e.COLLECTION;
  e.Allow = {
    STR: e.STR,
    NUM: e.NUM,
    ARR: e.ARR,
    OBJ: e.OBJ,
    NULL: e.NULL,
    BOOL: e.BOOL,
    NAN: e.NAN,
    INFINITY: e.INFINITY,
    _INFINITY: e._INFINITY,
    INF: e.INF,
    SPECIAL: e.SPECIAL,
    ATOM: e.ATOM,
    COLLECTION: e.COLLECTION,
    ALL: e.ALL
  };
  e.default = e.Allow;
});
var qt = e((e, t, n) => {
  var r = n && n.__createBinding || (Object.create ? function (e, t, n, r = n) {
    var i = Object.getOwnPropertyDescriptor(t, n);
    if (!i || (`get` in i ? !t.__esModule : i.writable || i.configurable)) {
      i = {
        enumerable: true,
        get: function () {
          return t[n];
        }
      };
    }
    Object.defineProperty(e, r, i);
  } : function (e, t, n, r = n) {
    e[r] = t[n];
  });
  var i = n && n.__exportStar || function (e, t) {
    for (var n in e) {
      if (n !== "default" && !Object.prototype.hasOwnProperty.call(t, n)) {
        r(t, e, n);
      }
    }
  };
  Object.defineProperty(e, "__esModule", {
    value: true
  });
  e.Allow = e.MalformedJSON = e.PartialJSON = e.parseJSON = e.parse = undefined;
  var a = Kt();
  Object.defineProperty(e, "Allow", {
    enumerable: true,
    get: function () {
      return a.Allow;
    }
  });
  i(Kt(), e);
  var o = class extends Error {};
  e.PartialJSON = o;
  var s = class extends Error {};
  e.MalformedJSON = s;
  function c(e, t = a.Allow.ALL) {
    if (typeof e != `string`) {
      throw TypeError(`expecting str, got ${typeof e}`);
    }
    if (!e.trim()) {
      throw Error(`${e} is empty`);
    }
    return l(e.trim(), t);
  }
  e.parseJSON = c;
  var l = (e, t) => {
    let n = e.length;
    let r = 0;
    let i = e => {
      throw new o(`${e} at position ${r}`);
    };
    let c = e => {
      throw new s(`${e} at position ${r}`);
    };
    let l = () => {
      m();
      if (r >= n) {
        i(`Unexpected end of input`);
      }
      if (e[r] === `"`) {
        return u();
      } else if (e[r] === `{`) {
        return d();
      } else if (e[r] === `[`) {
        return f();
      } else if (e.substring(r, r + 4) === `null` || a.Allow.NULL & t && n - r < 4 && `null`.startsWith(e.substring(r))) {
        r += 4;
        return null;
      } else if (e.substring(r, r + 4) === `true` || a.Allow.BOOL & t && n - r < 4 && `true`.startsWith(e.substring(r))) {
        r += 4;
        return true;
      } else if (e.substring(r, r + 5) === `false` || a.Allow.BOOL & t && n - r < 5 && `false`.startsWith(e.substring(r))) {
        r += 5;
        return false;
      } else if (e.substring(r, r + 8) === `Infinity` || a.Allow.INFINITY & t && n - r < 8 && `Infinity`.startsWith(e.substring(r))) {
        r += 8;
        return Infinity;
      } else if (e.substring(r, r + 9) === `-Infinity` || a.Allow._INFINITY & t && n - r > 1 && n - r < 9 && `-Infinity`.startsWith(e.substring(r))) {
        r += 9;
        return -Infinity;
      } else if (e.substring(r, r + 3) === `NaN` || a.Allow.NAN & t && n - r < 3 && `NaN`.startsWith(e.substring(r))) {
        r += 3;
        return NaN;
      } else {
        return p();
      }
    };
    let u = () => {
      let o = r;
      let s = false;
      for (r++; r < n && (e[r] !== `"` || s && e[r - 1] === `\\`);) {
        s = e[r] === `\\` && !s;
        r++;
      }
      if (e.charAt(r) == `"`) {
        try {
          return JSON.parse(e.substring(o, ++r - Number(s)));
        } catch (e) {
          c(String(e));
        }
      } else if (a.Allow.STR & t) {
        try {
          return JSON.parse(`${e.substring(o, r - Number(s))}"`);
        } catch {
          return JSON.parse(`${e.substring(o, e.lastIndexOf(`\\`))}"`);
        }
      }
      i(`Unterminated string literal`);
    };
    let d = () => {
      r++;
      m();
      let o = {};
      try {
        while (e[r] !== `}`) {
          m();
          if (r >= n && a.Allow.OBJ & t) {
            return o;
          }
          let i = u();
          m();
          r++;
          try {
            o[i] = l();
          } catch (e) {
            if (a.Allow.OBJ & t) {
              return o;
            }
            throw e;
          }
          m();
          if (e[r] === `,`) {
            r++;
          }
        }
      } catch {
        if (a.Allow.OBJ & t) {
          return o;
        }
        i(`Expected '}' at end of object`);
      }
      r++;
      return o;
    };
    let f = () => {
      r++;
      let n = [];
      try {
        while (e[r] !== `]`) {
          n.push(l());
          m();
          if (e[r] === `,`) {
            r++;
          }
        }
      } catch {
        if (a.Allow.ARR & t) {
          return n;
        }
        i(`Expected ']' at end of array`);
      }
      r++;
      return n;
    };
    let p = () => {
      if (r === 0) {
        if (e === `-`) {
          c(`Not sure what '-' is`);
        }
        try {
          return JSON.parse(e);
        } catch (n) {
          if (a.Allow.NUM & t) {
            try {
              return JSON.parse(e.substring(0, e.lastIndexOf(`e`)));
            } catch {}
          }
          c(String(n));
        }
      }
      let o = r;
      for (e[r] === `-` && r++; e[r] && `,]}`.indexOf(e[r]) === -1;) {
        r++;
      }
      if (r == n && !(a.Allow.NUM & t)) {
        i(`Unterminated number literal`);
      }
      try {
        return JSON.parse(e.substring(o, r));
      } catch {
        if (e.substring(o, r) === `-`) {
          i(`Not sure what '-' is`);
        }
        try {
          return JSON.parse(e.substring(o, e.lastIndexOf(`e`)));
        } catch (e) {
          c(String(e));
        }
      }
    };
    let m = () => {
      while (r < n && ` 
\r	`.includes(e[r])) {
        r++;
      }
    };
    return l();
  };
  e.parse = c;
})();
var Jt = new class {
  parse(e) {
    if (e && e.trim() !== ``) {
      try {
        return (0, qt.parse)(e);
      } catch {
        return;
      }
    }
  }
}();
function Yt(e) {
  return Jt.parse(e);
}
function Xt(e) {
  let t = Error(e.message || `An error occurred`);
  if (e.code !== undefined) {
    Object.assign(t, {
      code: e.code
    });
  }
  if (e.rawEvent !== undefined) {
    Object.assign(t, {
      rawEvent: e.rawEvent
    });
  }
  return t;
}
function Zt(e) {
  if (typeof e == `string` && e !== ``) {
    return e;
  } else {
    return undefined;
  }
}
function Qt(e) {
  if (`runId` in e) {
    let t = Zt(e.runId);
    if (t !== undefined) {
      return t;
    }
  }
  return Zt(N(e)?.runId);
}
function $t(e, t) {
  if (Object.is(e, t)) {
    return true;
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    return e.length === t.length && e.every((e, n) => $t(e, t[n]));
  }
  if (e === null || t === null || typeof e != `object` || typeof t != `object` || Array.isArray(e) || Array.isArray(t)) {
    return false;
  }
  let n = Object.keys(e);
  let r = Object.keys(t);
  return n.length === r.length && n.every(n => Object.prototype.hasOwnProperty.call(t, n) && $t(Reflect.get(e, n), Reflect.get(t, n)));
}
function en(e, t) {
  let n = 0;
  let r = () => {
    while (e[n] === ` ` || e[n] === `	` || e[n] === `\r` || e[n] === `
`) {
      n++;
    }
  };
  let i = () => {
    let t = n++;
    while (n < e.length) {
      if (e[n] === `\\`) {
        n += 2;
      } else if (e[n++] === `"`) {
        break;
      }
    }
    return e.slice(t, n);
  };
  let a = t => {
    r();
    let o = n;
    if (e[n] === `{`) {
      n++;
      r();
      let s = new Map();
      while (e[n] !== `}`) {
        let o = i();
        let c = JSON.parse(o);
        r();
        n++;
        let l = typeof t == `object` && t && typeof c == `string` ? Reflect.get(t, c) : undefined;
        let u = a(l);
        if (typeof c == `string`) {
          s.set(c, {
            ...u,
            keyToken: o
          });
        }
        r();
        if (e[n] !== `,`) {
          break;
        }
        n++;
        r();
      }
      n++;
      return {
        start: o,
        end: n,
        value: t,
        properties: s
      };
    }
    if (e[n] === `[`) {
      n++;
      r();
      let i = [];
      while (e[n] !== `]` && (i.push(a(Array.isArray(t) ? t[i.length] : undefined)), r(), e[n] === `,`)) {
        n++;
      }
      n++;
      return {
        start: o,
        end: n,
        value: t,
        items: i
      };
    }
    if (e[n] === `"`) {
      i();
    } else {
      while (n < e.length && !/[\s,}\]]/.test(e[n] ?? ``)) {
        n++;
      }
    }
    return {
      start: o,
      end: n,
      value: t
    };
  };
  return a(t);
}
function B(e, t, n, r) {
  if (n && $t(n.value, e)) {
    return t.slice(n.start, n.end);
  }
  if (typeof e == `number`) {
    if (Object.is(e, -0)) {
      return `-0`;
    } else if (e === Infinity) {
      return `1e999`;
    } else if (e === -Infinity) {
      return `-1e999`;
    } else {
      return JSON.stringify(e);
    }
  }
  if (typeof e != `object` || !e) {
    return JSON.stringify(e);
  }
  if (r.has(e)) {
    throw TypeError(`Cannot serialize circular tool input`);
  }
  r.add(e);
  try {
    if (Array.isArray(e)) {
      return `[${Array.from(e, (e, i) => B(e, t, n?.items?.[i], r) ?? `null`).join(`,`)}]`;
    }
    let i = [];
    for (let a of Object.keys(e)) {
      let o = B(Reflect.get(e, a), t, n?.properties?.get(a), r);
      if (o !== undefined) {
        i.push(`${n?.properties?.get(a)?.keyToken ?? JSON.stringify(a)}:${o}`);
      }
    }
    return `{${i.join(`,`)}}`;
  } finally {
    r.delete(e);
  }
}
function tn(e, t) {
  if (t === undefined) {
    return e ?? ``;
  }
  if (e === undefined) {
    return B(t, ``, undefined, new Set()) ?? ``;
  }
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    if (e.trim() === ``) {
      return B(t, ``, undefined, new Set()) ?? e;
    } else {
      return e;
    }
  }
  if ($t(n, t)) {
    return e;
  } else {
    return B(t, e, en(e, n), new Set()) ?? e;
  }
}
function nn(e) {
  if (e.trim() === ``) {
    return {};
  }
  try {
    return JSON.parse(e) ?? undefined;
  } catch {
    return;
  }
}
function rn(e, t) {
  let n = N(t);
  let r = t.args ?? n?.args;
  let i = typeof r == `string` ? r : undefined;
  let a = t.input ?? n?.input;
  let o = typeof a == `object` && a ? a : undefined;
  let s = i ?? e;
  if (i === undefined && o !== undefined) {
    try {
      JSON.parse(s);
    } catch {
      s = undefined;
    }
  }
  let c;
  try {
    c = tn(s, o);
  } catch {
    c = s ?? e;
  }
  return {
    args: c,
    input: nn(c)
  };
}
function an(e, t, n) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let r = [...e.parts];
    let i = r.length > 0 ? r[r.length - 1] : null;
    if (i && i.type === `text`) {
      r[r.length - 1] = {
        type: `text`,
        content: n
      };
    } else {
      r.push({
        type: `text`,
        content: n
      });
    }
    return {
      ...e,
      parts: r
    };
  });
}
function on(e, t, n) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let r = [...e.parts];
    let i = r.find(e => e.type === `tool-call` && e.id === n.id);
    let a = n.metadata ?? i?.metadata;
    let o = n.input ?? i?.input;
    let s = {
      type: `tool-call`,
      id: n.id,
      name: n.name,
      arguments: n.arguments,
      state: n.state,
      ...(i?.approval && {
        approval: {
          ...i.approval
        }
      }),
      ...(i?.output !== undefined && {
        output: i.output
      }),
      ...(o !== undefined && {
        input: o
      }),
      ...(a !== undefined && {
        metadata: a
      })
    };
    if (i) {
      r[r.indexOf(i)] = s;
    } else {
      r.push(s);
    }
    return {
      ...e,
      parts: r
    };
  });
}
function sn(e) {
  if (e == null) {
    return;
  }
  let t = N({
    metadata: e
  });
  if (t?.toolResultOutcome === undefined) {
    return e;
  }
  let {
    toolResultOutcome: n,
    ...r
  } = t;
  let i = {
    ...e
  };
  if (Object.keys(r).length > 0) {
    i.tanstack = r;
  } else {
    delete i.tanstack;
  }
  if (Object.keys(i).length > 0) {
    return i;
  } else {
    return undefined;
  }
}
function cn(e, t, n, r, i, a, o, s) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let c = [...e.parts];
    let l = c.findIndex(e => e.type === `tool-result` && e.toolCallId === n);
    let u = M((l >= 0 ? c[l] : undefined)?.metadata, s);
    let d = N({
      metadata: s
    })?.toolResultOutcome !== undefined;
    if (i === `complete` && o === undefined && !d) {
      u = sn(u);
    }
    let f = {
      type: `tool-result`,
      toolCallId: n,
      content: r,
      state: i,
      ...(o !== undefined && {
        outcome: o
      }),
      ...(a && {
        error: a
      }),
      ...(u !== undefined && {
        metadata: u
      })
    };
    if (l >= 0) {
      c[l] = f;
    } else {
      c.push(f);
    }
    return {
      ...e,
      parts: c
    };
  });
}
function ln(e, t, n, r) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let i = [...e.parts];
    let a = i.find(e => e.type === `tool-call` && e.id === n);
    if (a) {
      let e = i.indexOf(a);
      i[e] = {
        ...a,
        state: `approval-requested`,
        approval: {
          id: r,
          needsApproval: true
        }
      };
    }
    return {
      ...e,
      parts: i
    };
  });
}
function un(e, t, n, r, i) {
  return e.map(e => {
    let a = [...e.parts];
    let o = a.find(e => e.type === `tool-call` && e.id === t);
    if (o) {
      let e = a.indexOf(o);
      a[e] = {
        ...o,
        output: i ? {
          error: i
        } : n,
        state: r ?? (i ? `error` : `complete`)
      };
    }
    return {
      ...e,
      parts: a
    };
  });
}
function dn(e, t, n) {
  return e.map(e => {
    let r = [...e.parts];
    let i = r.find(e => e.type === `tool-call` && e.approval?.id === t);
    if (i && i.approval) {
      let e = r.indexOf(i);
      r[e] = {
        ...i,
        approval: {
          ...i.approval,
          approved: n
        },
        state: `approval-responded`
      };
    }
    return {
      ...e,
      parts: r
    };
  });
}
function fn(e, t, n) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let r = [...e.parts];
    let i = r.findIndex(e => e.type === `structured-output`);
    let a = i >= 0 ? r[i] : null;
    let o = (a?.raw ?? ``) + n;
    let s = Yt(o) ?? a?.partial;
    let c = {
      type: `structured-output`,
      status: `streaming`,
      raw: o,
      ...(s === undefined ? {} : {
        partial: s
      }),
      ...(a?.reasoning === undefined ? {} : {
        reasoning: a.reasoning
      })
    };
    if (i >= 0) {
      r[i] = c;
    } else {
      r.push(c);
    }
    return {
      ...e,
      parts: r
    };
  });
}
function pn(e, t, n, r, i) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let a = [...e.parts];
    let o = a.findIndex(e => e.type === `structured-output`);
    let s = o >= 0 ? a[o].raw : ``;
    let c = r || s;
    if (c === `` && n !== undefined) {
      try {
        c = JSON.stringify(n);
      } catch {}
    }
    let l = {
      type: `structured-output`,
      status: `complete`,
      data: n,
      partial: n,
      raw: c,
      ...(i === undefined ? {} : {
        reasoning: i
      })
    };
    if (o >= 0) {
      a[o] = l;
    } else {
      a.push(l);
    }
    return {
      ...e,
      parts: a
    };
  });
}
function mn(e, t, n) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let r = [...e.parts];
    let i = r.findIndex(e => e.type === `structured-output`);
    if (i < 0) {
      r.push({
        type: `structured-output`,
        status: `error`,
        raw: ``,
        errorMessage: n
      });
      return {
        ...e,
        parts: r
      };
    }
    let a = r[i];
    if (a.status === `complete`) {
      return e;
    } else {
      r[i] = {
        ...a,
        status: `error`,
        errorMessage: n
      };
      return {
        ...e,
        parts: r
      };
    }
  });
}
function hn(e, t, n, r, i) {
  return e.map(e => {
    if (e.id !== t) {
      return e;
    }
    let a = [...e.parts];
    let o = a.findIndex(e => e.type === `thinking` && e.stepId === n);
    let s;
    if (o < 0) {
      o = a.findIndex(e => e.type === `thinking` && e.stepId === undefined);
      let e = a[o];
      if (e?.type === `thinking`) {
        s = e;
      }
    }
    let c = i ?? s?.signature;
    let l = nt(n) || s?.redacted === true;
    let u = {
      type: `thinking`,
      content: r,
      stepId: n,
      ...(c && {
        signature: c
      }),
      ...(l && {
        redacted: true
      })
    };
    if (o >= 0) {
      a[o] = u;
    } else {
      a.push(u);
    }
    return {
      ...e,
      parts: a
    };
  });
}
function gn(e) {
  let t = D([...e].sort((e, t) => e.interruptId.localeCompare(t.interruptId)));
  let n = T(t);
  return Object.freeze({
    resolutions: t,
    canonicalResolutions: n,
    fingerprint: E(n)
  });
}
var _n = `tanstack:interruptBinding`;
var vn = _n;
function yn(e) {
  if (e && typeof e == `object`) {
    return e;
  } else {
    return null;
  }
}
function V(e, t) {
  if (typeof e[t] == `string`) {
    return e[t];
  } else {
    return undefined;
  }
}
function bn(e) {
  let t = e.v;
  return t === undefined || t === 1;
}
function xn(e) {
  let t = yn(e.metadata);
  let n = t ? yn(t[vn]) : null;
  if (!n || V(n, `interruptId`) !== e.id || !bn(n)) {
    return;
  }
  let r = V(n, `kind`);
  let i = V(n, `interruptId`);
  let a = V(n, `responseSchemaHash`);
  let o = V(n, `expiresAt`);
  if (!i || a === `` || o !== undefined && !Number.isFinite(Date.parse(o))) {
    return;
  }
  if (r === `generic`) {
    let e = V(n, `definitionId`);
    let t = V(n, `key`);
    let s = n.batchIndex;
    let c = V(n, `payloadSchemaHash`);
    if ((e !== undefined || t !== undefined || s !== undefined || c !== undefined) && (!e || !t || typeof s != `number` || !Number.isInteger(s) || s < 0)) {
      return undefined;
    } else {
      return {
        v: 1,
        kind: r,
        interruptId: i,
        ...(a ? {
          responseSchemaHash: a
        } : {}),
        ...(o ? {
          expiresAt: o
        } : {}),
        ...(e ? {
          definitionId: e
        } : {}),
        ...(t ? {
          key: t
        } : {}),
        ...(typeof s == `number` ? {
          batchIndex: s
        } : {}),
        ...(c ? {
          payloadSchemaHash: c
        } : {})
      };
    }
  }
  if (!a) {
    return;
  }
  let s = V(n, `toolName`);
  let c = V(n, `toolCallId`);
  if (s && c) {
    if (r === `client-tool-execution`) {
      let e = V(n, `outputSchemaHash`);
      if (e) {
        return {
          v: 1,
          kind: r,
          interruptId: i,
          toolName: s,
          toolCallId: c,
          outputSchemaHash: e,
          responseSchemaHash: a,
          ...(o ? {
            expiresAt: o
          } : {})
        };
      } else {
        return undefined;
      }
    }
    if (r === `tool-approval`) {
      let e = V(n, `inputSchemaHash`);
      let t = V(n, `approvalSchemaHash`);
      if (!e || !t) {
        return undefined;
      } else {
        return {
          v: 1,
          kind: r,
          interruptId: i,
          toolName: s,
          toolCallId: c,
          originalArgs: n.originalArgs,
          inputSchemaHash: e,
          approvalSchemaHash: t,
          responseSchemaHash: a,
          ...(o ? {
            expiresAt: o
          } : {})
        };
      }
    }
  }
}
function Sn(e, t) {
  return {
    ...e,
    metadata: {
      ...e.metadata,
      [vn]: {
        ...t,
        v: 1,
        interruptId: e.id
      }
    }
  };
}
function Cn(e) {
  let t = xn(e);
  if (!t) {
    return;
  }
  let n = yn(e.metadata);
  let r = n ? yn(n[vn]) : null;
  if (!r) {
    return;
  }
  let i = V(r, `interruptedRunId`);
  let a = r.generation;
  if (!!i && typeof a == `number` && !!Number.isInteger(a) && !(a < 0)) {
    return {
      ...t,
      interruptedRunId: i,
      generation: a
    };
  }
}
var wn = function () {
  function e(t, n) {
    e = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (e, t) {
      e.__proto__ = t;
    } || function (e, t) {
      for (var n in t) {
        if (t.hasOwnProperty(n)) {
          e[n] = t[n];
        }
      }
    };
    return e(t, n);
  }
  return function (t, n) {
    e(t, n);
    function r() {
      this.constructor = t;
    }
    t.prototype = n === null ? Object.create(n) : (r.prototype = n.prototype, new r());
  };
}();
var Tn = Object.prototype.hasOwnProperty;
function En(e, t) {
  return Tn.call(e, t);
}
function Dn(e) {
  if (Array.isArray(e)) {
    for (var t = Array(e.length), n = 0; n < t.length; n++) {
      t[n] = `${n}`;
    }
    return t;
  }
  if (Object.keys) {
    return Object.keys(e);
  }
  var r = [];
  for (var i in e) {
    if (En(e, i)) {
      r.push(i);
    }
  }
  return r;
}
function H(e) {
  switch (typeof e) {
    case `object`:
      return JSON.parse(JSON.stringify(e));
    case `undefined`:
      return null;
    default:
      return e;
  }
}
function On(e) {
  for (var t = 0, n = e.length, r; t < n;) {
    r = e.charCodeAt(t);
    if (r >= 48 && r <= 57) {
      t++;
    } else {
      return false;
    }
  }
  return true;
}
function U(e) {
  if (e.indexOf(`/`) === -1 && e.indexOf(`~`) === -1) {
    return e;
  } else {
    return e.replace(/~/g, `~0`).replace(/\//g, `~1`);
  }
}
function kn(e) {
  return e.replace(/~1/g, `/`).replace(/~0/g, `~`);
}
function An(e) {
  if (e === undefined) {
    return true;
  }
  if (e) {
    if (Array.isArray(e)) {
      for (var t = 0, n = e.length; t < n; t++) {
        if (An(e[t])) {
          return true;
        }
      }
    } else if (typeof e == `object`) {
      var r = Dn(e);
      for (var i = r.length, a = 0; a < i; a++) {
        if (An(e[r[a]])) {
          return true;
        }
      }
    }
  }
  return false;
}
function jn(e, t) {
  var n = [e];
  for (var r in t) {
    var i = typeof t[r] == `object` ? JSON.stringify(t[r], null, 2) : t[r];
    if (i !== undefined) {
      n.push(`${r}: ${i}`);
    }
  }
  return n.join(`
`);
}
var Mn = function (e) {
  wn(t, e);
  function t(t, n, r, i, a) {
    var o = this.constructor;
    var s = e.call(this, jn(t, {
      name: n,
      index: r,
      operation: i,
      tree: a
    })) || this;
    s.name = n;
    s.index = r;
    s.operation = i;
    s.tree = a;
    Object.setPrototypeOf(s, o.prototype);
    s.message = jn(t, {
      name: n,
      index: r,
      operation: i,
      tree: a
    });
    return s;
  }
  return t;
}(Error);
var Nn = n({
  JsonPatchError: () => W,
  _areEquals: () => q,
  applyOperation: () => K,
  applyPatch: () => Ln,
  applyReducer: () => Rn,
  deepClone: () => Pn,
  getValueByPointer: () => In,
  validate: () => Bn,
  validator: () => zn
});
var W = Mn;
var Pn = H;
var G = {
  add: function (e, t, n) {
    e[t] = this.value;
    return {
      newDocument: n
    };
  },
  remove: function (e, t, n) {
    var r = e[t];
    delete e[t];
    return {
      newDocument: n,
      removed: r
    };
  },
  replace: function (e, t, n) {
    var r = e[t];
    e[t] = this.value;
    return {
      newDocument: n,
      removed: r
    };
  },
  move: function (e, t, n) {
    var r = In(n, this.path);
    r &&= H(r);
    var i = K(n, {
      op: `remove`,
      path: this.from
    }).removed;
    K(n, {
      op: `add`,
      path: this.path,
      value: i
    });
    return {
      newDocument: n,
      removed: r
    };
  },
  copy: function (e, t, n) {
    var r = In(n, this.from);
    K(n, {
      op: `add`,
      path: this.path,
      value: H(r)
    });
    return {
      newDocument: n
    };
  },
  test: function (e, t, n) {
    return {
      newDocument: n,
      test: q(e[t], this.value)
    };
  },
  _get: function (e, t, n) {
    this.value = e[t];
    return {
      newDocument: n
    };
  }
};
var Fn = {
  add: function (e, t, n) {
    if (On(t)) {
      e.splice(t, 0, this.value);
    } else {
      e[t] = this.value;
    }
    return {
      newDocument: n,
      index: t
    };
  },
  remove: function (e, t, n) {
    return {
      newDocument: n,
      removed: e.splice(t, 1)[0]
    };
  },
  replace: function (e, t, n) {
    var r = e[t];
    e[t] = this.value;
    return {
      newDocument: n,
      removed: r
    };
  },
  move: G.move,
  copy: G.copy,
  test: G.test,
  _get: G._get
};
function In(e, t) {
  if (t == ``) {
    return e;
  }
  var n = {
    op: `_get`,
    path: t
  };
  K(e, n);
  return n.value;
}
function K(e, t, n = false, r = true, i = true, a = 0) {
  if (n) {
    if (typeof n == `function`) {
      n(t, 0, e, t.path);
    } else {
      zn(t, 0);
    }
  }
  if (t.path === ``) {
    var o = {
      newDocument: e
    };
    if (t.op === `add`) {
      o.newDocument = t.value;
      return o;
    }
    if (t.op === `replace`) {
      o.newDocument = t.value;
      o.removed = e;
      return o;
    }
    if (t.op === `move` || t.op === `copy`) {
      o.newDocument = In(e, t.from);
      if (t.op === `move`) {
        o.removed = e;
      }
      return o;
    }
    if (t.op === `test`) {
      o.test = q(e, t.value);
      if (o.test === false) {
        throw new W(`Test operation failed`, `TEST_OPERATION_FAILED`, a, t, e);
      }
      o.newDocument = e;
      return o;
    }
    if (t.op === `remove`) {
      o.removed = e;
      o.newDocument = null;
      return o;
    }
    if (t.op === `_get`) {
      t.value = e;
      return o;
    }
    if (n) {
      throw new W("Operation `op` property is not one of operations defined in RFC-6902", `OPERATION_OP_INVALID`, a, t, e);
    }
    return o;
  }
  if (!r) {
    e = H(e);
  }
  var s = (t.path || ``).split(`/`);
  var c = e;
  var l = 1;
  var u = s.length;
  var d = undefined;
  var f = undefined;
  var p = undefined;
  for (p = typeof n == `function` ? n : zn;;) {
    f = s[l];
    if (f && f.indexOf(`~`) != -1) {
      f = kn(f);
    }
    if (i && (f == `__proto__` || f == `prototype` && l > 0 && s[l - 1] == `constructor`)) {
      throw TypeError("JSON-Patch: modifying `__proto__` or `constructor/prototype` prop is banned for security reasons, if this was on purpose, please set `banPrototypeModifications` flag false and pass it to this function. More info in fast-json-patch README");
    }
    if (n && d === undefined) {
      if (c[f] === undefined) {
        d = s.slice(0, l).join(`/`);
      } else if (l == u - 1) {
        d = t.path;
      }
      if (d !== undefined) {
        p(t, 0, e, d);
      }
    }
    l++;
    if (Array.isArray(c)) {
      if (f === `-`) {
        f = c.length;
      } else if (n && !On(f)) {
        throw new W(`Expected an unsigned base-10 integer value, making the new referenced value the array element with the zero-based index`, `OPERATION_PATH_ILLEGAL_ARRAY_INDEX`, a, t, e);
      } else if (On(f)) {
        f = ~~f;
      }
      if (l >= u) {
        if (n && t.op === `add` && f > c.length) {
          throw new W(`The specified index MUST NOT be greater than the number of elements in the array`, `OPERATION_VALUE_OUT_OF_BOUNDS`, a, t, e);
        }
        var o = Fn[t.op].call(t, c, f, e);
        if (o.test === false) {
          throw new W(`Test operation failed`, `TEST_OPERATION_FAILED`, a, t, e);
        }
        return o;
      }
    } else if (l >= u) {
      var o = G[t.op].call(t, c, f, e);
      if (o.test === false) {
        throw new W(`Test operation failed`, `TEST_OPERATION_FAILED`, a, t, e);
      }
      return o;
    }
    c = c[f];
    if (n && l < u && (!c || typeof c != `object`)) {
      throw new W(`Cannot perform operation at the desired path`, `OPERATION_PATH_UNRESOLVABLE`, a, t, e);
    }
  }
}
function Ln(e, t, n, r = true, i = true) {
  if (n && !Array.isArray(t)) {
    throw new W(`Patch sequence must be an array`, `SEQUENCE_NOT_AN_ARRAY`);
  }
  if (!r) {
    e = H(e);
  }
  var a = Array(t.length);
  for (var o = 0, s = t.length; o < s; o++) {
    a[o] = K(e, t[o], n, true, i, o);
    e = a[o].newDocument;
  }
  a.newDocument = e;
  return a;
}
function Rn(e, t, n) {
  var r = K(e, t);
  if (r.test === false) {
    throw new W(`Test operation failed`, `TEST_OPERATION_FAILED`, n, t, e);
  }
  return r.newDocument;
}
function zn(e, t, n, r) {
  if (typeof e != `object` || !e || Array.isArray(e)) {
    throw new W(`Operation is not an object`, `OPERATION_NOT_AN_OBJECT`, t, e, n);
  }
  if (!G[e.op]) {
    throw new W("Operation `op` property is not one of operations defined in RFC-6902", `OPERATION_OP_INVALID`, t, e, n);
  }
  if (typeof e.path != `string`) {
    throw new W("Operation `path` property is not a string", `OPERATION_PATH_INVALID`, t, e, n);
  }
  if (e.path.indexOf(`/`) !== 0 && e.path.length > 0) {
    throw new W("Operation `path` property must start with \"/\"", `OPERATION_PATH_INVALID`, t, e, n);
  }
  if ((e.op === `move` || e.op === `copy`) && typeof e.from != `string`) {
    throw new W("Operation `from` property is not present (applicable in `move` and `copy` operations)", `OPERATION_FROM_REQUIRED`, t, e, n);
  }
  if ((e.op === `add` || e.op === `replace` || e.op === `test`) && e.value === undefined) {
    throw new W("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", `OPERATION_VALUE_REQUIRED`, t, e, n);
  }
  if ((e.op === `add` || e.op === `replace` || e.op === `test`) && An(e.value)) {
    throw new W("Operation `value` property is not present (applicable in `add`, `replace` and `test` operations)", `OPERATION_VALUE_CANNOT_CONTAIN_UNDEFINED`, t, e, n);
  }
  if (n) {
    if (e.op == `add`) {
      var i = e.path.split(`/`).length;
      var a = r.split(`/`).length;
      if (i !== a + 1 && i !== a) {
        throw new W("Cannot perform an `add` operation at the desired path", `OPERATION_PATH_CANNOT_ADD`, t, e, n);
      }
    } else if (e.op === `replace` || e.op === `remove` || e.op === `_get`) {
      if (e.path !== r) {
        throw new W(`Cannot perform the operation at a path that does not exist`, `OPERATION_PATH_UNRESOLVABLE`, t, e, n);
      }
    } else if (e.op === `move` || e.op === `copy`) {
      var o = Bn([{
        op: `_get`,
        path: e.from,
        value: undefined
      }], n);
      if (o && o.name === `OPERATION_PATH_UNRESOLVABLE`) {
        throw new W(`Cannot perform the operation from a path that does not exist`, `OPERATION_FROM_UNRESOLVABLE`, t, e, n);
      }
    }
  }
}
function Bn(e, t, n) {
  try {
    if (!Array.isArray(e)) {
      throw new W(`Patch sequence must be an array`, `SEQUENCE_NOT_AN_ARRAY`);
    }
    if (t) {
      Ln(H(t), H(e), n || true);
    } else {
      n ||= zn;
      for (var r = 0; r < e.length; r++) {
        n(e[r], r, t, undefined);
      }
    }
  } catch (e) {
    if (e instanceof W) {
      return e;
    }
    throw e;
  }
}
function q(e, t) {
  if (e === t) {
    return true;
  }
  if (e && t && typeof e == `object` && typeof t == `object`) {
    var n = Array.isArray(e);
    var r = Array.isArray(t);
    var i;
    var a;
    var o;
    if (n && r) {
      a = e.length;
      if (a != t.length) {
        return false;
      }
      for (i = a; i-- !== 0;) {
        if (!q(e[i], t[i])) {
          return false;
        }
      }
      return true;
    }
    if (n != r) {
      return false;
    }
    var s = Object.keys(e);
    a = s.length;
    if (a !== Object.keys(t).length) {
      return false;
    }
    for (i = a; i-- !== 0;) {
      if (!t.hasOwnProperty(s[i])) {
        return false;
      }
    }
    for (i = a; i-- !== 0;) {
      o = s[i];
      if (!q(e[o], t[o])) {
        return false;
      }
    }
    return true;
  }
  return e !== e && t !== t;
}
var Vn = n({
  compare: () => Qn,
  generate: () => Xn,
  observe: () => Yn,
  unobserve: () => Jn
});
var Hn = new WeakMap();
var Un = function () {
  function e(e) {
    this.observers = new Map();
    this.obj = e;
  }
  return e;
}();
var Wn = function () {
  function e(e, t) {
    this.callback = e;
    this.observer = t;
  }
  return e;
}();
function Gn(e) {
  return Hn.get(e);
}
function Kn(e, t) {
  return e.observers.get(t);
}
function qn(e, t) {
  e.observers.delete(t.callback);
}
function Jn(e, t) {
  t.unobserve();
}
function Yn(e, t) {
  var n = [];
  var r;
  var i = Gn(e);
  if (!i) {
    i = new Un(e);
    Hn.set(e, i);
  } else {
    var a = Kn(i, t);
    r = a && a.observer;
  }
  if (r) {
    return r;
  }
  r = {};
  i.value = H(e);
  if (t) {
    r.callback = t;
    r.next = null;
    function o() {
      Xn(r);
    }
    function s() {
      clearTimeout(r.next);
      r.next = setTimeout(o);
    }
    if (typeof window < `u`) {
      window.addEventListener(`mouseup`, s);
      window.addEventListener(`keyup`, s);
      window.addEventListener(`mousedown`, s);
      window.addEventListener(`keydown`, s);
      window.addEventListener(`change`, s);
    }
  }
  r.patches = n;
  r.object = e;
  r.unobserve = function () {
    Xn(r);
    clearTimeout(r.next);
    qn(i, r);
    if (typeof window < `u`) {
      window.removeEventListener(`mouseup`, s);
      window.removeEventListener(`keyup`, s);
      window.removeEventListener(`mousedown`, s);
      window.removeEventListener(`keydown`, s);
      window.removeEventListener(`change`, s);
    }
  };
  i.observers.set(t, new Wn(t, r));
  return r;
}
function Xn(e, t = false) {
  var n = Hn.get(e.object);
  Zn(n.value, e.object, e.patches, ``, t);
  if (e.patches.length) {
    Ln(n.value, e.patches);
  }
  var r = e.patches;
  if (r.length > 0) {
    e.patches = [];
    if (e.callback) {
      e.callback(r);
    }
  }
  return r;
}
function Zn(e, t, n, r, i) {
  if (t !== e) {
    if (typeof t.toJSON == `function`) {
      t = t.toJSON();
    }
    var a = Dn(t);
    var o = Dn(e);
    var s = false;
    for (var c = o.length - 1; c >= 0; c--) {
      var l = o[c];
      var u = e[l];
      if (En(t, l) && (t[l] !== undefined || u === undefined || Array.isArray(t) !== false)) {
        var d = t[l];
        if (typeof u == `object` && u && typeof d == `object` && d && Array.isArray(u) === Array.isArray(d)) {
          Zn(u, d, n, `${r}/${U(l)}`, i);
        } else if (u !== d) {
          if (i) {
            n.push({
              op: `test`,
              path: `${r}/${U(l)}`,
              value: H(u)
            });
          }
          n.push({
            op: `replace`,
            path: `${r}/${U(l)}`,
            value: H(d)
          });
        }
      } else if (Array.isArray(e) === Array.isArray(t)) {
        if (i) {
          n.push({
            op: `test`,
            path: `${r}/${U(l)}`,
            value: H(u)
          });
        }
        n.push({
          op: `remove`,
          path: `${r}/${U(l)}`
        });
        s = true;
      } else {
        if (i) {
          n.push({
            op: `test`,
            path: r,
            value: e
          });
        }
        n.push({
          op: `replace`,
          path: r,
          value: t
        });
      }
    }
    if (s || a.length != o.length) {
      for (var c = 0; c < a.length; c++) {
        var l = a[c];
        if (!En(e, l) && t[l] !== undefined) {
          n.push({
            op: `add`,
            path: `${r}/${U(l)}`,
            value: H(t[l])
          });
        }
      }
    }
  }
}
function Qn(e, t, n = false) {
  var r = [];
  Zn(e, t, r, ``, n);
  return r;
}
var $n = Object.assign({}, Nn, Vn, {
  JsonPatchError: Mn,
  deepClone: H,
  escapePathComponent: U,
  unescapePathComponent: kn
});
function er(e) {
  return e.type === `activity`;
}
function tr(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function nr(e, t) {
  let {
    messageId: n,
    activityType: r,
    content: i
  } = t;
  let a = t.replace ?? true;
  let o = e.findIndex(e => e.id === n);
  let s = o >= 0 ? e[o] : undefined;
  if (s && s.role !== `activity`) {
    console.warn(`ACTIVITY_SNAPSHOT: Message '${n}' is not an activity message`);
    return e;
  }
  if (s && !a) {
    return e;
  }
  let c = M(s?.role === `activity` ? s.metadata : undefined, t.metadata);
  let l = {
    id: n,
    role: `activity`,
    parts: [{
      type: `activity`,
      activityType: r,
      content: structuredClone(i ?? {})
    }],
    ...(c == null ? {} : {
      metadata: c
    }),
    ...(s?.role === `activity` && s.createdAt != null ? {
      createdAt: s.createdAt
    } : {}),
    ...(s?.role === `activity` && s.name != null ? {
      name: s.name
    } : {})
  };
  if (o === -1) {
    return [...e, l];
  } else {
    return e.map((e, t) => t === o ? l : e);
  }
}
function rr(e, t) {
  let {
    messageId: n,
    activityType: r,
    patch: i
  } = t;
  let a = e.findIndex(e => e.id === n);
  if (a === -1) {
    console.warn(`ACTIVITY_DELTA: No activity message '${n}'`);
    return e;
  }
  let o = e[a];
  if (o == null || o.role !== `activity`) {
    console.warn(`ACTIVITY_DELTA: Message '${n}' is not an activity message`);
    return e;
  }
  let s = o.parts.find(er);
  if (s && s.activityType !== r) {
    console.warn(`ACTIVITY_DELTA: activityType '${r}' does not match '${s.activityType}' for '${n}'`);
    return e;
  }
  let c = structuredClone(s?.content ?? {});
  try {
    let l = $n.applyPatch(c, i ?? [], true, false);
    if (!tr(l.newDocument)) {
      console.warn(`ACTIVITY_DELTA: patched content for '${n}' is not an object`);
      return e;
    }
    let u = {
      type: `activity`,
      activityType: r,
      content: structuredClone(l.newDocument)
    };
    let d = s ? o.parts.map(e => e.type === `activity` ? u : e) : [u];
    let f = M(o.metadata, t.metadata);
    return e.map((e, t) => t === a ? {
      ...e,
      parts: d,
      ...(f == null ? {} : {
        metadata: f
      })
    } : e);
  } catch (t) {
    let r = t instanceof Error ? t.message : String(t);
    console.warn(`Failed to apply activity patch for '${n}': ${r}`);
    return e;
  }
}
var ir = 12;
var ar = new Set([`RAW`, `ACTIVITY_SNAPSHOT`, `ACTIVITY_DELTA`, `REASONING_ENCRYPTED_VALUE`, `SUBAGENT_STARTED`, `SUBAGENT_FINISHED`, `SUBAGENT_ERROR`]);
var or = new Set([`RUN_STARTED`, `RUN_FINISHED`, `RUN_ERROR`, `MESSAGES_SNAPSHOT`]);
function sr(e) {
  return e.some(e => {
    let t = e.metadata;
    if (!t || typeof t != `object` || Array.isArray(t)) {
      return false;
    }
    let n = t[_n];
    return typeof n == `object` && !!n && !Array.isArray(n) && n.kind === `generic`;
  });
}
var cr = class e {
  chunkStrategy;
  events;
  jsonParser;
  recordingEnabled;
  messages = [];
  messageStates = new Map();
  activeMessageIds = new Set();
  toolCallToMessage = new Map();
  pendingManualMessageId = null;
  openChunk = null;
  structuredMessageIds = new Set();
  structuredOutputUpdateBatches = new Map();
  activeRuns = new Set();
  callMessageIds = new Map();
  unassignedCallMessageIds = new Set();
  sealedMessageIds = new Set();
  thinkingOwners = new Map();
  runToolCallIds = [];
  handOverAtStreamEnd = false;
  toolCallsSentToClient = new Set();
  childProcessors = new Map();
  childToolCalls = new Map();
  finishReason = null;
  hasError = false;
  isDone = false;
  streamEndEmitted = false;
  recording = null;
  recordingStartTime = 0;
  subagentRunId;
  constructor(e = {}) {
    this.subagentRunId = e.subagentRunId;
    this.chunkStrategy = e.chunkStrategy || new Gt();
    this.events = e.events || {};
    this.jsonParser = e.jsonParser || Jt;
    this.recordingEnabled = e.recording ?? false;
    if (e.initialMessages) {
      this.messages = [...e.initialMessages];
    }
  }
  setMessages(e) {
    this.messages = [...e];
    this.emitMessagesChange();
  }
  prependMessages(e) {
    let t = new Set(this.messages.map(e => e.id));
    let n = [];
    for (let r of e) {
      if (!t.has(r.id)) {
        t.add(r.id);
        n.push(r);
      }
    }
    this.messages = [...n, ...this.messages];
    this.emitMessagesChange();
  }
  addUserMessage(e, t, n) {
    let r = typeof e == `string` ? [{
      type: `text`,
      content: e
    }] : e.map(e => e);
    let i = {
      id: t ?? z(),
      role: `user`,
      parts: r,
      createdAt: new Date(),
      ...(n == null ? {} : {
        metadata: n
      })
    };
    this.messages = [...this.messages, i];
    this.emitMessagesChange();
    return i;
  }
  prepareAssistantMessage() {
    this.resetStreamState();
  }
  getCurrentAssistantMessageId() {
    let e = null;
    for (let [t, n] of this.messageStates) {
      if (n.role === `assistant`) {
        e = t;
      }
    }
    return e;
  }
  addToolResult(e, t, n) {
    let r = this.messages.find(t => t.parts.some(t => t.type === `tool-call` && t.id === e));
    if (!r) {
      let r = this.childOwningToolCall(t => t.id === e);
      if (r !== undefined) {
        this.updateChild(r, r => r.addToolResult(e, t, n));
        return;
      }
      console.warn(`[StreamProcessor] Could not find message with tool call ${e}`);
      return;
    }
    let i = un(this.messages, e, t, n ? `error` : undefined, n);
    let a = et(t);
    let o = n ? `error` : `complete`;
    i = cn(i, r.id, e, a, o, n);
    this.messages = i;
    this.emitMessagesChange();
  }
  addToolApprovalResponse(e, t) {
    let n = this.childOwningToolCall(t => t.approval?.id === e);
    if (n === undefined) {
      this.messages = dn(this.messages, e, t);
      this.emitMessagesChange();
    } else {
      this.updateChild(n, n => n.addToolApprovalResponse(e, t));
    }
  }
  toModelMessages() {
    let e = [];
    for (let t of this.messages) {
      e.push(...Mt(t));
    }
    return e;
  }
  getMessages() {
    return this.messages;
  }
  areAllToolsComplete() {
    let e = this.messages.findLast(e => e.role === `assistant`);
    if (!e) {
      return true;
    }
    let t = e.parts.filter(e => e.type === `tool-call`);
    if (t.length === 0) {
      return true;
    }
    let n = new Set(e.parts.filter(e => e.type === `tool-result`).map(e => e.toolCallId));
    return t.every(e => e.state === `complete` || e.state === `approval-responded` || e.output !== undefined && !e.approval || n.has(e.id) || Je(e));
  }
  removeMessagesAfter(e) {
    let t = new Set(this.messages.slice(0, e + 1).map(e => e.id));
    for (let e of this.structuredMessageIds) {
      if (!t.has(e)) {
        this.structuredMessageIds.delete(e);
      }
    }
    for (let e of this.structuredOutputUpdateBatches.keys()) {
      if (!t.has(e)) {
        this.structuredOutputUpdateBatches.delete(e);
      }
    }
    for (let e of this.messageStates.keys()) {
      if (!t.has(e)) {
        this.messageStates.delete(e);
      }
    }
    for (let [e, n] of this.toolCallToMessage) {
      if (!t.has(n)) {
        this.toolCallToMessage.delete(e);
      }
    }
    for (let e of this.activeMessageIds) {
      if (!t.has(e)) {
        this.activeMessageIds.delete(e);
      }
    }
    if (this.pendingManualMessageId && !t.has(this.pendingManualMessageId)) {
      this.pendingManualMessageId = null;
    }
    for (let e of this.callMessageIds.values()) {
      for (let n of e) {
        if (!t.has(n)) {
          e.delete(n);
        }
      }
    }
    for (let e of this.unassignedCallMessageIds) {
      if (!t.has(e)) {
        this.unassignedCallMessageIds.delete(e);
      }
    }
    for (let e of this.sealedMessageIds) {
      if (!t.has(e)) {
        this.sealedMessageIds.delete(e);
      }
    }
    for (let [e, n] of this.thinkingOwners) {
      if (!t.has(n.messageId)) {
        this.thinkingOwners.delete(e);
      }
    }
    this.messages = this.messages.slice(0, e + 1);
    this.emitMessagesChange();
  }
  clearMessages() {
    for (let e of this.callMessageIds.values()) {
      e.clear();
    }
    this.unassignedCallMessageIds.clear();
    this.messages = [];
    this.messageStates.clear();
    this.activeMessageIds.clear();
    this.toolCallToMessage.clear();
    this.structuredMessageIds.clear();
    this.structuredOutputUpdateBatches.clear();
    this.pendingManualMessageId = null;
    this.sealedMessageIds.clear();
    this.thinkingOwners.clear();
    this.openChunk = null;
    this.childProcessors.clear();
    this.childToolCalls.clear();
    this.emitMessagesChange();
  }
  async process(e) {
    this.resetStreamState();
    if (this.recordingEnabled) {
      this.startRecording();
    }
    for await (let t of e) {
      this.processChunk(t);
    }
    this.finalizeStream();
    if (this.recording) {
      this.recording.result = this.getResult();
    }
    return this.getResult();
  }
  processChunk(e) {
    if (this.recording) {
      this.recording.chunks.push({
        chunk: e,
        timestamp: Date.now(),
        index: this.recording.chunks.length
      });
    }
    if (!this.routeToChild(e)) {
      for (let t of this.expandChunk(e)) {
        this.dispatchChunk(t);
      }
    }
  }
  dispatchChunk(e) {
    switch (e.type) {
      case `SUBAGENT_STARTED`:
        this.handleSubagentStartedEvent(e);
        break;
      case `SUBAGENT_FINISHED`:
        this.handleSubagentFinishedEvent(e);
        break;
      case `SUBAGENT_ERROR`:
        this.handleSubagentErrorEvent(e);
        break;
      case `TEXT_MESSAGE_START`:
        this.handleTextMessageStartEvent(e);
        break;
      case `TEXT_MESSAGE_CONTENT`:
        this.handleTextMessageContentEvent(e);
        break;
      case `TEXT_MESSAGE_END`:
        this.handleTextMessageEndEvent(e);
        break;
      case `TOOL_CALL_START`:
        this.handleToolCallStartEvent(e);
        break;
      case `TOOL_CALL_ARGS`:
        this.handleToolCallArgsEvent(e);
        break;
      case `TOOL_CALL_END`:
        this.handleToolCallEndEvent(e);
        break;
      case `RUN_FINISHED`:
        this.handleRunFinishedEvent(e);
        break;
      case `RUN_ERROR`:
        this.handleRunErrorEvent(e);
        break;
      case `MESSAGES_SNAPSHOT`:
        this.handleMessagesSnapshotEvent(e);
        break;
      case `CUSTOM`:
        this.handleCustomEvent(e);
        break;
      case `RUN_STARTED`:
        this.handleRunStartedEvent(e);
        break;
      case `REASONING_START`:
      case `REASONING_MESSAGE_END`:
      case `REASONING_END`:
        break;
      case `REASONING_MESSAGE_START`:
        {
          let t = e;
          let n = this.unscopedAssistant(t);
          let r = n.id ? this.getMessageState(n.id) : undefined;
          if (r) {
            r.currentThinkingStepId = null;
          }
          if (t.metadata == null) {
            break;
          }
          let {
            messageId: i
          } = this.ensureAssistantMessage(n.id ?? undefined, !n.create);
          this.mergeMessageMetadata(i, t.metadata);
          break;
        }
      case `REASONING_MESSAGE_CONTENT`:
        this.handleReasoningMessageContentEvent(e);
        break;
      case `REASONING_ENCRYPTED_VALUE`:
        this.handleReasoningEncryptedValueEvent(e);
        break;
      case `TOOL_CALL_RESULT`:
        this.handleToolCallResultEvent(e);
        break;
      case `ACTIVITY_SNAPSHOT`:
        this.handleActivitySnapshotEvent(e);
        break;
      case `ACTIVITY_DELTA`:
        this.handleActivityDeltaEvent(e);
    }
  }
  expandChunk(e) {
    let t = this.openChunk;
    let n = e.timestamp;
    switch (e.type) {
      case `TEXT_MESSAGE_CHUNK`:
        {
          let r = this.chunkStreamId(`TEXT_MESSAGE`, e.messageId, e.type);
          if (r === undefined) {
            return this.closeChunk();
          }
          let i = [];
          if (t?.family !== `TEXT_MESSAGE` || t.id !== r) {
            i.push(...this.closeChunk(), {
              type: F.TEXT_MESSAGE_START,
              messageId: r,
              role: e.role ?? `assistant`,
              ...(e.name === undefined ? {} : {
                name: e.name
              }),
              timestamp: n
            });
            this.openChunk = {
              family: `TEXT_MESSAGE`,
              id: r
            };
          }
          if (e.delta !== undefined || e.metadata !== undefined) {
            i.push({
              type: F.TEXT_MESSAGE_CONTENT,
              messageId: r,
              delta: e.delta ?? ``,
              metadata: e.metadata,
              timestamp: n
            });
          }
          return i;
        }
      case `TOOL_CALL_CHUNK`:
        {
          let r = this.chunkStreamId(`TOOL_CALL`, e.toolCallId, e.type);
          if (r === undefined) {
            return this.closeChunk();
          }
          let i = [];
          if (t?.family !== `TOOL_CALL` || t.id !== r) {
            if (e.toolCallName === undefined) {
              console.warn(`[StreamProcessor] Dropped TOOL_CALL_CHUNK ${r}: the first chunk of a tool call needs a toolCallName`);
              return this.closeChunk();
            }
            i.push(...this.closeChunk(), {
              type: F.TOOL_CALL_START,
              toolCallId: r,
              toolCallName: e.toolCallName,
              parentMessageId: e.parentMessageId,
              metadata: e.metadata,
              timestamp: n
            });
            this.openChunk = {
              family: `TOOL_CALL`,
              id: r
            };
          }
          if (e.delta !== undefined || e.metadata !== undefined) {
            i.push({
              type: F.TOOL_CALL_ARGS,
              toolCallId: r,
              delta: e.delta ?? ``,
              ...(e.metadata === undefined ? {} : {
                metadata: e.metadata
              }),
              timestamp: n
            });
          }
          return i;
        }
      case `REASONING_MESSAGE_CHUNK`:
        {
          let r = this.chunkStreamId(`REASONING_MESSAGE`, e.messageId, e.type);
          if (r === undefined) {
            return this.closeChunk();
          }
          let i = [];
          if (t?.family !== `REASONING_MESSAGE` || t.id !== r) {
            i.push(...this.closeChunk(), {
              type: F.REASONING_MESSAGE_START,
              messageId: r,
              role: `reasoning`,
              timestamp: n
            });
            this.openChunk = {
              family: `REASONING_MESSAGE`,
              id: r
            };
          }
          if (e.delta !== undefined || e.metadata !== undefined) {
            i.push({
              type: F.REASONING_MESSAGE_CONTENT,
              messageId: r,
              delta: e.delta ?? ``,
              ...(e.metadata === undefined ? {} : {
                metadata: e.metadata
              }),
              timestamp: n
            });
          }
          return i;
        }
      default:
        {
          let n = t && !ar.has(e.type) ? this.closeChunk() : [];
          if (or.has(e.type)) {
            this.closeChildChunkLanes();
          }
          return [...n, e];
        }
    }
  }
  closeChildChunkLanes() {
    for (let e of this.childProcessors.values()) {
      for (let t of e.closeChunk()) {
        e.dispatchChunk(t);
      }
      e.closeChildChunkLanes();
    }
  }
  childContinuing(e) {
    let t;
    if (e.type === `TEXT_MESSAGE_CHUNK` && e.messageId === undefined) {
      t = `TEXT_MESSAGE`;
    } else if (e.type === `REASONING_MESSAGE_CHUNK` && e.messageId === undefined) {
      t = `REASONING_MESSAGE`;
    } else if (e.type === `TOOL_CALL_CHUNK` && e.toolCallId === undefined) {
      t = `TOOL_CALL`;
    } else {
      return;
    }
    if (this.openChunkCount(t) === 1) {
      for (let [e, n] of this.childProcessors) {
        if (n.openChunkCount(t) === 1) {
          return e;
        }
      }
    }
  }
  openChunkCount(e) {
    let t = +(this.openChunk?.family === e);
    for (let n of this.childProcessors.values()) {
      t += n.openChunkCount(e);
    }
    return t;
  }
  chunkStreamId(e, t, n) {
    if (t !== undefined) {
      return t;
    }
    if (this.openChunk?.family === e) {
      return this.openChunk.id;
    }
    console.warn(`[StreamProcessor] Dropped ${n}: it has no id and continues nothing`);
  }
  closeChunk() {
    let e = this.openChunk;
    if (!e) {
      return [];
    }
    this.openChunk = null;
    let t = Date.now();
    switch (e.family) {
      case `TEXT_MESSAGE`:
        return [{
          type: F.TEXT_MESSAGE_END,
          messageId: e.id,
          timestamp: t
        }];
      case `TOOL_CALL`:
        return [{
          type: F.TOOL_CALL_END,
          toolCallId: e.id,
          timestamp: t
        }];
      case `REASONING_MESSAGE`:
        return [{
          type: F.REASONING_MESSAGE_END,
          messageId: e.id,
          timestamp: t
        }];
    }
  }
  createMessageState(e, t) {
    let n = {
      id: e,
      role: t,
      totalTextContent: ``,
      currentSegmentText: ``,
      lastEmittedText: ``,
      thinkingSteps: new Map(),
      thinkingStepSignatures: new Map(),
      thinkingStepOrder: [],
      currentThinkingStepId: null,
      toolCalls: new Map(),
      toolCallOrder: [],
      hasToolCallsSinceTextStart: false,
      isComplete: false
    };
    this.messageStates.set(e, n);
    return n;
  }
  getMessageState(e) {
    return this.messageStates.get(e);
  }
  getActiveAssistantMessageId() {
    let e = e => this.activeRuns.size === 0 || [...this.activeRuns].some(t => this.callMessageIds.get(t)?.has(e)) || this.pendingManualMessageId === e && !this.messageStates.get(e)?.isComplete && !this.isDone;
    let t = Array.from(this.activeMessageIds).reverse();
    for (let n of t) {
      if (this.sealedMessageIds.has(n)) {
        continue;
      }
      let t = this.messageStates.get(n);
      if (t && t.role === `assistant` && e(n)) {
        return n;
      }
    }
    for (let [t, n] of [...this.messageStates].reverse()) {
      if (!this.sealedMessageIds.has(t) && n.role === `assistant` && e(t)) {
        return t;
      }
    }
    return null;
  }
  runOfMessage(e) {
    for (let [t, n] of this.callMessageIds) {
      if (n.has(e)) {
        return t;
      }
    }
  }
  openMessageOfRun(e) {
    let t = this.callMessageIds.get(e);
    if (!t) {
      return null;
    }
    for (let e of [...t].reverse()) {
      if (!this.sealedMessageIds.has(e) && this.messageStates.get(e)?.role === `assistant`) {
        return e;
      }
    }
    return null;
  }
  unscopedAssistant(e) {
    let t = Qt(e);
    let n = this.activeRuns.size === 1 ? [...this.activeRuns][0] : undefined;
    let r = t ?? n;
    if (r !== undefined) {
      let e = this.openMessageOfRun(r);
      if (e) {
        return {
          id: e,
          create: false
        };
      }
      if (t !== undefined || this.activeRuns.has(r)) {
        return {
          id: null,
          create: true
        };
      }
    }
    let i = this.getActiveAssistantMessageId();
    if (i) {
      return {
        id: i,
        create: false
      };
    } else {
      return {
        id: null,
        create: true
      };
    }
  }
  rememberThinking(e, t, n) {
    let r = {
      messageId: e,
      stepId: t
    };
    this.thinkingOwners.set(t, r);
    if (n !== undefined && n !== t) {
      this.thinkingOwners.set(n, r);
    }
  }
  applyKnownSignature(e, t) {
    if (!e) {
      return false;
    }
    let n = this.thinkingOwners.get(e);
    if (!n) {
      return false;
    }
    let r = this.getMessageState(n.messageId);
    if (!r) {
      return false;
    }
    r.thinkingStepSignatures.set(n.stepId, t);
    let i = r.thinkingSteps.get(n.stepId) ?? ``;
    if (!r.thinkingSteps.has(n.stepId)) {
      r.thinkingSteps.set(n.stepId, i);
      r.thinkingStepOrder.push(n.stepId);
    }
    this.messages = hn(this.messages, n.messageId, n.stepId, i, t);
    this.emitMessagesChange();
    return true;
  }
  resumeAssistantState(e, t) {
    this.activeMessageIds.add(e);
    if (t.isComplete || this.isDone) {
      t.isComplete = false;
      this.isDone = false;
    }
  }
  ensureAssistantMessage(e, t = true) {
    if (e) {
      let t = this.pendingManualMessageId;
      if (t && t !== e && this.messageStates.get(t)?.isComplete === false && !this.messages.some(t => t.id === e)) {
        this.renameMessage(t, e);
        this.pendingManualMessageId = e;
      }
      let n = this.getMessageState(e);
      if (n) {
        this.resumeAssistantState(e, n);
        return {
          messageId: e,
          state: n
        };
      }
    }
    let n = t && e === undefined ? this.getActiveAssistantMessageId() : null;
    if (n) {
      let e = this.getMessageState(n);
      if (e) {
        this.resumeAssistantState(n, e);
        return {
          messageId: n,
          state: e
        };
      }
    }
    if (e) {
      let t = this.messages.find(t => t.id === e);
      if (t?.role === `activity`) {
        e = undefined;
      } else if (t) {
        let n = this.createMessageState(e, t.role);
        this.activeMessageIds.add(e);
        let r = t.parts.length > 0 ? t.parts[t.parts.length - 1] : null;
        if (r && r.type === `text`) {
          n.currentSegmentText = r.content;
          n.lastEmittedText = r.content;
          n.totalTextContent = r.content;
        }
        return {
          messageId: e,
          state: n
        };
      }
    }
    let r = e || z();
    let i = {
      id: r,
      role: `assistant`,
      parts: [],
      createdAt: new Date()
    };
    this.messages = [...this.messages, i];
    let a = this.createMessageState(r, `assistant`);
    this.activeMessageIds.add(r);
    if (!e) {
      this.pendingManualMessageId = r;
    }
    this.events.onStreamStart?.();
    this.emitMessagesChange();
    return {
      messageId: r,
      state: a
    };
  }
  mergeMessageMetadata(e, t) {
    let n = N({
      metadata: typeof t == `object` && t ? {
        ...t
      } : undefined
    })?.runId ?? (this.activeRuns.size === 1 ? [...this.activeRuns][0] : undefined);
    if (n !== undefined) {
      let t = this.callMessageIds.get(n) ?? new Set();
      t.add(e);
      this.callMessageIds.set(n, t);
    } else {
      this.unassignedCallMessageIds.add(e);
    }
    if (typeof t != `object` || !t || Array.isArray(t)) {
      return;
    }
    let r = this.messages.find(t => t.id === e);
    if (!r) {
      return;
    }
    let i = t;
    let a = N(i);
    let o = a != null && (`content` in a || `args` in a) ? {
      ...i,
      tanstack: Object.fromEntries(Object.entries(a).filter(([e]) => e !== `content` && e !== `args`))
    } : i;
    let s = M(r.metadata, o);
    let c = L(N(i)?.createdAt);
    let l = c !== undefined;
    this.messages = this.messages.map(t => t.id === e ? {
      ...t,
      ...(s === undefined ? {} : {
        metadata: s
      }),
      ...(l ? {
        createdAt: c
      } : {})
    } : t);
    this.emitMessagesChange();
  }
  findSubagentPart(e) {
    for (let t of this.messages) {
      for (let n of t.parts) {
        if (n.type === `subagent` && n.subagent.id === e) {
          return {
            message: t,
            part: n
          };
        }
      }
    }
  }
  childOwning(e) {
    let t = n => n.some(n => n.parts.some(n => n.type === `subagent` && (n.subagent.id === e || t(n.subagent.messages))));
    for (let n of this.messages) {
      for (let r of n.parts) {
        if (r.type === `subagent` && (r.subagent.id === e || t(r.subagent.messages))) {
          return r.subagent.id;
        }
      }
    }
  }
  childOwningToolCall(e) {
    let t = n => n.some(n => n.parts.some(n => n.type === `tool-call` && e(n) || n.type === `subagent` && t(n.subagent.messages)));
    for (let e of this.messages) {
      for (let n of e.parts) {
        if (n.type === `subagent` && t(n.subagent.messages)) {
          return n.subagent.id;
        }
      }
    }
  }
  childProcessor(t) {
    let n = this.findSubagentPart(t);
    if (!n) {
      return;
    }
    let r = n.part.subagent.messages;
    let i = this.childProcessors.get(t);
    if (i) {
      if (i.getMessages() !== r) {
        i.messages = r;
      }
      return i;
    }
    let a = new e({
      subagentRunId: t,
      initialMessages: r,
      events: {
        onToolCall: e => this.events.onToolCall?.(e),
        onApprovalRequest: e => this.events.onApprovalRequest?.(e),
        onCustomEvent: (e, t, n) => this.events.onCustomEvent?.(e, t, n)
      }
    });
    this.childProcessors.set(t, a);
    return a;
  }
  updateChild(e, t) {
    let n = this.childProcessor(e);
    if (!n) {
      return;
    }
    t(n);
    let r = n.getMessages();
    this.patchSubagent(e, e => {
      e.messages = r;
    });
  }
  handleSubagentStartedEvent(e) {
    if (e.type !== `SUBAGENT_STARTED`) {
      return;
    }
    if (this.findSubagentPart(e.subagentRunId)) {
      this.childProcessors.delete(e.subagentRunId);
      this.patchSubagent(e.subagentRunId, t => {
        t.status = `running`;
        delete t.interruptIds;
        delete t.error;
        if (e.metadata !== undefined) {
          t.metadata = e.metadata;
        }
      });
      return;
    }
    let {
      messageId: t
    } = this.ensureAssistantMessage();
    let n = {
      type: `subagent`,
      subagent: {
        id: e.subagentRunId,
        name: e.name,
        ...(e.description !== undefined && {
          description: e.description
        }),
        status: `running`,
        ...(e.parentSubagentRunId !== undefined && {
          parentSubagentRunId: e.parentSubagentRunId
        }),
        ...(e.parentToolCallId !== undefined && {
          parentToolCallId: e.parentToolCallId
        }),
        ...(e.metadata !== undefined && {
          metadata: e.metadata
        }),
        messages: []
      }
    };
    this.messages = this.messages.map(e => e.id === t ? {
      ...e,
      parts: [...e.parts, n]
    } : e);
    this.emitMessagesChange();
  }
  handleSubagentFinishedEvent(e) {
    if (e.type === `SUBAGENT_FINISHED`) {
      this.updateChild(e.subagentRunId, e => e.finalizeStream());
      this.patchSubagent(e.subagentRunId, t => {
        if (t.status !== `error`) {
          if (e.outcome?.type === `suspended`) {
            t.status = `suspended`;
            t.interruptIds = e.outcome.interruptIds ?? [];
          } else {
            t.status = `finished`;
          }
        }
      });
    }
  }
  handleSubagentErrorEvent(e) {
    if (e.type === `SUBAGENT_ERROR`) {
      this.updateChild(e.subagentRunId, e => e.finalizeStream());
      this.patchSubagent(e.subagentRunId, t => {
        t.status = `error`;
        t.error = {
          message: e.message,
          ...(e.code !== undefined && {
            code: e.code
          })
        };
      });
    }
  }
  patchSubagent(e, t) {
    this.messages = this.messages.map(n => {
      let r = n.parts.findIndex(t => t.type === `subagent` && t.subagent.id === e);
      if (r === -1) {
        return n;
      }
      let i = n.parts[r];
      if (!i || i.type !== `subagent`) {
        return n;
      }
      let a = {
        type: `subagent`,
        subagent: {
          ...i.subagent
        }
      };
      t(a.subagent);
      let o = [...n.parts];
      o[r] = a;
      return {
        ...n,
        parts: o
      };
    });
    this.emitMessagesChange();
  }
  routeToChild(e) {
    let t;
    if (e.type === `SUBAGENT_STARTED`) {
      t = e.parentSubagentRunId;
    } else if (e.type === `SUBAGENT_FINISHED` || e.type === `SUBAGENT_ERROR`) {
      if (this.findSubagentPart(e.subagentRunId)) {
        return false;
      }
      t = e.subagentRunId;
    } else {
      t = `subagentRunId` in e && e.subagentRunId ? e.subagentRunId : `toolCallId` in e && typeof e.toolCallId == `string` ? this.childToolCalls.get(e.toolCallId) : this.childContinuing(e);
    }
    if (t === undefined) {
      return false;
    }
    let n = this.childOwning(t);
    if (n === undefined) {
      return t !== this.subagentRunId && (console.warn(`[StreamProcessor] Dropped a chunk for unknown subagent ${t}`), true);
    } else {
      if (this.findSubagentPart(n)?.part.subagent.status !== `error`) {
        if ((e.type === `TOOL_CALL_START` || e.type === `TOOL_CALL_CHUNK`) && e.toolCallId !== undefined) {
          this.childToolCalls.set(e.toolCallId, n);
        }
        this.updateChild(n, t => t.processChunk(e));
      }
      return true;
    }
  }
  renameMessage(e, t) {
    this.messages = this.messages.map(n => n.id === e ? {
      ...n,
      id: t
    } : n);
    let n = this.messageStates.get(e);
    if (n) {
      n.id = t;
      this.messageStates.delete(e);
      this.messageStates.set(t, n);
    }
    this.activeMessageIds.delete(e);
    this.activeMessageIds.add(t);
    for (let [n, r] of this.toolCallToMessage) {
      if (r === e) {
        this.toolCallToMessage.set(n, t);
      }
    }
    if (this.structuredMessageIds.delete(e)) {
      this.structuredMessageIds.add(t);
    }
    let r = this.structuredOutputUpdateBatches.get(e);
    if (r) {
      this.structuredOutputUpdateBatches.delete(e);
      this.structuredOutputUpdateBatches.set(t, r);
    }
    for (let n of this.callMessageIds.values()) {
      if (n.delete(e)) {
        n.add(t);
      }
    }
    if (this.unassignedCallMessageIds.delete(e)) {
      this.unassignedCallMessageIds.add(t);
    }
    if (this.sealedMessageIds.delete(e)) {
      this.sealedMessageIds.add(t);
    }
    for (let [n, r] of this.thinkingOwners) {
      if (r.messageId === e) {
        this.thinkingOwners.set(n, {
          messageId: t,
          stepId: r.stepId
        });
      }
    }
  }
  handleTextMessageStartEvent(e) {
    let {
      messageId: t,
      role: n
    } = e;
    if (this.messages.some(e => e.id === t && e.role === `activity`)) {
      console.warn(`TEXT_MESSAGE_START: Dropped text for '${t}', the id of an activity message`);
      return;
    }
    let r = n === `user` || n === `system` ? n : `assistant`;
    let i = this.pendingManualMessageId;
    let a = i ? this.runOfMessage(i) : undefined;
    let o = this.runOfMessage(t);
    if (i && (a === undefined || o === undefined || a === o)) {
      this.pendingManualMessageId = null;
      if (i !== t) {
        this.renameMessage(i, t);
      }
      let n = this.messageStates.get(t);
      if (n) {
        if (n.hasToolCallsSinceTextStart) {
          if (n.currentSegmentText !== n.lastEmittedText) {
            this.emitTextUpdateForMessage(t);
          }
          n.currentSegmentText = ``;
          n.lastEmittedText = ``;
          n.hasToolCallsSinceTextStart = false;
        }
      } else {
        n = this.createMessageState(t, r);
        this.activeMessageIds.add(t);
      }
      this.applySenderName(t, e.name);
      this.mergeMessageMetadata(t, e.metadata);
      this.emitMessagesChange();
      return;
    }
    if (this.messages.find(e => e.id === t)) {
      this.activeMessageIds.add(t);
      let n = this.messageStates.get(t);
      if (n) {
        n.hasToolCallsSinceTextStart &&= (n.currentSegmentText !== n.lastEmittedText && this.emitTextUpdateForMessage(t), n.currentSegmentText = ``, n.lastEmittedText = ``, false);
      } else {
        this.createMessageState(t, r);
      }
      this.applySenderName(t, e.name);
      this.mergeMessageMetadata(t, e.metadata);
      return;
    }
    let s = {
      id: t,
      role: r,
      parts: [],
      createdAt: new Date()
    };
    this.messages = [...this.messages, s];
    this.createMessageState(t, r);
    this.activeMessageIds.add(t);
    this.applySenderName(t, e.name);
    this.mergeMessageMetadata(t, e.metadata);
    this.events.onStreamStart?.();
    this.emitMessagesChange();
  }
  applySenderName(e, t) {
    if (t !== undefined) {
      this.messages = this.messages.map(n => n.id === e ? {
        ...n,
        name: t
      } : n);
    }
  }
  handleTextMessageEndEvent(e) {
    let {
      messageId: t
    } = e;
    this.mergeMessageMetadata(t, e.metadata);
    let n = this.getMessageState(t);
    if (n) {
      if (!n.isComplete) {
        if (n.currentSegmentText !== n.lastEmittedText) {
          this.emitTextUpdateForMessage(t);
        }
      }
    }
  }
  handleMessagesSnapshotEvent(e) {
    this.resetStreamState();
    let t = this.messages;
    let n = new Map(t.map(e => [e.id, e]));
    let {
      top: r,
      groups: i
    } = dt(e.messages);
    let a = this.mergeReasoningFanOut(r.map(Bt));
    let o = this.reconcileSnapshotToolCalls(a, t).map(e => {
      if (e.metadata != null) {
        return e;
      }
      let t = n.get(e.id);
      if (t?.metadata == null) {
        return e;
      } else {
        return {
          ...e,
          metadata: t.metadata
        };
      }
    });
    this.messages = this.mergeOmittedActivity(t, this.attachSnapshotSubagents(o, r, i, t));
    this.emitMessagesChange();
  }
  mergeOmittedActivity(e, t) {
    let n = new Set(t.map(e => e.id));
    let r = e.filter(e => e.role === `activity` && !n.has(e.id));
    if (r.length === 0) {
      return t;
    }
    let i = [...t];
    for (let t of r) {
      let n = e.findIndex(e => e.id === t.id);
      i.splice(Math.min(Math.max(n, 0), i.length), 0, t);
    }
    return i;
  }
  attachSnapshotSubagents(t, n, r, i) {
    let a = [];
    let o = new Map();
    for (let t of r) {
      let r = new e({
        subagentRunId: t.id
      });
      r.processChunk({
        type: F.MESSAGES_SNAPSHOT,
        messages: t.messages,
        timestamp: Date.now()
      });
      o.set(t.id, r);
      let {
        placeholder: i,
        ...s
      } = t.info;
      a.push({
        hostId: n.slice(0, t.hostIndex + 1).findLast(e => e.role === `assistant`)?.id,
        part: {
          type: `subagent`,
          subagent: {
            ...s,
            id: t.id,
            messages: r.getMessages()
          }
        },
        carried: false
      });
    }
    let s = new Set(r.map(e => e.id));
    for (let e of i) {
      for (let t of e.parts) {
        if (t.type !== `subagent` || s.has(t.subagent.id)) {
          continue;
        }
        a.push({
          hostId: e.id,
          ...(t.subagent.parentToolCallId !== undefined && {
            toolCallId: t.subagent.parentToolCallId
          }),
          part: t,
          carried: true
        });
        let n = this.childProcessors.get(t.subagent.id);
        if (n) {
          o.set(t.subagent.id, n);
        }
      }
    }
    this.childProcessors.clear();
    for (let [e, t] of o) {
      this.childProcessors.set(e, t);
    }
    let c = t;
    for (let e of a) {
      let t = c.findIndex(t => t.id === e.hostId);
      if (t === -1 && e.toolCallId !== undefined) {
        t = c.findIndex(t => t.parts.some(t => t.type === `tool-call` && t.id === e.toolCallId));
      }
      if (t === -1 && !e.carried) {
        t = c.findLastIndex(e => e.role === `assistant`);
      }
      if (t === -1) {
        if (!e.carried) {
          c = [...c, {
            id: z(),
            role: `assistant`,
            parts: [e.part]
          }];
        }
      } else {
        c = c.map((n, r) => r !== t || n.parts.some(t => t.type === `subagent` && t.subagent.id === e.part.subagent.id) ? n : {
          ...n,
          parts: [...n.parts, e.part]
        });
      }
    }
    return c;
  }
  mergeReasoningFanOut(e) {
    let t = [];
    let n = [];
    let r = e => e.parts.filter(e => e.type === `thinking`);
    let i = e => e.role === `assistant` && e.parts.length > 0 && e.parts.every(e => e.type === `thinking`);
    let a = e => e.role === `assistant` && e.parts.some(e => e.type === `tool-result`) && e.parts.every(e => e.type === `tool-result` || e.type === `ui-resource`);
    let o = () => {
      t.push(...n);
      n = [];
    };
    for (let s of e) {
      if (i(s)) {
        n.push(s);
        continue;
      }
      let e = s;
      if (s.role === `assistant` && n.length > 0 && !a(s)) {
        e = {
          ...s,
          parts: [...n.flatMap(r), ...s.parts]
        };
        n = [];
      } else {
        o();
      }
      let c = t.length - 1;
      while (c >= 0) {
        let e = t[c];
        if (!e || !a(e)) {
          break;
        }
        c--;
      }
      let l = t[c];
      if (l?.role === `assistant` && e.role === `assistant` && Ye(e.id, l.id)) {
        let n = t.slice(c).flatMap(e => e.parts);
        t.splice(c, t.length - c, {
          ...l,
          parts: [...n, ...e.parts]
        });
      } else {
        t.push(e);
      }
    }
    o();
    return t;
  }
  reconcileSnapshotToolCalls(e, t) {
    let n = new Map();
    let r = new Map();
    for (let e of t) {
      for (let t of e.parts) {
        if (t.type === `tool-call`) {
          n.set(t.id, t);
        } else if (t.type === `tool-result`) {
          r.set(t.toolCallId, t);
        }
      }
    }
    let i = new Set();
    for (let t of e) {
      for (let e of t.parts) {
        if (e.type === `tool-call`) {
          i.add(e.id);
        }
      }
    }
    let a = [];
    for (let t of e) {
      let e = false;
      let o = t.parts.map(t => {
        if (t.type !== `tool-result` || t.metadata != null) {
          return t;
        }
        let n = r.get(t.toolCallId);
        if (n?.metadata == null) {
          return t;
        }
        let i = t.state === `complete` && t.outcome === undefined ? sn(n.metadata) : n.metadata;
        if (i == null) {
          return t;
        } else {
          e = true;
          return {
            ...t,
            metadata: i
          };
        }
      });
      let s = e ? {
        ...t,
        parts: o
      } : t;
      let c = o.filter(e => e.type === `tool-result`);
      let l = t.role === `assistant` && c.length === 1 && o.every(e => e.type === `tool-result` || e.type === `ui-resource`) ? c[0] : undefined;
      if (!l) {
        a.push(s);
        continue;
      }
      let u = a.findLast(e => e.parts.some(e => e.type === `tool-call` && e.id === l.toolCallId)) ?? a.findLast(e => e.role === `assistant` && (e.parts.length !== 1 || e.parts[0]?.type !== `tool-result`));
      if (!u) {
        if (!i.has(l.toolCallId)) {
          console.warn(`[StreamProcessor] MESSAGES_SNAPSHOT contains a tool-result for "${l.toolCallId}" but no matching tool-call exists in the snapshot, and there is no assistant message to anchor into; addToolResult("${l.toolCallId}") will not be able to locate this call`);
        }
        a.push(s);
        continue;
      }
      let d = [...u.parts];
      if (!i.has(l.toolCallId) && !d.some(e => e.type === `tool-call` && e.id === l.toolCallId)) {
        let e = n.get(l.toolCallId);
        if (e) {
          d.push({
            ...e
          });
          i.add(e.id);
        } else {
          console.warn(`[StreamProcessor] MESSAGES_SNAPSHOT contains a tool-result for "${l.toolCallId}" but no matching tool-call exists in the snapshot or the pre-snapshot state; addToolResult("${l.toolCallId}") will not be able to locate this call`);
        }
      }
      d.push(...o);
      u.parts = d;
    }
    return this.enrichSnapshotToolCallsFromResults(a, n);
  }
  enrichSnapshotToolCallsFromResults(e, t) {
    let n = new Map();
    for (let t of e) {
      for (let e of t.parts) {
        if (e.type === `tool-result`) {
          n.set(e.toolCallId, e);
        }
      }
    }
    return e.map(e => {
      let r = e.parts.map(e => {
        if (e.type !== `tool-call`) {
          return e;
        }
        let r = t.get(e.id);
        let i = n.get(e.id);
        let a = e;
        if (!!r && (r.output !== undefined || r.state === `complete` || r.state === `error`) && (e.output === undefined || e.state === `input-complete` || e.state === `input-streaming` || e.state === `awaiting-input`)) {
          a = {
            ...e,
            ...(r.output === undefined ? {} : {
              output: r.output
            }),
            state: r.state,
            ...(r.approval === undefined ? {} : {
              approval: r.approval
            }),
            ...(r.metadata === undefined ? {} : {
              metadata: r.metadata
            })
          };
        }
        if (i && a.output === undefined) {
          let e;
          if (Array.isArray(i.content)) {
            e = i.content;
          } else {
            try {
              e = JSON.parse(i.content);
            } catch {
              e = i.content;
            }
          }
          let t = i.state === `error` ? $e(e) : undefined;
          a = {
            ...a,
            output: t ? {
              error: t
            } : e,
            state: i.state === `error` ? `error` : `complete`
          };
        }
        return a;
      });
      if (r.some((t, n) => t !== e.parts[n])) {
        return {
          ...e,
          parts: r
        };
      } else {
        return e;
      }
    });
  }
  handleTextMessageContentEvent(e) {
    if (this.messages.some(t => t.id === e.messageId && t.role === `activity`)) {
      console.warn(`TEXT_MESSAGE_CONTENT: Dropped text for '${e.messageId}', the id of an activity message`);
      return;
    }
    let {
      messageId: t,
      state: n
    } = this.ensureAssistantMessage(e.messageId);
    this.mergeMessageMetadata(t, e.metadata);
    if (this.structuredMessageIds.has(t)) {
      let r = e.delta || ``;
      if (r !== ``) {
        this.messages = fn(this.messages, t, r);
        n.totalTextContent += r;
        this.queueStructuredOutputUpdate(t, r);
        this.emitMessagesChange();
      }
      return;
    }
    let r = n.currentSegmentText;
    if (n.hasToolCallsSinceTextStart && r.length > 0 && this.isNewTextSegment(e, r)) {
      if (r !== n.lastEmittedText) {
        this.emitTextUpdateForMessage(t);
      }
      n.currentSegmentText = ``;
      n.lastEmittedText = ``;
      n.hasToolCallsSinceTextStart = false;
    }
    n.hasToolCallsSinceTextStart = false;
    let i = n.currentSegmentText;
    let a = e.delta || ``;
    let o = a === `` ? i : i + a;
    let s = o.slice(i.length);
    n.currentSegmentText = o;
    n.totalTextContent += s;
    let c = e.delta || ``;
    if (this.chunkStrategy.shouldEmit(c, n.currentSegmentText) && n.currentSegmentText !== n.lastEmittedText) {
      this.emitTextUpdateForMessage(t);
    }
  }
  handleToolCallStartEvent(e) {
    let t = this.pendingManualMessageId;
    let n = e.parentMessageId;
    if (t && n && n !== t) {
      let e = this.messages.find(e => e.id === n);
      let r = this.messages.find(e => e.id === t);
      let i = this.runOfMessage(t);
      let a = e ? this.runOfMessage(e.id) : undefined;
      if (e) {
        if ((i === undefined || a === undefined || i === a) && e.role === `assistant` && r) {
          this.pendingManualMessageId = null;
          this.messages = this.messages.filter(e => e.id !== t).map(e => e.id === n ? {
            ...e,
            parts: [...e.parts, ...r.parts]
          } : e);
          this.renameMessage(t, n);
        }
      } else {
        this.pendingManualMessageId = null;
        this.renameMessage(t, n);
      }
    }
    let r = e.parentMessageId ?? this.getActiveAssistantMessageId();
    let {
      messageId: i,
      state: a
    } = this.ensureAssistantMessage(r ?? undefined, e.parentMessageId === undefined);
    let o = N(e);
    this.mergeMessageMetadata(i, o === undefined ? undefined : {
      tanstack: o
    });
    a.hasToolCallsSinceTextStart = true;
    let s = e.toolCallId;
    if (!a.toolCalls.get(s)) {
      let t = `awaiting-input`;
      let n = e.toolCallName;
      let r = e.metadata;
      let o = {
        id: e.toolCallId,
        name: n,
        arguments: ``,
        state: t,
        parsedArguments: undefined,
        index: a.toolCalls.size,
        ...(r !== undefined && {
          metadata: r
        })
      };
      a.toolCalls.set(s, o);
      a.toolCallOrder.push(s);
      this.runToolCallIds.push(s);
      this.toolCallToMessage.set(s, i);
      this.messages = on(this.messages, i, {
        id: e.toolCallId,
        name: n,
        arguments: ``,
        state: t,
        ...(r !== undefined && {
          metadata: r
        })
      });
      this.emitMessagesChange();
      this.events.onToolCallStateChange?.(i, e.toolCallId, t, ``);
    }
  }
  handleToolCallArgsEvent(e) {
    let t = e.toolCallId;
    let n = this.toolCallToMessage.get(t);
    if (!n) {
      return;
    }
    let r = this.getMessageState(n);
    if (!r) {
      return;
    }
    let i = r.toolCalls.get(t);
    if (!i) {
      return;
    }
    let a = i.state === `awaiting-input`;
    if (e.metadata !== undefined) {
      i.metadata = M(i.metadata, e.metadata);
    }
    i.arguments += e.delta || ``;
    if (a && e.delta) {
      i.state = `input-streaming`;
    }
    i.parsedArguments = this.jsonParser.parse(i.arguments);
    this.messages = on(this.messages, n, {
      id: i.id,
      name: i.name,
      arguments: i.arguments,
      state: i.state,
      ...(i.metadata !== undefined && {
        metadata: i.metadata
      })
    });
    this.emitMessagesChange();
    this.events.onToolCallStateChange?.(n, i.id, i.state, i.arguments);
  }
  handleToolCallEndEvent(e) {
    let t = this.toolCallToMessage.get(e.toolCallId);
    if (!t) {
      return;
    }
    let n = this.getMessageState(t);
    if (!n) {
      return;
    }
    let r = n.toolCalls.get(e.toolCallId);
    if (r && r.state !== `input-complete`) {
      r.arguments = rn(r.arguments, e).args;
      let i = n.toolCallOrder.indexOf(e.toolCallId);
      this.completeToolCall(t, i, r);
    }
  }
  handleToolCallResultEvent(e) {
    let t = this.toolCallToMessage.get(e.toolCallId) ?? this.messages.find(t => t.parts.some(t => t.type === `tool-call` && t.id === e.toolCallId))?.id;
    if (!t) {
      return;
    }
    let n = e;
    let r = N(e)?.toolResultOutcome;
    let i = Ze(r) ? r : undefined;
    let a = n.state === `output-error` || N(e)?.state === `output-error` || i !== undefined;
    let o;
    try {
      o = typeof e.content == `string` ? JSON.parse(e.content) : e.content;
    } catch {
      o = e.content;
    }
    this.messages = un(this.messages, e.toolCallId, o, a ? `error` : undefined);
    let s = a ? `error` : `complete`;
    this.messages = cn(this.messages, t, e.toolCallId, j(o) ? o : Ut(e.content), s, s === `error` ? $e(o) : undefined, i, e.metadata);
    this.emitMessagesChange();
  }
  handleRunStartedEvent(e) {
    if (this.activeRuns.size === 0) {
      this.runToolCallIds = [];
      this.toolCallsSentToClient.clear();
      this.handOverAtStreamEnd = false;
      this.streamEndEmitted = false;
    }
    this.activeRuns.add(e.runId);
  }
  handleRunFinishedEvent(e) {
    let t = e;
    let n = N(e);
    let r = e.model ?? n?.model;
    let i = e.responseId ?? n?.responseId;
    let a = this.callMessageIds.get(e.runId) ?? (this.activeRuns.has(e.runId) ? new Set() : new Set(this.unassignedCallMessageIds));
    for (let t of a) {
      this.mergeMessageMetadata(t, P(e, {
        ...(r === undefined ? {} : {
          model: r
        }),
        ...(i === undefined ? {} : {
          responseId: i
        })
      }).metadata);
    }
    if (this.pendingManualMessageId && a.has(this.pendingManualMessageId)) {
      this.pendingManualMessageId = null;
    }
    this.callMessageIds.delete(e.runId);
    for (let e of a) {
      this.unassignedCallMessageIds.delete(e);
    }
    this.finishReason = t.finishReason === undefined ? N(e)?.finishReason ?? null : t.finishReason;
    this.activeRuns.delete(e.runId);
    if (e.outcome?.type === `interrupt`) {
      this.handleInterrupts(e.outcome.interrupts);
    }
    if (this.activeRuns.size === 0) {
      this.completeAllToolCalls();
      if (this.finishReason === `tool_calls` && e.outcome?.type !== `interrupt` && N(e)?.loopStopped !== true) {
        for (let e of a) {
          this.sealedMessageIds.add(e);
        }
        this.handOverAtStreamEnd = this.subagentRunId === undefined;
        return;
      }
      if (!e.outcome || e.outcome.type === `success`) {
        this.handlePendingToolCalls(e.outcome?.pendingToolCallIds);
      }
      this.isDone = true;
      this.finalizeStream();
    }
  }
  handlePendingToolCalls(e) {
    let t = e?.length ? e.filter(e => this.runToolCallIds.includes(e)) : this.runToolCallIds;
    let n = this.messages.flatMap(e => e.parts ?? []);
    for (let e of t) {
      if (this.toolCallsSentToClient.has(e)) {
        continue;
      }
      let t = n.find(t => t.type === `tool-call` && t.id === e);
      if (!t || Je(t) || t.output !== undefined || n.some(t => t.type === `tool-result` && t.toolCallId === e) || this.isToolCallPartTerminal(e) || this.isToolCallPartAwaitingUserAction(e) || this.finishReason === `length`) {
        continue;
      }
      let r = t.input ?? nn(t.arguments);
      if (r === undefined) {
        console.warn(`[StreamProcessor] Did not run tool call ${e}: the arguments of ${t.name} are not complete JSON`);
      } else {
        this.toolCallsSentToClient.add(e);
        this.events.onToolCall?.({
          toolCallId: e,
          toolName: t.name,
          input: r
        });
      }
    }
  }
  handleInterrupts(e, t = true) {
    let n = sr(e);
    for (let r of e) {
      let e = r.metadata && typeof r.metadata == `object` ? r.metadata : {};
      let i = typeof e.kind == `string` ? e.kind : undefined;
      let a = r.toolCallId;
      if (!a) {
        continue;
      }
      let o = r.subagentRunId === undefined ? this.childOwningToolCall(e => e.id === a) : this.childOwning(r.subagentRunId);
      if (o !== undefined) {
        this.updateChild(o, e => e.handleInterrupts([r], false));
      }
      let s = typeof e.toolName == `string` ? e.toolName : this.findToolCallName(a);
      let c = Object.hasOwn(e, `input`) ? e.input : {};
      if (i === `approval`) {
        if (o !== undefined) {
          if (t) {
            this.events.onApprovalRequest?.({
              toolCallId: a,
              toolName: s,
              input: c,
              approvalId: r.id
            });
          }
          continue;
        }
        let e = this.getActiveAssistantMessageId() ?? this.toolCallToMessage.get(a) ?? this.messages.find(e => e.role === `assistant` && e.parts.some(e => e.type === `tool-call` && e.id === a))?.id;
        if (e) {
          this.messages = ln(this.messages, e, a, r.id);
          this.emitMessagesChange();
        }
        if (!t) {
          continue;
        }
        this.events.onApprovalRequest?.({
          toolCallId: a,
          toolName: s,
          input: c,
          approvalId: r.id
        });
      } else if (i === `client_tool`) {
        if (n || !t) {
          continue;
        }
        this.toolCallsSentToClient.add(a);
        this.events.onToolCall?.({
          toolCallId: a,
          toolName: s,
          input: c
        });
      }
    }
  }
  findToolCallName(e) {
    for (let t of this.messageStates.values()) {
      let n = t.toolCalls.get(e);
      if (n) {
        return n.name;
      }
    }
    return ``;
  }
  handleRunErrorEvent(e) {
    this.hasError = true;
    let t = Qt(e) ?? (this.activeRuns.size === 1 ? [...this.activeRuns][0] : undefined);
    let n = t === undefined ? this.unassignedCallMessageIds : this.callMessageIds.get(t) ?? this.unassignedCallMessageIds;
    if (t) {
      this.activeRuns.delete(t);
    } else {
      this.activeRuns.clear();
    }
    let r = t !== undefined && this.callMessageIds.has(t) && n.size === 0 ? undefined : this.ensureAssistantMessage([...n].at(-1) ?? z(), false).messageId;
    let i = new Set(n);
    if (r !== undefined) {
      i.add(r);
    }
    for (let t of i) {
      this.mergeMessageMetadata(t, P(e, {
        stopReason: N(e)?.stopReason ?? `error`
      }).metadata);
    }
    if (this.pendingManualMessageId && i.has(this.pendingManualMessageId)) {
      this.pendingManualMessageId = null;
    }
    if (t !== undefined) {
      this.callMessageIds.delete(t);
    }
    for (let e of i) {
      this.unassignedCallMessageIds.delete(e);
    }
    let a = e.message || `An error occurred`;
    if (!e.message) {
      console.error(`[StreamProcessor] RUN_ERROR with no message; original chunk:`, e);
    }
    if (r !== undefined && this.structuredMessageIds.has(r)) {
      this.flushStructuredOutputUpdate(r);
      this.messages = mn(this.messages, r, a);
      this.structuredMessageIds.delete(r);
      this.emitStructuredOutputChange(r, `error`);
      this.emitMessagesChange();
    }
    this.events.onError?.(Xt(e));
  }
  handleActivitySnapshotEvent(e) {
    this.messages = nr(this.messages, e);
    this.emitMessagesChange();
  }
  handleActivityDeltaEvent(e) {
    this.messages = rr(this.messages, e);
    this.emitMessagesChange();
  }
  handleReasoningMessageContentEvent(e) {
    let t = this.unscopedAssistant(e);
    let {
      messageId: n,
      state: r
    } = this.ensureAssistantMessage(t.id ?? undefined, !t.create);
    this.mergeMessageMetadata(n, e.metadata);
    let i = e.delta || ``;
    let a = r.currentThinkingStepId ?? e.messageId;
    if (!r.thinkingSteps.has(a)) {
      r.thinkingSteps.set(a, ``);
      r.thinkingStepOrder.push(a);
      r.currentThinkingStepId = a;
    }
    this.rememberThinking(n, a, e.messageId);
    let o = (r.thinkingSteps.get(a) ?? ``) + i;
    r.thinkingSteps.set(a, o);
    this.messages = hn(this.messages, n, a, o, r.thinkingStepSignatures.get(a));
    this.emitMessagesChange();
    this.events.onThinkingUpdate?.(n, a, o);
  }
  handleReasoningEncryptedValueEvent(e) {
    let t = e.encryptedValue;
    if (typeof t != `string` || t === ``) {
      return;
    }
    if (e.subtype === `tool-call`) {
      this.attachToolCallSignature(e.entityId, t);
      return;
    }
    if (this.applyKnownSignature(e.entityId, t)) {
      return;
    }
    let n = this.unscopedAssistant(e);
    let {
      messageId: r,
      state: i
    } = this.ensureAssistantMessage(n.id ?? undefined, !n.create);
    let a = i.currentThinkingStepId ?? e.entityId;
    this.rememberThinking(r, a, e.entityId);
    this.mergeMessageMetadata(r, e.metadata);
    i.thinkingStepSignatures.set(a, t);
    let o = i.thinkingSteps.get(a) ?? ``;
    if (!i.thinkingSteps.has(a)) {
      i.thinkingSteps.set(a, o);
      i.thinkingStepOrder.push(a);
    }
    this.messages = hn(this.messages, r, a, o, t);
    this.emitMessagesChange();
  }
  attachToolCallSignature(e, t) {
    this.messages = this.messages.map(n => {
      let r = false;
      let i = n.parts.map(n => n.type !== `tool-call` || n.id !== e ? n : (r = true, {
        ...n,
        metadata: {
          ...(n.metadata != null && typeof n.metadata == `object` ? n.metadata : {}),
          thoughtSignature: t
        }
      }));
      if (r) {
        return {
          ...n,
          parts: i
        };
      } else {
        return n;
      }
    });
    for (let n of this.messageStates.values()) {
      let r = n.toolCalls.get(e);
      if (r) {
        r.metadata = {
          ...(r.metadata ?? {}),
          thoughtSignature: t
        };
      }
    }
    this.emitMessagesChange();
  }
  handleCustomEvent(e) {
    let t = this.getActiveAssistantMessageId();
    if (e.name === `structured-output.start` && e.value) {
      let n = e.value;
      let {
        messageId: r
      } = this.ensureAssistantMessage(n.messageId && this.getMessageState(n.messageId) ? n.messageId : t ?? n.messageId);
      if (r) {
        this.structuredMessageIds.add(r);
        this.structuredOutputUpdateBatches.delete(r);
        this.events.onStructuredOutputChange?.({
          phase: `start`,
          messageId: r,
          status: `streaming`,
          raw: ``
        });
      }
    } else {
      if (e.name === `structured-output.complete` && e.value) {
        let n = e.value;
        let {
          messageId: r
        } = this.ensureAssistantMessage(n.messageId && this.getMessageState(n.messageId) ? n.messageId : t ?? n.messageId);
        if (r) {
          this.flushStructuredOutputUpdate(r);
          this.messages = pn(this.messages, r, n.object, n.raw ?? ``, n.reasoning);
          this.structuredMessageIds.delete(r);
          this.emitStructuredOutputChange(r, `complete`);
          this.emitMessagesChange();
        }
      }
      if (e.name === `ui-resource` && e.value) {
        let n = e.value;
        let r = this.toolCallToMessage.get(n.toolCallId) ?? t;
        if (r) {
          let e = {
            type: `ui-resource`,
            resource: n.resource,
            toolCallId: n.toolCallId,
            toolName: n.toolName,
            ...(n.serverId !== undefined && {
              serverId: n.serverId
            }),
            ...(n.meta !== undefined && {
              meta: n.meta
            })
          };
          this.messages = this.messages.map(t => t.id === r ? {
            ...t,
            parts: [...t.parts, e]
          } : t);
          this.emitMessagesChange();
        } else {
          console.warn(`[mcp-apps] dropped ui-resource: no target message for toolCallId "${n.toolCallId}" (toolName "${n.toolName}")`);
        }
      } else if (this.events.onCustomEvent) {
        let t = e.value && typeof e.value == `object` ? e.value.toolCallId : undefined;
        this.events.onCustomEvent(e.name, e.value, {
          toolCallId: t
        });
      }
    }
  }
  isNewTextSegment(e, t) {
    return true;
  }
  completeAllToolCalls() {
    for (let e of this.activeMessageIds) {
      this.completeAllToolCallsForMessage(e);
    }
  }
  completeAllToolCallsForMessage(e) {
    let t = this.getMessageState(e);
    if (t) {
      t.toolCalls.forEach((n, r) => {
        if (n.state !== `input-complete`) {
          let i = t.toolCallOrder.indexOf(r);
          this.completeToolCall(e, i, n);
        }
      });
    }
  }
  completeToolCall(e, t, n) {
    n.state = `input-complete`;
    let r = false;
    try {
      n.parsedArguments = JSON.parse(n.arguments);
      r = true;
    } catch {
      n.parsedArguments = undefined;
    }
    if (!this.isToolCallPartTerminal(n.id) && !this.isToolCallPartAwaitingUserAction(n.id)) {
      this.messages = on(this.messages, e, {
        id: n.id,
        name: n.name,
        arguments: n.arguments,
        state: `input-complete`,
        ...(r && {
          input: n.parsedArguments
        }),
        ...(n.metadata !== undefined && {
          metadata: n.metadata
        })
      });
      this.emitMessagesChange();
      this.events.onToolCallStateChange?.(e, n.id, `input-complete`, n.arguments);
    }
  }
  isToolCallPartAwaitingUserAction(e) {
    return this.messages.some(t => t.parts?.some(t => t.type === `tool-call` && t.id === e && (t.state === `approval-requested` || t.state === `approval-responded`)));
  }
  isToolCallPartTerminal(e) {
    return this.messages.some(t => t.parts?.some(t => t.type === `tool-call` && t.id === e && (t.state === `error` || t.state === `complete`)));
  }
  emitTextUpdateForMessage(e) {
    let t = this.getMessageState(e);
    if (t) {
      t.lastEmittedText = t.currentSegmentText;
      this.messages = an(this.messages, e, t.currentSegmentText);
      this.emitMessagesChange();
      this.events.onTextUpdate?.(e, t.currentSegmentText);
    }
  }
  queueStructuredOutputUpdate(e, t) {
    let n = this.structuredOutputUpdateBatches.get(e);
    let r = {
      delta: `${n?.delta ?? ``}${t}`,
      chunkCount: (n?.chunkCount ?? 0) + 1
    };
    this.structuredOutputUpdateBatches.set(e, r);
    if (r.chunkCount >= ir) {
      this.flushStructuredOutputUpdate(e);
    }
  }
  flushStructuredOutputUpdate(e) {
    let t = this.structuredOutputUpdateBatches.get(e);
    if (t && t.chunkCount !== 0) {
      this.structuredOutputUpdateBatches.delete(e);
      this.emitStructuredOutputChange(e, `update`, t.delta);
    }
  }
  emitStructuredOutputChange(e, t, n) {
    let r = this.messages.find(t => t.id === e)?.parts.find(e => e.type === `structured-output`);
    if (r) {
      this.events.onStructuredOutputChange?.({
        phase: t,
        messageId: e,
        status: r.status,
        raw: r.raw,
        ...(r.partial === undefined ? {} : {
          partial: r.partial
        }),
        ...(r.data === undefined ? {} : {
          data: r.data
        }),
        ...(r.reasoning === undefined ? {} : {
          reasoning: r.reasoning
        }),
        ...(r.errorMessage === undefined ? {} : {
          errorMessage: r.errorMessage
        }),
        ...(n === undefined ? {} : {
          delta: n
        })
      });
    }
  }
  emitMessagesChange() {
    this.events.onMessagesChange?.([...this.messages]);
  }
  finalizeStream() {
    if (this.handOverAtStreamEnd) {
      this.handOverAtStreamEnd = false;
      if (!this.hasError) {
        this.handlePendingToolCalls();
      }
    }
    this.isDone = true;
    for (let e of this.closeChunk()) {
      this.dispatchChunk(e);
    }
    this.closeChildChunkLanes();
    let e;
    for (let t of this.activeMessageIds) {
      let n = this.getMessageState(t);
      if (!n) {
        continue;
      }
      this.completeAllToolCallsForMessage(t);
      if (n.currentSegmentText !== n.lastEmittedText) {
        this.emitTextUpdateForMessage(t);
      }
      n.isComplete = true;
      let r = this.messages.find(e => e.id === t);
      if (r && r.role === `assistant`) {
        e = r;
      }
    }
    for (let e of this.structuredMessageIds) {
      this.flushStructuredOutputUpdate(e);
      this.messages = mn(this.messages, e, `Stream ended without structured-output.complete`);
      this.emitStructuredOutputChange(e, `error`);
    }
    this.structuredMessageIds.clear();
    this.structuredOutputUpdateBatches.clear();
    this.activeMessageIds.clear();
    if (e && !this.hasError && this.isWhitespaceOnlyMessage(e)) {
      this.messages = this.messages.filter(t => t.id !== e.id);
      this.emitMessagesChange();
    } else if (e && !this.streamEndEmitted) {
      this.streamEndEmitted = true;
      this.events.onStreamEnd?.(e);
    }
  }
  getCompletedToolCalls() {
    let e = [];
    for (let t of this.messageStates.values()) {
      for (let n of t.toolCalls.values()) {
        if (n.state === `input-complete`) {
          e.push({
            id: n.id,
            type: `function`,
            function: {
              name: n.name,
              arguments: n.arguments
            },
            ...(n.metadata !== undefined && {
              metadata: n.metadata
            })
          });
        }
      }
    }
    return e;
  }
  getResult() {
    let e = this.getCompletedToolCalls();
    let t = ``;
    let n = ``;
    for (let e of this.messageStates.values()) {
      t += e.totalTextContent;
      for (let t of e.thinkingStepOrder) {
        n += e.thinkingSteps.get(t) ?? ``;
      }
    }
    return {
      content: t,
      thinking: n || undefined,
      toolCalls: e.length > 0 ? e : undefined,
      finishReason: this.finishReason
    };
  }
  getState() {
    let e = ``;
    let t = ``;
    let n = new Map();
    let r = [];
    for (let i of this.messageStates.values()) {
      e += i.totalTextContent;
      for (let e of i.thinkingStepOrder) {
        t += i.thinkingSteps.get(e) ?? ``;
      }
      for (let [e, t] of i.toolCalls) {
        n.set(e, t);
      }
      r.push(...i.toolCallOrder);
    }
    return {
      content: e,
      thinking: t,
      toolCalls: n,
      toolCallOrder: r,
      finishReason: this.finishReason,
      done: this.isDone
    };
  }
  startRecording() {
    this.recordingEnabled = true;
    this.recordingStartTime = Date.now();
    this.recording = {
      version: `1.0`,
      timestamp: this.recordingStartTime,
      chunks: []
    };
  }
  getRecording() {
    return this.recording;
  }
  resetStreamState() {
    this.messageStates.clear();
    this.callMessageIds.clear();
    this.unassignedCallMessageIds.clear();
    this.activeMessageIds.clear();
    this.activeRuns.clear();
    this.toolCallToMessage.clear();
    this.structuredMessageIds.clear();
    this.structuredOutputUpdateBatches.clear();
    this.pendingManualMessageId = null;
    this.sealedMessageIds.clear();
    this.thinkingOwners.clear();
    this.openChunk = null;
    this.finishReason = null;
    this.handOverAtStreamEnd = false;
    this.hasError = false;
    this.isDone = false;
    this.streamEndEmitted = false;
    this.chunkStrategy.reset?.();
  }
  reset() {
    this.resetStreamState();
    this.messages = [];
    this.childProcessors.clear();
    this.childToolCalls.clear();
  }
  isWhitespaceOnlyMessage(e) {
    return e.parts.length !== 0 && e.parts.every(e => e.type === `text` && e.content.trim() === ``);
  }
  static async replay(t, n) {
    return new e(n).process(lr(t));
  }
};
function lr(e) {
  return {
    async *[Symbol.asyncIterator]() {
      for (let {
        chunk: t
      } of e.chunks) {
        yield t;
      }
    }
  };
}
function ur(e) {
  if (Object.keys(e).length > 0) {
    return e;
  } else {
    return undefined;
  }
}
function dr(e) {
  return typeof e == `object` && !!e && !Array.isArray(e) && `promptTokens` in e;
}
function fr(e, t) {
  if (dr(e)) {
    return e;
  } else {
    return pr(Array.isArray(e) ? e : undefined, t);
  }
}
function pr(e, t) {
  let n = e?.reduce((e, t) => {
    for (let n of [`inputTokens`, `outputTokens`, `totalTokens`, `cachedInputTokens`, `cacheWriteInputTokens`, `reasoningTokens`]) {
      if (t[n] !== undefined) {
        e[n] = (e[n] ?? 0) + t[n];
      }
    }
    return e;
  }, {});
  if ((e === undefined || e.length === 0) && t == null) {
    return;
  }
  let {
    promptTokensDetails: r,
    completionTokensDetails: i,
    ...a
  } = t ?? {};
  let o = ur({
    ...(n?.cachedInputTokens === undefined ? {} : {
      cachedTokens: n.cachedInputTokens
    }),
    ...(n?.cacheWriteInputTokens === undefined ? {} : {
      cacheWriteTokens: n.cacheWriteInputTokens
    }),
    ...r
  });
  let s = ur({
    ...(n?.reasoningTokens === undefined ? {} : {
      reasoningTokens: n.reasoningTokens
    }),
    ...i
  });
  return {
    promptTokens: n?.inputTokens ?? 0,
    completionTokens: n?.outputTokens ?? 0,
    totalTokens: n?.totalTokens ?? 0,
    ...a,
    ...(o === undefined ? {} : {
      promptTokensDetails: o
    }),
    ...(s === undefined ? {} : {
      completionTokensDetails: s
    })
  };
}
function mr(e) {
  if ((e.type === F.RUN_FINISHED || e.type === F.RUN_ERROR) && (Array.isArray(e.usage) || dr(e.usage))) {
    let t = fr(e.usage, N(e)?.usage);
    if (t !== undefined) {
      e.usage = t;
    }
  }
  if (e.type === F.TOOL_CALL_END && e.input === undefined) {
    let t = N(e);
    let n = t?.input ?? (typeof t?.args == `string` ? nn(t.args) : undefined);
    if (n !== undefined) {
      e.input = n;
    }
  }
  return e;
}
function hr(e) {
  mr(e);
  let t = N(e);
  let n = e;
  if (t == null) {
    return n;
  }
  for (let [e, r] of Object.entries(t)) {
    if (e !== `usage` && e !== `interruptErrors` && n[e] === undefined && r !== undefined) {
      n[e] = r;
    }
  }
  if (t.interruptErrors !== undefined) {
    n[`tanstack:interruptErrors`] = t.interruptErrors;
  }
  return n;
}
var gr = `tanstack:interruptPayload`;
function _r(e, t) {
  if (!O(e)) {
    throw TypeError(`${t} must be a Standard Schema with a JSON Schema converter.`);
  }
  try {
    let t = e[`~standard`].jsonSchema.input({
      target: `draft-07`
    });
    if (t === undefined) {
      throw TypeError(`The exported schema is undefined.`);
    }
    if (typeof t == `function`) {
      throw TypeError(`The exported schema must not be a function.`);
    }
    if (Array.isArray(t) || !t || typeof t != `object` || ![Object.prototype, null].includes(Object.getPrototypeOf(t))) {
      throw TypeError(`The exported schema must be a plain JSON object.`);
    }
    let n = {};
    for (let [e, r] of Object.entries(t)) {
      if (e !== `$schema`) {
        n[e] = r;
      }
    }
    return {
      json: n,
      canonicalJson: T(n)
    };
  } catch (e) {
    throw TypeError(`${t} could not export compatible JSON Schema: ${e instanceof Error ? e.message : String(e)}`);
  }
}
function vr(e) {
  return E(_r(e, `Interrupt schema`).canonicalJson);
}
var yr = `tanstack:interruptContinuation`;
function br(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function xr(e) {
  return {
    [yr]: e
  };
}
function Sr(e) {
  let t = xn(e);
  if (t?.kind !== `generic` || t.definitionId === undefined || t.key === undefined || t.batchIndex === undefined) {
    return;
  }
  let n = br(e.metadata) ? e.metadata : undefined;
  let r = n !== undefined && Object.prototype.hasOwnProperty.call(n, `tanstack:interruptPayload`);
  return {
    v: 1,
    definitionId: t.definitionId,
    key: t.key,
    batchIndex: t.batchIndex,
    reason: e.reason,
    message: e.message ?? ``,
    ...(e.expiresAt === undefined ? {} : {
      expiresAt: e.expiresAt
    }),
    ...(t.responseSchemaHash === undefined ? {} : {
      responseSchemaHash: t.responseSchemaHash
    }),
    ...(t.payloadSchemaHash === undefined ? {} : {
      payloadSchemaHash: t.payloadSchemaHash
    }),
    ...(r ? {
      payload: n[gr]
    } : {})
  };
}
var Cr = new WeakMap();
function J(e) {
  return Cr.get(e) ?? Qt(e);
}
var wr = class extends Error {
  constructor() {
    super(`Stream ended with unterminated trailing data — connection was likely cut short.`);
    this.name = `StreamTruncatedError`;
  }
};
var Tr = class extends Error {
  constructor(e) {
    super(`Stream response body read failed`, {
      cause: e
    });
    this.name = `StreamReadError`;
  }
};
var Er = class extends Error {
  status;
  retryAfterMs;
  constructor(e, t, n) {
    super(e);
    this.status = t;
    this.name = `StreamHttpError`;
    this.retryAfterMs = Dr(n);
  }
};
function Dr(e) {
  if (!e) {
    return;
  }
  let t = Number(e);
  if (Number.isFinite(t)) {
    if (t >= 0) {
      return t * 1000;
    } else {
      return undefined;
    }
  }
  let n = Date.parse(e);
  if (Number.isNaN(n)) {
    return undefined;
  } else {
    return Math.max(0, n - Date.now());
  }
}
var Or = new WeakMap();
async function* kr(e, t) {
  try {
    let n = be();
    let r = ``;
    while (!t?.aborted) {
      let i;
      try {
        i = await e.read();
      } catch (e) {
        if (t?.aborted) {
          return;
        }
        throw new Tr(e);
      }
      let {
        done: a,
        value: o
      } = i;
      if (a) {
        break;
      }
      r += n.decode(o, {
        stream: true
      });
      let s = r.split(`
`);
      r = s.pop() || ``;
      for (let e of s) {
        let t = e.endsWith(`\r`) ? e.slice(0, -1) : e;
        if (t.trim()) {
          yield t;
        }
      }
    }
    r += n.decode();
    if (r.trim() && !t?.aborted) {
      throw new wr();
    }
  } finally {
    try {
      e.cancel().catch(() => {});
    } catch {}
    e.releaseLock();
  }
}
async function* Ar(e) {
  let t;
  for await (let n of e) {
    if (n === `id` || n.startsWith(`id:`)) {
      let e = n === `id` ? `` : n.slice(3);
      t = e.startsWith(` `) ? e.slice(1) : e;
      continue;
    }
    if (n.startsWith(`:`) || n.startsWith(`event:`) || n.startsWith(`retry:`)) {
      continue;
    }
    let e = xe(n);
    let r = hr(JSON.parse(e));
    let i = t;
    t = undefined;
    yield {
      chunk: r,
      ...(i === undefined ? {} : {
        id: i
      })
    };
  }
}
async function jr(e) {
  if (!e.ok) {
    if (e.status === 401) {
      let t = await e.clone().json().catch(() => null);
      if (g(t)) {
        throw new _(t.error.provider);
      }
    }
    throw new Er(`HTTP error! status: ${e.status} ${e.statusText}`, e.status, e.headers.get(`retry-after`));
  }
}
async function* Mr(e, t) {
  await jr(e);
  yield* Ar(kr(ye(e), t));
}
async function* Nr(e, t) {
  for await (let {
    chunk: n
  } of Mr(e, t)) {
    yield n;
  }
}
function Pr(e) {
  if (!e) {
    throw Error(`Connection adapter is required`);
  }
  let t = `connect` in e;
  let n = `subscribe` in e;
  let r = `send` in e;
  if (t && (n || r)) {
    throw Error(`Connection adapter must provide either connect or both subscribe and send, not both modes`);
  }
  if (n && r) {
    let t = e.joinRun?.bind(e);
    let n = e.hydrate?.bind(e);
    let r = e.cancelRun?.bind(e);
    return {
      subscribe: e.subscribe.bind(e),
      send: e.send.bind(e),
      ...(t ? {
        joinRun: t
      } : {}),
      ...(n ? {
        hydrate: n
      } : {}),
      ...(r ? {
        cancelRun: r
      } : {})
    };
  }
  if (!t) {
    throw Error(`Connection adapter must provide either connect or both subscribe and send`);
  }
  let i = [];
  let a = [];
  let o;
  function s(e, t) {
    if (t) {
      Cr.set(e, t);
    }
    let n = a.shift();
    if (n) {
      n(e);
    } else {
      i.push(e);
    }
  }
  async function c(e) {
    let t = () => o !== a || i.length === 0 && (a.length > 0 || e?.aborted);
    for (let n = 0; n < 16 && !e?.aborted; n++) {
      if (t()) {
        return;
      }
      await Promise.resolve();
    }
    while (!e?.aborted) {
      if (t()) {
        return;
      }
      await new Promise(e => setTimeout(e, 0));
    }
  }
  return {
    subscribe(e) {
      let t = i.splice(0);
      let n = [];
      i = t;
      a = n;
      return async function* () {
        o = n;
        try {
          while (!e?.aborted) {
            let r;
            let i = t.shift();
            r = i === undefined ? await new Promise(t => {
              let r = () => t(null);
              n.push(n => {
                e?.removeEventListener(`abort`, r);
                t(n);
              });
              e?.addEventListener(`abort`, r, {
                once: true
              });
            }) : i;
            if (r !== null) {
              yield r;
            }
          }
        } finally {
          if (o === n) {
            o = undefined;
          }
        }
      }();
    },
    async send(t, n, r, i) {
      let a = false;
      let o;
      let l;
      let u = () => r?.aborted === true || r !== undefined && Or.get(r)?.aborted === true;
      try {
        let c = e.connect(t, n, r, i);
        for await (let e of c) {
          if (`threadId` in e && typeof e.threadId == `string`) {
            o = e.threadId;
          }
          if (`runId` in e && typeof e.runId == `string`) {
            l = e.runId;
          }
          if (e.type === `RUN_FINISHED` || e.type === `RUN_ERROR`) {
            a = true;
          }
          s(e, i.runId);
        }
        if (u() && !r?.aborted) {
          throw Object.assign(Error(`Aborted`), {
            name: `AbortError`
          });
        }
        if (!u() && !a) {
          s(P({
            type: F.RUN_FINISHED,
            threadId: o ?? i.threadId,
            runId: l ?? i.runId,
            timestamp: Date.now()
          }, {
            finishReason: `stop`,
            model: `connect-wrapper`
          }), i.runId);
        }
      } catch (e) {
        if (!u() && !a) {
          let t = e instanceof Error ? e.message : `Unknown error in connect()`;
          s({
            type: F.RUN_ERROR,
            threadId: o ?? i.threadId,
            runId: l ?? i.runId,
            timestamp: Date.now(),
            message: t
          }, i.runId);
        }
        throw e;
      }
      await c(r);
    },
    ...(e.cancelRun ? {
      cancelRun: e.cancelRun.bind(e)
    } : {}),
    ...(typeof e.joinRun == `function` ? {
      joinRun: (t, n) => e.joinRun(t, n)
    } : {}),
    ...(() => {
      let t = e.hydrate;
      if (typeof t == `function`) {
        return {
          hydrate: (e, n) => t(e, n)
        };
      } else {
        return {};
      }
    })()
  };
}
function Fr(e) {
  return {
    async *connect(t, n, r, i) {
      if (!r) {
        throw Error(`fetcherToConnectionAdapter requires an AbortSignal — the chat client always supplies one.`);
      }
      if (!i) {
        throw Error(`fetcherToConnectionAdapter requires a RunAgentInputContext — the chat client always supplies one.`);
      }
      let a = await e({
        messages: t,
        data: n,
        threadId: i.threadId,
        runId: i.runId,
        ...(i.parentRunId === undefined ? {} : {
          parentRunId: i.parentRunId
        }),
        ...(i.resume === undefined ? {} : {
          resume: i.resume
        })
      }, {
        signal: r,
        headers: i.headers
      });
      if (a instanceof Response) {
        yield* Nr(a, r);
      } else {
        yield* Ir(a, r);
      }
    }
  };
}
async function* Ir(e, t) {
  if (t.aborted) {
    return;
  }
  let n = e[Symbol.asyncIterator]();
  let r = new Promise(e => {
    t.addEventListener(`abort`, () => e({
      done: true,
      value: undefined
    }), {
      once: true
    });
  });
  try {
    while (true) {
      let e = await Promise.race([n.next(), r]);
      if (e.done) {
        return;
      }
      yield e.value;
    }
  } finally {
    let e = n.return?.();
    if (t.aborted) {
      Promise.resolve(e).catch(() => {});
    } else {
      await e;
    }
  }
}
function Lr(e) {
  if (`toolCallId` in e && typeof e.toolCallId == `string`) {
    return e.toolCallId;
  } else {
    return undefined;
  }
}
function Rr(e) {
  if (`messageId` in e && typeof e.messageId == `string`) {
    return e.messageId;
  } else {
    return undefined;
  }
}
function zr(e) {
  if (`parentMessageId` in e && typeof e.parentMessageId == `string`) {
    return e.parentMessageId;
  } else {
    return undefined;
  }
}
var Br = class {
  adapter;
  id;
  applyMessages;
  applyResume;
  skipNextPersist = false;
  generation = 0;
  queue = Promise.resolve();
  queuePending = false;
  messagesGeneration = 0;
  lastMessages = [];
  lastResume = null;
  legacyStored = false;
  clearedMessageIds = new Set();
  clearedRunIds = new Set();
  ignoredActiveRunIds = new Set();
  clearedToolCallIds = new Set();
  currentRunlessRunId = null;
  constructor(e, t, n, r) {
    this.adapter = e;
    this.id = t;
    this.applyMessages = n;
    this.applyResume = r;
  }
  writeState() {
    if (this.legacyStored) {
      return;
    }
    let e = [...this.lastMessages];
    if (e.length === 0 && !this.lastResume) {
      let e = this.generation;
      this.runOperation(() => {
        if (e === this.generation) {
          return this.adapter.removeItem(this.id);
        }
      });
      return;
    }
    let t = this.generation;
    let n = {
      messages: e,
      ...(this.lastResume ? {
        resume: this.lastResume
      } : {})
    };
    this.runOperation(() => {
      if (t === this.generation) {
        return this.adapter.setItem(this.id, n);
      }
    });
  }
  normalize(e) {
    if (Array.isArray(e)) {
      this.legacyStored = true;
      console.error(`[TanStack AI] The stored chat for threadId "${this.id}" is in the 0.x format (a bare message array). TanStack AI 1.0 does not read this format, so the chat starts empty and the stored value is not overwritten. Clear the chat or the stored value to start saving again.`);
    } else if (e && Array.isArray(e.messages)) {
      return e;
    }
  }
  readInitial() {
    try {
      let e = this.adapter.getItem(this.id);
      if (e instanceof Promise) {
        return e.then(e => this.normalize(e)).catch(() => undefined);
      }
      let t = this.normalize(e);
      if (t) {
        this.lastMessages = t.messages;
        this.lastResume = t.resume ?? null;
      }
      return t;
    } catch {
      return;
    }
  }
  hydrateAsync(e) {
    if (!(e instanceof Promise)) {
      return;
    }
    let t = this.messagesGeneration;
    return e.then(e => {
      if (e && this.messagesGeneration === t) {
        this.lastResume = e.resume ?? null;
        this.lastMessages = e.messages;
        this.applyMessages(e.messages);
        if (e.resume && this.applyResume) {
          this.applyResume(e.resume);
        }
      }
    }).catch(() => {});
  }
  notifyMessagesChanged(e) {
    this.messagesGeneration++;
    this.lastMessages = [...e];
    if (this.skipNextPersist) {
      this.skipNextPersist = false;
    } else {
      this.writeState();
    }
  }
  persistResumeSnapshot(e) {
    this.lastResume = e;
    if (!this.skipNextPersist) {
      this.writeState();
    }
  }
  remove() {
    this.legacyStored = false;
    this.lastMessages = [];
    this.lastResume = null;
    let e = ++this.generation;
    this.runOperation(() => {
      if (e === this.generation) {
        return this.adapter.removeItem(this.id);
      }
    });
  }
  runOperation(e) {
    if (this.queuePending) {
      let t = this.queue.then(e).catch(() => {});
      this.queue = t;
      t.finally(() => {
        if (this.queue === t) {
          this.queuePending = false;
        }
      });
    } else {
      try {
        let t = e();
        if (t instanceof Promise) {
          this.queuePending = true;
          let e = t.catch(() => {});
          this.queue = e;
          e.finally(() => {
            if (this.queue === e) {
              this.queuePending = false;
            }
          });
        }
      } catch {}
    }
  }
  snapshotClear(e) {
    for (let t of e.messages) {
      this.clearedMessageIds.add(t.id);
    }
    for (let t of e.activeRunIds) {
      this.clearedRunIds.add(t);
      this.ignoredActiveRunIds.add(t);
    }
    if (e.currentRunId) {
      this.clearedRunIds.add(e.currentRunId);
      this.ignoredActiveRunIds.add(e.currentRunId);
    }
  }
  beginClear() {
    this.skipNextPersist = true;
  }
  shouldIgnoreChunk(e) {
    let t = J(e);
    if (t && this.clearedRunIds.has(t)) {
      if (e.type === `RUN_STARTED`) {
        this.ignoredActiveRunIds.add(t);
        this.currentRunlessRunId = t;
      }
      this.markIgnoredChunkIds(e);
      return true;
    }
    if (t && this.ignoredActiveRunIds.has(t) || this.isRunlessChunkFromIgnoredRun(e)) {
      this.markIgnoredChunkIds(e);
      return true;
    }
    let n = Lr(e);
    if (n && this.clearedToolCallIds.has(n)) {
      return true;
    }
    let r = zr(e);
    if (r && this.clearedMessageIds.has(r)) {
      if (n) {
        this.clearedToolCallIds.add(n);
      }
      return true;
    }
    let i = Rr(e);
    if (i) {
      return !!this.clearedMessageIds.has(i);
    } else {
      return false;
    }
  }
  onRunStarted(e) {
    this.currentRunlessRunId = e;
  }
  onRunSettled(e) {
    this.ignoredActiveRunIds.delete(e);
    this.clearedRunIds.delete(e);
    if (this.currentRunlessRunId === e) {
      this.currentRunlessRunId = this.ignoredActiveRunIds.values().next().value ?? null;
    }
  }
  onSessionRunError() {
    this.ignoredActiveRunIds.clear();
    this.currentRunlessRunId = null;
  }
  resetIgnored() {
    this.ignoredActiveRunIds.clear();
  }
  takeRunlessRunId() {
    let e = this.currentRunlessRunId;
    if (e) {
      this.ignoredActiveRunIds.delete(e);
      this.clearedRunIds.delete(e);
      this.currentRunlessRunId = this.ignoredActiveRunIds.values().next().value ?? null;
      return e;
    } else {
      return null;
    }
  }
  markIgnoredChunkIds(e) {
    let t = Rr(e);
    if (t) {
      this.clearedMessageIds.add(t);
    }
    let n = Lr(e);
    if (n) {
      this.clearedToolCallIds.add(n);
    }
  }
  isRunlessChunkFromIgnoredRun(e) {
    if (J(e) || !this.currentRunlessRunId || !this.ignoredActiveRunIds.has(this.currentRunlessRunId) && !this.clearedRunIds.has(this.currentRunlessRunId)) {
      return false;
    } else {
      return e.type === `TEXT_MESSAGE_START` || e.type === `TEXT_MESSAGE_CONTENT` || e.type === `TEXT_MESSAGE_CHUNK` || e.type === `TOOL_CALL_START` || e.type === `TOOL_CALL_ARGS` || e.type === `TOOL_CALL_END` || e.type === `TOOL_CALL_RESULT` || e.type === `TOOL_CALL_CHUNK` || e.type === `MESSAGES_SNAPSHOT` || e.type === `RUN_ERROR`;
    }
  }
};
function Vr(e) {
  if (`toolCallId` in e && typeof e.toolCallId == `string`) {
    return e.toolCallId;
  } else {
    return undefined;
  }
}
function Hr(e) {
  if (`messageId` in e && typeof e.messageId == `string`) {
    return e.messageId;
  } else {
    return undefined;
  }
}
function Ur(e) {
  if (`parentMessageId` in e && typeof e.parentMessageId == `string`) {
    return e.parentMessageId;
  } else {
    return undefined;
  }
}
var Wr = class {
  clearedMessageIds = new Set();
  clearedRunIds = new Set();
  ignoredActiveRunIds = new Set();
  clearedToolCallIds = new Set();
  currentRunlessRunId = null;
  snapshotClear(e) {
    for (let t of e.messages) {
      this.clearedMessageIds.add(t.id);
    }
    for (let t of e.activeRunIds) {
      this.clearedRunIds.add(t);
      this.ignoredActiveRunIds.add(t);
    }
    if (e.currentRunId) {
      this.clearedRunIds.add(e.currentRunId);
      this.ignoredActiveRunIds.add(e.currentRunId);
    }
  }
  shouldIgnoreChunk(e) {
    let t = J(e);
    if (t && this.clearedRunIds.has(t)) {
      if (e.type === `RUN_STARTED`) {
        this.ignoredActiveRunIds.add(t);
        this.currentRunlessRunId = t;
      }
      this.markIgnoredChunkIds(e);
      return true;
    }
    if (t && this.ignoredActiveRunIds.has(t) || this.isRunlessChunkFromIgnoredRun(e)) {
      this.markIgnoredChunkIds(e);
      return true;
    }
    let n = Vr(e);
    if (n && this.clearedToolCallIds.has(n)) {
      return true;
    }
    let r = Ur(e);
    if (r && this.clearedMessageIds.has(r)) {
      if (n) {
        this.clearedToolCallIds.add(n);
      }
      return true;
    }
    let i = Hr(e);
    return !!i && !!this.clearedMessageIds.has(i);
  }
  onRunStarted(e) {
    this.currentRunlessRunId = e;
  }
  onRunSettled(e) {
    this.ignoredActiveRunIds.delete(e);
    this.clearedRunIds.delete(e);
    if (this.currentRunlessRunId === e) {
      this.currentRunlessRunId = this.ignoredActiveRunIds.values().next().value ?? null;
    }
  }
  onSessionRunError() {
    this.ignoredActiveRunIds.clear();
    this.currentRunlessRunId = null;
  }
  resetActiveRuns() {
    this.ignoredActiveRunIds.clear();
    this.currentRunlessRunId = null;
  }
  takeRunlessRunId() {
    let e = this.currentRunlessRunId;
    if (e) {
      this.ignoredActiveRunIds.delete(e);
      this.clearedRunIds.delete(e);
      this.currentRunlessRunId = this.ignoredActiveRunIds.values().next().value ?? null;
      return e;
    } else {
      return null;
    }
  }
  markIgnoredChunkIds(e) {
    let t = Hr(e);
    if (t) {
      this.clearedMessageIds.add(t);
    }
    let n = Vr(e);
    if (n) {
      this.clearedToolCallIds.add(n);
    }
  }
  isRunlessChunkFromIgnoredRun(e) {
    if (J(e) || !this.currentRunlessRunId || !this.ignoredActiveRunIds.has(this.currentRunlessRunId) && !this.clearedRunIds.has(this.currentRunlessRunId)) {
      return false;
    } else {
      return e.type === `TEXT_MESSAGE_START` || e.type === `TEXT_MESSAGE_CONTENT` || e.type === `TEXT_MESSAGE_CHUNK` || e.type === `TOOL_CALL_START` || e.type === `TOOL_CALL_ARGS` || e.type === `TOOL_CALL_END` || e.type === `TOOL_CALL_RESULT` || e.type === `TOOL_CALL_CHUNK` || e.type === `MESSAGES_SNAPSHOT` || e.type === `RUN_ERROR`;
    }
  }
};
function Y(e) {
  return e.resumable;
}
function Gr(e, t) {
  let n = Sr(e.descriptor);
  if (n) {
    return {
      ...t,
      metadata: xr(n)
    };
  } else {
    return t;
  }
}
function Kr(e) {
  return `cancel` in e && `clearResolution` in e;
}
var qr = new Set([`invalid-payload`, `invalid-edited-args`, `invalid-tool-output`, `invalid-response-schema`, `unknown-interrupt`, `expired`, `stale`, `conflict`]);
var Jr = new Set([`incomplete-batch`, `item-validation-failed`, `unsupported-bulk-operation`, `async-resolver`, `inactive-transaction`, `mixed-provenance`, `transport`, `server`, `protocol`, `invalid-response-schema`, `expired`, `stale`, `conflict`]);
function X(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function Yr(e) {
  return Cn(e);
}
function Xr(e) {
  if (!X(e.metadata)) {
    return false;
  }
  let t = e.metadata[_n];
  if (!X(t) || t.v !== undefined && t.v !== 1) {
    return false;
  } else {
    return t.kind === `generic` || t.kind === `tool-approval` || t.kind === `client-tool-execution` || `definitionId` in t || `key` in t || `batchIndex` in t || `payloadSchemaHash` in t;
  }
}
function Zr(e) {
  if (!X(e.metadata)) {
    return false;
  }
  let t = e.metadata[_n];
  if (!X(t) || t.kind !== `generic`) {
    return false;
  } else {
    return `definitionId` in t || `key` in t || `batchIndex` in t || `payloadSchemaHash` in t;
  }
}
function Qr(e) {
  return e.metadata?.[`tanstack:interruptPayload`];
}
function Z(e) {
  if (e.responseSchema !== undefined) {
    try {
      return E(T(e.responseSchema));
    } catch {
      return;
    }
  }
}
function $r(e) {
  if (e !== undefined) {
    try {
      return vr(e);
    } catch {
      return;
    }
  }
}
function Q(e) {
  return e !== null && (typeof e == `object` || typeof e == `function`) && `then` in e && typeof e.then == `function`;
}
function ei(e, t, n) {
  if (e === undefined) {
    return {
      valid: true,
      payload: t
    };
  }
  if (k(e)) {
    let r = e[`~standard`].validate(t);
    let i = e => e.issues ? {
      code: n,
      message: e.issues[0]?.message ?? `Schema validation failed.`
    } : {
      valid: true,
      payload: e.value
    };
    if (Q(r)) {
      return Promise.resolve(r).then(i);
    } else {
      return i(r);
    }
  }
  return {
    valid: true,
    payload: t
  };
}
function ti(e) {
  for (let t of qr) {
    if (t === e) {
      return true;
    }
  }
  return false;
}
function ni(e) {
  for (let t of Jr) {
    if (t === e) {
      return true;
    }
  }
  return false;
}
function ri(e) {
  if (!X(e)) {
    return false;
  }
  let t = e.scope;
  let n = e.code;
  if (typeof n != `string` || typeof e.message != `string` || typeof e.retryable != `boolean` || typeof e.threadId != `string` || typeof e.interruptedRunId != `string` || typeof e.generation != `number`) {
    return false;
  } else if (t === `item`) {
    return ti(n) && typeof e.interruptId == `string` && (e.source === `client` || e.source === `server`);
  } else {
    return t === `batch` && ni(n) && Array.isArray(e.interruptIds) && e.interruptIds.every(e => typeof e == `string`) && (e.source === `client` || e.source === `server` || e.source === `transport`);
  }
}
function ii(e) {
  if (ri(e)) {
    return [e];
  } else if (!X(e) || !Array.isArray(e.errors)) {
    return [];
  } else if (e.errors.every(ri)) {
    return e.errors;
  } else {
    return [];
  }
}
function ai(e, t) {
  if (e.length !== t.length) {
    return false;
  }
  let n = [...e].sort();
  let r = [...t].sort();
  return n.every((e, t) => e === r[t]);
}
function oi(e, t) {
  return e.threadId === t.threadId && e.interruptedRunId === t.interruptedRunId && e.generation === t.generation && ai(e.interruptIds, t.interruptIds);
}
function si(e, t, n) {
  let r = n.filter(e => e.source !== `transport`);
  let i = e => t.includes(e) && r.some(t => oi(e, t));
  let a = e.filter(e => !i(e));
  let o = t.filter(e => !r.some(t => oi(e, t)));
  return Object.freeze({
    rootErrors: Object.freeze([...a, ...n]),
    submissionRootErrors: Object.freeze([...o, ...r])
  });
}
function ci(e, t) {
  if (e.threadId !== t.threadId || e.interruptedRunId !== t.interruptedRunId || e.generation !== t.generation) {
    return false;
  }
  let n = t.resolutions.map(e => e.interruptId);
  if (e.scope === `item`) {
    return n.includes(e.interruptId);
  } else {
    return ai(e.interruptIds, n);
  }
}
function li(e, t, n) {
  let r = Z(e) ?? n?.responseSchemaHash;
  return D({
    v: 1,
    kind: `generic`,
    interruptId: e.id,
    interruptedRunId: t.interruptedRunId,
    generation: t.generation,
    ...(r === undefined ? {} : {
      responseSchemaHash: r
    }),
    ...(e.expiresAt === undefined ? {} : {
      expiresAt: e.expiresAt
    })
  });
}
function ui(e, t) {
  let n = D(e.descriptor);
  let r = e.error === undefined ? Object.freeze([]) : Object.freeze([D(e.error)]);
  return {
    id: n.id,
    interruptId: n.id,
    reason: n.reason,
    ...(n.message === undefined ? {} : {
      message: n.message
    }),
    ...(n.responseSchema === undefined ? {} : {
      responseSchema: n.responseSchema
    }),
    ...(n.expiresAt === undefined ? {} : {
      expiresAt: n.expiresAt
    }),
    ...(n.metadata === undefined ? {} : {
      metadata: n.metadata
    }),
    threadId: t.threadId,
    interruptedRunId: t.interruptedRunId,
    generation: t.generation,
    status: e.status,
    errors: r,
    canResolve: e.canResolve
  };
}
var di = class {
  options;
  hydration;
  items = [];
  snapshot = Object.freeze([]);
  rootErrors = Object.freeze([]);
  submissionRootErrors = Object.freeze([]);
  state = Object.freeze({
    interrupts: this.snapshot,
    interruptErrors: this.rootErrors,
    resuming: false
  });
  activeTransaction;
  activeSubmissionOperation;
  retrySubmission;
  resuming = false;
  warnedSchemaMismatches = new Set();
  tools;
  interruptDefinitions;
  constructor(e) {
    this.options = e;
    this.tools = e.tools;
    let t = new Map();
    for (let n of e.interrupts ?? []) {
      if (t.has(n.id)) {
        throw Error(`Duplicate interrupt definition id: ${n.id}`);
      }
      t.set(n.id, n);
    }
    this.interruptDefinitions = t;
  }
  updateTools(e) {
    this.tools = e;
  }
  hydrate(e, t = `live`) {
    this.activeSubmissionOperation = undefined;
    this.hydration = {
      threadId: e.threadId,
      interruptedRunId: e.interruptedRunId,
      generation: e.generation,
      interrupts: D(e.interrupts)
    };
    let n = new Map();
    for (let t of e.interrupts) {
      let e = Yr(t);
      if (e?.kind === `generic` && e.definitionId !== undefined && e.key !== undefined && e.batchIndex !== undefined) {
        n.set(e.batchIndex, (n.get(e.batchIndex) ?? 0) + 1);
      }
    }
    this.items = e.interrupts.map(t => this.hydrateInterrupt(t, e, n));
    this.rootErrors = Object.freeze([]);
    this.submissionRootErrors = Object.freeze([]);
    this.retrySubmission = undefined;
    this.resuming = false;
    this.publish(t);
  }
  getInterrupts() {
    return this.snapshot;
  }
  getState() {
    return this.state;
  }
  getDescriptors() {
    return this.hydration?.interrupts ?? Object.freeze([]);
  }
  hasValidatedFirstPartyGenericBatch() {
    return this.items.some(e => e.kind === `generic` && e.definition !== undefined);
  }
  reset(e) {
    this.activeSubmissionOperation = undefined;
    this.hydration = undefined;
    this.items = [];
    this.snapshot = Object.freeze([]);
    if (e?.preserveRootErrors !== true) {
      this.rootErrors = Object.freeze([]);
      this.submissionRootErrors = Object.freeze([]);
    }
    this.retrySubmission = undefined;
    this.resuming = false;
    this.state = Object.freeze({
      interrupts: this.snapshot,
      interruptErrors: this.rootErrors,
      resuming: false
    });
    this.options.onChange?.(e?.source ?? `live`);
  }
  getInterruptErrors() {
    return this.rootErrors;
  }
  getResuming() {
    return this.resuming;
  }
  resolve(e) {
    this.assertRootMutable();
    if (typeof e == `boolean`) {
      this.resolveBooleanBulk(e);
    } else {
      this.resolveTransaction(e);
    }
  }
  cancel() {
    this.assertRootMutable();
    this.invalidateRetry();
    for (let e of this.items) {
      if (Y(e)) {
        e.validationGeneration++;
        e.resolution = Object.freeze(Gr(e, {
          interruptId: e.descriptor.id,
          status: `cancelled`
        }));
        e.status = `staged`;
        e.error = undefined;
      }
    }
    this.publish();
    this.maybeSubmit();
  }
  retry() {
    if (this.resuming) {
      throw Error(`Interrupt submission is already active.`);
    }
    let e = this.retrySubmission;
    if (e) {
      this.submitBatch(e);
    } else {
      this.addRootError(`transport`, `There is no retryable interrupt submission.`, false);
    }
  }
  resolveClientToolOutput(e, t) {
    return this.resolveClientToolResult(e, {
      state: `output-available`,
      output: t
    });
  }
  resolveClientToolError(e, t) {
    return this.resolveClientToolResult(e, {
      state: `output-error`,
      errorText: t
    });
  }
  resolveClientToolResult(e, t) {
    let n = this.items.find(t => t.kind === `client-tool-execution` && t.binding?.kind === `client-tool-execution` && t.binding.toolCallId === e) ?? this.items.find(t => t.kind === `generic` && t.canResolve && t.descriptor.toolCallId === e);
    if (n) {
      if (t.state === `output-available`) {
        this.resolveItem(n.descriptor.id, t.output);
        return true;
      } else {
        this.stageClientToolError(n, t.errorText);
        return true;
      }
    } else {
      return false;
    }
  }
  stageClientToolError(e, t) {
    this.assertItemMutable();
    this.invalidateRetry();
    if (e.canResolve) {
      e.validationGeneration++;
      e.resolution = D(P(Gr(e, {
        interruptId: e.descriptor.id,
        status: `resolved`,
        payload: {
          error: t
        }
      }), {
        state: `output-error`
      }));
      e.status = `staged`;
      e.error = undefined;
      this.publish();
      this.maybeSubmit();
    } else {
      e.status = `error`;
      e.error = this.itemError(e.descriptor.id, `invalid-response-schema`, `The interrupt response schema is invalid and cannot be resolved.`);
      this.publish();
    }
  }
  warnSchemaMismatch(e, t, n) {
    if (!this.warnedSchemaMismatches.has(e)) {
      this.warnedSchemaMismatches.add(e);
      console.warn(`[TanStack AI] Interrupt "${e}" for tool "${t}": the server and client tool schemas differ, so it is handled as a generic interrupt. Use the same tool definition on the server and the client.`, ...(n === undefined ? [] : [n]));
    }
  }
  hydrateInterrupt(e, t, n) {
    let r = D(e);
    let i = Yr(r);
    if (i === undefined) {
      if (Xr(r)) {
        return {
          descriptor: r,
          binding: li(r, t, undefined),
          kind: `generic`,
          status: `error`,
          canResolve: false,
          resumable: false,
          error: this.itemError(r.id, `stale`, `The interrupt binding is invalid or incomplete.`),
          validationGeneration: 0
        };
      } else {
        return {
          descriptor: r,
          binding: undefined,
          kind: `unbound`,
          status: `pending`,
          canResolve: false,
          resumable: false,
          validationGeneration: 0
        };
      }
    }
    let a = i.interruptId === r.id && i.interruptedRunId === t.interruptedRunId && i.generation === t.generation && Z(r) === i.responseSchemaHash;
    let o = i.interruptId === r.id && i.interruptedRunId === t.interruptedRunId && i.generation === t.generation && i.responseSchemaHash === (Z(r) ?? i.responseSchemaHash);
    if (Zr(r) && (!o || i.kind !== `generic` || i.definitionId === undefined || i.key === undefined || i.batchIndex === undefined)) {
      return {
        descriptor: r,
        binding: li(r, t, i),
        kind: `generic`,
        status: `error`,
        canResolve: false,
        resumable: false,
        error: this.itemError(r.id, `stale`, `The interrupt binding does not match this interrupted run.`),
        validationGeneration: 0
      };
    }
    if (o && i.kind === `tool-approval`) {
      let e = this.tools?.find(e => e.name === i.toolName);
      if (e?.needsApproval === true && r.toolCallId === i.toolCallId) {
        try {
          let t = Ge(e.approvalSchema, e.inputSchema);
          if (Ke(e.inputSchema) === i.inputSchemaHash && t.approvalSchemaHash === i.approvalSchemaHash && t.responseSchemaHash === i.responseSchemaHash) {
            return {
              descriptor: r,
              binding: D(i),
              kind: `tool-approval`,
              status: `pending`,
              canResolve: true,
              resumable: true,
              tool: e,
              validationGeneration: 0
            };
          }
          this.warnSchemaMismatch(r.id, i.toolName);
        } catch (e) {
          this.warnSchemaMismatch(r.id, i.toolName, e);
        }
      }
    }
    if (o && i.kind === `client-tool-execution`) {
      let e = this.tools?.find(e => e.name === i.toolName);
      if (e !== undefined && r.toolCallId === i.toolCallId) {
        if (Ke(e.outputSchema) === i.outputSchemaHash) {
          return {
            descriptor: r,
            binding: D(i),
            kind: `client-tool-execution`,
            status: `pending`,
            canResolve: true,
            resumable: true,
            tool: e,
            validationGeneration: 0
          };
        }
        this.warnSchemaMismatch(r.id, i.toolName);
      }
    }
    if (i.kind === `generic` && i.definitionId !== undefined && i.key !== undefined && i.batchIndex !== undefined && i.key.length > 0 && n.get(i.batchIndex) !== 1) {
      return {
        descriptor: r,
        binding: D(i),
        kind: `generic`,
        status: `error`,
        canResolve: false,
        resumable: false,
        error: this.itemError(r.id, `stale`, `Generic interrupt batch contains a duplicate batchIndex.`),
        validationGeneration: 0
      };
    }
    if (a && i.kind === `generic` && i.definitionId !== undefined && i.key !== undefined && i.batchIndex !== undefined && i.key.length > 0 && n.get(i.batchIndex) === 1) {
      let e = this.interruptDefinitions.get(i.definitionId);
      if (e !== undefined && $r(e.responseSchema) === i.responseSchemaHash && (e.payloadSchema === undefined ? i.payloadSchemaHash === undefined : i.payloadSchemaHash === $r(e.payloadSchema))) {
        let t = Qr(r);
        return {
          descriptor: r,
          binding: D(i),
          definition: e,
          kind: `generic`,
          status: `pending`,
          canResolve: true,
          resumable: true,
          ...(t === undefined ? {} : {
            payload: D(t)
          }),
          validationGeneration: 0
        };
      }
    }
    let s = i.interruptId === r.id && i.interruptedRunId === t.interruptedRunId && i.generation === t.generation && (i.kind !== `generic` || Z(r) === undefined || i.responseSchemaHash === Z(r));
    return {
      descriptor: r,
      binding: li(r, t, i),
      kind: `generic`,
      status: `pending`,
      canResolve: s,
      resumable: s,
      validationGeneration: 0
    };
  }
  buildSnapshot(e) {
    let t = this.requireHydration();
    let n = this.items.filter(e => e.kind !== `client-tool-execution` && e.status !== `submitting`).map(n => {
      let r = ui(n, t);
      if (n.kind === `unbound` || n.binding === undefined) {
        let e = {
          ...r,
          kind: `unbound`,
          canResolve: false
        };
        return Object.freeze(e);
      }
      if (n.kind === `tool-approval` && n.binding.kind === `tool-approval`) {
        let t = D(n.binding);
        let i = {
          ...r,
          kind: `tool-approval`,
          binding: t,
          toolName: n.binding.toolName,
          toolCallId: n.binding.toolCallId,
          originalArgs: D(n.binding.originalArgs),
          cancel: () => this.cancelItem(n.descriptor.id, e),
          clearResolution: () => this.clearItem(n.descriptor.id, e),
          resolveInterrupt: (t, r) => {
            let i = X(r) ? r : undefined;
            this.resolveItem(n.descriptor.id, {
              approved: t,
              ...(t && i?.editedArgs !== undefined ? {
                editedArgs: i.editedArgs
              } : {}),
              ...(i?.payload === undefined ? {} : {
                payload: i.payload
              })
            }, e);
          }
        };
        return Object.freeze(i);
      }
      let i = n.binding.kind === `generic` ? D(n.binding) : D({
        v: 1,
        kind: `generic`,
        interruptId: n.descriptor.id,
        interruptedRunId: t.interruptedRunId,
        generation: t.generation,
        ...(typeof n.binding.responseSchemaHash == `string` ? {
          responseSchemaHash: n.binding.responseSchemaHash
        } : {})
      });
      if (n.definition !== undefined && n.binding.kind === `generic`) {
        let t = {
          ...r,
          kind: `generic`,
          definitionId: n.definition.id,
          key: n.binding.key ?? ``,
          payload: n.payload,
          binding: i,
          cancel: () => this.cancelItem(n.descriptor.id, e),
          clearResolution: () => this.clearItem(n.descriptor.id, e),
          resolveInterrupt: t => this.resolveItem(n.descriptor.id, t, e)
        };
        return Object.freeze(t);
      }
      let a = {
        ...r,
        kind: `generic`,
        binding: i,
        cancel: () => this.cancelItem(n.descriptor.id, e),
        clearResolution: () => this.clearItem(n.descriptor.id, e),
        resolveInterrupt: t => this.resolveItem(n.descriptor.id, t, e)
      };
      return Object.freeze(a);
    });
    return Object.freeze(n);
  }
  publish(e = `live`) {
    if (this.hydration) {
      this.snapshot = this.buildSnapshot();
      this.state = Object.freeze({
        interrupts: this.snapshot,
        interruptErrors: this.rootErrors,
        resuming: this.resuming
      });
      this.options.onChange?.(e);
    } else {
      this.snapshot = Object.freeze([]);
      this.state = Object.freeze({
        interrupts: this.snapshot,
        interruptErrors: this.rootErrors,
        resuming: this.resuming
      });
      this.options.onChange?.(e);
    }
  }
  resolveItem(e, t, n) {
    this.assertItemMutable(n);
    let r = this.findItem(e);
    this.invalidateRetry();
    if (!r.canResolve) {
      r.status = `error`;
      r.error = this.itemError(e, `invalid-response-schema`, `The interrupt response schema is invalid and cannot be resolved.`);
      if (!n) {
        this.publish();
      }
      return;
    }
    let i = ++r.validationGeneration;
    let a = this.validateCandidate(r, t);
    if (Q(a)) {
      r.status = `validating`;
      r.error = undefined;
      if (!n) {
        this.publish();
      }
      Promise.resolve(a).then(e => {
        if (i === r.validationGeneration) {
          this.applyValidation(r, e, n);
        }
      }).catch(e => {
        if (i === r.validationGeneration) {
          this.applyValidation(r, {
            code: this.validationCode(r),
            message: e instanceof Error ? e.message : String(e)
          }, n);
        }
      });
    } else {
      this.applyValidation(r, a, n);
    }
  }
  cancelItem(e, t) {
    this.assertItemMutable(t);
    let n = this.findItem(e);
    this.invalidateRetry();
    n.validationGeneration++;
    n.resolution = Object.freeze(Gr(n, {
      interruptId: e,
      status: `cancelled`
    }));
    n.status = `staged`;
    n.error = undefined;
    if (!t) {
      this.publish();
      this.maybeSubmit();
    }
  }
  clearItem(e, t) {
    this.assertItemMutable(t);
    let n = this.findItem(e);
    this.invalidateRetry();
    n.validationGeneration++;
    n.resolution = undefined;
    n.error = undefined;
    n.status = `pending`;
    if (!t) {
      this.publish();
    }
  }
  maybeSubmit() {
    let e = this.items.some(e => e.kind === `generic`);
    let t = this.items.filter(t => Y(t) && (!e || t.kind !== `client-tool-execution`));
    if (t.length === 0 || t.some(e => e.resolution === undefined || e.status !== `staged`)) {
      return;
    }
    let n = this.requireHydration();
    let r = gn(t.map(e => e.resolution).filter(e => e !== undefined));
    let i = Object.freeze({
      threadId: n.threadId,
      interruptedRunId: n.interruptedRunId,
      generation: n.generation,
      resolutions: r.resolutions,
      canonicalResolutions: r.canonicalResolutions,
      fingerprint: r.fingerprint
    });
    this.submitBatch(i);
  }
  applyValidation(e, t, n) {
    if (`valid` in t) {
      e.resolution = D(Gr(e, {
        interruptId: e.descriptor.id,
        status: `resolved`,
        payload: t.payload
      }));
      e.status = `staged`;
      e.error = undefined;
      if (!n) {
        this.publish();
        this.maybeSubmit();
      }
    } else {
      e.status = `error`;
      let r = this.itemError(e.descriptor.id, t.code, t.message, t.path);
      e.error = r;
      if (e.kind === `client-tool-execution`) {
        this.rootErrors = Object.freeze([...this.rootErrors.filter(t => t.code !== `item-validation-failed` || !t.interruptIds.includes(e.descriptor.id)), Object.freeze({
          scope: `batch`,
          code: `item-validation-failed`,
          message: r.message,
          source: `client`,
          retryable: false,
          interruptIds: Object.freeze([e.descriptor.id]),
          threadId: r.threadId,
          interruptedRunId: r.interruptedRunId,
          generation: r.generation
        })]);
      }
      if (!n) {
        this.publish();
      }
    }
  }
  validateCandidate(e, t) {
    if (e.kind === `generic`) {
      let n = ei(e.definition?.responseSchema ?? e.descriptor.responseSchema, t, `invalid-payload`);
      if (e.definition === undefined) {
        return n;
      }
      let r = e => `valid` in e ? {
        valid: true,
        payload: t
      } : e;
      if (Q(n)) {
        return Promise.resolve(n).then(r);
      } else {
        return r(n);
      }
    }
    if (e.kind === `client-tool-execution`) {
      let n = ei(e.tool?.outputSchema, t, `invalid-tool-output`);
      let r = e => {
        if (!(`valid` in e)) {
          return e;
        }
        try {
          return {
            valid: true,
            payload: D(e.payload)
          };
        } catch (e) {
          return {
            code: `invalid-tool-output`,
            message: e instanceof Error ? e.message : String(e)
          };
        }
      };
      if (Q(n)) {
        return Promise.resolve(n).then(r);
      } else {
        return r(n);
      }
    }
    return this.validateApprovalCandidate(e, t);
  }
  validateApprovalCandidate(e, t) {
    if (!X(t) || typeof t.approved != `boolean`) {
      return {
        code: `invalid-payload`,
        message: `Tool approval resolutions require an approved boolean.`
      };
    }
    let n = t.approved;
    let r = t.editedArgs;
    if (!n && r !== undefined) {
      return {
        code: `invalid-edited-args`,
        message: `Rejected tool approvals cannot edit tool arguments.`
      };
    }
    if (n && r !== undefined) {
      let n = ei(e.tool?.inputSchema, r, `invalid-edited-args`);
      if (Q(n)) {
        return Promise.resolve(n).then(n => `valid` in n ? this.validateApprovalPayload(e, t, n.payload) : n);
      } else if (`valid` in n) {
        return this.validateApprovalPayload(e, t, n.payload);
      } else {
        return n;
      }
    }
    return this.validateApprovalPayload(e, t, undefined);
  }
  validateApprovalPayload(e, t, n) {
    let r = t.approved === true;
    let i = this.approvalBranchSchema(e.tool, r);
    let a = t.payload;
    if (i === undefined && a !== undefined) {
      return {
        code: `invalid-payload`,
        message: `This approval branch does not accept a payload.`
      };
    }
    if (i !== undefined && a === undefined) {
      return {
        code: `invalid-payload`,
        message: `This approval branch requires a payload.`
      };
    }
    let o = ei(i, a, `invalid-payload`);
    let s = e => `valid` in e ? {
      valid: true,
      payload: {
        approved: r,
        ...(n === undefined ? {} : {
          editedArgs: n
        }),
        ...(i === undefined ? {} : {
          payload: e.payload
        })
      }
    } : e;
    if (Q(o)) {
      return Promise.resolve(o).then(s);
    } else {
      return s(o);
    }
  }
  approvalBranchSchema(e, t) {
    let n = e?.approvalSchema;
    if (!X(n) || !(`approve` in n) && !(`reject` in n)) {
      return n;
    } else if (t) {
      return n.approve;
    } else {
      return n.reject;
    }
  }
  validationCode(e) {
    if (e.kind === `client-tool-execution`) {
      return `invalid-tool-output`;
    } else {
      return `invalid-payload`;
    }
  }
  resolveBooleanBulk(e) {
    let t = this.items.filter(e => Y(e) && e.kind !== `client-tool-execution`);
    if (!t.every(t => t.kind === `tool-approval` && this.approvalBranchSchema(t.tool, e) === undefined) || t.length === 0) {
      this.addRootError(`unsupported-bulk-operation`, `Boolean bulk resolution requires payloadless tool approvals.`, false);
    } else {
      this.invalidateRetry();
      for (let n of t) {
        n.validationGeneration++;
        n.resolution = D({
          interruptId: n.descriptor.id,
          status: `resolved`,
          payload: {
            approved: e
          }
        });
        n.status = `staged`;
        n.error = undefined;
      }
      this.publish();
      this.maybeSubmit();
    }
  }
  resolveTransaction(e) {
    let t = this.items.map(e => ({
      status: e.status,
      ...(e.resolution === undefined ? {} : {
        resolution: e.resolution
      }),
      ...(e.error === undefined ? {} : {
        error: e.error
      }),
      validationGeneration: e.validationGeneration
    }));
    let n = {
      active: true
    };
    this.activeTransaction = n;
    let r = this.buildSnapshot(n).filter(Kr);
    let i;
    try {
      for (let t of r) {
        let n = e(t);
        if (n !== undefined) {
          i = {
            code: Q(n) ? `async-resolver` : `inactive-transaction`,
            message: Q(n) ? `Interrupt transaction resolvers must be synchronous.` : `Interrupt transaction resolvers must return literal undefined.`
          };
          break;
        }
      }
      if (i === undefined && this.items.some(e => Y(e) && e.kind !== `client-tool-execution` && (e.resolution === undefined || e.status !== `staged`))) {
        i = {
          code: `incomplete-batch`,
          message: `Interrupt transaction did not resolve every item.`
        };
      }
    } catch (e) {
      i = {
        code: `item-validation-failed`,
        message: e instanceof Error ? e.message : String(e)
      };
    } finally {
      n.active = false;
      this.activeTransaction = undefined;
    }
    if (i) {
      this.restoreCheckpoints(t);
      this.addRootError(i.code, i.message, false);
    } else {
      this.publish();
      this.maybeSubmit();
    }
  }
  restoreCheckpoints(e) {
    this.items.forEach((t, n) => {
      let r = e[n];
      if (r) {
        t.status = r.status;
        t.resolution = r.resolution;
        t.error = r.error;
        t.validationGeneration = r.validationGeneration + 1;
      }
    });
    this.publish();
  }
  assertItemMutable(e) {
    if (e && !e.active || this.activeTransaction && e !== this.activeTransaction) {
      throw Error(`Interrupt transaction is inactive.`);
    }
    if (this.resuming) {
      throw Error(`Interrupts cannot be mutated while submitting.`);
    }
  }
  assertRootMutable() {
    if (this.activeTransaction) {
      throw Error(`Interrupt transaction is already active.`);
    }
    if (this.resuming) {
      throw Error(`Interrupts cannot be mutated while submitting.`);
    }
  }
  invalidateRetry() {
    this.retrySubmission = undefined;
  }
  submitBatch(e) {
    let t = {
      submission: e
    };
    this.activeSubmissionOperation = t;
    this.resuming = true;
    this.retrySubmission = undefined;
    for (let e of this.items) {
      if (Y(e)) {
        e.status = `submitting`;
      }
    }
    this.publish();
    this.performSubmission(t);
  }
  async performSubmission(e) {
    try {
      await this.options.submit(e.submission);
    } catch (t) {
      if (this.activeSubmissionOperation !== e) {
        return;
      }
      this.handleSubmissionFailure(t, e.submission);
    } finally {
      if (this.activeSubmissionOperation === e) {
        this.activeSubmissionOperation = undefined;
        this.resuming = false;
        this.publish();
      }
    }
  }
  handleSubmissionFailure(e, t) {
    let n = ii(e);
    if (n.length === 0) {
      let n = e instanceof Error ? e.message : String(e);
      this.addRootError(`transport`, n, true, `transport`);
      this.retrySubmission = t;
      for (let e of this.items) {
        if (Y(e)) {
          e.status = `error`;
        }
      }
      return;
    }
    let r = n.filter(e => ci(e, t));
    if (r.length !== n.length) {
      this.addRootError(`protocol`, `Interrupt submission errors did not match the active batch.`, false);
    }
    let i = false;
    let a = false;
    let o = [];
    for (let e of r) {
      if (e.code === `stale` || e.code === `expired` || e.code === `conflict`) {
        i = true;
      }
      a ||= e.retryable;
      if (e.scope === `item`) {
        let t = this.items.find(t => Y(t) && t.descriptor.id === e.interruptId);
        if (t) {
          t.status = `error`;
          t.error = D(e);
        }
      } else {
        o.push(D(e));
      }
    }
    let s = si(this.rootErrors, this.submissionRootErrors, o);
    this.rootErrors = s.rootErrors;
    this.submissionRootErrors = s.submissionRootErrors;
    for (let e of this.items) {
      if (Y(e) && e.status === `submitting`) {
        e.status = `error`;
      }
    }
    this.retrySubmission = a && !i ? t : undefined;
  }
  addRootError(e, t, n, r = `client`) {
    let i = this.requireHydration();
    this.rootErrors = Object.freeze([...this.rootErrors, Object.freeze({
      scope: `batch`,
      code: e,
      message: t,
      source: r,
      retryable: n,
      interruptIds: Object.freeze(this.items.filter(Y).map(e => e.descriptor.id)),
      threadId: i.threadId,
      interruptedRunId: i.interruptedRunId,
      generation: i.generation
    })]);
    this.publish();
  }
  findItem(e) {
    let t = this.items.find(t => t.descriptor.id === e);
    if (!t) {
      throw Error(`Unknown interrupt: ${e}`);
    }
    return t;
  }
  requireHydration() {
    if (!this.hydration) {
      throw Error(`InterruptManager is not hydrated.`);
    }
    return this.hydration;
  }
  itemError(e, t, n, r) {
    let i = this.requireHydration();
    return Object.freeze({
      scope: `item`,
      interruptId: e,
      code: t,
      message: n,
      ...(r === undefined ? {} : {
        path: Object.freeze([...r])
      }),
      source: `client`,
      retryable: false,
      threadId: i.threadId,
      interruptedRunId: i.interruptedRunId,
      generation: i.generation
    });
  }
};
var fi = 8;
function pi(e, t) {
  return new Promise((n, r) => {
    let i = () => r(Object.assign(Error(`Aborted`), {
      name: `AbortError`
    }));
    if (t.aborted) {
      return i();
    }
    t.addEventListener(`abort`, i, {
      once: true
    });
    e.then(n, r).finally(() => {
      t.removeEventListener(`abort`, i);
    });
  });
}
function mi() {
  let {
    scheduler: e
  } = globalThis;
  if (e?.yield) {
    return e.yield();
  } else {
    return new Promise(e => setTimeout(e, 0));
  }
}
function hi(e) {
  let t = new Set();
  for (let n of e ?? []) {
    if (t.has(n.id)) {
      throw Error(`Duplicate interrupt definition id: ${n.id}`);
    }
    t.add(n.id);
  }
}
function gi(e) {
  let {
    connection: t,
    fetcher: n
  } = e;
  if (t && n) {
    throw Error("ChatClient: pass either `connection` or `fetcher`, not both.");
  }
  if (t) {
    return t;
  }
  if (n) {
    return Fr(n);
  }
  throw Error("ChatClient: either `connection` or `fetcher` is required.");
}
function _i(e) {
  return `connect` in e;
}
function vi(e) {
  if (e.type !== `RUN_FINISHED` || e.outcome?.type === `interrupt` || N(e)?.loopStopped === true) {
    return false;
  }
  let t = e;
  if (t.finishReason === undefined) {
    return N(e)?.finishReason === `tool_calls`;
  } else {
    return t.finishReason === `tool_calls`;
  }
}
function yi(e) {
  let t = {
    whenBusy: `queue`,
    drain: `fifo`,
    onOverflow: `reject`
  };
  if (!e) {
    return t;
  }
  if (typeof e == `string`) {
    return {
      ...t,
      whenBusy: e
    };
  }
  if (typeof e == `function`) {
    return {
      ...t,
      strategy: e
    };
  }
  let n = e.maxSize;
  if (n !== undefined && (!Number.isInteger(n) || n < 0)) {
    throw Error(`ChatClient: queue.maxSize must be a non-negative integer`);
  }
  return {
    whenBusy: e.whenBusy ?? `queue`,
    drain: e.drain ?? `fifo`,
    onOverflow: e.onOverflow ?? `reject`,
    ...(n === undefined ? {} : {
      maxSize: n
    })
  };
}
function bi(e) {
  let t = e.at(-1)?.body;
  let n = [];
  for (let t of e) {
    if (typeof t.content != `string`) {
      break;
    }
    n.push(t.content);
  }
  if (n.length === e.length) {
    return {
      content: n.join(`
`),
      ...(t === undefined ? {} : {
        body: t
      })
    };
  }
  let r = [];
  let i;
  for (let t of e) {
    if (typeof t.content == `string`) {
      r.push({
        type: `text`,
        content: t.content
      });
    } else {
      if (typeof t.content.content == `string`) {
        r.push({
          type: `text`,
          content: t.content.content
        });
      } else {
        r.push(...t.content.content);
      }
      i = M(i, t.content.metadata);
    }
  }
  return {
    content: {
      content: r,
      ...(i === undefined ? {} : {
        metadata: i
      })
    },
    ...(t === undefined ? {} : {
      body: t
    })
  };
}
function xi(e) {
  if (typeof e == `object` && e && !Array.isArray(e) && `approved` in e && typeof e.approved == `boolean`) {
    return e.approved;
  }
}
function Si(e, t, n) {
  let r = Ge(n.tool.approvalSchema, n.tool.inputSchema);
  return Sn({
    id: e,
    reason: `tool_call`,
    message: `Approval required to run ${n.toolName}`,
    toolCallId: n.toolCallId,
    responseSchema: r.responseSchema,
    metadata: {
      kind: `approval`,
      toolName: n.toolName,
      input: n.input
    }
  }, {
    v: 1,
    kind: `tool-approval`,
    interruptId: e,
    interruptedRunId: t,
    generation: 0,
    toolName: n.toolName,
    toolCallId: n.toolCallId,
    originalArgs: n.input,
    inputSchemaHash: Ke(n.tool.inputSchema),
    approvalSchemaHash: r.approvalSchemaHash,
    responseSchemaHash: r.responseSchemaHash
  });
}
function Ci(e) {
  let t = e;
  if (typeof t != `object` || !t || !(`resumeState` in t)) {
    return;
  }
  let n = t.resumeState;
  if (typeof n == `object` && n && `threadId` in n && typeof n.threadId == `string` && n.threadId.length !== 0 && `runId` in n && typeof n.runId == `string` && n.runId.length !== 0) {
    return {
      threadId: n.threadId,
      runId: n.runId
    };
  }
}
var wi = 2000;
var Ti = new Set([`TEXT_MESSAGE_START`, `TEXT_MESSAGE_CONTENT`, `TEXT_MESSAGE_CHUNK`, `REASONING_MESSAGE_CONTENT`, `REASONING_MESSAGE_CHUNK`, `TOOL_CALL_START`, `TOOL_CALL_CHUNK`, `MESSAGES_SNAPSHOT`, `SUBAGENT_STARTED`]);
function Ei(e) {
  if (e.type === `REASONING_ENCRYPTED_VALUE`) {
    return e.subtype === `message` && typeof e.encryptedValue == `string` && e.encryptedValue.length > 0;
  } else {
    return Ti.has(e.type);
  }
}
function Di(e) {
  return e.map(e => ({
    ...e,
    parts: e.parts.map(e => Object.isFrozen(e) ? e.type === `subagent` ? {
      ...e,
      subagent: {
        ...e.subagent,
        messages: Di(e.subagent.messages)
      }
    } : {
      ...e
    } : e)
  }));
}
function Oi(e) {
  let t = [];
  for (let n of e) {
    for (let e of n.parts) {
      if (e.type === `subagent`) {
        t.push(e);
        t.push(...Oi(e.subagent.messages));
      }
    }
  }
  return t;
}
function ki(e) {
  if (`subagentRunId` in e && typeof e.subagentRunId == `string`) {
    return e.subagentRunId;
  }
}
var Ai = 64;
function ji(e) {
  if (Array.isArray(e)) {
    return e.map(ji);
  }
  if (e instanceof Date) {
    return new Date(e.getTime());
  }
  if (typeof e != `object` || !e) {
    return e;
  }
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    if (typeof r != `function`) {
      t[n] = ji(r);
    }
  }
  return t;
}
var Mi = class {
  processor;
  subagentHandles = new Map();
  stoppedSubagentIds = new Set();
  connection;
  threadId;
  persistor;
  clearedStreamTracker = new Wr();
  snapshotAtom = i({
    messages: [],
    status: `ready`,
    isLoading: false,
    error: undefined,
    isSubscribed: false,
    connectionStatus: `disconnected`,
    sessionGenerating: false,
    queue: [],
    runId: null,
    hasOlderMessages: false,
    isHydrating: false,
    interruptState: {
      interrupts: Object.freeze([]),
      interruptErrors: Object.freeze([]),
      resuming: false
    }
  });
  get status() {
    return this.snapshotAtom.get().status;
  }
  get isLoading() {
    return this.snapshotAtom.get().isLoading;
  }
  get error() {
    return this.snapshotAtom.get().error;
  }
  get isSubscribed() {
    return this.snapshotAtom.get().isSubscribed;
  }
  get connectionStatus() {
    return this.snapshotAtom.get().connectionStatus;
  }
  get sessionGenerating() {
    return this.snapshotAtom.get().sessionGenerating;
  }
  get hasOlderMessages() {
    return this.snapshotAtom.get().hasOlderMessages;
  }
  get isHydrating() {
    return this.snapshotAtom.get().isHydrating;
  }
  get currentRunId() {
    return this.snapshotAtom.get().runId;
  }
  lastResume = null;
  runParents = new Map();
  supersededInterruptRunIds = new Set();
  rejoinedRunId = null;
  interruptManager;
  activeInterruptSubmission;
  interruptSubmissionFailure;
  joinedRunWaiters = new Map();
  pendingResumeParentRunId = null;
  pendingResumeThreadId = null;
  pendingResumeItems = null;
  activeResumeThreadId = null;
  activeResumeRunId = null;
  forwardedPropsOption = {};
  byok;
  byokProvider;
  context = undefined;
  pendingMessageBody = undefined;
  queueConfig;
  messageQueue = [];
  sendInFlight = false;
  messageQueueDraining = false;
  stopMessageQueueDrain = false;
  deliverClaim = false;
  abortController = null;
  clientToolsRef;
  devtoolsBridge;
  events;
  currentStreamId = null;
  currentMessageId = null;
  postStreamActions = [];
  pendingToolExecutions = new Map();
  handingOverPendingToolCalls = false;
  pendingLocalApprovals = [];
  localApprovals = null;
  activeClientTools = null;
  activeContext = undefined;
  continuationPending = false;
  subscriptionAbortController = null;
  clientToolAbortController = new AbortController();
  processingResolve = null;
  connectionDrainsOnSend = false;
  errorReportedGeneration = null;
  streamGeneration = 0;
  continuationGeneration = 0;
  streamContinuationGeneration = 0;
  continuationSkipped = false;
  draining = false;
  activeRunIds = new Set();
  disposed = false;
  hydrationError;
  tailing = false;
  hydrationInFlight;
  storeHydrating = false;
  rejoinRunId;
  cachesMessages;
  historyPageSize;
  olderMessagesCursor;
  knownServerMessageIds = new Set();
  loadOlderMessagesInFlight = false;
  historyGeneration = 0;
  devtoolsMounted = false;
  callbacksRef;
  constructor(e) {
    hi(e.interrupts);
    if (typeof e.threadId != `string` || e.threadId === ``) {
      throw Error(`ChatClient: threadId is required (a non-empty string).`);
    }
    this.threadId = e.threadId;
    let t = true;
    if (e.persistence === true) {
      t = false;
      this.historyPageSize = e.history?.pageSize;
    } else {
      if (e.persistence) {
        this.persistor = new Br(e.persistence, e.threadId, e => this.processor.setMessages(e), e => this.applyPersistedResume(e));
      }
      this.historyPageSize = undefined;
    }
    this.forwardedPropsOption = e.forwardedProps || {};
    this.byok = e.byok;
    this.byokProvider = e.byokProvider;
    this.context = e.context;
    this.queueConfig = yi(e.queue);
    let n = gi(e);
    this.connectionDrainsOnSend = _i(n);
    this.connection = Pr(n);
    this.clientToolsRef = {
      current: new Map()
    };
    if (e.tools) {
      for (let t of e.tools) {
        this.clientToolsRef.current.set(t.name, t);
      }
    }
    this.devtoolsBridge = (e.devtoolsBridgeFactory ?? ge)(this.buildDevtoolsBridgeOptions(e.devtools));
    this.events = this.devtoolsBridge.events;
    this.callbacksRef = {
      current: {
        onResponse: e.onResponse || (() => {}),
        onChunk: e.onChunk || (() => {}),
        onFinish: e.onFinish || (() => {}),
        onError: e.onError || (() => {}),
        onMessagesChange: e.onMessagesChange || (() => {}),
        onLoadingChange: e.onLoadingChange || (() => {}),
        onErrorChange: e.onErrorChange || (() => {}),
        onStatusChange: e.onStatusChange || (() => {}),
        onSubscriptionChange: e.onSubscriptionChange || (() => {}),
        onConnectionStatusChange: e.onConnectionStatusChange || (() => {}),
        onSessionGeneratingChange: e.onSessionGeneratingChange || (() => {}),
        onHydratingChange: e.onHydratingChange || (() => {}),
        onQueueChange: e.onQueueChange || (() => {}),
        onResumeStateChange: e.onResumeStateChange || (() => {}),
        onRunIdChange: e.onRunIdChange || (() => {}),
        onInterruptStateChange: e.onInterruptStateChange || (() => {}),
        onCustomEvent: e.onCustomEvent || (() => {})
      }
    };
    this.interruptManager = new di({
      ...(e.tools === undefined ? {} : {
        tools: e.tools
      }),
      ...(e.interrupts === undefined ? {} : {
        interrupts: e.interrupts
      }),
      submit: e => this.submitInterruptBatch(e),
      onChange: e => this.notifyResumeStateChange(e)
    });
    if (e.initialResumeSnapshot) {
      this.applyResumeSnapshot(e.initialResumeSnapshot);
    }
    let r = this.persistor?.readInitial();
    let i = r instanceof Promise ? undefined : r;
    let a = i ? i.messages : e.initialMessages && Di(e.initialMessages);
    let o = null;
    if (i?.resume) {
      let e = i.resume;
      if (Array.isArray(e.pendingInterrupts) && e.pendingInterrupts.length > 0) {
        this.applyResumeSnapshot(e);
      } else if (e.resumeState.runId) {
        o = e.resumeState.runId;
      }
    }
    if (!o && e.initialResumeSnapshot) {
      let t = e.initialResumeSnapshot;
      if ((!Array.isArray(t.pendingInterrupts) || !(t.pendingInterrupts.length > 0)) && t.resumeState.runId) {
        o = t.resumeState.runId;
      }
    }
    this.processor = new cr({
      ...(e.streamProcessor?.chunkStrategy ? {
        chunkStrategy: e.streamProcessor.chunkStrategy
      } : {}),
      ...(a ? {
        initialMessages: a
      } : {}),
      events: {
        onMessagesChange: e => {
          this.syncSubagentHandles();
          this.persistor?.notifyMessagesChanged(e);
          d(this.snapshotAtom, {
            messages: u(this.frozenMessages, e)
          });
          this.callbacksRef.current.onMessagesChange(e);
          this.queueDevtoolsSnapshot();
        },
        onStreamStart: () => {
          this.setStatus(`streaming`);
          let e = this.processor.getCurrentAssistantMessageId();
          if (!e) {
            return;
          }
          let t = this.processor.getMessages().find(t => t.id === e);
          if (t) {
            this.currentMessageId = t.id;
            this.events.messageAppended(t, this.currentStreamId || undefined);
          }
        },
        onStreamEnd: e => {
          this.callbacksRef.current.onFinish(e);
          this.setStatus(`ready`);
          this.resolveProcessing();
        },
        onError: e => {
          this.reportStreamError(e);
        },
        onTextUpdate: (e, t) => {
          if (this.currentStreamId) {
            this.events.textUpdated(this.currentStreamId, e, t);
          }
        },
        onThinkingUpdate: (e, t, n) => {
          if (this.currentStreamId) {
            this.events.thinkingUpdated(this.currentStreamId, e, n, undefined);
          }
        },
        onStructuredOutputChange: e => {
          let t = this.devtoolsBridge.resolveStreamId();
          let n = e.phase === `start` ? `structured-output:started` : e.phase === `complete` ? `structured-output:completed` : e.phase === `error` ? `structured-output:errored` : `structured-output:updated`;
          this.currentMessageId = e.messageId;
          this.events.structuredOutputChanged(n, t, e.messageId, {
            status: e.status,
            raw: e.raw,
            ...(e.partial === undefined ? {} : {
              partial: e.partial
            }),
            ...(e.data === undefined ? {} : {
              data: e.data
            }),
            ...(e.reasoning === undefined ? {} : {
              reasoning: e.reasoning
            }),
            ...(e.errorMessage === undefined ? {} : {
              errorMessage: e.errorMessage
            }),
            ...(e.delta === undefined ? {} : {
              delta: e.delta
            })
          });
        },
        onToolCallStateChange: (e, t, n, r) => {
          let i = this.processor.getMessages().find(t => t.id === e)?.parts.find(e => e.type === `tool-call` && e.id === t)?.name || `unknown`;
          if (this.currentStreamId) {
            this.events.toolCallStateChanged(this.currentStreamId, e, t, i, n, r);
          }
        },
        onToolCall: e => {
          let t = (this.activeClientTools ?? this.clientToolsRef.current).get(e.toolName);
          if (this.handingOverPendingToolCalls && t?.needsApproval === true) {
            this.pendingLocalApprovals.push({
              ...e,
              tool: t
            });
          } else if (t) {
            this.runClientTool(e, t);
          }
        },
        onApprovalRequest: e => {
          let t = this.devtoolsBridge.resolveStreamId();
          let n = this.findMessageIdForToolCall(e.toolCallId) ?? this.currentMessageId ?? ``;
          this.events.approvalRequested(t, n, e.toolCallId, e.toolName, e.input, e.approvalId);
        },
        onCustomEvent: (e, t, n) => {
          if (e === `memory:state`) {
            this.devtoolsBridge.recordMemoryState(t);
          }
          if (e === `compaction:started` || e === `compaction:state` || e === `compaction:ended`) {
            this.devtoolsBridge.recordCompactionEvent(e, t);
          }
          if (e === `skills:state`) {
            this.devtoolsBridge.recordSkillsState(t);
          }
          this.callbacksRef.current.onCustomEvent(e, t, n);
        }
      }
    });
    this.syncSubagentHandles();
    let s = this.persistor?.hydrateAsync(r);
    if (s) {
      this.storeHydrating = true;
      s.finally(() => {
        this.storeHydrating = false;
        this.syncIsHydrating();
      });
    }
    this.rejoinRunId = o;
    this.cachesMessages = t;
    this.snapshotAtom.set(this.readSnapshot(this.storeHydrating || !t && !!this.connection.hydrate));
  }
  attach() {
    if (!this.disposed && !this.tailing) {
      this.tailing = true;
      if (this.rejoinRunId) {
        this.maybeRejoinInFlight(this.rejoinRunId);
      }
      if (!this.cachesMessages && this.connection.hydrate) {
        this.hydrateFromServer();
      }
    }
  }
  detach() {
    if (this.tailing) {
      this.tailing = false;
      this.cancelInFlightStream({
        setReadyStatus: true
      });
      this.rejoinedRunId = null;
    }
  }
  applyResumeSnapshot(e) {
    let t = Ci(e);
    if (t === undefined) {
      this.interruptManager.reset({
        source: `hydrate`
      });
      return;
    }
    this.lastResume = t;
    let n = Array.isArray(e.pendingInterrupts) ? e.pendingInterrupts : [];
    if (n.length === 0) {
      this.interruptManager.reset({
        source: `hydrate`
      });
      return;
    }
    let r = this.interruptGeneration(n);
    this.interruptManager.hydrate({
      threadId: t.threadId,
      interruptedRunId: t.runId,
      generation: r,
      interrupts: n
    }, `hydrate`);
  }
  applyPersistedResume(e) {
    this.applyResumeSnapshot(e);
    let t = Array.isArray(e.pendingInterrupts) && e.pendingInterrupts.length > 0;
    let n = e.resumeState?.runId;
    if (!t && n) {
      this.maybeRejoinInFlight(n);
    }
  }
  maybeRejoinInFlight(e) {
    if (this.connection.joinRun && !this.disposed && this.tailing && this.rejoinedRunId !== e) {
      if (!this.isLoading && !this.abortController) {
        this.rejoinedRunId = e;
        this.resumeInFlightRun(e);
      }
    }
  }
  hydrateFromServer() {
    let e = this.connection.hydrate;
    if (!e || this.isLoading || this.abortController || this.disposed) {
      this.syncIsHydrating();
      return;
    }
    if (this.hydrationInFlight === this.historyGeneration) {
      return;
    }
    let t = this.historyPageSize;
    let n = t === undefined ? undefined : {
      limit: t
    };
    (async () => {
      let t;
      let r = this.historyGeneration;
      this.hydrationInFlight = r;
      this.syncIsHydrating();
      let i = () => this.hydrationInFlight === r && r === this.historyGeneration;
      let a;
      try {
        t = await e(this.threadId, n);
      } catch (e) {
        if (i()) {
          this.failHydration(e);
        }
        return;
      } finally {
        a = i();
        if (this.hydrationInFlight === r) {
          this.hydrationInFlight = undefined;
        }
      }
      if (a && !this.disposed && this.tailing && !this.isLoading && !this.abortController) {
        if (this.hydrationError && this.error === this.hydrationError) {
          this.setError(undefined);
          this.setStatus(`ready`);
        }
        this.hydrationError = undefined;
        this.applyHydrationPage(t.page);
        if (t.messages.length > 0) {
          let e = we(t.messages);
          this.processor.setMessages(e);
          this.rememberServerMessageIds(e);
        }
        if (t.interrupts && t.interrupts.pending.length > 0 && (!t.activeRun?.runId || t.activeRun.runId === t.interrupts.runId)) {
          this.applyResumeSnapshot({
            resumeState: {
              threadId: this.threadId,
              runId: t.interrupts.runId
            },
            pendingInterrupts: t.interrupts.pending
          });
        } else if (t.activeRun?.runId) {
          this.maybeRejoinInFlight(t.activeRun.runId);
        }
      }
    })().finally(() => this.syncIsHydrating());
  }
  failHydration(e) {
    if (this.disposed || !this.tailing || this.isLoading || this.abortController) {
      return;
    }
    let t = e instanceof Error ? e : Error(String(e));
    if (t instanceof _) {
      this.byok?.request(t.provider, `missing`);
    }
    if (t instanceof v && t.reason === `locked`) {
      this.byok?.request(t.provider, `locked`);
    }
    this.hydrationError = t;
    this.setStatus(`error`);
    this.setError(t);
    this.callbacksRef.current.onError(t);
  }
  mountDevtools() {
    if (!this.devtoolsMounted) {
      this.devtoolsMounted = true;
      this.devtoolsBridge.mountWithTools(this.processor.getMessages().length);
    }
  }
  drainIgnoredRunlessChunk(e) {
    if (e.type !== `RUN_ERROR`) {
      return;
    }
    let t = this.clearedStreamTracker.takeRunlessRunId();
    if (t) {
      this.activeRunIds.delete(t);
      this.setSessionGenerating(this.activeRunIds.size > 0);
      this.resolveProcessing();
    }
  }
  retireIgnoredClearedTerminalChunk(e) {
    if (e.type !== `RUN_FINISHED` && e.type !== `RUN_ERROR`) {
      return;
    }
    let t = J(e) ?? this.clearedStreamTracker.takeRunlessRunId();
    if (t) {
      this.activeRunIds.delete(t);
      this.setSessionGenerating(this.activeRunIds.size > 0);
      if (!J(e)) {
        this.resolveProcessing();
      }
    }
  }
  updateRunLifecycle(e, t) {
    if (e.type === `RUN_STARTED`) {
      let t = J(e) ?? e.runId;
      let n = `parentRunId` in e && typeof e.parentRunId == `string` ? e.parentRunId : undefined;
      if (n) {
        this.runParents.set(t, n);
        if (this.supersededInterruptRunIds.has(t)) {
          this.markLineageAnswered(n);
        }
      }
      this.activeResumeThreadId = `threadId` in e && typeof e.threadId == `string` ? e.threadId : this.activeResumeThreadId;
      this.activeResumeRunId = t;
      let r = this.supersededInterruptRunIds.has(t) && !this.isLoading;
      if (!r) {
        this.activeRunIds.add(t);
        this.clearedStreamTracker.onRunStarted(t);
        this.setSessionGenerating(true);
      }
      if (this.persistor && this.connection.joinRun && !this.lastResume && !r) {
        this.persistResumeSnapshot({
          threadId: this.activeResumeThreadId ?? this.threadId,
          runId: t
        });
      }
      if (this.lastResume && this.supersededInterruptRunIds.has(this.lastResume.runId)) {
        this.lastResume = null;
        this.persistor?.persistResumeSnapshot(null);
        this.interruptManager.reset();
      }
      return;
    }
    if (e.type !== `RUN_FINISHED` && e.type !== `RUN_ERROR`) {
      return;
    }
    let n = J(e);
    if (n) {
      this.activeRunIds.delete(n);
      this.clearedStreamTracker.onRunSettled(n);
    } else if (e.type === `RUN_ERROR`) {
      this.activeRunIds.clear();
      this.clearedStreamTracker.onSessionRunError();
    }
    this.setSessionGenerating(this.activeRunIds.size > 0);
    let r = e.type === `RUN_FINISHED` && vi(e);
    if (t?.resolveProcessing !== false && !r) {
      this.resolveProcessing();
    }
  }
  observeInterruptState(e) {
    if (e.type !== `RUN_FINISHED` && e.type !== `RUN_ERROR` || this.activeInterruptSubmission && e.type === `RUN_ERROR`) {
      return;
    }
    let t = J(e);
    let n = `threadId` in e && typeof e.threadId == `string` ? e.threadId : this.activeResumeThreadId;
    if (t && !vi(e) && (e.type === `RUN_ERROR` || e.type === `RUN_FINISHED` && e.outcome?.type !== `interrupt`)) {
      this.markLineageAnswered(t);
    }
    if (e.type === `RUN_FINISHED` && e.outcome?.type === `interrupt`) {
      let r = this.currentRunId ?? t ?? this.activeResumeRunId ?? ``;
      if (r && this.supersededInterruptRunIds.has(r)) {
        return;
      }
      this.lastResume = {
        threadId: n ?? this.threadId,
        runId: r
      };
      this.interruptManager.hydrate({
        threadId: this.lastResume.threadId,
        interruptedRunId: r,
        generation: this.interruptGeneration(e.outcome.interrupts),
        interrupts: e.outcome.interrupts
      }, `live`);
      return;
    }
    let r = e.type === `RUN_ERROR` && !t;
    let i = !!t && this.lastResume?.runId === t;
    let a = !!t && this.currentRunId === t || !!this.currentRunId && this.lastResume?.runId === this.currentRunId;
    let o = !!this.isLoading && !!t && (t === this.activeResumeRunId || t === this.currentRunId);
    let s = this.isLoading && e.type === `RUN_FINISHED` && !t;
    let c = !!this.activeInterruptSubmission && !!this.isLoading && e.type === `RUN_FINISHED` && e.outcome?.type !== `interrupt`;
    let l = !!this.lastResume && !!this.supersededInterruptRunIds.has(this.lastResume.runId);
    if (r || i || a || o || s || c || l) {
      this.lastResume = null;
      this.persistor?.persistResumeSnapshot(null);
      this.interruptManager.reset();
    } else {
      this.notifyResumeStateChange(`live`);
    }
  }
  markLineageAnswered(e) {
    let t = e;
    let n = 0;
    while (t !== undefined && n < Ai) {
      if (this.supersededInterruptRunIds.has(t)) {
        return;
      }
      this.supersededInterruptRunIds.add(t);
      t = this.runParents.get(t);
      n++;
    }
  }
  getResumeState() {
    if (this.lastResume) {
      return {
        ...this.lastResume
      };
    } else {
      return null;
    }
  }
  getCurrentRunId() {
    return this.currentRunId;
  }
  setCurrentRunId(e) {
    if (this.currentRunId !== e) {
      d(this.snapshotAtom, {
        runId: e
      });
      this.callbacksRef.current.onRunIdChange(e);
    }
  }
  getInterruptState() {
    return this.interruptManager.getState();
  }
  getInterrupts() {
    return this.interruptManager.getInterrupts();
  }
  resolveInterrupts(e) {
    this.interruptManager.resolve(e);
  }
  cancelInterrupts() {
    this.interruptManager.cancel();
  }
  retryInterrupts() {
    this.interruptManager.retry();
  }
  resumeInterruptsUnsafe(e, t) {
    let n = t ?? this.lastResume;
    if (n) {
      return this.resumeInterruptsUnsafeForGeneration(e, n, this.continuationGeneration);
    } else {
      return Promise.resolve(false);
    }
  }
  resumeInterruptsUnsafeForGeneration(e, t, n) {
    if (n === this.continuationGeneration) {
      if (this.isLoading) {
        return new Promise((r, i) => {
          this.queuePostStreamAction(async () => {
            try {
              r(await this.resumeInterruptsUnsafeForGeneration(e, t, n));
            } catch (e) {
              i(e);
            }
          });
        });
      } else {
        this.pendingResumeThreadId = t.threadId;
        this.pendingResumeParentRunId = t.runId;
        this.pendingResumeItems = [...e];
        return this.streamResponse();
      }
    } else {
      return Promise.resolve(false);
    }
  }
  async submitInterruptBatch(e) {
    let t = this.localApprovals;
    if (t?.runId === e.interruptedRunId) {
      this.localApprovals = null;
      this.interruptManager.reset();
      for (let n of e.resolutions) {
        let e = t.calls.get(n.interruptId);
        if (e) {
          this.answerLocalApproval(e, n.payload);
        }
      }
      return;
    }
    let n = this.continuationGeneration;
    this.activeInterruptSubmission = e;
    this.interruptSubmissionFailure = undefined;
    for (let t of e.resolutions) {
      let e = xi(t.payload);
      if (e === undefined) {
        continue;
      }
      let n = t.interruptId;
      this.processor.addToolApprovalResponse(n, e);
    }
    let r = await this.resumeInterruptsUnsafeForGeneration([...e.resolutions], {
      threadId: e.threadId,
      runId: e.interruptedRunId
    }, n).finally(() => {
      if (this.activeInterruptSubmission === e) {
        this.activeInterruptSubmission = undefined;
      }
    });
    if (n !== this.continuationGeneration) {
      return;
    }
    let i = this.takeInterruptSubmissionFailure();
    if (i !== undefined) {
      throw {
        errors: i.errors
      };
    }
    if (!r) {
      throw Error(`Interrupt continuation could not be started.`);
    }
    if (this.lastResume?.runId === e.interruptedRunId) {
      this.lastResume = null;
      this.interruptManager.reset();
    }
  }
  takeInterruptSubmissionFailure() {
    let e = this.interruptSubmissionFailure;
    this.interruptSubmissionFailure = undefined;
    return e;
  }
  interruptGeneration(e) {
    let t;
    for (let n of e) {
      let e = n.metadata?.[`tanstack:interruptBinding`];
      if (typeof e != `object` || !e || !(`generation` in e) || typeof e.generation != `number` || !Number.isInteger(e.generation) || e.generation < 0 || t !== undefined && t !== e.generation) {
        return 0;
      }
      t = e.generation;
    }
    return t ?? 0;
  }
  generateUniqueId(e) {
    return `${e}-${Date.now()}-${Math.random().toString(36).substring(7)}`;
  }
  frozenMessages = new WeakMap();
  freezeSnapshotQueue(e) {
    return Object.freeze(e.map(e => {
      if (typeof e.content != `object`) {
        return Object.freeze({
          ...e
        });
      }
      let t = Array.isArray(e.content.content) ? Object.freeze(e.content.content.map(e => c(e))) : e.content.content;
      return Object.freeze({
        ...e,
        content: Object.freeze({
          ...e.content,
          content: t
        })
      });
    }));
  }
  readSnapshot(e) {
    return Object.freeze({
      ...this.snapshotAtom.get(),
      messages: u(this.frozenMessages, this.processor.getMessages()),
      queue: this.freezeSnapshotQueue(this.getQueue()),
      isHydrating: e,
      interruptState: this.interruptManager.getState()
    });
  }
  subscribeSnapshot = e => p(this.snapshotAtom, e);
  getSnapshot = () => this.snapshotAtom.get();
  setIsLoading(e) {
    d(this.snapshotAtom, {
      isLoading: e
    });
    this.callbacksRef.current.onLoadingChange(e);
    this.events.loadingChanged(e);
    if (e) {
      this.supersedeHydration();
    }
  }
  supersedeHydration() {
    this.hydrationInFlight = undefined;
    this.storeHydrating = false;
    this.syncIsHydrating();
  }
  setStatus(e) {
    d(this.snapshotAtom, {
      status: e
    });
    this.callbacksRef.current.onStatusChange(e);
    this.devtoolsBridge.emitSnapshot();
  }
  setIsSubscribed(e) {
    d(this.snapshotAtom, {
      isSubscribed: e
    });
    this.callbacksRef.current.onSubscriptionChange(e);
    this.devtoolsBridge.emitSnapshot();
  }
  setConnectionStatus(e) {
    d(this.snapshotAtom, {
      connectionStatus: e
    });
    this.callbacksRef.current.onConnectionStatusChange(e);
    this.devtoolsBridge.emitSnapshot();
  }
  syncIsHydrating() {
    let e = this.hydrationInFlight !== undefined || this.storeHydrating;
    if (this.isHydrating !== e) {
      d(this.snapshotAtom, {
        isHydrating: e
      });
      this.callbacksRef.current.onHydratingChange(e);
    }
  }
  setSessionGenerating(e) {
    if (this.sessionGenerating !== e) {
      d(this.snapshotAtom, {
        sessionGenerating: e
      });
      this.callbacksRef.current.onSessionGeneratingChange(e);
      this.devtoolsBridge.emitSnapshot();
    }
  }
  notifyResumeStateChange(e) {
    let t = this.getResumeState();
    let n = this.interruptManager.getState();
    d(this.snapshotAtom, {
      interruptState: n
    });
    this.persistResumeSnapshot(t);
    this.callbacksRef.current.onResumeStateChange(t, n.interrupts);
    this.callbacksRef.current.onInterruptStateChange(n, {
      source: e
    });
  }
  persistResumeSnapshot(e) {
    if (!this.persistor) {
      return;
    }
    if (!e) {
      this.persistor.persistResumeSnapshot(null);
      return;
    }
    let t = this.interruptManager.getDescriptors();
    this.persistor.persistResumeSnapshot({
      resumeState: e,
      ...(t.length > 0 ? {
        pendingInterrupts: [...t]
      } : {})
    });
  }
  resetSessionGenerating(e) {
    this.activeRunIds.clear();
    if (!e?.preserveClearedStreamTracking) {
      this.clearedStreamTracker.resetActiveRuns();
    }
    this.setSessionGenerating(false);
  }
  setError(e) {
    d(this.snapshotAtom, {
      error: e
    });
    this.callbacksRef.current.onErrorChange(e);
    this.events.errorChanged(e?.message || null);
  }
  buildDevtoolsBridgeOptions(e) {
    return {
      hookId: this.threadId,
      clientId: this.threadId,
      threadId: this.threadId,
      metadata: {
        hookName: e?.hookName ?? `useChat`,
        outputKind: e?.outputKind ?? `chat`,
        ...(e?.framework ? {
          framework: e.framework
        } : {}),
        ...(e?.name ? {
          name: e.name
        } : {})
      },
      getSnapshot: () => this.getDevtoolsSnapshot(),
      getTools: () => this.clientToolsRef.current.values(),
      getMessages: () => this.processor.getMessages(),
      setMessages: e => {
        this.processor.setMessages(e);
      },
      addToolResult: (e, t, n) => {
        this.processor.addToolResult(e, t, n);
      },
      generateId: e => this.generateUniqueId(e)
    };
  }
  getDevtoolsSnapshot() {
    return {
      messages: ji(this.processor.getMessages()),
      status: this.status,
      isLoading: this.isLoading,
      isSubscribed: this.isSubscribed,
      connectionStatus: this.connectionStatus,
      sessionGenerating: this.sessionGenerating,
      activeRunIds: Array.from(this.activeRunIds),
      queue: this.getQueue(),
      ...(this.error ? {
        error: this.error.message
      } : {})
    };
  }
  findMessageIdForToolCall(e) {
    let t = this.processor.getMessages();
    for (let n of t) {
      if (n.parts.find(t => t.type === `tool-call` && t.id === e)) {
        return n.id;
      }
    }
  }
  abortSubscriptionLoop() {
    this.subscriptionAbortController?.abort();
    this.subscriptionAbortController = null;
  }
  resolveProcessing() {
    this.processingResolve?.();
    this.processingResolve = null;
  }
  cancelInFlightStream(e) {
    this.abortController?.abort();
    this.abortController = null;
    if (e?.abortSubscription) {
      this.abortSubscriptionLoop();
    }
    this.resolveProcessing();
    this.setIsLoading(false);
    this.deliverClaim = false;
    if (e?.setReadyStatus) {
      this.setStatus(`ready`);
    }
  }
  reportStreamError(e) {
    let t = this.errorReportedGeneration === this.streamGeneration;
    this.setError(e);
    if (this.isLoading || this.status === `submitted` || this.status === `streaming`) {
      this.setStatus(`error`);
    }
    if (!t) {
      this.errorReportedGeneration = this.streamGeneration;
      this.callbacksRef.current.onError(e);
    }
  }
  startSubscription() {
    this.subscriptionAbortController = new AbortController();
    let e = this.subscriptionAbortController.signal;
    this.consumeSubscription(e).catch(e => {
      if (e instanceof Error && e.name !== `AbortError`) {
        this.setConnectionStatus(`error`);
        this.resetSessionGenerating();
        this.setIsSubscribed(false);
        this.reportStreamError(e);
      }
      this.resolveProcessing();
    }).finally(() => {
      if (this.subscriptionAbortController?.signal === e) {
        this.subscriptionAbortController = null;
        if (!e.aborted && this.isSubscribed) {
          this.setIsSubscribed(false);
          if (this.connectionStatus !== `error`) {
            this.setConnectionStatus(`disconnected`);
          }
        }
      }
    });
  }
  async consumeSubscription(e) {
    let t = this.connection.subscribe(e);
    let n = 0;
    for await (let r of t) {
      if (e.aborted) {
        break;
      }
      let t = performance.now();
      this.processIncomingChunk(r);
      n += performance.now() - t;
      if (!(n < fi)) {
        n = 0;
        if (!(typeof document < `u`) || !document.hidden) {
          await mi();
        }
      }
    }
  }
  resumeInFlightRun(e) {
    let t = this.connection.joinRun;
    if (!t) {
      return;
    }
    let n = new AbortController();
    this.abortController = n;
    this.setCurrentRunId(e);
    this.lastResume = {
      threadId: this.threadId,
      runId: e
    };
    this.streamContinuationGeneration = this.continuationGeneration;
    this.setIsLoading(true);
    this.setStatus(`streaming`);
    (async () => {
      let r = false;
      let i = false;
      let a = false;
      let o = setTimeout(() => {
        if (!i) {
          n.abort();
        }
      }, wi);
      try {
        for await (let a of t(e, n.signal)) {
          if (n.signal.aborted) {
            break;
          }
          if (!i) {
            i = true;
            clearTimeout(o);
          }
          if (!r && Ei(a)) {
            r = true;
            this.dropTrailingInFlightAssistant();
          }
          this.processIncomingChunk(a);
        }
        if (this.pendingToolExecutions.size > 0) {
          await Promise.all(this.pendingToolExecutions.values());
        }
      } catch (e) {
        let t = e instanceof Error && (e.name === `AbortError` || e.name === `TimeoutError`);
        if (!i && !t) {
          a = true;
        }
        if (i && !t) {
          this.reportStreamError(e instanceof Error ? e : Error(String(e)));
        }
      } finally {
        clearTimeout(o);
        if (!i && a && this.tailing && !this.disposed) {
          this.lastResume = null;
          this.persistor?.persistResumeSnapshot(null);
        }
        if (this.abortController === n) {
          this.abortController = null;
          this.setIsLoading(false);
          if (this.status === `streaming`) {
            this.setStatus(`ready`);
          }
          await this.drainPostStreamActions();
        }
      }
    })();
  }
  dropTrailingInFlightAssistant() {
    let e = this.processor.getMessages();
    let t = e[e.length - 1];
    if (t && t.role === `assistant`) {
      this.processor.setMessages(e.slice(0, -1));
    }
  }
  processIncomingChunk(e) {
    e = hr(e);
    if (e.type === `RUN_ERROR` && this.isActiveInterruptSubmissionFailure(e)) {
      let t = N(e)?.interruptErrors;
      this.interruptSubmissionFailure = {
        errors: Array.isArray(t) ? t : []
      };
    }
    if (this.connectionStatus === `connecting`) {
      this.setConnectionStatus(`connected`);
    }
    if (this.clearedStreamTracker.shouldIgnoreChunk(e)) {
      if (e.type === `RUN_FINISHED` || e.type === `RUN_ERROR`) {
        if (J(e)) {
          this.updateRunLifecycle(e, {
            resolveProcessing: false
          });
        } else {
          this.drainIgnoredRunlessChunk(e);
        }
        this.retireIgnoredClearedTerminalChunk(e);
        this.resolveJoinedRun(e);
      }
      return;
    }
    this.callbacksRef.current.onChunk(e);
    this.devtoolsBridge.observeChunk(e);
    let t = ki(e);
    if (t && e.type === F.SUBAGENT_STARTED) {
      this.stoppedSubagentIds.delete(t);
    }
    if (t && this.stoppedSubagentIds.has(t)) {
      this.updateRunLifecycle(e);
      this.resolveJoinedRun(e);
    } else {
      this.handingOverPendingToolCalls = e.type === `RUN_FINISHED` && e.outcome?.type !== `interrupt`;
      try {
        this.processor.processChunk(e);
      } finally {
        this.handingOverPendingToolCalls = false;
      }
      this.syncSubagentHandles();
      this.updateRunLifecycle(e);
      this.observeInterruptState(e);
      this.raiseLocalApprovals();
      this.resolveJoinedRun(e);
    }
  }
  raiseLocalApprovals() {
    if (this.pendingLocalApprovals.length === 0) {
      return;
    }
    let e = this.generateUniqueId(`local-approval`);
    let t = new Map(this.pendingLocalApprovals.map(e => [`local_approval_${e.toolCallId}`, e]));
    this.pendingLocalApprovals = [];
    this.localApprovals = {
      runId: e,
      calls: t
    };
    this.interruptManager.hydrate({
      threadId: this.threadId,
      interruptedRunId: e,
      generation: 0,
      interrupts: Array.from(t, ([t, n]) => Si(t, e, n))
    });
  }
  answerLocalApproval(e, t) {
    let n = e => typeof t == `object` && t ? Reflect.get(t, e) : undefined;
    if (xi(t) === true) {
      this.runClientTool({
        ...e,
        input: n(`editedArgs`) ?? e.input
      }, e.tool);
    } else {
      this.addToolResultForClientTool({
        toolCallId: e.toolCallId,
        tool: e.toolName,
        output: n(`payload`) ?? {
          error: `User declined tool execution`
        },
        state: `output-error`,
        errorText: `User declined tool execution`
      }, e.tool, this.continuationGeneration);
    }
  }
  isActiveInterruptSubmissionFailure(e) {
    let t = this.activeInterruptSubmission;
    let n = N(e)?.interruptErrors;
    if (!t || !Array.isArray(n) || n.length === 0) {
      return false;
    }
    let r = J(e);
    if (r !== undefined && r !== this.currentRunId || typeof e.threadId == `string` && e.threadId !== t.threadId) {
      return false;
    } else {
      return n.every(e => typeof e != `object` || !e || typeof e.threadId != `string` || typeof e.interruptedRunId != `string` || typeof e.generation != `number` ? false : e.threadId === t.threadId && e.interruptedRunId === t.interruptedRunId && e.generation === t.generation);
    }
  }
  resolveJoinedRun(e) {
    if (e.type !== `RUN_FINISHED` && e.type !== `RUN_ERROR`) {
      return;
    }
    let t = J(e);
    if (t === undefined) {
      return;
    }
    let n = this.joinedRunWaiters.get(t);
    if (n !== undefined) {
      this.joinedRunWaiters.delete(t);
      n();
    }
  }
  ensureSubscription() {
    if (this.isSubscribed) {
      if (!this.subscriptionAbortController || this.subscriptionAbortController.signal.aborted) {
        this.subscribe({
          restart: true
        });
      }
    } else {
      this.subscribe();
    }
  }
  waitForProcessing() {
    this.resolveProcessing();
    return new Promise(e => {
      this.processingResolve = e;
    });
  }
  async sendMessage(e, t, n) {
    this.mountDevtools();
    if (typeof e == `string` && !e.trim()) {
      return;
    }
    if (this.hasPendingInterrupts()) {
      throw Error(`ChatClient: cannot send normal input while pending interrupts exist. Resolve the interrupts first.`);
    }
    let r = {
      ...t,
      ...n?.body
    };
    if (this.isSendBusy()) {
      let {
        action: t,
        id: i
      } = this.decideWhenBusy(e, n);
      if (t === `drop`) {
        return;
      }
      if (t === `queue`) {
        this.enqueueMessage(e, r, i);
        return;
      }
      this.stopMessageQueueDrain = true;
      this.sendInFlight = true;
      this.cancelInFlightStream({
        setReadyStatus: true
      });
      this.resetSessionGenerating();
    } else {
      this.sendInFlight = true;
    }
    try {
      await this.deliverMessage(e, r);
    } finally {
      this.sendInFlight = false;
    }
  }
  hasPendingInterrupts() {
    return this.interruptManager.getDescriptors().length > 0;
  }
  isSendBusy() {
    return this.isLoading || this.sendInFlight || this.messageQueueDraining;
  }
  resolveBusyReason() {
    if (this.isLoading) {
      return `streaming`;
    } else if (this.messageQueueDraining) {
      return `draining`;
    } else {
      return `sendInFlight`;
    }
  }
  async deliverMessage(e, t) {
    if (this.isLoading || this.deliverClaim) {
      return false;
    }
    this.deliverClaim = true;
    try {
      let n = this.normalizeMessageInput(e);
      this.pendingMessageBody = t;
      let r = this.processor.addUserMessage(n.content, n.id, n.metadata);
      this.events.messageSent(r.id, n.content);
      return await this.streamResponse();
    } finally {
      this.deliverClaim = false;
    }
  }
  decideWhenBusy(e, t) {
    let n = this.generateUniqueId(`queued`);
    if (t?.whenBusy) {
      return {
        action: t.whenBusy,
        id: n
      };
    }
    let {
      strategy: r,
      whenBusy: i
    } = this.queueConfig;
    if (r) {
      let {
        action: t
      } = r({
        pending: {
          id: n,
          content: e,
          createdAt: Date.now()
        },
        busyReason: this.resolveBusyReason(),
        queued: this.getQueue()
      });
      return {
        action: t,
        id: n
      };
    }
    return {
      action: i,
      id: n
    };
  }
  enqueueMessage(e, t, n) {
    let {
      maxSize: r,
      onOverflow: i
    } = this.queueConfig;
    if (r !== undefined && this.messageQueue.length >= r) {
      if (i === `reject` || r === 0) {
        return;
      }
      this.messageQueue.shift();
    }
    this.messageQueue.push({
      id: n ?? this.generateUniqueId(`queued`),
      content: e,
      createdAt: Date.now(),
      ...(t === undefined ? {} : {
        body: t
      })
    });
    this.emitQueueChange();
  }
  normalizeMessageInput(e) {
    if (typeof e == `string`) {
      return {
        content: e.trim()
      };
    } else {
      return {
        content: e.content,
        id: e.id,
        ...(e.metadata === undefined ? {} : {
          metadata: e.metadata
        })
      };
    }
  }
  async append(e) {
    this.mountDevtools();
    if (this.hasPendingInterrupts()) {
      throw Error(`ChatClient: cannot append normal input while pending interrupts exist. Resolve the interrupts first.`);
    }
    let t = Wt(e, z);
    if (t.role === `system`) {
      return;
    }
    if (t.role === `activity`) {
      let e = t;
      this.events.messageAppended(e);
      let n = this.processor.getMessages();
      this.processor.setMessages([...n, e]);
      this.devtoolsBridge.emitSnapshot();
      return;
    }
    let n = t;
    this.events.messageAppended(n);
    let r = this.processor.getMessages();
    this.processor.setMessages([...r, n]);
    this.devtoolsBridge.emitSnapshot();
    if (this.isLoading) {
      this.queuePostStreamAction(async () => {
        await this.streamResponse();
      });
    } else {
      await this.streamResponse();
    }
  }
  async streamResponse() {
    if (this.isLoading) {
      return false;
    }
    let e = ++this.streamGeneration;
    this.streamContinuationGeneration = this.continuationGeneration;
    let t = this.pendingResumeThreadId;
    let n = this.pendingResumeParentRunId;
    let r = this.pendingResumeItems;
    this.pendingResumeThreadId = null;
    this.pendingResumeParentRunId = null;
    this.pendingResumeItems = null;
    let i = `run-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    this.setCurrentRunId(i);
    this.activeResumeThreadId = t ?? this.threadId;
    this.activeResumeRunId = i;
    this.setIsLoading(true);
    this.deliverClaim = false;
    this.setStatus(`submitted`);
    this.setError(undefined);
    this.errorReportedGeneration = null;
    this.abortController = new AbortController();
    let a = this.abortController.signal;
    this.pendingToolExecutions.clear();
    let o = false;
    let s = null;
    let c = false;
    try {
      let l = this.messagesForSend(this.processor.getMessages());
      let u = new Map(this.clientToolsRef.current);
      let d = this.context;
      await this.callbacksRef.current.onResponse();
      if (a.aborted) {
        return false;
      }
      let f = {
        ...this.forwardedPropsOption,
        ...this.pendingMessageBody
      };
      this.pendingMessageBody = undefined;
      this.currentStreamId = this.generateUniqueId(`stream`);
      this.devtoolsBridge.setCurrentStreamId(this.currentStreamId);
      this.currentMessageId = null;
      this.activeClientTools = u;
      this.activeContext = d;
      this.processor.prepareAssistantMessage();
      this.ensureSubscription();
      let p = this.waitForProcessing();
      let m;
      if (this.byok) {
        let e = re(this.byokProvider, f.provider, ne(this.byok));
        m = await ie(this.byok, e);
      }
      let h = {
        threadId: t ?? this.threadId,
        runId: i,
        ...(n === null ? {} : {
          parentRunId: n
        }),
        clientTools: Array.from(u.values()).map(e => ({
          name: e.name,
          description: e.description,
          parameters: e.inputSchema ? Ie(e.inputSchema) : {
            type: `object`
          }
        })),
        forwardedProps: {
          ...f
        },
        ...(r ? {
          resume: r
        } : {}),
        ...(m ? {
          headers: m
        } : {})
      };
      this.devtoolsBridge.beginRun(h.runId, h.threadId);
      s = h.runId;
      this.devtoolsBridge.emitRunLifecycle(`run:created`, h.runId, `created`);
      this.devtoolsBridge.emitRunLifecycle(`run:started`, h.runId, `started`);
      this.devtoolsBridge.emitSnapshot();
      await this.connection.send(l, f, a, h);
      if (e !== this.streamGeneration || a.aborted || (this.connectionDrainsOnSend && this.resolveProcessing(), await p, e !== this.streamGeneration)) {
        return false;
      }
      if (this.status === `error`) {
        if (s) {
          this.devtoolsBridge.emitRunLifecycle(`run:errored`, s, `errored`, this.error ? {
            error: this.error.message
          } : {});
          c = true;
        }
        return false;
      }
      if (this.pendingToolExecutions.size > 0) {
        await pi(Promise.all(this.pendingToolExecutions.values()), a);
      }
      this.handingOverPendingToolCalls = true;
      try {
        this.processor.finalizeStream();
      } finally {
        this.handingOverPendingToolCalls = false;
      }
      this.raiseLocalApprovals();
      if (this.pendingToolExecutions.size > 0) {
        await pi(Promise.all(this.pendingToolExecutions.values()), a);
      }
      o = true;
    } catch (t) {
      let n = t instanceof Error ? t : Error(String(t));
      if (n.name === `AbortError`) {
        if (s) {
          this.devtoolsBridge.emitRunLifecycle(`run:cancelled`, s, `cancelled`);
          c = true;
        }
        if (!a.aborted && e === this.streamGeneration) {
          this.stop();
        }
        return false;
      }
      if (n instanceof _) {
        this.byok?.request(n.provider, `missing`);
      }
      if (n instanceof v && n.reason === `locked`) {
        this.byok?.request(n.provider, `locked`);
      }
      if (e === this.streamGeneration) {
        this.reportStreamError(n);
        if (s) {
          this.devtoolsBridge.emitRunLifecycle(`run:errored`, s, `errored`, {
            error: n.message
          });
          c = true;
        }
      }
      if (e === this.streamGeneration && (n instanceof _ || n instanceof v || n instanceof ee)) {
        throw n;
      }
    } finally {
      if (e === this.streamGeneration) {
        this.currentStreamId = null;
        this.devtoolsBridge.setCurrentStreamId(null);
        this.currentMessageId = null;
        this.setCurrentRunId(null);
        this.activeClientTools = null;
        this.activeContext = undefined;
        this.abortController = null;
        this.setIsLoading(false);
        this.pendingMessageBody = undefined;
        if (s && !c) {
          if (o) {
            this.devtoolsBridge.emitRunLifecycle(`run:completed`, s, `completed`);
          } else if (a.aborted) {
            this.devtoolsBridge.emitRunLifecycle(`run:cancelled`, s, `cancelled`);
          }
        }
        await this.drainPostStreamActions();
        if (o) {
          this.rememberProcessorMessageIds();
          if (this.status !== `ready`) {
            this.setStatus(`ready`);
          }
          if (!this.messageQueueDraining) {
            await this.drainQueue();
          }
        } else {
          this.flushQueue();
        }
      }
    }
    return o;
  }
  subscribe(e) {
    let t = e?.restart === true;
    if (!this.isSubscribed || t) {
      if (this.isSubscribed && t) {
        this.abortSubscriptionLoop();
      }
      this.setIsSubscribed(true);
      this.setConnectionStatus(`connecting`);
      this.startSubscription();
    }
  }
  unsubscribe() {
    this.cancelInFlightStream({
      setReadyStatus: true,
      abortSubscription: true
    });
    this.discardPendingSends();
    this.resetSessionGenerating();
    this.setIsSubscribed(false);
    this.setConnectionStatus(`disconnected`);
  }
  async reload() {
    let e = this.processor.getMessages();
    if (e.length === 0) {
      return;
    }
    let t = e.findLastIndex(e => e.role === `user`);
    if (t !== -1) {
      if (this.isLoading) {
        this.cancelInFlightStream();
      }
      this.discardPendingSends();
      this.events.reloaded(t);
      this.processor.removeMessagesAfter(t);
      this.devtoolsBridge.emitSnapshot();
      await this.streamResponse();
    }
  }
  stop() {
    this.continuationGeneration++;
    let e = this.abortController !== null;
    let t = e ? this.currentRunId : null;
    if (t) {
      let e = {
        runId: t,
        threadId: this.threadId
      };
      (async () => this.connection.cancelRun?.(e))().catch(() => {});
    }
    this.cancelInFlightStream({
      setReadyStatus: true
    });
    this.clientToolAbortController.abort();
    this.clientToolAbortController = new AbortController();
    this.discardPendingSends();
    this.lastResume = null;
    this.activeInterruptSubmission = undefined;
    this.interruptManager.reset();
    if (e) {
      this.resetSessionGenerating();
    }
    this.events.stopped();
  }
  clear() {
    let e = this.abortController !== null;
    this.clearedStreamTracker.snapshotClear({
      messages: this.processor.getMessages(),
      activeRunIds: this.activeRunIds,
      currentRunId: this.currentRunId
    });
    if (this.isLoading || e) {
      this.cancelInFlightStream({
        setReadyStatus: true
      });
      this.resetSessionGenerating({
        preserveClearedStreamTracking: true
      });
    } else if (this.activeRunIds.size > 0) {
      this.resetSessionGenerating({
        preserveClearedStreamTracking: true
      });
    }
    this.persistor?.beginClear();
    this.processor.clearMessages();
    this.resetHistoryPaging();
    this.supersedeHydration();
    this.discardPendingSends();
    this.persistor?.remove();
    this.stoppedSubagentIds.clear();
    this.lastResume = null;
    this.interruptManager.reset();
    this.pendingResumeThreadId = null;
    this.pendingResumeParentRunId = null;
    this.pendingResumeItems = null;
    this.setError(undefined);
    this.events.messagesCleared();
  }
  async addToolResult(e) {
    let t = this.clientToolsRef.current.get(e.tool);
    await this.addToolResultForClientTool(e, t, this.streamContinuationGeneration);
  }
  runClientTool(e, t) {
    let n = t.execute;
    if (!n) {
      return;
    }
    let r = this.continuationGeneration;
    let i = this.devtoolsBridge.getCurrentRunEventContext();
    let a = (async () => {
      try {
        let a = this.activeClientTools === null ? this.context : this.activeContext;
        let o = await n(e.input, {
          toolCallId: e.toolCallId,
          threadId: this.threadId,
          context: a,
          abortSignal: this.clientToolAbortController.signal,
          emitCustomEvent: () => {}
        });
        await this.addToolResultForClientTool({
          toolCallId: e.toolCallId,
          tool: e.toolName,
          output: o,
          state: `output-available`
        }, t, r, i);
      } catch (n) {
        await this.addToolResultForClientTool({
          toolCallId: e.toolCallId,
          tool: e.toolName,
          output: null,
          state: `output-error`,
          errorText: n.message
        }, t, r, i);
      } finally {
        this.pendingToolExecutions.delete(e.toolCallId);
      }
    })();
    this.pendingToolExecutions.set(e.toolCallId, a);
  }
  async addToolResultForClientTool(e, t, n, r) {
    if (e.state !== `output-error`) {
      try {
        let n = t?.outputSchema && k(t.outputSchema) ? await this.validateClientToolOutput(t, e.output) : e.output;
        if (this.interruptManager.getDescriptors().some(t => t.toolCallId === e.toolCallId)) {
          n = D(n);
        }
        e = {
          ...e,
          output: n
        };
      } catch (t) {
        e = {
          ...e,
          output: null,
          state: `output-error`,
          errorText: t.message
        };
      }
    }
    this.events.toolResultAdded(e.toolCallId, e.tool, e.output, e.state || `output-available`, r);
    if (n === this.continuationGeneration) {
      this.processor.addToolResult(e.toolCallId, e.output, e.state === `output-error` ? e.errorText || `Tool execution failed` : undefined);
      this.devtoolsBridge.emitSnapshot();
      if (!(e.state === `output-error` ? this.interruptManager.resolveClientToolError(e.toolCallId, e.errorText || `Tool execution failed`) : this.interruptManager.resolveClientToolOutput(e.toolCallId, e.output))) {
        if (this.isLoading) {
          this.queuePostStreamAction(() => n === this.continuationGeneration ? this.checkForContinuation() : Promise.resolve());
        } else {
          await this.checkForContinuation();
        }
      }
    }
  }
  async validateClientToolOutput(e, t) {
    let n = await Le(e.outputSchema, t);
    if (!n.success) {
      throw Error(n.issues.map(e => e.message).join(`, `));
    }
    return n.data;
  }
  queuePostStreamAction(e) {
    let t = this.continuationGeneration;
    this.postStreamActions.push(async () => {
      if (t === this.continuationGeneration) {
        await e();
      }
    });
  }
  async drainPostStreamActions() {
    if (!this.draining) {
      this.draining = true;
      try {
        let e;
        while ((e = this.postStreamActions.shift()) !== undefined) {
          await e();
        }
      } finally {
        this.draining = false;
      }
    }
  }
  async checkForContinuation() {
    if (this.streamContinuationGeneration === this.continuationGeneration && !this.hasPendingInterrupts()) {
      if (this.continuationPending || this.isLoading) {
        this.continuationSkipped = true;
      } else if (this.shouldAutoSend()) {
        this.continuationPending = true;
        this.continuationSkipped = false;
        let e = false;
        try {
          e = await this.streamResponse();
        } finally {
          this.continuationPending = false;
        }
        if (this.continuationSkipped && e) {
          this.continuationSkipped = false;
          await this.checkForContinuation();
        }
      }
    }
  }
  shouldAutoSend() {
    if (this.lastResume || this.activeInterruptSubmission && this.hasPendingInterrupts() || this.interruptManager.getInterrupts().length > 0) {
      return false;
    }
    let e = this.processor.getMessages().findLast(e => e.role === `assistant`);
    if (!e || !e.parts.some(e => e.type === `tool-call`)) {
      return false;
    } else {
      return this.processor.areAllToolsComplete();
    }
  }
  getMessages() {
    return this.processor.getMessages();
  }
  getSubagents() {
    return [...this.subagentHandles.values()];
  }
  devtoolsSnapshotQueued = false;
  queueDevtoolsSnapshot() {
    if (!this.devtoolsSnapshotQueued) {
      this.devtoolsSnapshotQueued = true;
      queueMicrotask(() => {
        this.devtoolsSnapshotQueued = false;
        this.devtoolsBridge.emitSnapshot();
      });
    }
  }
  syncSubagentHandles() {
    let e = e => {
      let {
        input: t,
        ...n
      } = e;
      let r = ot(n.metadata);
      if (r === undefined) {
        return n;
      } else {
        return {
          ...n,
          input: r
        };
      }
    };
    let t = Oi(this.processor.getMessages());
    let n = new Set(t.map(e => e.subagent.id));
    for (let e of this.subagentHandles.keys()) {
      if (!n.has(e)) {
        this.subagentHandles.delete(e);
      }
    }
    for (let n of t) {
      let t = n.subagent.id;
      let r = this.subagentHandles.get(t);
      if (r) {
        if (n.subagent === r) {
          continue;
        }
        let {
          stop: t
        } = r;
        for (let e of Object.keys(r)) {
          Reflect.deleteProperty(r, e);
        }
        Object.assign(r, e(n.subagent), {
          stop: t
        });
        n.subagent = r;
        continue;
      }
      let i = {
        ...e(n.subagent),
        stop: () => {
          this.stopSubagent(t);
        }
      };
      this.subagentHandles.set(t, i);
      n.subagent = i;
    }
  }
  stopSubagent(e) {
    let t = this.subagentHandles.get(e);
    if (t && t.status === `running`) {
      this.stoppedSubagentIds.add(e);
      this.processor.processChunk({
        type: F.SUBAGENT_ERROR,
        subagentRunId: e,
        message: `Stopped`,
        timestamp: Date.now()
      });
      this.syncSubagentHandles();
      t.status = `error`;
      t.error = {
        message: `Stopped`
      };
      this.abortController?.abort();
    }
  }
  getHasOlderMessages() {
    return this.hasOlderMessages;
  }
  async loadOlderMessages() {
    let e = this.connection.hydrate;
    if (e === undefined || this.disposed || !this.hasOlderMessages) {
      return;
    }
    let t = this.olderMessagesCursor;
    if (t === undefined || this.loadOlderMessagesInFlight) {
      return;
    }
    let n = {
      before: t
    };
    if (this.historyPageSize !== undefined) {
      n.limit = this.historyPageSize;
    }
    this.loadOlderMessagesInFlight = true;
    let r = this.historyGeneration;
    try {
      let t = await e(this.threadId, n);
      if (this.disposed || r !== this.historyGeneration) {
        return;
      }
      let i = we(t.messages);
      if (i.length === 0) {
        throw Error(`Older page was empty`);
      }
      this.applyHydrationPage(t.page);
      this.processor.prependMessages(i);
      this.rememberServerMessageIds(i);
    } finally {
      this.loadOlderMessagesInFlight = false;
    }
  }
  setHasOlderMessages(e) {
    d(this.snapshotAtom, {
      hasOlderMessages: e
    });
  }
  resetHistoryPaging() {
    this.setHasOlderMessages(false);
    this.olderMessagesCursor = undefined;
    this.knownServerMessageIds.clear();
    this.historyGeneration++;
  }
  applyHydrationPage(e) {
    if (e?.truncated === true) {
      this.setHasOlderMessages(true);
      this.olderMessagesCursor = e.cursor;
    } else {
      this.setHasOlderMessages(false);
      this.olderMessagesCursor = undefined;
    }
  }
  rememberServerMessageIds(e) {
    let t = e.map(e => e.id);
    for (let e of t) {
      this.knownServerMessageIds.add(e);
    }
  }
  rememberProcessorMessageIds() {
    if (this.historyPageSize !== undefined) {
      this.rememberServerMessageIds(this.processor.getMessages());
    }
  }
  messagesForSend(e) {
    let t = e.filter(e => e.role !== `activity`);
    if (this.historyPageSize === undefined) {
      return t;
    }
    let n = [];
    for (let e of t) {
      if (!this.knownServerMessageIds.has(e.id)) {
        n.push(e);
      }
    }
    if (n.length > 0) {
      return n;
    }
    let r = t.findLastIndex(e => e.role === `user`);
    if (r === -1) {
      return [];
    } else {
      return t.slice(r);
    }
  }
  shouldAbortMessageQueueDrain() {
    return this.isLoading || this.stopMessageQueueDrain || this.hasOpenInterrupts();
  }
  hasOpenInterrupts() {
    return this.interruptManager.getInterrupts().length > 0;
  }
  async drainQueue() {
    if (!this.messageQueueDraining && !this.isLoading && !this.hasOpenInterrupts() && this.messageQueue.length !== 0) {
      this.messageQueueDraining = true;
      this.stopMessageQueueDrain = false;
      try {
        if (this.queueConfig.drain === `batch`) {
          while (this.messageQueue.length > 0) {
            if (this.shouldAbortMessageQueueDrain()) {
              return;
            }
            let e = this.messageQueue.splice(0);
            this.emitQueueChange();
            let t = bi(e);
            if (!(await this.deliverMessage(t.content, t.body)) || this.shouldAbortMessageQueueDrain()) {
              return;
            }
          }
          return;
        }
        while (this.messageQueue.length > 0) {
          if (this.shouldAbortMessageQueueDrain()) {
            return;
          }
          let e = this.messageQueue.shift();
          if (e === undefined || (this.emitQueueChange(), !(await this.deliverMessage(e.content, e.body)) || this.shouldAbortMessageQueueDrain())) {
            return;
          }
        }
      } finally {
        this.messageQueueDraining = false;
        this.stopMessageQueueDrain = false;
      }
    }
  }
  discardPendingSends() {
    this.sendInFlight = false;
    this.flushQueue();
  }
  getQueue() {
    return this.messageQueue.map(({
      id: e,
      content: t,
      createdAt: n
    }) => ({
      id: e,
      content: t,
      createdAt: n
    }));
  }
  emitQueueChange() {
    let e = this.getQueue();
    d(this.snapshotAtom, {
      queue: this.freezeSnapshotQueue(e)
    });
    this.callbacksRef.current.onQueueChange(e);
    this.devtoolsBridge.emitSnapshot();
  }
  cancelQueued(e) {
    let t = this.messageQueue.findIndex(t => t.id === e);
    if (t !== -1) {
      this.messageQueue.splice(t, 1);
      this.emitQueueChange();
    }
  }
  flushQueue() {
    if (this.messageQueue.length !== 0) {
      this.messageQueue = [];
      this.emitQueueChange();
    }
  }
  getIsLoading() {
    return this.isLoading;
  }
  getStatus() {
    return this.status;
  }
  getIsSubscribed() {
    return this.isSubscribed;
  }
  getConnectionStatus() {
    return this.connectionStatus;
  }
  getSessionGenerating() {
    return this.sessionGenerating;
  }
  getIsHydrating() {
    return this.isHydrating;
  }
  getError() {
    return this.error;
  }
  setMessagesManually(e) {
    this.processor.setMessages(Di(e));
    this.devtoolsBridge.emitSnapshot();
  }
  updateOptions(e) {
    if (e.connection !== undefined || e.fetcher !== undefined) {
      let t = this.isSubscribed;
      if (this.isLoading) {
        this.cancelInFlightStream({
          setReadyStatus: true,
          abortSubscription: true
        });
      } else if (t) {
        this.abortSubscriptionLoop();
      }
      this.resetSessionGenerating();
      this.setIsSubscribed(false);
      this.setConnectionStatus(`disconnected`);
      let n = gi({
        connection: e.connection,
        fetcher: e.fetcher
      });
      this.connectionDrainsOnSend = _i(n);
      this.connection = Pr(n);
      if (t) {
        this.subscribe();
      }
    }
    if (e.forwardedProps !== undefined) {
      this.forwardedPropsOption = e.forwardedProps;
    }
    if (e.byok !== undefined) {
      this.byok = e.byok;
    }
    if (e.byokProvider !== undefined) {
      this.byokProvider = e.byokProvider;
    }
    if (`context` in e) {
      this.context = e.context;
    }
    if (e.tools !== undefined) {
      this.interruptManager.updateTools(e.tools);
      this.clientToolsRef.current = new Map();
      for (let t of e.tools) {
        this.clientToolsRef.current.set(t.name, t);
      }
      this.devtoolsBridge.notifyToolsChanged();
    }
    if (e.queue !== undefined) {
      this.queueConfig = yi(e.queue);
    }
    if (e.onResponse !== undefined) {
      this.callbacksRef.current.onResponse = e.onResponse;
    }
    if (e.onChunk !== undefined) {
      this.callbacksRef.current.onChunk = e.onChunk;
    }
    if (e.onFinish !== undefined) {
      this.callbacksRef.current.onFinish = e.onFinish;
    }
    if (e.onError !== undefined) {
      this.callbacksRef.current.onError = e.onError;
    }
    if (e.onSubscriptionChange !== undefined) {
      this.callbacksRef.current.onSubscriptionChange = e.onSubscriptionChange;
    }
    if (e.onConnectionStatusChange !== undefined) {
      this.callbacksRef.current.onConnectionStatusChange = e.onConnectionStatusChange;
    }
    if (e.onSessionGeneratingChange !== undefined) {
      this.callbacksRef.current.onSessionGeneratingChange = e.onSessionGeneratingChange;
    }
    if (e.onHydratingChange !== undefined) {
      this.callbacksRef.current.onHydratingChange = e.onHydratingChange;
    }
    if (e.onQueueChange !== undefined) {
      this.callbacksRef.current.onQueueChange = e.onQueueChange;
    }
    if (e.onResumeStateChange !== undefined) {
      this.callbacksRef.current.onResumeStateChange = e.onResumeStateChange;
    }
    if (e.onRunIdChange !== undefined) {
      this.callbacksRef.current.onRunIdChange = e.onRunIdChange;
    }
    if (e.onInterruptStateChange !== undefined) {
      this.callbacksRef.current.onInterruptStateChange = e.onInterruptStateChange;
    }
    if (e.onCustomEvent !== undefined) {
      this.callbacksRef.current.onCustomEvent = e.onCustomEvent;
    }
  }
  dispose() {
    this.disposed = true;
    this.unsubscribe();
    this.devtoolsBridge.dispose();
    this.devtoolsMounted = false;
  }
};
function Ni(e) {
  if (!e || typeof e != `object`) {
    return {};
  } else {
    return {
      ...(`before` in e && typeof e.before == `number` ? {
        before: e.before
      } : {}),
      ...(`after` in e && typeof e.after == `number` ? {
        after: e.after
      } : {}),
      ...(`messagesBefore` in e && typeof e.messagesBefore == `number` ? {
        messagesBefore: e.messagesBefore
      } : {}),
      ...(`messagesAfter` in e && typeof e.messagesAfter == `number` ? {
        messagesAfter: e.messagesAfter
      } : {}),
      ...(`reusedCheckpoint` in e && typeof e.reusedCheckpoint == `boolean` ? {
        reusedCheckpoint: e.reusedCheckpoint
      } : {}),
      ...(`maxTokens` in e && typeof e.maxTokens == `number` ? {
        maxTokens: e.maxTokens
      } : {}),
      ...(`strategyKey` in e && typeof e.strategyKey == `string` ? {
        strategyKey: e.strategyKey
      } : {}),
      ...(`durationMs` in e && typeof e.durationMs == `number` ? {
        durationMs: e.durationMs
      } : {})
    };
  }
}
function Pi(e) {
  if (!Array.isArray(e)) {
    return;
  }
  let t = [];
  for (let n of e) {
    if (n && typeof n == `object` && `role` in n && `tokens` in n && `text` in n && typeof n.role == `string` && typeof n.tokens == `number` && typeof n.text == `string`) {
      t.push({
        role: n.role,
        tokens: n.tokens,
        text: n.text
      });
    }
  }
  return t;
}
function Fi(e) {
  if (!e || typeof e != `object` || !(`before` in e) || !(`after` in e) || !(`messagesBefore` in e) || !(`messagesAfter` in e) || typeof e.before != `number` || typeof e.after != `number` || typeof e.messagesBefore != `number` || typeof e.messagesAfter != `number`) {
    return null;
  }
  let t = `reusedCheckpoint` in e && e.reusedCheckpoint === true;
  let n = `maxTokens` in e && typeof e.maxTokens == `number` ? e.maxTokens : undefined;
  let r = `strategyKey` in e && typeof e.strategyKey == `string` ? e.strategyKey : undefined;
  let i = `dropped` in e ? Pi(e.dropped) : undefined;
  let a = `result` in e ? Pi(e.result) : undefined;
  return {
    before: e.before,
    after: e.after,
    messagesBefore: e.messagesBefore,
    messagesAfter: e.messagesAfter,
    reusedCheckpoint: t,
    ...(n === undefined ? {} : {
      maxTokens: n
    }),
    ...(r ? {
      strategyKey: r
    } : {}),
    ...(i ? {
      dropped: i
    } : {}),
    ...(a ? {
      result: a
    } : {})
  };
}
var Ii = Symbol.for(`tanstack.ai.devtools.activeBridgeByHookId`);
function Li() {
  let e = globalThis;
  let t = e[Ii];
  if (t) {
    return t;
  }
  let n = new Map();
  e[Ii] = n;
  return n;
}
var Ri = class {
  options;
  unsubscribers = [];
  disposed = false;
  superseded = false;
  registered = false;
  constructor(e) {
    this.options = e;
  }
  emitRegistered() {
    if (this.prepareForMountEmit()) {
      this.registered = true;
      C(`hook:registered`, {
        ...this.createEnvelope(`hook:registered`),
        ...this.createMetadataPayload(),
        lifecycle: `mounted`
      });
    }
  }
  emitUpdated() {
    if (this.prepareForEmit()) {
      C(`hook:updated`, {
        ...this.createEnvelope(`hook:updated`),
        ...this.createMetadataPayload(),
        lifecycle: `active`
      });
    }
  }
  emitSnapshot() {
    if (this.prepareForEmit()) {
      C(`hook:state-snapshot`, {
        ...this.createEnvelope(`hook:state-snapshot`),
        ...this.createMetadataPayload(),
        state: this.options.getSnapshot()
      });
    }
  }
  emitToolsRegistered() {
    if (!this.prepareForEmit()) {
      return;
    }
    let e = this.options.getTools ? Array.from(this.options.getTools()).map(e => ({
      name: e.name,
      description: e.description,
      inputSchema: e.inputSchema ? Ie(e.inputSchema) : {
        type: `object`
      },
      outputSchema: e.outputSchema ? Ie(e.outputSchema) : undefined,
      needsApproval: e.needsApproval,
      metadata: e.metadata
    })) : [];
    C(`tools:registered`, {
      ...this.createEnvelope(`tools:registered`),
      ...this.createMetadataPayload(),
      tools: e
    });
  }
  emitRunLifecycle(e, t, n, r = {}) {
    if (this.prepareForEmit()) {
      C(e, {
        ...this.createEnvelope(e, `client-state`, {
          runId: t
        }),
        runId: t,
        status: n,
        ...(r.error ? {
          error: r.error
        } : {})
      });
    }
  }
  deactivate() {
    let e = Li();
    if (e.get(this.options.hookId) === this) {
      e.delete(this.options.hookId);
    }
    for (let e of this.unsubscribers.splice(0)) {
      e();
    }
  }
  supersede() {
    if (!this.disposed) {
      this.superseded = true;
      this.disposed = true;
      this.deactivate();
    }
  }
  dispose() {
    if (!this.disposed) {
      this.disposed = true;
      if (!!this.registered && Li().get(this.options.hookId) === this) {
        C(`hook:unregistered`, {
          ...this.createEnvelope(`hook:unregistered`),
          ...this.createMetadataPayload(),
          reason: `disposed`
        });
      }
      this.deactivate();
    }
  }
  prepareForEmit() {
    if (this.disposed || this.superseded) {
      return false;
    } else {
      this.activate();
      return true;
    }
  }
  prepareForMountEmit() {
    return !this.superseded && (this.disposed && (this.disposed = false, this.registered = false), this.activate(), true);
  }
  activate() {
    if (this.disposed) {
      return;
    }
    let e = Li();
    let t = e.get(this.options.hookId);
    if (t && t !== this) {
      if (typeof t.supersede == `function`) {
        t.supersede();
      } else {
        t.deactivate();
      }
    }
    e.set(this.options.hookId, this);
    if (!(this.unsubscribers.length > 0)) {
      this.unsubscribers.push(S.on(`devtools:request-state`, e => {
        this.handleRequestState(e);
      }));
      if (this.options.applyToolFixture) {
        this.unsubscribers.push(S.on(`devtools:tool-fixture:apply`, e => {
          this.handleToolFixtureApply(e);
        }));
      }
    }
  }
  handleRequestState(e) {
    if (this.disposed || this.superseded) {
      return;
    }
    let t = e.payload.targetHookId;
    if (!t || t === this.options.hookId) {
      this.emitRegistered();
      this.emitToolsRegistered();
      this.emitSnapshot();
      this.onReplayState();
    }
  }
  onReplayState() {}
  async handleToolFixtureApply(e) {
    let t = e.payload;
    if (this.matchesFixtureTarget(t)) {
      await this.options.applyToolFixture?.(t);
    }
  }
  matchesFixtureTarget(e) {
    if (!e.hookId && !e.threadId) {
      return false;
    } else if (e.hookId) {
      return e.hookId === this.options.hookId;
    } else {
      return e.threadId === this.options.threadId;
    }
  }
  createEnvelope(e, t = `client-state`, n = {}) {
    return b({
      eventType: e,
      source: `client`,
      visibility: t,
      clientId: this.options.clientId,
      hookId: this.options.hookId,
      threadId: this.options.threadId,
      ...(n.runId ? {
        runId: n.runId
      } : {}),
      timestamp: Date.now()
    });
  }
  createMetadataPayload() {
    return {
      hookId: this.options.hookId,
      hookName: this.options.metadata.hookName,
      ...(this.options.metadata.name ? {
        displayName: this.options.metadata.name
      } : {}),
      ...(this.options.metadata.outputKind ? {
        outputKind: this.options.metadata.outputKind
      } : {}),
      ...(this.options.metadata.framework ? {
        framework: this.options.metadata.framework
      } : {})
    };
  }
};
var zi = class extends Ri {
  events;
  chatOptions;
  currentRunId = null;
  currentRunThreadId = null;
  currentStreamId = null;
  lastStreamId = null;
  lastRunEventContext;
  lastMemoryStateValue = null;
  lastCompactionEvents = [];
  lastSkillsStateValue = null;
  constructor(e) {
    super({
      ...e,
      applyToolFixture: e => this.applyFixture(e)
    });
    this.chatOptions = e;
    this.events = new qi(() => e.clientId, this);
  }
  setCurrentStreamId(e) {
    this.currentStreamId = e;
    if (e) {
      this.lastStreamId = e;
    }
  }
  recordStreamId(e) {
    if (e) {
      this.lastStreamId = e;
    }
  }
  mountWithTools(e) {
    this.events.clientCreated(e);
    this.emitRegistered();
    this.emitToolsRegistered();
    this.emitSnapshot();
  }
  notifyToolsChanged() {
    this.emitToolsRegistered();
    this.emitSnapshot();
  }
  getCurrentStreamId() {
    return this.currentStreamId;
  }
  getLastStreamId() {
    return this.lastStreamId;
  }
  resolveStreamId() {
    return this.currentStreamId ?? this.lastStreamId ?? this.chatOptions.generateId(`stream`);
  }
  beginRun(e, t) {
    this.currentRunId = e;
    this.currentRunThreadId = t;
    this.lastRunEventContext = {
      runId: e,
      threadId: t
    };
  }
  observeChunk(e) {
    if (e.type === `RUN_STARTED`) {
      this.beginRun(e.runId, e.threadId);
    } else if (e.type === `RUN_FINISHED` || e.type === `RUN_ERROR`) {
      e.type;
      let t = e.runId;
      if (!t || t === this.currentRunId) {
        let e = this.getCurrentRunEventContext();
        if (e) {
          this.lastRunEventContext = e;
        }
        this.currentRunId = null;
        this.currentRunThreadId = null;
      }
    }
  }
  recordMemoryState(e) {
    this.lastMemoryStateValue = e;
    this.emitMemoryState(e);
  }
  recordSkillsState(e) {
    this.lastSkillsStateValue = e;
    this.emitSkillsState(e);
  }
  emitMemoryState(e) {
    if (!e || typeof e != `object`) {
      return;
    }
    let t = e;
    let n = t.scope;
    let r = t.adapter;
    if (!n || typeof r != `string`) {
      return;
    }
    let i = this.currentRunId ? {
      runId: this.currentRunId
    } : {};
    C(`memory:retrieve:started`, {
      ...this.createEnvelope(`memory:retrieve:started`, `client-state`, i),
      scope: n,
      adapter: r,
      query: t.query ?? ``
    });
    if (t.recall) {
      C(`memory:retrieve:completed`, {
        ...this.createEnvelope(`memory:retrieve:completed`, `client-state`, i),
        scope: n,
        adapter: r,
        fragmentCount: t.recall.fragmentCount ?? 0,
        hasTools: !!t.recall.hasTools,
        systemPromptChars: t.recall.systemPromptChars ?? 0,
        durationMs: t.recall.durationMs ?? 0
      });
    }
    if (t.snapshot) {
      C(`memory:snapshot`, {
        ...this.createEnvelope(`memory:snapshot`, `client-state`, i),
        scope: n,
        adapter: r,
        takenAt: t.snapshot.takenAt,
        data: t.snapshot.data,
        facts: t.snapshot.facts ?? []
      });
    }
  }
  recordCompactionEvent(e, t) {
    this.lastCompactionEvents.push({
      eventType: e,
      value: t
    });
    if (this.lastCompactionEvents.length > 60) {
      this.lastCompactionEvents.splice(0, this.lastCompactionEvents.length - 60);
    }
    this.emitCompactionEvent(e, t);
  }
  recordCompactionState(e) {
    this.recordCompactionEvent(`compaction:state`, e);
  }
  emitCompactionEvent(e, t) {
    let n = this.currentRunId ? {
      runId: this.currentRunId
    } : {};
    if (e === `compaction:started`) {
      let e = Ni(t);
      C(`compaction:started`, {
        ...this.createEnvelope(`compaction:started`, `client-state`, n),
        ...e
      });
    } else if (e === `compaction:ended`) {
      let e = Ni(t);
      C(`compaction:ended`, {
        ...this.createEnvelope(`compaction:ended`, `client-state`, n),
        ...e
      });
    } else if (e === `compaction:state`) {
      let e = Fi(t);
      if (!e) {
        return;
      }
      C(`compaction:state`, {
        ...this.createEnvelope(`compaction:state`, `client-state`, n),
        ...e
      });
    }
  }
  emitSkillsState(e) {
    if (!e || typeof e != `object`) {
      return;
    }
    let t = e;
    let n = Array.isArray(t.catalog) ? t.catalog : [];
    let r = Array.isArray(t.activated) ? t.activated : [];
    let i = this.currentRunId ? {
      runId: this.currentRunId
    } : {};
    C(`skills:snapshot`, {
      ...this.createEnvelope(`skills:snapshot`, `client-state`, i),
      catalog: n,
      activated: r
    });
  }
  onReplayState() {
    if (this.lastMemoryStateValue != null) {
      this.emitMemoryState(this.lastMemoryStateValue);
    }
    for (let e of this.lastCompactionEvents) {
      this.emitCompactionEvent(e.eventType, e.value);
    }
    if (this.lastSkillsStateValue != null) {
      this.emitSkillsState(this.lastSkillsStateValue);
    }
  }
  getCurrentRunEventContext() {
    if (this.currentRunId) {
      return {
        threadId: this.currentRunThreadId ?? this.chatOptions.threadId,
        runId: this.currentRunId
      };
    }
  }
  getCurrentOrLastRunEventContext() {
    return this.getCurrentRunEventContext() ?? this.lastRunEventContext;
  }
  findToolCallContext(e) {
    let t = this.getCurrentRunEventContext();
    if (t) {
      return {
        threadId: t.threadId,
        runId: t.runId,
        toolCallId: e
      };
    } else {
      return {
        threadId: this.chatOptions.threadId,
        toolCallId: e
      };
    }
  }
  async applyFixture(e) {
    let t = this.chatOptions.getMessages();
    let n = e.threadId ?? this.chatOptions.threadId;
    if (e.execute) {
      await this.executeFixture(e, t, n);
      return;
    }
    let {
      message: r,
      toolCallId: i
    } = this.createReplayMessageFromFixture(e, t);
    let a = r.id;
    this.events.messageAppended(r, undefined, {
      threadId: n,
      toolCallId: i,
      ...(e.runId ? {
        runId: e.runId
      } : {})
    });
    this.chatOptions.setMessages([...t, r]);
    this.events.toolFixtureApplied({
      hookId: this.chatOptions.hookId,
      threadId: n,
      ...(e.runId ? {
        runId: e.runId
      } : {}),
      toolName: e.toolName,
      input: e.input,
      output: e.output,
      messageId: a,
      toolCallId: i,
      ...(e.execute === undefined ? {} : {
        execute: e.execute
      }),
      ...(e.message ? {
        message: e.message
      } : {}),
      ...(e.errorText ? {
        errorText: e.errorText
      } : {})
    });
    this.emitSnapshot();
  }
  async executeFixture(e, t, n) {
    let r = this.resolveFixtureToolCallId(e.toolCallId, t);
    let i = this.resolveFixtureMessageId(e.messageId, t);
    let a = {
      id: i,
      role: `assistant`,
      parts: [{
        type: `tool-call`,
        id: r,
        name: e.toolName,
        arguments: Vi(e.input),
        input: e.input,
        state: `input-complete`
      }],
      createdAt: new Date()
    };
    this.events.messageAppended(a, undefined, {
      threadId: n,
      toolCallId: r,
      ...(e.runId ? {
        runId: e.runId
      } : {})
    });
    this.chatOptions.setMessages([...t, a]);
    this.emitSnapshot();
    let o = this.findClientTool(e.toolName)?.execute;
    if (!o) {
      console.warn(`[ai-devtools] tool fixture "${e.toolName}" requested execute=true but no client tool implementation is registered; replaying saved output instead.`);
      this.addToolResultForFixture({
        fixture: e,
        messageId: i,
        toolCallId: r,
        threadId: n,
        output: e.output,
        errorText: e.errorText
      });
      return;
    }
    let s;
    try {
      s = await o(e.input);
    } catch (t) {
      console.error(`[ai-devtools] tool fixture "${e.toolName}" execute threw`, t);
      this.addToolResultForFixture({
        fixture: e,
        messageId: i,
        toolCallId: r,
        threadId: n,
        output: null,
        errorText: t instanceof Error ? `${t.name}: ${t.message}` : `Tool execution failed: ${String(t)}`
      });
      return;
    }
    this.addToolResultForFixture({
      fixture: e,
      messageId: i,
      toolCallId: r,
      threadId: n,
      output: s
    });
  }
  addToolResultForFixture(e) {
    let t = e.errorText ? `output-error` : `output-available`;
    this.events.toolResultAdded(e.toolCallId, e.fixture.toolName, e.output, t, {
      threadId: e.threadId,
      ...(e.fixture.runId ? {
        runId: e.fixture.runId
      } : {}),
      toolCallId: e.toolCallId
    });
    this.chatOptions.addToolResult(e.toolCallId, e.output, e.errorText);
    this.events.toolFixtureApplied({
      hookId: this.chatOptions.hookId,
      threadId: e.threadId,
      ...(e.fixture.runId ? {
        runId: e.fixture.runId
      } : {}),
      toolName: e.fixture.toolName,
      input: e.fixture.input,
      output: e.output,
      execute: true,
      messageId: e.messageId,
      toolCallId: e.toolCallId,
      ...(e.errorText ? {
        errorText: e.errorText
      } : {})
    });
    this.emitSnapshot();
  }
  createReplayMessageFromFixture(e, t) {
    let n = this.cloneFixtureSourceMessage(e, t);
    if (n) {
      return n;
    }
    let r = this.resolveFixtureToolCallId(e.toolCallId, t);
    let i = this.resolveFixtureMessageId(e.messageId, t);
    let a = e.errorText ? `error` : `complete`;
    return {
      toolCallId: r,
      message: {
        id: i,
        role: `assistant`,
        parts: [{
          type: `tool-call`,
          id: r,
          name: e.toolName,
          arguments: Vi(e.input),
          input: e.input,
          state: `input-complete`,
          output: e.output
        }, {
          type: `tool-result`,
          toolCallId: r,
          content: Vi(e.output),
          state: a,
          ...(e.errorText ? {
            error: e.errorText
          } : {})
        }],
        createdAt: new Date()
      }
    };
  }
  cloneFixtureSourceMessage(e, t) {
    let n = e.message;
    if (!n || !Array.isArray(n.parts)) {
      return;
    }
    let r = this.createFixtureToolCallIdMap(n.parts, t);
    let i = n.parts.map(e => Ui(e, r)).filter(e => !!e);
    let a = e.toolCallId ? r.get(e.toolCallId) : undefined;
    Gi(i, {
      ...(a ? {
        mappedToolCallId: a
      } : {}),
      output: e.output
    });
    if (i.length === 0) {
      return;
    }
    let o = (e.toolCallId ? r.get(e.toolCallId) : undefined) ?? Wi(i);
    if (o) {
      return {
        toolCallId: o,
        message: {
          id: this.resolveFixtureMessageId(n.id, t),
          role: n.role,
          parts: i,
          createdAt: new Date()
        }
      };
    }
  }
  createFixtureToolCallIdMap(e, t) {
    let n = new Map();
    for (let r of e) {
      if (Bi(r) && r.type === `tool-call` && typeof r.id == `string`) {
        n.set(r.id, this.resolveFixtureToolCallId(r.id, t));
      }
    }
    return n;
  }
  resolveFixtureMessageId(e, t) {
    if (e && !t.some(t => t.id === e)) {
      return e;
    } else {
      return this.chatOptions.generateId(`fixture-msg`);
    }
  }
  resolveFixtureToolCallId(e, t) {
    if (e && !Ki(t, e)) {
      return e;
    } else {
      return this.chatOptions.generateId(`fixture-tool-call`);
    }
  }
  findClientTool(e) {
    let t = this.chatOptions.getTools?.();
    if (t) {
      for (let n of t) {
        if (n.name === e) {
          return n;
        }
      }
    }
  }
};
function Bi(e) {
  return typeof e == `object` && !!e;
}
function Vi(e) {
  if (typeof e == `string`) {
    return e;
  }
  if (e === undefined || typeof e == `function` || typeof e == `symbol`) {
    return String(e);
  }
  try {
    return JSON.stringify(e);
  } catch (t) {
    console.error(`[ai-devtools] failed to JSON.stringify fixture value; falling back to String(). Tool call arguments may be malformed.`, {
      error: t,
      value: e
    });
    return String(e);
  }
}
function Hi(e) {
  try {
    return JSON.parse(e);
  } catch (t) {
    console.error(`[ai-devtools] failed to JSON.parse fixture result content; replaying as raw string. Fixture payload may be corrupted.`, {
      error: t,
      content: e
    });
    return e;
  }
}
function Ui(e, t) {
  if (!Bi(e) || typeof e.type != `string`) {
    return;
  }
  let n = {
    ...e
  };
  if (e.type === `tool-call` && typeof e.id == `string`) {
    n.id = t.get(e.id) ?? e.id;
  }
  if (e.type === `tool-result` && typeof e.toolCallId == `string`) {
    n.toolCallId = t.get(e.toolCallId) ?? e.toolCallId;
  }
  return n;
}
function Wi(e) {
  let t = e.find(e => e.type === `tool-call`);
  if (t?.type === `tool-call`) {
    return t.id;
  } else {
    return undefined;
  }
}
function Gi(e, t) {
  for (let t of e) {
    if (t.type !== `tool-result`) {
      continue;
    }
    let n = e.find(e => e.type === `tool-call` && e.id === t.toolCallId && e.output === undefined);
    if (n) {
      n.output = Array.isArray(t.content) ? t.content : Hi(t.content);
    }
  }
  if (t.mappedToolCallId && t.output !== undefined) {
    let n = e.find(e => e.type === `tool-call` && e.id === t.mappedToolCallId && e.output === undefined);
    if (n) {
      n.output = t.output;
    }
  }
}
function Ki(e, t) {
  return e.some(e => e.parts.some(e => e.type === `tool-call` ? e.id === t : e.type === `tool-result` && e.toolCallId === t));
}
var qi = class extends pe {
  getClientId;
  helper;
  constructor(e, t) {
    super(e());
    this.getClientId = e;
    this.helper = t;
  }
  emitEvent(e, t) {
    this.clientId = this.getClientId();
    super.emitEvent(e, t);
  }
  afterEmit(e) {
    if (e) {
      this.helper.recordStreamId(e);
    }
    this.helper.emitSnapshot();
  }
  textUpdated(e, t, n, r) {
    super.textUpdated(e, t, n, r ?? this.helper.getCurrentRunEventContext());
    this.afterEmit(e);
  }
  thinkingUpdated(e, t, n, r, i) {
    super.thinkingUpdated(e, t, n, r, i ?? this.helper.getCurrentRunEventContext());
    this.afterEmit(e);
  }
  messageAppended(e, t, n) {
    super.messageAppended(e, t, n ?? this.helper.getCurrentRunEventContext());
    this.afterEmit(t);
  }
  toolCallStateChanged(e, t, n, r, i, a, o) {
    super.toolCallStateChanged(e, t, n, r, i, a, o ?? this.helper.getCurrentRunEventContext());
    this.afterEmit(e);
  }
  structuredOutputChanged(e, t, n, r, i) {
    super.structuredOutputChanged(e, t, n, r, i ?? this.helper.getCurrentOrLastRunEventContext());
    this.afterEmit(t);
  }
  approvalRequested(e, t, n, r, i, a, o) {
    super.approvalRequested(e, t, n, r, i, a, o ?? this.helper.getCurrentOrLastRunEventContext());
    this.afterEmit(e);
  }
  toolResultAdded(e, t, n, r, i) {
    super.toolResultAdded(e, t, n, r, i ?? this.helper.getCurrentRunEventContext());
    this.afterEmit();
  }
  clientCreated(e) {
    super.clientCreated(e);
    this.afterEmit();
  }
  loadingChanged(e) {
    super.loadingChanged(e);
    this.afterEmit();
  }
  errorChanged(e) {
    super.errorChanged(e);
    this.afterEmit();
  }
  reloaded(e) {
    super.reloaded(e);
    this.afterEmit();
  }
  stopped() {
    super.stopped();
    this.afterEmit();
  }
  messagesCleared() {
    super.messagesCleared();
    this.afterEmit();
  }
  messageSent(e, t) {
    super.messageSent(e, t);
    this.afterEmit();
  }
  toolFixtureApplied(e) {
    super.toolFixtureApplied(e);
    this.afterEmit();
  }
};
function Ji() {
  try {
    return true;
  } catch {
    return false;
  }
}
function Yi(e) {
  if (Ji()) {
    return ge(e);
  } else {
    return new zi(e);
  }
}
var $ = r(t(), 1);
function Xi(e) {
  let t = (0, $.useRef)(false);
  let n = (0, $.useRef)(null);
  let r = (0, $.useRef)(null);
  let i = (0, $.useRef)(null);
  let a = (0, $.useRef)(null);
  let [o, s] = (0, $.useState)(0);
  let c = (0, $.useRef)(e);
  c.current = e;
  let {
    client: l,
    initialization: u,
    serverSnapshot: d,
    startPersistenceHydration: f
  } = (0, $.useMemo)(() => {
    let t = a.current;
    let r = t && t.threadId === e.threadId ? t.client.getMessages() : e.initialMessages || [];
    let i = c.current;
    let {
      persistence: o,
      release: s
    } = Zi(i.persistence);
    let l = i.connection ? {
      connection: i.connection
    } : {
      fetcher: i.fetcher
    };
    let u = {
      current: undefined
    };
    let d = () => {
      let e = u.current;
      if (e && n.current === e) {
        return e;
      }
    };
    let f = {
      ready: false,
      callbacks: []
    };
    let p = e => {
      if (!f.ready) {
        f.callbacks.push(e);
        return;
      }
      let t = u.current;
      if (t && n.current === t) {
        e();
      }
    };
    let m = new Mi({
      devtoolsBridgeFactory: Yi,
      ...l,
      initialMessages: r,
      threadId: i.threadId,
      ...(o === true ? {
        persistence: true,
        ...(i.history !== undefined && {
          history: i.history
        })
      } : {
        persistence: o
      }),
      ...(i.forwardedProps !== undefined && {
        forwardedProps: i.forwardedProps
      }),
      ...(i.byok !== undefined && {
        byok: i.byok
      }),
      byokProvider: () => c.current.byokProvider?.(),
      ...(i.initialResumeSnapshot !== undefined && {
        initialResumeSnapshot: i.initialResumeSnapshot
      }),
      ...(i.context !== undefined && {
        context: i.context
      }),
      devtools: {
        ...i.devtools,
        framework: `react`,
        hookName: `useChat`,
        outputKind: i.outputSchema ? `structured` : `chat`
      },
      onResponse: e => {
        if (d()) {
          return c.current.onResponse?.(e);
        }
      },
      onChunk: e => {
        p(() => {
          c.current.onChunk?.(e);
        });
      },
      onFinish: e => {
        p(() => {
          c.current.onFinish?.(e);
        });
      },
      onError: e => {
        p(() => {
          c.current.onError?.(e);
        });
      },
      ...(i.tools !== undefined && {
        tools: i.tools
      }),
      ...(i.interrupts !== undefined && {
        interrupts: i.interrupts
      }),
      onCustomEvent: (e, t, n) => {
        p(() => {
          c.current.onCustomEvent?.(e, t, n);
        });
      },
      ...(e.streamProcessor !== undefined && {
        streamProcessor: e.streamProcessor
      }),
      ...(c.current.queue !== undefined && {
        queue: c.current.queue
      }),
      onInterruptStateChange: (e, t) => {
        p(() => {
          c.current.onInterruptStateChange?.(e, t);
        });
      }
    });
    u.current = m;
    return {
      client: m,
      initialization: f,
      serverSnapshot: m.getSnapshot(),
      startPersistenceHydration: s
    };
  }, [e.threadId, o]);
  (0, $.useEffect)(() => {
    n.current = l;
    try {
      while (u.callbacks.length > 0) {
        if (n.current !== l) {
          u.callbacks.length = 0;
          break;
        }
        u.callbacks.shift()?.();
      }
    } finally {
      u.ready = true;
    }
  }, [l, u]);
  let [p, m] = (0, $.useState)(() => ({
    client: l,
    snapshot: d
  }));
  (0, $.useEffect)(() => {
    let e = () => {
      let e = l.getSnapshot();
      m(t => t.client === l && t.snapshot === e ? t : {
        client: l,
        snapshot: e
      });
    };
    e();
    return l.subscribeSnapshot(e);
  }, [l]);
  let h = p.client === l ? p.snapshot : d;
  (0, $.useEffect)(() => {
    if (e.forwardedProps !== undefined) {
      l.updateOptions({
        forwardedProps: e.forwardedProps
      });
    }
  }, [l, e.forwardedProps]);
  (0, $.useEffect)(() => {
    if (e.tools !== undefined) {
      l.updateOptions({
        tools: e.tools
      });
    }
  }, [l, e.tools]);
  (0, $.useEffect)(() => {
    l.updateOptions({
      context: e.context
    });
  }, [l, e.context]);
  (0, $.useEffect)(() => {
    if (e.queue !== undefined) {
      l.updateOptions({
        queue: e.queue
      });
    }
  }, [l, e.queue]);
  (0, $.useEffect)(() => {
    if (e.live) {
      l.subscribe();
      t.current = true;
    } else {
      t.current &&= (l.unsubscribe(), false);
    }
  }, [l, e.live]);
  (0, $.useEffect)(() => {
    l.attach();
    f();
    return () => {
      l.detach();
    };
  }, [l, f]);
  (0, $.useEffect)(() => {
    a.current = null;
    let e = c.current.threadId;
    if (i.current?.client === l) {
      clearTimeout(i.current.timeout);
      i.current = null;
    }
    r.current &&= (clearTimeout(r.current), null);
    l.mountDevtools();
    return () => {
      r.current = setTimeout(() => {
        if (n.current === l) {
          n.current = null;
        }
        r.current = null;
      }, 0);
      let t = {
        client: l,
        timeout: setTimeout(() => {
          if (c.current.live) {
            l.unsubscribe();
          } else {
            l.stop();
          }
          l.dispose();
          if (n.current === null) {
            a.current = {
              client: l,
              threadId: e
            };
            s(e => e + 1);
          }
          if (i.current === t) {
            i.current = null;
          }
        }, 0)
      };
      i.current = t;
    };
  }, [l]);
  let g = (0, $.useCallback)(async (e, t) => {
    await l.sendMessage(e, undefined, t);
  }, [l]);
  let _ = (0, $.useCallback)(e => {
    l.cancelQueued(e);
  }, [l]);
  let v = (0, $.useCallback)(async e => {
    await l.append(e);
  }, [l]);
  let ee = (0, $.useCallback)(async () => {
    await l.reload();
  }, [l]);
  let te = (0, $.useCallback)(async () => {
    await l.loadOlderMessages();
  }, [l]);
  let ne = (0, $.useCallback)(() => {
    l.stop();
  }, [l]);
  let re = (0, $.useCallback)(() => {
    l.clear();
  }, [l]);
  let ie = (0, $.useCallback)(e => {
    l.setMessagesManually(e);
  }, [l]);
  let ae = (0, $.useCallback)(async e => {
    await l.addToolResult(e);
  }, [l]);
  let oe = (0, $.useCallback)(e => {
    l.resolveInterrupts(e);
  }, [l]);
  let se = (0, $.useCallback)(() => {
    l.cancelInterrupts();
  }, [l]);
  let ce = (0, $.useCallback)(() => {
    l.retryInterrupts();
  }, [l]);
  let y = (0, $.useCallback)((e, t) => l.resumeInterruptsUnsafe(e, t), [l]);
  let b = h.messages;
  let x = (0, $.useMemo)(() => {
    let e = -1;
    for (let t = b.length - 1; t >= 0; t--) {
      if (b[t]?.role === `user`) {
        e = t;
        break;
      }
    }
    if (e === -1) {
      return null;
    }
    for (let t = b.length - 1; t > e; t--) {
      let e = b[t];
      if (e?.role !== `assistant`) {
        continue;
      }
      let n = e.parts.find(e => e.type === `structured-output`);
      if (n) {
        return n;
      }
    }
    return null;
  }, [b]);
  let le = (0, $.useMemo)(() => x ? x.partial ?? x.data ?? {} : {}, [x]);
  let ue = (0, $.useMemo)(() => !x || x.status !== `complete` ? null : x.data, [x]);
  return {
    messages: b,
    subagents: (0, $.useMemo)(() => l.getSubagents(), [b]),
    sendMessage: g,
    append: v,
    reload: ee,
    stop: ne,
    isLoading: h.isLoading,
    hasOlderMessages: h.hasOlderMessages,
    loadOlderMessages: te,
    error: h.error,
    status: h.status,
    isSubscribed: h.isSubscribed,
    connectionStatus: h.connectionStatus,
    sessionGenerating: h.sessionGenerating,
    isHydrating: h.isHydrating,
    setMessages: ie,
    clear: re,
    addToolResult: ae,
    queue: h.queue,
    cancelQueued: _,
    runId: h.runId,
    interrupts: h.interruptState.interrupts,
    interruptErrors: h.interruptState.interruptErrors,
    resuming: h.interruptState.resuming,
    resolveInterrupts: oe,
    cancelInterrupts: se,
    retryInterrupts: ce,
    resumeInterruptsUnsafe: y,
    partial: le,
    final: ue
  };
}
function Zi(e) {
  if (!e || e === true) {
    return {
      persistence: e,
      release: () => {}
    };
  }
  let t = e;
  let n = false;
  let r;
  let i;
  return {
    persistence: {
      getItem(e) {
        i ??= new Promise((n, i) => {
          r = () => {
            r = undefined;
            try {
              n(t.getItem(e));
            } catch (e) {
              i(e);
            }
          };
        });
        if (n) {
          r?.();
        }
        return i;
      },
      setItem: (e, n) => t.setItem(e, n),
      removeItem: e => t.removeItem(e)
    },
    release: () => {
      n = true;
      r?.();
    }
  };
}
new Uint8Array(128).fill(128);
export { Xi as t };