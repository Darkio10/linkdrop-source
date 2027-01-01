import { n as e } from "./dist-fQ_55YE0.js";
import { t } from "./not-found-DIgawKw1.js";
import { n, t as r } from "./redirect-DmtLUW0N.js";
import { t as i } from "./invariant-DEEwAagU.js";
var a = `__TSS_CONTEXT`;
var o = Symbol.for(`TSS_SERVER_FUNCTION`);
var s = Symbol.for(`TSS_SERVER_FUNCTION_FACTORY`);
var c = `application/x-tss-framed`;
`${c}`;
var l = () => window.__TSS_START_OPTIONS__;
function u(e, t = String) {
  let n;
  for (let r in e) {
    let i = e[r];
    if (i !== undefined) {
      (n ||= new URLSearchParams()).set(r, t(i));
    }
  }
  if (n) {
    return n.toString();
  } else {
    return ``;
  }
}
function d(e) {
  if (e) {
    if (e === `false`) {
      return false;
    } else if (e === `true`) {
      return true;
    } else if (e * 0 == 0 && `${+e}` === e) {
      return +e;
    } else {
      return e;
    }
  } else {
    return ``;
  }
}
function f(e) {
  let t = new URLSearchParams(e);
  let n = Object.create(null);
  for (let [e, r] of t.entries()) {
    let t = n[e];
    if (t == null) {
      n[e] = d(r);
    } else if (Array.isArray(t)) {
      t.push(d(r));
    } else {
      n[e] = [t, d(r)];
    }
  }
  return n;
}
var p = Symbol.asyncIterator;
var ee = Symbol.hasInstance;
var m = Symbol.isConcatSpreadable;
var h = Symbol.iterator;
var te = Symbol.match;
var ne = Symbol.matchAll;
var re = Symbol.replace;
var ie = Symbol.search;
var ae = Symbol.species;
var oe = Symbol.split;
var se = Symbol.toPrimitive;
var g = Symbol.toStringTag;
var ce = Symbol.unscopables;
var le = {
  0: `Instant`,
  1: `Duration`,
  2: `PlainDate`,
  3: `PlainDateTime`,
  4: `PlainMonthDay`,
  5: `PlainTime`,
  6: `PlainYearMonth`,
  7: `ZonedDateTime`
};
var ue = {
  0: p,
  1: ee,
  2: m,
  3: h,
  4: te,
  5: ne,
  6: re,
  7: ie,
  8: ae,
  9: oe,
  10: se,
  11: g,
  12: ce
};
function de() {
  let e = {};
  for (let t = 0; t <= 12; t++) {
    e[ue[t]] = t;
  }
  return e;
}
var fe = de();
var pe = {
  2: true,
  3: false,
  1: undefined,
  0: null,
  4: -0,
  5: Infinity,
  6: -Infinity,
  7: NaN
};
var me = {
  0: Error,
  1: EvalError,
  2: RangeError,
  3: ReferenceError,
  4: SyntaxError,
  5: TypeError,
  6: URIError
};
function he() {
  let e = {};
  for (let t = 0; t <= 6; t++) {
    e[t] = me[t].name;
  }
  return e;
}
var ge = he();
function _(e, t, n, r, i, a, o, s, c, l, u, d) {
  if (r === undefined && i === undefined && a === undefined && o === undefined && s === undefined && c === undefined && l === undefined && u === undefined && d === undefined) {
    return {
      t: e,
      i: t,
      s: n
    };
  } else {
    return {
      t: e,
      i: t,
      s: n,
      c: r,
      m: i,
      p: a,
      e: o,
      a: s,
      f: c,
      b: l,
      o: u,
      l: d
    };
  }
}
function v(e) {
  return _(2, undefined, e);
}
var _e = v(2);
var ve = v(3);
var ye = v(1);
var be = v(0);
var xe = v(4);
var Se = v(5);
var Ce = v(6);
var we = v(7);
var Te = 64;
var Ee = /["\\\n\r\b\t\f<\u2028\u2029]/;
var De = /[\x00-\x07\x0b\x0e-\x1f\ud800-\udfff]/;
var Oe = /</g;
var ke = /\u2028/g;
var Ae = /\u2029/g;
function je(e) {
  switch (e) {
    case 34:
      return `\\"`;
    case 92:
      return `\\\\`;
    case 10:
      return `\\n`;
    case 13:
      return `\\r`;
    case 8:
      return `\\b`;
    case 9:
      return `\\t`;
    case 12:
      return `\\f`;
    case 60:
      return `\\x3C`;
    case 8232:
      return `\\u2028`;
    case 8233:
      return `\\u2029`;
    default:
      return;
  }
}
function y(e) {
  let t = `${e}`;
  if (!Ee.test(t)) {
    return t;
  }
  if (t.length >= Te && !De.test(t)) {
    let e = JSON.stringify(t).slice(1, -1);
    if (e.includes(`<`)) {
      e = e.replace(Oe, `\\x3C`);
    }
    if (e.includes(`\u2028`)) {
      e = e.replace(ke, `\\u2028`);
    }
    if (e.includes(`\u2029`)) {
      e = e.replace(Ae, `\\u2029`);
    }
    return e;
  }
  let n = ``;
  let r = 0;
  let i;
  for (let e = 0, a = t.length; e < a; e++) {
    i = je(t.charCodeAt(e));
    if (i) {
      n += t.slice(r, e) + i;
      r = e + 1;
    }
  }
  return n + t.slice(r);
}
var Me = /^(?:[^"\\\x00-\x1f]|\\["\\nrbtf])*$/;
var Ne = /(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g;
function b(e) {
  if (typeof e != `string`) {
    return e.replace(Ne, b);
  }
  let t = e.indexOf(`\\`);
  if (t === -1) {
    return e;
  }
  if (Me.test(e)) {
    return JSON.parse(`"${e}"`);
  }
  let n = ``;
  let r = 0;
  let i = e.length - 1;
  while (t !== -1 && t < i) {
    let i;
    let a = 2;
    switch (e.charCodeAt(t + 1)) {
      case 92:
        i = `\\`;
        break;
      case 34:
        i = `"`;
        break;
      case 110:
        i = `
`;
        break;
      case 114:
        i = `\r`;
        break;
      case 98:
        i = `\b`;
        break;
      case 116:
        i = `	`;
        break;
      case 102:
        i = `\f`;
        break;
      case 120:
        if (e.startsWith(`3C`, t + 2)) {
          i = `<`;
          a = 4;
        }
        break;
      case 117:
        if (e.startsWith(`2028`, t + 2)) {
          i = `\u2028`;
          a = 6;
        } else if (e.startsWith(`2029`, t + 2)) {
          i = `\u2029`;
          a = 6;
        }
    }
    if (i) {
      n += e.slice(r, t) + i;
      r = t + a;
      t = e.indexOf(`\\`, r);
    } else {
      t = e.indexOf(`\\`, t + 1);
    }
  }
  return n + e.slice(r);
}
var Pe = {
  parsing: 1,
  serialization: 2,
  deserialization: 3
};
function Fe(e) {
  return `Seroval Error (step: ${Pe[e]})`;
}
var Ie = class extends Error {
  constructor(e, t) {
    super(Fe(e));
    this.cause = t;
  }
};
var Le = class extends Ie {
  constructor(e) {
    super(`parsing`, e);
  }
};
var Re = class extends Ie {
  constructor(e) {
    super(`deserialization`, e);
  }
};
function x(e) {
  return `Seroval Error (specific: ${e})`;
}
var S = class extends Error {
  constructor(e) {
    super(x(1));
    this.value = e;
  }
};
var C = class extends Error {
  constructor(e) {
    super(x(2));
  }
};
var ze = class extends Error {
  constructor(e) {
    super(x(3));
  }
};
var Be = class extends Error {
  constructor(e) {
    super(x(4));
  }
};
var Ve = class extends Error {
  constructor(e) {
    super(x(6));
  }
};
var He = class extends Error {
  constructor(e) {
    super(x(7));
  }
};
var w = class extends Error {
  constructor(e) {
    super(x(8));
  }
};
var Ue = class extends Error {
  constructor(e) {
    super(x(9));
  }
};
var T = class extends Error {
  constructor(e) {
    super(x(10));
  }
};
function We(e) {
  for (let t = 1; t <= 6; t++) {
    if (e instanceof me[t]) {
      return t;
    }
  }
  return 0;
}
function Ge(e, t) {
  let n = Object.create(null);
  let r = ge[We(e)];
  if (e.name === r) {
    if (e.constructor.name !== r) {
      n.name = e.constructor.name;
    }
  } else {
    n.name = e.name;
  }
  for (let r of Object.getOwnPropertyNames(e)) {
    if (r !== `name` && r !== `message` && (r !== `stack` || t & 4)) {
      n[r] = e[r];
    }
  }
  return n;
}
function Ke(e) {
  if (Object.isExtensible(e)) {
    return 0;
  } else if (Object.isFrozen(e)) {
    return 3;
  } else if (Object.isSealed(e)) {
    return 2;
  } else {
    return 1;
  }
}
function qe(e) {
  switch (e) {
    case `Int8Array`:
      return Int8Array;
    case `Int16Array`:
      return Int16Array;
    case `Int32Array`:
      return Int32Array;
    case `Uint8Array`:
      return Uint8Array;
    case `Uint16Array`:
      return Uint16Array;
    case `Uint32Array`:
      return Uint32Array;
    case `Uint8ClampedArray`:
      return Uint8ClampedArray;
    case `Float32Array`:
      return Float32Array;
    case `Float64Array`:
      return Float64Array;
    case `BigInt64Array`:
      return BigInt64Array;
    case `BigUint64Array`:
      return BigUint64Array;
    default:
      throw new He(e);
  }
}
var Je;
function Ye(e) {
  Je ||= Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Int8Array.prototype), Symbol.toStringTag).get;
  return Je.call(e);
}
var Xe;
var Ze;
function E(e, t) {
  return Object.getOwnPropertyDescriptor(e, t).get;
}
function Qe(e, t) {
  return {
    buffer: E(e, `buffer`),
    byteOffset: E(e, `byteOffset`),
    byteLength: E(e, `byteLength`),
    length: E(e, t)
  };
}
function $e(e, t) {
  let n;
  n = t ? Ze ??= Qe(DataView.prototype, `byteLength`) : Xe ??= Qe(Object.getPrototypeOf(Int8Array.prototype), `length`);
  return {
    buffer: n.buffer.call(e),
    byteOffset: n.byteOffset.call(e),
    byteLength: n.byteLength.call(e),
    length: n.length.call(e)
  };
}
function et(e) {
  switch (e) {
    case Infinity:
      return Se;
    case -Infinity:
      return Ce;
  }
  if (e === e) {
    if (Object.is(e, -0)) {
      return xe;
    } else {
      return _(0, undefined, e);
    }
  } else {
    return we;
  }
}
function tt(e) {
  return _(1, undefined, y(e));
}
function nt(e) {
  return _(3, undefined, `${e}`);
}
function rt(e) {
  return _(4, e);
}
var it = Date.prototype.getTime;
var at = Date.prototype.toISOString;
function ot(e, t) {
  let n = it.call(t);
  return _(5, e, n === n ? at.call(t) : ``);
}
function st(e, t, n, r) {
  return _(36, e, n.prototype.toString.call(r), t);
}
var ct = Object.getOwnPropertyDescriptor(RegExp.prototype, `source`).get;
var lt = Object.getOwnPropertyDescriptor(RegExp.prototype, `flags`).get;
function ut(e, t) {
  return _(6, e, undefined, y(ct.call(t)), lt.call(t));
}
function dt(e, t) {
  return _(17, e, fe[t]);
}
function ft(e, t) {
  return _(18, e, y(t));
}
function pt(e, t, n) {
  return _(25, e, n, y(t));
}
function mt(e, t, n) {
  return _(9, e, undefined, undefined, undefined, undefined, undefined, n, undefined, undefined, Ke(t));
}
function ht(e, t) {
  return _(21, e, undefined, undefined, undefined, undefined, undefined, undefined, t);
}
var gt = 1000000;
function _t(e, t, n, r, i) {
  let a = e === 20;
  let o = r.length;
  if (o > gt) {
    throw new S(n);
  }
  return _(e, t, undefined, a ? undefined : Ye(n), undefined, undefined, undefined, undefined, i, r.byteOffset, undefined, o);
}
function vt(e, t, n, r) {
  return _(e, t, We(n), undefined, y(n.message), r);
}
function yt(e, t) {
  return _(7, e, undefined, undefined, undefined, undefined, undefined, t);
}
function bt(e, t, n) {
  return _(e, undefined, undefined, undefined, undefined, undefined, undefined, [t, n]);
}
function xt(e, t, n, r) {
  return _(31, e, undefined, undefined, undefined, undefined, undefined, n, t, undefined, undefined, r);
}
function D(e, t, n) {
  return _(e, t, undefined, undefined, undefined, undefined, undefined, undefined, n);
}
function St(e, t, n, r) {
  return _(35, e, n, undefined, undefined, undefined, undefined, t, undefined, undefined, undefined, r);
}
var Ct = Symbol(`LiveStream`);
function wt(e) {
  return e != null && e[Ct] === true;
}
var Tt = class {
  constructor(e, t) {
    this.value = e;
    this.replacement = t;
  }
};
var O = () => {
  let e = {
    p: 0,
    s: 0,
    f: 0
  };
  e.p = new Promise((t, n) => {
    e.s = t;
    e.f = n;
  });
  return e;
};
var Et = e => t => () => {
  let n = 0;
  let r = {
    [e]() {
      return r;
    },
    next() {
      if (n > t.d) {
        return {
          done: true,
          value: undefined
        };
      }
      let e = n++;
      let r = t.v[e];
      if (e === t.t) {
        throw r;
      }
      return {
        done: e === t.d,
        value: r
      };
    }
  };
  return r;
};
var Dt = (e, t) => n => () => {
  let r = 0;
  let i = -1;
  let a = false;
  let o = [];
  let s = [];
  let c = {
    finalize(e = 0, t = s.length) {
      for (; e < t; e++) {
        s[e].s({
          done: true,
          value: undefined
        });
      }
    }
  };
  n.on({
    next(e) {
      let t = s.shift();
      if (t) {
        t.s({
          done: false,
          value: e
        });
      }
      o.push(e);
    },
    throw(e) {
      let t = s.shift();
      if (t) {
        t.f(e);
      }
      c.finalize();
      i = o.length;
      a = true;
      o.push(e);
    },
    return(e) {
      let t = s.shift();
      if (t) {
        t.s({
          done: true,
          value: e
        });
      }
      c.finalize();
      i = o.length;
      o.push(e);
    }
  });
  let l = {
    [e]() {
      return l;
    },
    next() {
      if (i === -1) {
        let e = r++;
        if (e >= o.length) {
          let e = t();
          s.push(e);
          return e.p;
        }
        return {
          done: false,
          value: o[e]
        };
      }
      if (r > i) {
        return {
          done: true,
          value: undefined
        };
      }
      let e = r++;
      let n = o[e];
      if (e !== i) {
        return {
          done: false,
          value: n
        };
      }
      if (a) {
        throw n;
      }
      return {
        done: true,
        value: n
      };
    }
  };
  return l;
};
var Ot = e => {
  let t = atob(e);
  let n = t.length;
  let r = new Uint8Array(n);
  for (let e = 0; e < n; e++) {
    r[e] = t.charCodeAt(e);
  }
  return r.buffer;
};
var kt = class {
  constructor(e, t, n) {
    this.v = e;
    this.t = t;
    this.d = n;
  }
};
function At(e) {
  return e instanceof kt;
}
function jt(e, t, n) {
  return new kt(e, t, n);
}
function Mt(e) {
  let t = [];
  let n = -1;
  let r = -1;
  let i = e[h]();
  while (true) {
    try {
      let e = i.next();
      t.push(e.value);
      if (e.done) {
        r = t.length - 1;
        break;
      }
    } catch (e) {
      n = t.length;
      r = n;
      t.push(e);
      break;
    }
  }
  return jt(t, n, r);
}
var Nt = Et(h);
function Pt(e) {
  return Nt(e);
}
var Ft = {};
var It = {};
var Lt = {
  0: {},
  1: {},
  2: {},
  3: {},
  4: {},
  5: {}
};
var k = class {
  constructor(e) {
    this.buffer = [];
    this.listeners = [];
    this.alive = true;
    this.success = false;
    this.count = 0;
    this.live = e;
  }
  flush(e, t) {
    if (!(this.live > 1)) {
      this.buffer.push(e);
    }
    for (let n = 0; n < this.count; n++) {
      this.listeners[n]?.[t](e);
    }
  }
  replay(e) {
    for (let t = 0, n = this.buffer.length; t < n; t++) {
      let r = this.buffer[t];
      if (!this.alive && t === n - 1) {
        e[this.success ? `return` : `throw`](r);
      } else {
        e.next(r);
      }
    }
  }
  on(e) {
    if (this.live > 1) {
      throw Error(`Stream consumed`);
    }
    let t = this.alive;
    let n = 0;
    if (t) {
      for (; n < this.count && this.listeners[n]; n++);
      if (n === this.count) {
        this.count++;
      }
      this.listeners[n] = e;
    }
    this.replay(e);
    if (this.live) {
      this.live = 2;
      this.buffer.length = 0;
    }
    return () => {
      if (this.alive && t) {
        t = false;
        this.listeners[n] = undefined;
        while (this.count > 0 && !this.listeners[this.count - 1]) {
          this.count--;
        }
        this.listeners.length = this.count;
      }
    };
  }
  endedEvents() {
    if (!this.alive && !(this.live > 1)) {
      return {
        values: this.buffer.slice(),
        success: this.success
      };
    }
  }
  next(e) {
    if (this.alive) {
      this.flush(e, `next`);
    }
  }
  throw(e) {
    if (this.alive) {
      this.flush(e, `throw`);
      this.alive = false;
      this.success = false;
      this.listeners.length = 0;
    }
  }
  return(e) {
    if (this.alive) {
      this.flush(e, `return`);
      this.alive = false;
      this.success = true;
      this.listeners.length = 0;
    }
  }
};
function A(e) {
  return e instanceof k || wt(e);
}
function Rt() {
  return new k();
}
var zt = Dt(p, O);
function Bt(e) {
  return zt(e);
}
async function Vt(e) {
  try {
    return [1, await e];
  } catch (e) {
    return [0, e];
  }
}
function Ht(e) {
  let t = new Uint8Array(e);
  if (typeof t.toBase64 == `function`) {
    return t.toBase64();
  }
  let n = ``;
  for (let e = 0, r = t.length; e < r; e++) {
    n += String.fromCharCode(t[e]);
  }
  return btoa(n);
}
var Ut = 512;
function Wt(e) {
  if (typeof Buffer < `u`) {
    return Buffer.from(e).toString(`base64`);
  } else {
    return Ht(e);
  }
}
function Gt(e) {
  if (e.length < Ut || typeof Buffer > `u`) {
    return Ot(e);
  }
  let t = atob(e);
  let n = new ArrayBuffer(t.length);
  Buffer.from(n).write(t, `latin1`);
  return n;
}
function j(e) {
  return e;
}
function Kt(e, t) {
  for (let n = 0, r = t.length; n < r; n++) {
    let r = t[n];
    if (!e.has(r)) {
      e.add(r);
      if (r.extends) {
        Kt(e, r.extends);
      }
    }
  }
}
var qt = new WeakMap();
function Jt(e, t, n) {
  for (let r = 0, i = t.length; r < i; r++) {
    let i = t[r];
    if (i === e[n]) {
      n++;
      if (i.extends && (n = Jt(e, i.extends, n), n === -1)) {
        return -1;
      }
    } else {
      let t = e.indexOf(i);
      if (t === -1 || t >= n) {
        return -1;
      }
    }
  }
  return n;
}
function Yt(e) {
  if (e) {
    let t = qt.get(e);
    if (t && Jt(t, e, 0) === t.length) {
      return t;
    }
    let n = new Set();
    Kt(n, e);
    let r = [...n];
    qt.set(e, r);
    return r;
  }
}
function Xt(e) {
  if (e) {
    for (let t = 0, n = e.length; t < n; t++) {
      if (e[t].skipPlainObjects) {
        let t = e.filter(e => !e.skipPlainObjects);
        if (t.length) {
          return t;
        } else {
          return undefined;
        }
      }
    }
  }
  return e;
}
var Zt = new Map();
var Qt = new Map();
function $t(e) {
  return Qt.has(e);
}
function en(e) {
  return Zt.get(e);
}
function tn(e) {
  if ($t(e)) {
    return Qt.get(e);
  }
  throw new Ve(e);
}
function nn(e) {
  return {
    plugins: e.plugins,
    plainObjectPlugins: Xt(e.plugins),
    marked: new Set(),
    features: (e.disabledFeatures ?? 0) ^ 127,
    refs: e.refs ?? new Map(),
    depthLimit: e.depthLimit || 1000,
    compactArrayBufferViews: e.compactArrayBufferViews ?? false
  };
}
function rn(e, t, n) {
  if (n === Object && Object.getPrototypeOf(t) === Object.prototype) {
    return e.plainObjectPlugins;
  } else {
    return e.plugins;
  }
}
function M(e, t) {
  e.marked.add(t);
}
function an(e, t) {
  let n = e.refs.size;
  e.refs.set(t, n);
  return n;
}
function N(e, t) {
  let n = e.refs.get(t);
  if (n == null) {
    return an(e, t);
  } else {
    M(e, n);
    return rt(n);
  }
}
function P(e, t) {
  let n = N(e, t);
  if (typeof n != `number`) {
    return n;
  }
  let r = en(t);
  if (r === undefined) {
    return n;
  } else {
    return ft(n, r);
  }
}
function F(e, t) {
  let n = P(e, t);
  if (typeof n != `number`) {
    return n;
  }
  if (t in fe) {
    return dt(n, t);
  }
  throw new S(t);
}
function I(e, t) {
  let n = N(e, Lt[t]);
  if (typeof n == `number`) {
    return _(26, n, t);
  } else {
    return n;
  }
}
function on(e) {
  let t = N(e, Ft);
  if (typeof t == `number`) {
    return _(27, t, undefined, undefined, undefined, undefined, undefined, undefined, F(e, h));
  } else {
    return t;
  }
}
function sn(e) {
  let t = N(e, It);
  if (typeof t == `number`) {
    return _(29, t, undefined, undefined, undefined, undefined, undefined, [I(e, 1), F(e, p)]);
  } else {
    return t;
  }
}
function cn(e) {
  switch (e) {
    case Temporal.Instant:
      return 0;
    case Temporal.Duration:
      return 1;
    case Temporal.PlainDate:
      return 2;
    case Temporal.PlainDateTime:
      return 3;
    case Temporal.PlainMonthDay:
      return 4;
    case Temporal.PlainTime:
      return 5;
    case Temporal.PlainYearMonth:
      return 6;
    case Temporal.ZonedDateTime:
      return 7;
    default:
      return;
  }
}
function ln(e) {
  let t = Object.getPrototypeOf(e);
  if (t === null) {
    return;
  }
  if (t === Object.prototype) {
    return Object;
  }
  let n = t.constructor;
  if (typeof n != `function` || n === Object || n.prototype === t) {
    return n;
  } else {
    return t;
  }
}
function un(e, t, n) {
  switch (t) {
    case Object:
      return 1;
    case undefined:
      return 2;
    case Date:
      return 3;
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
      return 4;
    case Number:
    case Boolean:
    case String:
    case BigInt:
      return 6;
    case ArrayBuffer:
      return 7;
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
      return 8;
    case DataView:
      return 10;
    case Map:
      return 11;
    case Set:
      return 12;
  }
  if (t === Promise || e instanceof Promise) {
    return 13;
  } else if (n & 32 && t === RegExp) {
    return 14;
  } else if (n & 16 && (t === BigInt64Array || t === BigUint64Array)) {
    return 9;
  } else if (n & 1 && typeof AggregateError < `u` && (t === AggregateError || e instanceof AggregateError)) {
    return 5;
  } else if (n & 64 && typeof Temporal < `u` && cn(t) != null) {
    return 15;
  } else if (e instanceof Error) {
    return 4;
  } else if (h in e || p in e) {
    return 16;
  } else {
    return 0;
  }
}
function dn(e, t, n, r) {
  return _(n ? 11 : 10, e, undefined, undefined, undefined, r, undefined, undefined, undefined, undefined, Ke(t));
}
function fn(e) {
  return I(e, 0);
}
function pn(e, t, n, r) {
  return _(8, e, undefined, undefined, undefined, undefined, {
    k: n,
    v: r
  }, undefined, t);
}
function mn(e, t) {
  if (e.compactArrayBufferViews) {
    return {
      buffer: new Uint8Array(t.buffer, t.byteOffset, t.byteLength).slice().buffer,
      byteOffset: 0,
      byteLength: t.byteLength,
      length: t.length
    };
  } else {
    return t;
  }
}
function hn(e, t, n) {
  return _(19, t, Wt(n), undefined, undefined, undefined, undefined, undefined, I(e, 5));
}
function gn(e) {
  return {
    base: nn(e)
  };
}
async function _n(e, t, n) {
  let r = n.length;
  let i = Array(r);
  for (let a = 0, o; a < r; a++) {
    if (a in n) {
      o = z(e, t, n[a]);
      i[a] = o instanceof Promise ? await o : o;
    } else {
      i[a] = 0;
    }
  }
  return i;
}
async function vn(e, t, n, r) {
  return mt(n, r, await _n(e, t, r));
}
async function yn(e, t, n) {
  let r = Object.keys(n);
  let i = r.length;
  let a = Array(i);
  let o = Array(i);
  for (let s = 0, c, l; s < i; s++) {
    c = r[s];
    a[s] = y(c);
    l = z(e, t, n[c]);
    o[s] = l instanceof Promise ? await l : l;
  }
  if (h in n) {
    a.push(F(e.base, h));
    o.push(bt(28, on(e.base), await B(e, t, Mt(n))));
  }
  if (p in n) {
    a.push(F(e.base, p));
    o.push(bt(30, sn(e.base), await On(e, t, n)));
  }
  if (g in n) {
    a.push(F(e.base, g));
    o.push(tt(n[g]));
  }
  if (m in n) {
    a.push(F(e.base, m));
    o.push(n[m] ? _e : ve);
  }
  return {
    k: a,
    v: o
  };
}
async function L(e, t, n, r, i) {
  return dn(n, r, i, await yn(e, t, r));
}
async function bn(e, t, n, r) {
  let i = z(e, t, r.valueOf());
  return ht(n, i instanceof Promise ? await i : i);
}
async function R(e, t, n, r, i) {
  let a = mn(e.base, $e(i, n === 20));
  return _t(n, r, i, a, await B(e, t, a.buffer));
}
async function xn(e, t, n, r, i) {
  let a = Ge(i, e.base.features);
  return vt(n, r, i, a ? await yn(e, t, a) : undefined);
}
async function Sn(e, t, n, r) {
  let i = fn(e.base);
  let a = Array(r.size);
  let o = Array(r.size);
  let s;
  let c = 0;
  for (let [n, i] of r.entries()) {
    s = z(e, t, n);
    a[c] = s instanceof Promise ? await s : s;
    s = z(e, t, i);
    o[c] = s instanceof Promise ? await s : s;
    c++;
  }
  return pn(n, i, a, o);
}
async function Cn(e, t, n, r) {
  let i = Array(r.size);
  let a;
  let o = 0;
  for (let n of r.keys()) {
    a = z(e, t, n);
    i[o++] = a instanceof Promise ? await a : a;
  }
  return yt(n, i);
}
async function wn(e, t, n, r, i) {
  if (i) {
    for (let a = 0, o = i.length; a < o; a++) {
      let o = i[a];
      if (o.parse.async && o.test(r)) {
        return pt(n, o.tag, await o.parse.async(r, {
          parse: n => B(e, t, n),
          parseStreamSource(n) {
            if (t >= e.base.depthLimit) {
              throw new T(e.base.depthLimit);
            }
            return On(e, t + 1, n);
          }
        }, {
          id: n
        }));
      }
    }
  }
}
async function Tn(e, t, n, r) {
  let [i, a] = await Vt(r);
  return _(12, n, i, undefined, undefined, undefined, undefined, undefined, await B(e, t, a));
}
function En(e, t, n, r, i) {
  let a = [];
  let o = 0;
  let s = false;
  let c = false;
  let l = e => {
    if (!c) {
      c = true;
      try {
        f(e);
      } catch {}
      i(e);
    }
  };
  let u = n => (u, d) => {
    if (c) {
      return;
    }
    M(this.base, t);
    let p = a.push(undefined) - 1;
    o++;
    if (n !== 32) {
      s = true;
    }
    B(this, e, u).then(e => {
      if (!c && (a[p] = D(n, t, e), o--, d?.(), s && o === 0)) {
        c = true;
        try {
          f();
        } catch (e) {
          i(e);
          return;
        }
        r(a);
      }
    }, l);
  };
  let d = {
    next: u(32),
    throw: u(33),
    return: u(34)
  };
  let f = wt(n) ? n.pump(d) : n.on(d);
}
async function Dn(e, t, n, r) {
  return xt(n, I(e.base, 4), await new Promise(En.bind(e, t, n, r)));
}
async function On(e, t, n) {
  let r = an(e.base, {});
  let i = I(e.base, 4);
  let a = n[p]();
  let o = [];
  while (true) {
    let n;
    M(e.base, r);
    try {
      n = await a.next();
    } catch (n) {
      o.push(D(33, r, await B(e, t, n)));
      break;
    }
    let i;
    try {
      i = await B(e, t, n.value);
    } catch (e) {
      Promise.resolve().then(() => a.return?.()).catch(() => {});
      throw e;
    }
    o.push(D(n.done ? 34 : 32, r, i));
    if (n.done) {
      break;
    }
  }
  return xt(r, i, o);
}
async function kn(e, t, n, r) {
  let i = r.v.length;
  let a = Array(i);
  for (let n = 0, o; n < i; n++) {
    o = z(e, t, r.v[n]);
    a[n] = o instanceof Promise ? await o : o;
  }
  return St(n, a, r.t, r.d);
}
async function An(e, t, n, r) {
  if (Array.isArray(r)) {
    return vn(e, t, n, r);
  }
  if (A(r)) {
    return Dn(e, t, n, r);
  }
  if (At(r)) {
    return kn(e, t, n, r);
  }
  let i = ln(r);
  if (i === Tt) {
    return B(e, t, r.replacement);
  }
  let a = await wn(e, t, n, r, rn(e.base, r, i));
  if (a) {
    return a;
  }
  if (i === Object) {
    return L(e, t, n, r, false);
  }
  switch (un(r, i, e.base.features)) {
    case 2:
      return L(e, t, n, r, true);
    case 3:
      return ot(n, r);
    case 4:
      return xn(e, t, 13, n, r);
    case 5:
      return xn(e, t, 14, n, r);
    case 6:
      return bn(e, t, n, r);
    case 7:
      return hn(e.base, n, r);
    case 8:
      return R(e, t, 15, n, r);
    case 9:
      return R(e, t, 16, n, r);
    case 10:
      return R(e, t, 20, n, r);
    case 11:
      return Sn(e, t, n, r);
    case 12:
      return Cn(e, t, n, r);
    case 13:
      return Tn(e, t, n, r);
    case 14:
      return ut(n, r);
    case 15:
      return st(n, cn(i), i, r);
    case 16:
      return L(e, t, n, r, !!i);
    default:
      throw new S(r);
  }
}
async function jn(e, t, n) {
  let r = P(e.base, n);
  if (typeof r != `number`) {
    return r;
  }
  let i = await wn(e, t, r, n, e.base.plugins);
  if (i) {
    return i;
  }
  throw new S(n);
}
function z(e, t, n) {
  if (t >= e.base.depthLimit) {
    throw new T(e.base.depthLimit);
  }
  switch (typeof n) {
    case `boolean`:
      if (n) {
        return _e;
      } else {
        return ve;
      }
    case `undefined`:
      return ye;
    case `string`:
      return tt(n);
    case `number`:
      return et(n);
    case `bigint`:
      return nt(n);
    case `object`:
      if (n) {
        let r = P(e.base, n);
        if (typeof r == `number`) {
          return An(e, t + 1, r, n);
        } else {
          return r;
        }
      }
      return be;
    case `symbol`:
      return F(e.base, n);
    case `function`:
      return jn(e, t, n);
    default:
      throw new S(n);
  }
}
async function B(e, t, n) {
  return await z(e, t, n);
}
async function Mn(e, t) {
  try {
    return await B(e, 0, t);
  } catch (e) {
    throw e instanceof Le ? e : new Le(e);
  }
}
function Nn(e) {
  switch (e) {
    case `constructor`:
    case `__proto__`:
    case `prototype`:
    case `__defineGetter__`:
    case `__defineSetter__`:
    case `__lookupGetter__`:
    case `__lookupSetter__`:
      return false;
    default:
      return true;
  }
}
function Pn(e) {
  switch (e) {
    case p:
    case m:
    case g:
    case h:
      return true;
    default:
      return false;
  }
}
var Fn = 1000000;
var In = 10000;
var Ln = 20000;
function Rn(e, t) {
  switch (t) {
    case 3:
      return Object.freeze(e);
    case 1:
      return Object.preventExtensions(e);
    case 2:
      return Object.seal(e);
    default:
      return e;
  }
}
var zn = 1000;
function Bn(e) {
  let t = e.maxBase64Length ?? Fn;
  if (!Number.isSafeInteger(t) || t < 0) {
    throw RangeError(`maxBase64Length must be a non-negative safe integer`);
  }
  let n = e.refs ?? new Map();
  if (!(`types` in n)) {
    Object.assign(n, {
      types: new Map()
    });
  }
  return {
    plugins: e.plugins,
    refs: n,
    features: e.features ?? (e.disabledFeatures ?? 0) ^ 127,
    depthLimit: e.depthLimit || zn,
    maxBase64Length: t
  };
}
function Vn(e) {
  return {
    base: Bn(e),
    marked: undefined
  };
}
function Hn(e, t) {
  let n = {
    t: 4,
    i: t
  };
  if (t < 0 || !Number.isInteger(t)) {
    throw new w(n);
  }
  if (e.refs.has(t)) {
    throw new Ue(n);
  }
}
function Un(e) {
  return !!e && (typeof e == `object` || typeof e == `function`) && `then` in e && typeof e.then == `function`;
}
var Wn = () => {};
function V(e, t, n) {
  Hn(e.base, t);
  if (n instanceof Promise) {
    n.catch(Wn);
  }
  let r = e.marked;
  if (!r || r.has(t)) {
    e.base.refs.set(t, n);
  }
  return n;
}
function H(e, t, n) {
  if (Object.hasOwn(t, n)) {
    return t[n];
  }
  throw new w(e);
}
function Gn(e, t) {
  return V(e, t.i, tn(b(t.s)));
}
function U(e, t) {
  if (!Array.isArray(t)) {
    throw new w(e);
  }
}
function Kn(e, t, n) {
  let r = n.a;
  U(n, r);
  let i = r.length;
  let a = V(e, n.i, Array(i));
  for (let n = 0, o; n < i; n++) {
    o = r[n];
    if (o) {
      a[n] = K(e, t, o);
    }
  }
  Rn(a, n.o);
  return a;
}
function qn(e, t, n) {
  if (Nn(t)) {
    e[t] = n;
  } else {
    Object.defineProperty(e, t, {
      value: n,
      configurable: true,
      enumerable: true,
      writable: true
    });
  }
}
function Jn(e, t, n, r, i) {
  if (typeof r == `string`) {
    qn(n, b(r), K(e, t, i));
  } else {
    let a = K(e, t, r);
    switch (typeof a) {
      case `string`:
        qn(n, a, K(e, t, i));
        break;
      case `symbol`:
        if (Pn(a)) {
          n[a] = K(e, t, i);
        }
        break;
      default:
        throw new w(r);
    }
  }
}
function W(e, t, n) {
  e.base.refs.types.set(t, n);
}
function Yn(e, t, n, r) {
  if (e.base.refs.types.get(n) !== r) {
    throw new w(t);
  }
}
function Xn(e, t, n, r) {
  let i = n.k;
  U(n, i);
  U(n, n.v);
  let a = i.length;
  if (a > 0) {
    for (let o = 0, s = n.v; o < a; o++) {
      Jn(e, t, r, i[o], s[o]);
    }
  }
  return r;
}
function Zn(e, t, n) {
  let r = V(e, n.i, n.t === 10 ? {} : Object.create(null));
  Xn(e, t, n.p, r);
  Rn(r, n.o);
  return r;
}
function Qn(e, t) {
  return V(e, t.i, new Date(t.s));
}
function $n(e, t) {
  if (!(e.base.features & 64)) {
    throw new C(t);
  }
  let n = Temporal[H(t, le, t.c)];
  return V(e, t.i, n.from(t.s));
}
function er(e, t) {
  if (e.base.features & 32) {
    let n = b(t.c);
    if (n.length > Ln) {
      throw new w(t);
    }
    return V(e, t.i, new RegExp(n, t.m));
  }
  throw new C(t);
}
function tr(e, t, n) {
  let r = V(e, n.i, new Set());
  U(n, n.a);
  for (let i = 0, a = n.a, o = a.length; i < o; i++) {
    r.add(K(e, t, a[i]));
  }
  return r;
}
function nr(e, t, n) {
  let r = V(e, n.i, new Map());
  U(n, n.e.k);
  U(n, n.e.v);
  for (let i = 0, a = n.e.k, o = n.e.v, s = a.length; i < s; i++) {
    r.set(K(e, t, a[i]), K(e, t, o[i]));
  }
  return r;
}
function rr(e, t) {
  if (typeof t.s != `string`) {
    throw new w(t);
  }
  if (t.s.length > e.base.maxBase64Length) {
    throw RangeError(`ArrayBuffer exceeds maxBase64Length (${e.base.maxBase64Length})`);
  }
  let n = Gt(b(t.s));
  return V(e, t.i, n);
}
function ir(e, t, n, r) {
  let i = K(e, t, n.f);
  if (!(i instanceof ArrayBuffer)) {
    throw new w(n);
  }
  let a = n.b ?? 0;
  if (a < 0 || a > i.byteLength) {
    throw new w(n);
  }
  return V(e, n.i, r ? new r(i, a, n.l) : new DataView(i, a, n.l));
}
function ar(e, t, n, r) {
  if (n.p) {
    let i = Xn(e, t, n.p, {});
    Object.defineProperties(r, Object.getOwnPropertyDescriptors(i));
  }
  return r;
}
function or(e, t, n) {
  return ar(e, t, n, V(e, n.i, AggregateError([], b(n.m))));
}
function sr(e, t, n) {
  let r = H(n, me, n.s);
  return ar(e, t, n, V(e, n.i, new r(b(n.m))));
}
function cr(e, t, n) {
  let r = O();
  let i = V(e, n.i, r.p);
  let a = K(e, t, n.f);
  if (Un(a)) {
    throw new w(n.f);
  }
  if (n.s) {
    r.s(a);
  } else {
    r.f(a);
  }
  return i;
}
function lr(e, t, n) {
  return V(e, n.i, Object(K(e, t, n.f)));
}
function ur(e, t, n) {
  let r = e.base.plugins;
  if (r) {
    let i = b(n.c);
    for (let a = 0, o = r.length; a < o; a++) {
      let o = r[a];
      if (o.tag === i) {
        return V(e, n.i, o.deserialize(n.s, {
          deserialize: n => K(e, t, n)
        }, {
          id: n.i
        }));
      }
    }
  }
  throw new ze(n.c);
}
function dr(e, t) {
  let n = V(e, t.i, V(e, t.s, O()).p);
  W(e, t.s, 22);
  e.base.pending?.add(t.s);
  return n;
}
function fr(e, t, n) {
  let r = e.base.refs.get(n.i);
  if (r) {
    Yn(e, n, n.i, 22);
    let i = K(e, t, n.a[1]);
    if (Un(i)) {
      throw new w(n.a[1]);
    }
    if (n.t === 23) {
      r.s(i);
    } else {
      r.f(i);
    }
    e.base.pending?.delete(n.i);
  } else {
    throw new Be(`Promise`);
  }
}
function pr(e, t, n) {
  K(e, t, n.a[0]);
  let r = K(e, t, n.a[1]);
  if (!At(r)) {
    throw new w(n.a[1]);
  }
  return Pt(r);
}
function mr(e, t, n) {
  K(e, t, n.a[0]);
  let r = K(e, t, n.a[1]);
  if (!A(r)) {
    throw new w(n.a[1]);
  }
  return Bt(r);
}
function hr(e, t, n) {
  let r = V(e, n.i, new k(n.l === 1 ? 1 : undefined));
  W(e, n.i, 31);
  e.base.pending?.add(n.i);
  let i = n.a;
  U(n, i);
  let a = i.length;
  if (a) {
    for (let n = 0; n < a; n++) {
      K(e, t, i[n]);
    }
  }
  return r;
}
function G(e, t, n, r) {
  let i = e.base.refs.get(n.i);
  if (i) {
    Yn(e, n, n.i, 31);
    i[r](K(e, t, n.f));
    if (r !== `next`) {
      e.base.pending?.delete(n.i);
    }
  } else {
    throw new Be(`Stream`);
  }
}
function gr(e, t, n) {
  K(e, t, n.f);
}
function _r(e, t, n) {
  K(e, t, n.a[1]);
}
function vr(e, t) {
  return Number.isInteger(e) && e >= -1 && e < t;
}
function yr(e, t, n) {
  U(n, n.a);
  let r = n.a.length;
  if (!vr(n.s, r) || !vr(n.l, r)) {
    throw new w(n);
  }
  let i = V(e, n.i, jt([], n.s, n.l));
  W(e, n.i, 35);
  for (let a = 0; a < r; a++) {
    i.v[a] = K(e, t, n.a[a]);
  }
  return i;
}
function K(e, t, n) {
  if (t > e.base.depthLimit) {
    throw new T(e.base.depthLimit);
  }
  t += 1;
  switch (n.t) {
    case 2:
      return H(n, pe, n.s);
    case 0:
      return Number(n.s);
    case 1:
      return b(String(n.s));
    case 3:
      if (String(n.s).length > In) {
        throw new w(n);
      }
      return BigInt(n.s);
    case 4:
      return e.base.refs.get(n.i);
    case 18:
      return Gn(e, n);
    case 9:
      return Kn(e, t, n);
    case 10:
    case 11:
      return Zn(e, t, n);
    case 5:
      return Qn(e, n);
    case 6:
      return er(e, n);
    case 7:
      return tr(e, t, n);
    case 8:
      return nr(e, t, n);
    case 19:
      return rr(e, n);
    case 16:
    case 15:
      return ir(e, t, n, qe(n.c));
    case 20:
      return ir(e, t, n);
    case 14:
      return or(e, t, n);
    case 13:
      return sr(e, t, n);
    case 12:
      return cr(e, t, n);
    case 17:
      return H(n, ue, n.s);
    case 21:
      return lr(e, t, n);
    case 25:
      return ur(e, t, n);
    case 22:
      return dr(e, n);
    case 23:
    case 24:
      return fr(e, t, n);
    case 28:
      return pr(e, t, n);
    case 30:
      return mr(e, t, n);
    case 31:
      return hr(e, t, n);
    case 32:
      return G(e, t, n, `next`);
    case 33:
      return G(e, t, n, `throw`);
    case 34:
      return G(e, t, n, `return`);
    case 27:
      return gr(e, t, n);
    case 29:
      return _r(e, t, n);
    case 35:
      return yr(e, t, n);
    case 36:
      return $n(e, n);
    default:
      throw new C(n);
  }
}
function br(e, t) {
  try {
    return K(e, 0, t);
  } catch (e) {
    throw new Re(e);
  }
}
function xr(e) {
  return Vn({
    maxBase64Length: e.maxBase64Length,
    plugins: Yt(e.plugins),
    refs: e.refs,
    features: e.features,
    disabledFeatures: e.disabledFeatures,
    depthLimit: e.depthLimit
  });
}
function Sr(e, t) {
  return br(xr(t), e);
}
async function Cr(e, t = {}) {
  let n = Yt(t.plugins);
  let r = gn({
    compactArrayBufferViews: t.compactArrayBufferViews,
    depthLimit: t.depthLimit,
    plugins: n,
    disabledFeatures: t.disabledFeatures
  });
  return {
    t: await Mn(r, e),
    f: r.base.features,
    m: Array.from(r.base.marked)
  };
}
function wr(e) {
  return j({
    tag: `$TSR/t/${e.key}`,
    test: e.test,
    parse: {
      sync(t, n) {
        return {
          v: n.parse(e.toSerializable(t))
        };
      },
      async async(t, n) {
        return {
          v: await n.parse(e.toSerializable(t))
        };
      },
      stream(t, n) {
        return {
          v: n.parse(e.toSerializable(t))
        };
      }
    },
    serialize: undefined,
    deserialize(t, n) {
      return e.fromSerializable(n.deserialize(t.v));
    }
  });
}
function Tr(e) {
  if (Array.isArray(e)) {
    return e.flatMap(e => Tr(e));
  }
  if (typeof e != `string`) {
    return [];
  }
  let t = [];
  let n = 0;
  let r;
  let i;
  let a;
  let o;
  let s;
  let c = () => {
    while (n < e.length && /\s/.test(e.charAt(n))) {
      n += 1;
    }
    return n < e.length;
  };
  let l = () => {
    i = e.charAt(n);
    return i !== `=` && i !== `;` && i !== `,`;
  };
  while (n < e.length) {
    r = n;
    s = false;
    while (c()) {
      i = e.charAt(n);
      if (i === `,`) {
        a = n;
        n += 1;
        c();
        o = n;
        while (n < e.length && l()) {
          n += 1;
        }
        if (n < e.length && e.charAt(n) === `=`) {
          s = true;
          n = o;
          t.push(e.slice(r, a));
          r = n;
        } else {
          n = a + 1;
        }
      } else {
        n += 1;
      }
    }
    if (!s || n >= e.length) {
      t.push(e.slice(r));
    }
  }
  return t;
}
function Er(e) {
  if (e instanceof Headers) {
    return e;
  } else if (Array.isArray(e) || typeof e == `object`) {
    return new Headers(e);
  } else {
    return null;
  }
}
function Dr(...e) {
  return e.reduce((e, t) => {
    let n = Er(t);
    if (!n) {
      return e;
    }
    for (let [t, r] of n.entries()) {
      if (t === `set-cookie`) {
        Tr(r).forEach(t => e.append(`set-cookie`, t));
      } else {
        e.set(t, r);
      }
    }
    return e;
  }, new Headers());
}
var Or = j({
  tag: `$TSR/Error`,
  test(e) {
    return e instanceof Error;
  },
  parse: {
    sync(e, t) {
      return {
        message: t.parse(e.message)
      };
    },
    async async(e, t) {
      return {
        message: await t.parse(e.message)
      };
    },
    stream(e, t) {
      return {
        message: t.parse(e.message)
      };
    }
  },
  serialize(e, t) {
    return `new Error(${t.serialize(e.message)})`;
  },
  deserialize(e, t) {
    return Error(t.deserialize(e.message));
  }
});
var kr = class {
  constructor(e, t) {
    this.stream = e;
    this.hint = t?.hint ?? `binary`;
  }
};
function Ar(e) {
  let t = [];
  for (let n = 0; n < e.length; n += 32768) {
    t.push(String.fromCharCode.apply(null, e.subarray(n, n + 32768)));
  }
  return btoa(t.join(``));
}
var jr = new TextDecoder(`utf-8`, {
  fatal: true,
  ignoreBOM: true
});
function Mr(e) {
  try {
    return `t${jr.decode(e)}`;
  } catch {
    return `b${Ar(e)}`;
  }
}
function Nr(e, t, n) {
  n?.throwIfAborted();
  let r = Rt();
  let i = e.getReader();
  let a = true;
  let o = () => {
    a = false;
    n?.removeEventListener(`abort`, c);
    i.releaseLock();
  };
  let s = e => a ? (i.cancel(e).catch(() => {}), o(), true) : false;
  let c = () => {
    if (s(n.reason)) {
      r.throw(n.reason);
    }
  };
  n?.addEventListener(`abort`, c);
  (async () => {
    try {
      while (a) {
        let {
          done: e,
          value: n
        } = await i.read();
        if (!a) {
          return;
        }
        if (e) {
          o();
          r.return(undefined);
          return;
        }
        r.next(t(n));
      }
    } catch (e) {
      if (s(e)) {
        r.throw(e);
      }
    }
  })();
  return [r, s];
}
function Pr(e) {
  return j({
    tag: `tss/RawStream`,
    test: e => e instanceof kr,
    parse: {
      async: async (t, n) => {
        let r = await n.parse(t.hint === `text`);
        let [i] = Nr(t.stream, t.hint === `text` ? Mr : Ar, e);
        return {
          text: r,
          stream: await n.parse(i)
        };
      }
    },
    serialize: undefined,
    deserialize: undefined
  });
}
var Fr = Pr();
var Ir = new WeakSet();
function Lr(e) {
  if (Ir.has(e)) {
    throw Error(`Expected a value used by one plugin value only.`);
  }
  Ir.add(e);
  return e;
}
var q = {};
var Rr = e => new ReadableStream({
  start(t) {
    e.on({
      next(e) {
        try {
          t.enqueue(e);
        } catch {}
      },
      throw(e) {
        t.error(e);
      },
      return() {
        try {
          t.close();
        } catch {}
      }
    });
  }
});
var zr = j({
  tag: `seroval-plugins/web/ReadableStreamFactory`,
  test(e) {
    return e === q;
  },
  parse: {
    sync() {
      return q;
    },
    async async() {
      return await Promise.resolve(q);
    },
    stream() {
      return q;
    }
  },
  serialize() {
    return Rr.toString();
  },
  deserialize() {
    return q;
  }
});
function Br(e) {
  return {
    [Symbol.asyncIterator]() {
      let t = e.getReader();
      let n = true;
      let r = false;
      let i = () => {
        try {
          t.releaseLock();
        } catch {}
      };
      return {
        async next() {
          if (!n) {
            return {
              done: true,
              value: undefined
            };
          }
          r = true;
          let e;
          try {
            e = await t.read();
          } catch (e) {
            r = false;
            i();
            if (!n) {
              return {
                done: true,
                value: undefined
              };
            }
            n = false;
            throw e;
          }
          r = false;
          if (!n || e.done) {
            n = false;
            i();
            return {
              done: true,
              value: undefined
            };
          } else {
            return e;
          }
        },
        return(e) {
          if (n) {
            n = false;
            try {
              t.cancel(e).catch(() => {});
            } catch {}
            if (!r) {
              i();
            }
          }
          return Promise.resolve({
            done: true,
            value: undefined
          });
        }
      };
    }
  };
}
var Vr = j({
  tag: `seroval/plugins/web/ReadableStream`,
  extends: [zr],
  skipPlainObjects: true,
  test(e) {
    if (typeof ReadableStream > `u`) {
      return false;
    } else {
      return e instanceof ReadableStream;
    }
  },
  parse: {
    async async(e, t) {
      return {
        factory: await t.parse(q),
        stream: await t.parseStreamSource(Br(e))
      };
    },
    stream(e, t) {
      return {
        factory: t.parse(q),
        stream: t.parseStreamSource(Br(e))
      };
    }
  },
  serialize(e, t) {
    return `(${t.serialize(e.factory)})(${t.serialize(e.stream)})`;
  },
  deserialize(e, t) {
    let n = t.deserialize(e.stream);
    if (!A(n)) {
      throw Error(`Expected a stream source.`);
    }
    return Rr(Lr(n));
  }
});
function Hr(e) {
  return [Or, e ? Pr(e) : Fr, Vr];
}
[...Hr()];
function Ur(e) {
  return j({
    tag: `tss/RawStream`,
    test: () => false,
    parse: {},
    serialize: undefined,
    deserialize(t, n) {
      return e(n.deserialize(t.streamId));
    }
  });
}
function Wr(e) {
  return [...(l()?.serializationAdapters?.map(wr) ?? []), ...e];
}
function Gr(e) {
  return Wr(Hr(e));
}
var Kr = new TextDecoder();
var J = new Uint8Array();
var qr = new ByteLengthQueuingStrategy({
  highWaterMark: 0
});
function Jr(e) {
  let t = e.getReader();
  let n = new Map();
  let r = 0;
  let i;
  let a;
  let o = () => {
    i?.();
    i = undefined;
  };
  let s = (e, t) => {
    let n = e[1];
    e[1] = false;
    if (n) {
      if (t === 1) {
        n.close();
      } else {
        n.error(t[0]);
      }
    }
  };
  let c = new ReadableStream({
    start(e) {
      a = e;
    },
    pull: o,
    cancel(e) {
      let i = [e === undefined ? Error(`Framed response cancelled`) : e];
      r = i;
      o();
      t.cancel(e).catch(() => {});
      for (let e of n.values()) {
        s(e, i);
      }
    }
  });
  function l(e) {
    let t = n.get(e);
    if (t) {
      return t;
    }
    if (n.size >= 1024) {
      throw Error(`Too many raw streams`);
    }
    let i;
    let a = [new ReadableStream({
      start(e) {
        i = e;
      },
      cancel() {
        if (a[1] !== false) {
          a[1] = null;
        }
      }
    }, qr), i];
    n.set(e, a);
    if (r !== 0) {
      s(a, r);
    }
    return a;
  }
  function u(e) {
    if (e === 0 || e >>> 0 !== e) {
      throw RangeError(`Invalid raw stream ID`);
    }
    return l(e)[0];
  }
  (async () => {
    let e = J;
    let o = 0;
    async function c() {
      while (o === e.byteLength) {
        e = J;
        o = 0;
        let n = await t.read();
        if (r !== 0 || n.done) {
          return false;
        }
        e = n.value;
      }
      return true;
    }
    async function u(t, n) {
      if (t === 0) {
        return J;
      }
      if (!(await c())) {
        if (n) {
          return;
        }
        throw Error(`Incomplete frame`);
      }
      if (e.byteLength - o >= t) {
        let n = e.subarray(o, o + t);
        o += t;
        if (o === e.byteLength) {
          e = J;
          o = 0;
        }
        return n;
      }
      let r = new Uint8Array(t);
      let i = 0;
      while (i < t) {
        if (!(await c())) {
          throw Error(`Incomplete frame`);
        }
        let n = Math.min(t - i, e.byteLength - o);
        r.set(e.subarray(o, o + n), i);
        o += n;
        i += n;
      }
      if (o === e.byteLength) {
        e = J;
        o = 0;
      }
      return r;
    }
    try {
      while (r === 0) {
        let e = await u(9, true);
        if (r !== 0) {
          return;
        }
        if (!e) {
          for (let e of n.values()) {
            if (e[1]) {
              throw Error(`Incomplete raw stream`);
            }
          }
          r = 1;
          a.close();
          return;
        }
        let t = e[0];
        let o = (e[1] << 24 | e[2] << 16 | e[3] << 8 | e[4]) >>> 0;
        let c = (e[5] << 24 | e[6] << 16 | e[7] << 8 | e[8]) >>> 0;
        e = J;
        if (t > 3 || t === 0 != (o === 0) || c > 16777216 || t === 2 && c !== 0) {
          throw Error(`Invalid frame`);
        }
        let d = t === 0 ? undefined : l(o);
        if (d?.[1] === false) {
          throw Error(`Raw stream already ended`);
        }
        let f = await u(c);
        if (r !== 0) {
          return;
        }
        if (!d) {
          let e = Kr.decode(f);
          f = J;
          a.enqueue(e);
          while (r === 0 && a.desiredSize <= 0) {
            await new Promise(e => {
              i = e;
            });
          }
        } else if (t === 1) {
          let e = d[1];
          if (e) {
            if (-e.desiredSize > 134217728) {
              e.error(Error(`Raw stream ${o} has too many unread bytes`));
              d[1] = null;
              f = J;
              continue;
            }
            let t = f.byteLength * 4 < f.buffer.byteLength ? f.slice() : f;
            f = J;
            e.enqueue(t);
          }
        } else {
          s(d, t === 2 ? 1 : [Error(Kr.decode(f))]);
        }
      }
    } catch (e) {
      if (r === 0) {
        let i = [e];
        r = i;
        t.cancel(e).catch(() => {});
        a.error(e);
        for (let e of n.values()) {
          s(e, i);
        }
      }
    } finally {
      e = J;
      t.releaseLock();
    }
  })();
  return [c, u];
}
var Y;
function X(e, t, n) {
  try {
    return Sr(e, t);
  } catch (e) {
    Xr(n);
    throw e;
  }
}
async function Yr(e) {
  if (e.length > 0) {
    await Promise.allSettled(e);
    e.length = 0;
  }
}
function Xr(e) {
  for (let t of e) {
    t.catch(() => {});
  }
  e.length = 0;
}
var Zr = Object.prototype.hasOwnProperty;
function Qr(e) {
  for (let t in e) {
    if (Zr.call(e, t)) {
      return true;
    }
  }
  return false;
}
async function $r(e, t, n) {
  Y ||= Gr();
  let r = t[0];
  let i = r.fetch ?? n;
  let a = r.data instanceof FormData;
  let o = new Headers(r.headers);
  o.set(`x-tsr-serverFn`, `true`);
  if (!a) {
    o.set(`accept`, `${c}, application/x-ndjson, application/json`);
  }
  if (r.method === `GET`) {
    if (a) {
      throw Error(`FormData is not supported with GET requests`);
    }
    let t = await ei(r);
    if (t !== undefined) {
      let n = u({
        payload: t
      });
      if (e.includes(`?`)) {
        e += `&${n}`;
      } else {
        e += `?${n}`;
      }
    }
  }
  let s;
  if (r.method === `POST`) {
    s = await ni(r);
    if (typeof s == `string`) {
      o.set(`content-type`, `application/json`);
    }
  }
  return ri(() => i(e, {
    method: r.method,
    headers: o,
    signal: r.signal,
    body: s
  }));
}
async function ei(e) {
  let t;
  if (e.data !== undefined) {
    t = {
      data: e.data
    };
  }
  if (e.context && Qr(e.context)) {
    (t ??= {}).context = e.context;
  }
  if (t) {
    return ti(t, e.signal);
  } else {
    return undefined;
  }
}
async function ti(e, t) {
  t?.throwIfAborted();
  let n;
  try {
    n = await Cr(e, {
      plugins: t ? Gr(t) : Y
    });
  } finally {
    t?.throwIfAborted();
  }
  return JSON.stringify(n);
}
async function ni(e) {
  if (e.data instanceof FormData) {
    let t;
    if (e.context && Qr(e.context)) {
      t = await ti(e.context, e.signal);
    }
    if (t !== undefined) {
      e.data.set(a, t);
    }
    return e.data;
  }
  return ei(e);
}
async function ri(e) {
  let r;
  try {
    r = await e();
  } catch (e) {
    if (e instanceof Response) {
      r = e;
    } else {
      throw e;
    }
  }
  if (r.headers.get(`x-tss-raw`) === `true`) {
    return r;
  }
  let a = r.headers.get(`content-type`);
  if (!a) {
    i();
  }
  if (r.headers.get(`x-tss-serialized`)) {
    let e;
    if (a.includes(`application/x-tss-framed`)) {
      let t = /;\s*v=(\d+)/.exec(a)?.[1];
      if (t && +t != 1) {
        throw Error(`Unsupported framed protocol version ${t}`);
      }
      if (!r.body) {
        throw Error(`No response body for framed response`);
      }
      let [n, i] = Jr(r.body);
      e = await ii(n, [Ur(i), ...Y]);
    } else if (a.includes(`application/json`)) {
      let t = await r.json();
      let n = [];
      e = X(t, {
        plugins: Y
      }, n);
      await Yr(n);
    }
    if (!e) {
      i();
    }
    if (e instanceof Error) {
      throw e;
    }
    return e;
  }
  if (a.includes(`application/json`)) {
    let e = await r.json();
    let i = n(e);
    if (i) {
      throw i;
    }
    if (t(e)) {
      throw e;
    }
    return e;
  }
  if (!r.ok) {
    throw Error(await r.text());
  }
  return r;
}
async function ii(e, t) {
  let n = e.getReader();
  let r = {
    refs: new Map(),
    plugins: t
  };
  let i = e => {
    n.cancel(e).catch(() => {});
  };
  let a;
  let o = [];
  try {
    let e = await n.read();
    if (e.done) {
      throw Error(`Stream ended before first object`);
    }
    a = X(JSON.parse(e.value), r, o);
  } catch (e) {
    i(e);
    n.releaseLock();
    throw e;
  }
  (async () => {
    let e = [];
    try {
      while (true) {
        let t = await n.read();
        if (t.done) {
          return;
        }
        X(JSON.parse(t.value), r, e);
        Xr(e);
      }
    } catch (e) {
      i(e);
      console.error(`Stream processing error:`, e);
    } finally {
      n.releaseLock();
    }
  })();
  await Yr(o);
  return a;
}
function ai(e) {
  let t = `/_serverFn/${e}`;
  return Object.assign((...e) => {
    let n = l()?.serverFns?.fetch;
    return $r(t, e, n ?? fetch);
  }, {
    url: t,
    serverFnMeta: {
      id: e
    },
    [o]: true
  });
}
function Z(e) {
  return e !== `__proto__` && e !== `constructor` && e !== `prototype`;
}
function oi(e, t) {
  let n = Object.create(null);
  if (e) {
    for (let t of Object.keys(e)) {
      if (Z(t)) {
        n[t] = e[t];
      }
    }
  }
  if (t && typeof t == `object`) {
    for (let e of Object.keys(t)) {
      if (Z(e)) {
        n[e] = t[e];
      }
    }
  }
  return n;
}
function si(e) {
  if (!e) {
    return Object.create(null);
  }
  let t = Object.create(null);
  for (let n of Object.keys(e)) {
    if (Z(n)) {
      t[n] = e[n];
    }
  }
  return t;
}
var ci = () => {
  throw Error(`createServerOnlyFn() functions can only be called on the server!`);
};
var Q = (e, t) => {
  let r = t || e || {};
  if (r.method === undefined) {
    r.method = `GET`;
  }
  let i = e => Q(undefined, {
    ...r,
    validator: e,
    inputValidator: e
  });
  return Object.assign(e => Q(undefined, {
    ...r,
    ...e
  }), {
    options: r,
    middleware: e => {
      let t = [...(r.middleware || [])];
      e.forEach(e => {
        if (s in e) {
          if (e.options.middleware) {
            t.push(...e.options.middleware);
          }
        } else {
          t.push(e);
        }
      });
      let n = Q(undefined, {
        ...r,
        middleware: t
      });
      n[s] = true;
      return n;
    },
    validator: i,
    inputValidator: i,
    handler: (...e) => {
      let [t, i] = e;
      let a = {
        ...r,
        extractedFn: t,
        serverFn: i
      };
      let o = [...(a.middleware || []), fi(a)];
      t.method = r.method;
      return Object.assign(async e => {
        let r = await li(o, `client`, {
          ...t,
          ...a,
          data: e?.data,
          headers: e?.headers,
          signal: e?.signal,
          fetch: e?.fetch,
          context: si()
        });
        let i = n(r.error);
        if (i) {
          throw i;
        }
        if (r.error) {
          throw r.error;
        }
        return r.result;
      }, {
        ...t,
        method: r.method,
        __executeServer: async e => {
          let n = ci();
          let i = n.contextAfterGlobalMiddlewares;
          return await li(o, `server`, {
            ...t,
            data: e.data,
            method: e.method ?? r.method,
            serverFnMeta: t.serverFnMeta,
            context: oi(e.context, i),
            request: n.request
          }).then(e => ({
            result: e.result,
            error: e.error,
            context: e.sendContext
          }));
        }
      });
    }
  });
};
async function li(e, t, n) {
  let i = ui([...(l()?.functionMiddleware || []), ...e]);
  if (t === `server`) {
    let e = ci({
      throwIfNotFound: false
    });
    if (e?.executedRequestMiddlewares) {
      i = i.filter(t => !e.executedRequestMiddlewares.has(t));
    }
  }
  let a = async e => {
    let n = i.shift();
    if (!n) {
      return e;
    }
    try {
      let i = `validator` in n.options ? n.options.validator : undefined;
      if (!i && `inputValidator` in n.options) {
        i = n.options.inputValidator;
      }
      if (i && t === `server`) {
        e.data = await di(i, e.data);
      }
      let o;
      if (t === `client`) {
        if (`client` in n.options) {
          o = n.options.client;
        }
      } else if (`server` in n.options) {
        o = n.options.server;
      }
      if (o) {
        let t = async (t = {}) => {
          let n = await a({
            ...e,
            ...t,
            context: oi(e.context, t.context),
            sendContext: oi(e.sendContext, t.sendContext),
            headers: Dr(e.headers, t.headers),
            _callSiteFetch: e._callSiteFetch,
            fetch: e._callSiteFetch ?? t.fetch ?? e.fetch,
            result: t.result === undefined ? t instanceof Response ? t : e.result : t.result,
            error: t.error ?? e.error
          });
          if (n.error) {
            throw n.error;
          }
          return n;
        };
        let n = await o({
          ...e,
          next: t
        });
        if (r(n)) {
          return {
            ...e,
            error: n
          };
        }
        if (n instanceof Response) {
          return {
            ...e,
            result: n
          };
        }
        if (!n) {
          throw Error(`User middleware returned undefined. You must call next() or return a result in your middlewares.`);
        }
        return n;
      }
      return a(e);
    } catch (t) {
      return {
        ...e,
        error: t
      };
    }
  };
  return a({
    ...n,
    headers: n.headers || {},
    sendContext: n.sendContext || {},
    context: n.context || si(),
    _callSiteFetch: n.fetch
  });
}
function ui(e, t = 100) {
  let n = new Set();
  let r = [];
  let i = (e, a) => {
    if (a > t) {
      throw Error(`Middleware nesting depth exceeded maximum of ${t}. Check for circular references.`);
    }
    e.forEach(e => {
      if (e.options.middleware) {
        i(e.options.middleware, a + 1);
      }
      if (!n.has(e)) {
        n.add(e);
        r.push(e);
      }
    });
  };
  i(e, 0);
  return r;
}
async function di(e, t) {
  if (e == null) {
    return {};
  }
  if (`~standard` in e) {
    let n = await e[`~standard`].validate(t);
    if (n.issues) {
      throw Error(JSON.stringify(n.issues, undefined, 2));
    }
    return n.value;
  }
  if (`parse` in e) {
    return e.parse(t);
  }
  if (typeof e == `function`) {
    return e(t);
  }
  throw Error(`Invalid validator type!`);
}
function fi(e) {
  return {
    "~types": undefined,
    options: {
      inputValidator: e.validator ?? e.inputValidator,
      client: async ({
        next: t,
        sendContext: n,
        fetch: r,
        ...i
      }) => {
        let a = {
          ...i,
          context: n,
          fetch: r
        };
        return t(await e.extractedFn?.(a));
      },
      server: async ({
        next: t,
        ...n
      }) => {
        let r = await e.serverFn?.(n);
        return t({
          ...n,
          result: r
        });
      }
    }
  };
}
var $ = (e, t) => {
  let n = {
    type: `request`,
    ...(t || e)
  };
  let r = e => $({}, Object.assign(n, {
    validator: e,
    inputValidator: e
  }));
  return {
    options: n,
    middleware: e => $({}, Object.assign(n, {
      middleware: e
    })),
    validator: r,
    inputValidator: r,
    client: e => $({}, Object.assign(n, {
      client: e
    })),
    server: e => $({}, Object.assign(n, {
      server: e
    }))
  };
};
var pi = $({
  type: `function`
}).client(async ({
  next: t
}) => {
  let n = typeof window > `u` ? null : e();
  return t({
    headers: n ? {
      Authorization: `Bearer ${n}`
    } : {}
  });
});
var mi = $({
  type: `request`
});
var hi = $({
  type: `function`
});
$({
  type: `request`
});
export { Q as a, u as c, $ as i, o as l, mi as n, ai as o, hi as r, f as s, pi as t };