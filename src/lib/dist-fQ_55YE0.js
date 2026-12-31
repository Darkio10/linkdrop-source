var e = Object.create;
var t = Object.defineProperty;
var n = Object.getOwnPropertyDescriptor;
var r = Object.getOwnPropertyNames;
var i = Object.getPrototypeOf;
var a = Object.prototype.hasOwnProperty;
var o = (e, t) => () => {
  if (!t) {
    e((t = {
      exports: {}
    }).exports, t, t.exports);
    e = null;
  }
  return t.exports;
};
var s = (e, n) => {
  let r = {};
  for (var i in e) {
    t(r, i, {
      get: e[i],
      enumerable: true
    });
  }
  if (!n) {
    t(r, Symbol.toStringTag, {
      value: `Module`
    });
  }
  return r;
};
var c = (e, i, o, s) => {
  if (i && typeof i == `object` || typeof i == `function`) {
    var c = r(i);
    for (var l = 0, u = c.length, d; l < u; l++) {
      d = c[l];
      if (!a.call(e, d) && d !== o) {
        t(e, d, {
          get: (e => i[e]).bind(null, d),
          enumerable: !(s = n(i, d)) || s.enumerable
        });
      }
    }
  }
  return e;
};
var l = (n, r, o) => {
  o = n == null ? {} : e(i(n));
  return c(r || !n || !n.__esModule || !a.call(n, `default`) ? t(o, `default`, {
    value: n,
    enumerable: true
  }) : o, n);
};
var u = o(e => {
  var t = Symbol.for(`react.transitional.element`);
  var n = Symbol.for(`react.portal`);
  var r = Symbol.for(`react.fragment`);
  var i = Symbol.for(`react.strict_mode`);
  var a = Symbol.for(`react.profiler`);
  var o = Symbol.for(`react.consumer`);
  var s = Symbol.for(`react.context`);
  var c = Symbol.for(`react.forward_ref`);
  var l = Symbol.for(`react.suspense`);
  var u = Symbol.for(`react.memo`);
  var d = Symbol.for(`react.lazy`);
  var f = Symbol.for(`react.activity`);
  var p = Symbol.iterator;
  function m(e) {
    if (typeof e != `object` || !e) {
      return null;
    } else {
      e = p && e[p] || e[`@@iterator`];
      if (typeof e == `function`) {
        return e;
      } else {
        return null;
      }
    }
  }
  var h = {
    isMounted: function () {
      return false;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  };
  var g = Object.assign;
  var _ = {};
  function v(e, t, n) {
    this.props = e;
    this.context = t;
    this.refs = _;
    this.updater = n || h;
  }
  v.prototype.isReactComponent = {};
  v.prototype.setState = function (e, t) {
    if (typeof e != `object` && typeof e != `function` && e != null) {
      throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
    }
    this.updater.enqueueSetState(this, e, t, `setState`);
  };
  v.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
  };
  function y() {}
  y.prototype = v.prototype;
  function b(e, t, n) {
    this.props = e;
    this.context = t;
    this.refs = _;
    this.updater = n || h;
  }
  var x = b.prototype = new y();
  x.constructor = b;
  g(x, v.prototype);
  x.isPureReactComponent = true;
  var S = Array.isArray;
  function C() {}
  var w = {
    H: null,
    A: null,
    T: null,
    S: null
  };
  var ee = Object.prototype.hasOwnProperty;
  function T(e, n, r) {
    var i = r.ref;
    return {
      $$typeof: t,
      type: e,
      key: n,
      ref: i === undefined ? null : i,
      props: r
    };
  }
  function E(e, t) {
    return T(e.type, t, e.props);
  }
  function D(e) {
    return typeof e == `object` && !!e && e.$$typeof === t;
  }
  function O(e) {
    var t = {
      "=": `=0`,
      ":": `=2`
    };
    return `$${e.replace(/[=:]/g, function (e) {
      return t[e];
    })}`;
  }
  var k = /\/+/g;
  function A(e, t) {
    if (typeof e == `object` && e && e.key != null) {
      return O(`${e.key}`);
    } else {
      return t.toString(36);
    }
  }
  function j(e) {
    switch (e.status) {
      case `fulfilled`:
        return e.value;
      case `rejected`:
        throw e.reason;
      default:
        if (typeof e.status == `string`) {
          e.then(C, C);
        } else {
          e.status = `pending`;
          e.then(function (t) {
            if (e.status === `pending`) {
              e.status = `fulfilled`;
              e.value = t;
            }
          }, function (t) {
            if (e.status === `pending`) {
              e.status = `rejected`;
              e.reason = t;
            }
          });
        }
        switch (e.status) {
          case `fulfilled`:
            return e.value;
          case `rejected`:
            throw e.reason;
        }
    }
    throw e;
  }
  function M(e, r, i, a, o) {
    var s = typeof e;
    if (s === `undefined` || s === `boolean`) {
      e = null;
    }
    var c = false;
    if (e === null) {
      c = true;
    } else {
      switch (s) {
        case `bigint`:
        case `string`:
        case `number`:
          c = true;
          break;
        case `object`:
          switch (e.$$typeof) {
            case t:
            case n:
              c = true;
              break;
            case d:
              c = e._init;
              return M(c(e._payload), r, i, a, o);
          }
      }
    }
    if (c) {
      o = o(e);
      c = a === `` ? `.${A(e, 0)}` : a;
      if (S(o)) {
        i = ``;
        if (c != null) {
          i = `${c.replace(k, `$&/`)}/`;
        }
        M(o, r, i, ``, function (e) {
          return e;
        });
      } else if (o != null) {
        if (D(o)) {
          o = E(o, i + (o.key == null || e && e.key === o.key ? `` : `${`${o.key}`.replace(k, `$&/`)}/`) + c);
        }
        r.push(o);
      }
      return 1;
    }
    c = 0;
    var l = a === `` ? `.` : `${a}:`;
    if (S(e)) {
      for (var u = 0; u < e.length; u++) {
        a = e[u];
        s = l + A(a, u);
        c += M(a, r, i, s, o);
      }
    } else {
      u = m(e);
      if (typeof u == `function`) {
        e = u.call(e);
        u = 0;
        while (!(a = e.next()).done) {
          a = a.value;
          s = l + A(a, u++);
          c += M(a, r, i, s, o);
        }
      } else if (s === `object`) {
        if (typeof e.then == `function`) {
          return M(j(e), r, i, a, o);
        }
        r = String(e);
        throw Error(`Objects are not valid as a React child (found: ${r === `[object Object]` ? `object with keys {${Object.keys(e).join(`, `)}}` : r}). If you meant to render a collection of children, use an array instead.`);
      }
    }
    return c;
  }
  function N(e, t, n) {
    if (e == null) {
      return e;
    }
    var r = [];
    var i = 0;
    M(e, r, ``, ``, function (e) {
      return t.call(n, e, i++);
    });
    return r;
  }
  function te(e) {
    if (e._status === -1) {
      var t = e._result;
      t = t();
      t.then(function (t) {
        if (e._status === 0 || e._status === -1) {
          e._status = 1;
          e._result = t;
        }
      }, function (t) {
        if (e._status === 0 || e._status === -1) {
          e._status = 2;
          e._result = t;
        }
      });
      if (e._status === -1) {
        e._status = 0;
        e._result = t;
      }
    }
    if (e._status === 1) {
      return e._result.default;
    }
    throw e._result;
  }
  var P = typeof reportError == `function` ? reportError : function (e) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t = new window.ErrorEvent(`error`, {
        bubbles: true,
        cancelable: true,
        message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) {
        return;
      }
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e);
      return;
    }
    console.error(e);
  };
  var ne = {
    map: N,
    forEach: function (e, t, n) {
      N(e, function () {
        t.apply(this, arguments);
      }, n);
    },
    count: function (e) {
      var t = 0;
      N(e, function () {
        t++;
      });
      return t;
    },
    toArray: function (e) {
      return N(e, function (e) {
        return e;
      }) || [];
    },
    only: function (e) {
      if (!D(e)) {
        throw Error(`React.Children.only expected to receive a single React element child.`);
      }
      return e;
    }
  };
  e.Activity = f;
  e.Children = ne;
  e.Component = v;
  e.Fragment = r;
  e.Profiler = a;
  e.PureComponent = b;
  e.StrictMode = i;
  e.Suspense = l;
  e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w;
  e.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (e) {
      return w.H.useMemoCache(e);
    }
  };
  e.cache = function (e) {
    return function () {
      return e.apply(null, arguments);
    };
  };
  e.cacheSignal = function () {
    return null;
  };
  e.cloneElement = function (e, t, n) {
    if (e == null) {
      throw Error(`The argument must be a React element, but you passed ${e}.`);
    }
    var r = g({}, e.props);
    var i = e.key;
    if (t != null) {
      if (t.key !== undefined) {
        i = `${t.key}`;
      }
      for (a in t) {
        if (!!ee.call(t, a) && a !== `key` && a !== `__self` && a !== `__source` && (a !== `ref` || t.ref !== undefined)) {
          r[a] = t[a];
        }
      }
    }
    var a = arguments.length - 2;
    if (a === 1) {
      r.children = n;
    } else if (a > 1) {
      var o = Array(a);
      for (var s = 0; s < a; s++) {
        o[s] = arguments[s + 2];
      }
      r.children = o;
    }
    return T(e.type, i, r);
  };
  e.createContext = function (e) {
    e = {
      $$typeof: s,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    };
    e.Provider = e;
    e.Consumer = {
      $$typeof: o,
      _context: e
    };
    return e;
  };
  e.createElement = function (e, t, n) {
    var r;
    var i = {};
    var a = null;
    if (t != null) {
      if (t.key !== undefined) {
        a = `${t.key}`;
      }
      for (r in t) {
        if (ee.call(t, r) && r !== `key` && r !== `__self` && r !== `__source`) {
          i[r] = t[r];
        }
      }
    }
    var o = arguments.length - 2;
    if (o === 1) {
      i.children = n;
    } else if (o > 1) {
      var s = Array(o);
      for (var c = 0; c < o; c++) {
        s[c] = arguments[c + 2];
      }
      i.children = s;
    }
    if (e && e.defaultProps) {
      o = e.defaultProps;
      for (r in o) {
        if (i[r] === undefined) {
          i[r] = o[r];
        }
      }
    }
    return T(e, a, i);
  };
  e.createRef = function () {
    return {
      current: null
    };
  };
  e.forwardRef = function (e) {
    return {
      $$typeof: c,
      render: e
    };
  };
  e.isValidElement = D;
  e.lazy = function (e) {
    return {
      $$typeof: d,
      _payload: {
        _status: -1,
        _result: e
      },
      _init: te
    };
  };
  e.memo = function (e, t) {
    return {
      $$typeof: u,
      type: e,
      compare: t === undefined ? null : t
    };
  };
  e.startTransition = function (e) {
    var t = w.T;
    var n = {};
    w.T = n;
    try {
      var r = e();
      var i = w.S;
      if (i !== null) {
        i(n, r);
      }
      if (typeof r == `object` && r && typeof r.then == `function`) {
        r.then(C, P);
      }
    } catch (e) {
      P(e);
    } finally {
      if (t !== null && n.types !== null) {
        t.types = n.types;
      }
      w.T = t;
    }
  };
  e.unstable_useCacheRefresh = function () {
    return w.H.useCacheRefresh();
  };
  e.use = function (e) {
    return w.H.use(e);
  };
  e.useActionState = function (e, t, n) {
    return w.H.useActionState(e, t, n);
  };
  e.useCallback = function (e, t) {
    return w.H.useCallback(e, t);
  };
  e.useContext = function (e) {
    return w.H.useContext(e);
  };
  e.useDebugValue = function () {};
  e.useDeferredValue = function (e, t) {
    return w.H.useDeferredValue(e, t);
  };
  e.useEffect = function (e, t) {
    return w.H.useEffect(e, t);
  };
  e.useEffectEvent = function (e) {
    return w.H.useEffectEvent(e);
  };
  e.useId = function () {
    return w.H.useId();
  };
  e.useImperativeHandle = function (e, t, n) {
    return w.H.useImperativeHandle(e, t, n);
  };
  e.useInsertionEffect = function (e, t) {
    return w.H.useInsertionEffect(e, t);
  };
  e.useLayoutEffect = function (e, t) {
    return w.H.useLayoutEffect(e, t);
  };
  e.useMemo = function (e, t) {
    return w.H.useMemo(e, t);
  };
  e.useOptimistic = function (e, t) {
    return w.H.useOptimistic(e, t);
  };
  e.useReducer = function (e, t, n) {
    return w.H.useReducer(e, t, n);
  };
  e.useRef = function (e) {
    return w.H.useRef(e);
  };
  e.useState = function (e) {
    return w.H.useState(e);
  };
  e.useSyncExternalStore = function (e, t, n) {
    return w.H.useSyncExternalStore(e, t, n);
  };
  e.useTransition = function () {
    return w.H.useTransition();
  };
  e.version = `19.2.8`;
});
var d = o((e, t) => {
  t.exports = u();
});
var f = o(e => {
  var t = Symbol.for(`react.transitional.element`);
  var n = Symbol.for(`react.fragment`);
  function r(e, n, r) {
    var i = null;
    if (r !== undefined) {
      i = `${r}`;
    }
    if (n.key !== undefined) {
      i = `${n.key}`;
    }
    if (`key` in n) {
      r = {};
      for (var a in n) {
        if (a !== `key`) {
          r[a] = n[a];
        }
      }
    } else {
      r = n;
    }
    n = r.ref;
    return {
      $$typeof: t,
      type: e,
      key: i,
      ref: n === undefined ? null : n,
      props: r
    };
  }
  e.Fragment = n;
  e.jsx = r;
  e.jsxs = r;
});
var p = o((e, t) => {
  t.exports = f();
});
function m(e, t) {
  return {
    forApp(n) {
      if (![t, n].every(e => typeof e == `string` && /^[a-f0-9]{24}$/.test(e))) {
        throw Error(`App connections require a valid app ID.`);
      }
      let r = `/v1/app-connections/${n}/requests`;
      let i = async t => (await e.post(r, t)).result;
      return {
        list: (e, {
          filter: t,
          limit: n,
          cursor: r
        } = {}) => i({
          action: `read`,
          resource: e,
          filter: t,
          limit: n,
          cursor: r
        }),
        create: (e, t) => i({
          action: `create`,
          resource: e,
          data: t
        }),
        update: (e, t, n) => i({
          action: `update`,
          resource: e,
          record_id: t,
          data: n
        }),
        delete: (e, t) => i({
          action: `delete`,
          resource: e,
          record_id: t
        }),
        invoke: (e, t) => i({
          action: `invoke`,
          resource: e,
          data: t
        })
      };
    }
  };
}
function h(e, t) {
  return function () {
    return e.apply(t, arguments);
  };
}
var {
  toString: g
} = Object.prototype;
var {
  getPrototypeOf: _
} = Object;
var {
  iterator: v,
  toStringTag: y
} = Symbol;
var b = (({
  hasOwnProperty: e
}) => (t, n) => e.call(t, n))(Object.prototype);
var x = e => typeof e == `string` && (e === `__proto__` || e === `constructor` || e === `prototype`);
var S = (e, t, n) => e === Object.prototype || !n && t === null;
var C = e => {
  if (!Object.isExtensible(e)) {
    return false;
  }
  let t = Object.getOwnPropertyNames(e);
  if (Object.getOwnPropertySymbols) {
    t.push(...Object.getOwnPropertySymbols(e));
  }
  return t.every(t => {
    if (x(t)) {
      return false;
    }
    let n = Object.getOwnPropertyDescriptor(e, t);
    return !!n && n.configurable && n.writable === true;
  });
};
var w = (e, t) => {
  let n = e;
  let r = [];
  while (n != null) {
    if (r.indexOf(n) !== -1) {
      return false;
    }
    r.push(n);
    let i = _(n);
    if (S(n, i, n === e)) {
      return false;
    }
    if (b(n, t)) {
      return true;
    }
    n = i;
  }
  return false;
};
var ee = (e, t) => e != null && w(e, t) ? e[t] : undefined;
var T = e => {
  if (e == null || typeof e != `object` && typeof e != `function`) {
    return e;
  }
  let t = _(e);
  if (t === null && C(e)) {
    return e;
  }
  let n = Object.create(null);
  let r = Object.create(null);
  let i = [];
  let a = e;
  while (a != null && i.indexOf(a) === -1) {
    i.push(a);
    let o = a === e ? t : _(a);
    if (S(a, o, a === e)) {
      break;
    }
    let s = Object.getOwnPropertyNames(a);
    if (Object.getOwnPropertySymbols) {
      s.push(...Object.getOwnPropertySymbols(a));
    }
    for (let t of s) {
      if (!x(t) && !b(r, t)) {
        n[t] = e[t];
        r[t] = true;
      }
    }
    a = o;
  }
  return n;
};
var E = (e => t => {
  let n = g.call(t);
  return e[n] ||= n.slice(8, -1).toLowerCase();
})(Object.create(null));
var D = e => {
  e = e.toLowerCase();
  return t => E(t) === e;
};
var O = e => t => typeof t === e;
var {
  isArray: k
} = Array;
var A = O(`undefined`);
function j(e) {
  return e !== null && !A(e) && e.constructor !== null && !A(e.constructor) && P(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
var M = D(`ArrayBuffer`);
function N(e) {
  let t;
  t = typeof ArrayBuffer < `u` && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && M(e.buffer);
  return t;
}
var te = O(`string`);
var P = O(`function`);
var ne = O(`number`);
var re = e => typeof e == `object` && !!e;
var ie = e => e === true || e === false;
var ae = e => {
  if (!re(e)) {
    return false;
  }
  let t = _(e);
  return (t === null || t === Object.prototype || _(t) === null) && (S(e, t, true) || !b(e, y) && !b(e, v));
};
var oe = e => {
  if (!re(e) || j(e)) {
    return false;
  }
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return false;
  }
};
var se = D(`Date`);
var ce = D(`File`);
var F = e => !!e && e.uri !== undefined;
var I = e => e && e.getParts !== undefined;
var L = D(`Blob`);
var le = D(`FileList`);
var ue = D(`Set`);
var R = e => re(e) && P(e.pipe);
function de() {
  if (typeof globalThis < `u`) {
    return globalThis;
  } else if (typeof self < `u`) {
    return self;
  } else if (typeof window < `u`) {
    return window;
  } else if (typeof global < `u`) {
    return global;
  } else {
    return {};
  }
}
var fe = de();
var pe = fe.FormData === undefined ? undefined : fe.FormData;
var me = e => {
  if (!e) {
    return false;
  }
  if (pe && e instanceof pe) {
    return true;
  }
  let t = _(e);
  if (!t || t === Object.prototype || !P(e.append)) {
    return false;
  }
  let n = E(e);
  return n === `formdata` || n === `object` && P(e.toString) && e.toString() === `[object FormData]`;
};
var he = D(`URLSearchParams`);
var [ge, _e, ve, ye] = [`ReadableStream`, `Request`, `Response`, `Headers`].map(D);
var be = e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ``);
function xe(e, t, {
  allOwnKeys: n = false
} = {}) {
  if (e == null) {
    return;
  }
  let r;
  let i;
  if (typeof e != `object`) {
    e = [e];
  }
  if (k(e)) {
    r = 0;
    i = e.length;
    for (; r < i; r++) {
      t.call(null, e[r], r, e);
    }
  } else {
    if (j(e)) {
      return;
    }
    let i = n ? Object.getOwnPropertyNames(e) : Object.keys(e);
    let a = i.length;
    let o;
    for (r = 0; r < a; r++) {
      o = i[r];
      t.call(null, e[o], o, e);
    }
  }
}
function Se(e, t) {
  if (j(e)) {
    return null;
  }
  t = t.toLowerCase();
  let n = Object.keys(e);
  let r = n.length;
  let i;
  while (r-- > 0) {
    i = n[r];
    if (t === i.toLowerCase()) {
      return i;
    }
  }
  return null;
}
var Ce = typeof globalThis < `u` ? globalThis : typeof self < `u` ? self : typeof window < `u` ? window : global;
var we = e => !A(e) && e !== Ce;
function Te(...e) {
  let {
    caseless: t,
    skipUndefined: n
  } = we(this) && this || {};
  let r = {};
  let i = t ? Object.create(null) : null;
  let a = (e, t) => {
    if (t === `__proto__` || t === `constructor` || t === `prototype`) {
      return;
    }
    let a = t;
    if (i && typeof t == `string`) {
      let e = t.toLowerCase();
      let n = i[e];
      if (n !== undefined && b(r, n)) {
        a = n;
      } else {
        i[e] = t;
      }
    }
    let o = b(r, a) ? r[a] : undefined;
    if (ae(o) && ae(e)) {
      r[a] = Te(o, e);
    } else if (ae(e)) {
      r[a] = Te({}, e);
    } else if (k(e)) {
      r[a] = e.slice();
    } else if (!n || !A(e)) {
      r[a] = e;
    }
  };
  for (let t = 0, n = e.length; t < n; t++) {
    let n = e[t];
    if (!n || j(n) || (xe(n, a), typeof n != `object` || k(n) || !Object.getOwnPropertySymbols)) {
      continue;
    }
    let r = Object.getOwnPropertySymbols(n);
    for (let e = 0; e < r.length; e++) {
      let t = r[e];
      if (Le.call(n, t)) {
        a(n[t], t);
      }
    }
  }
  return r;
}
var Ee = (e, t, n, {
  allOwnKeys: r
} = {}) => {
  xe(t, (t, r) => {
    if (n && P(t)) {
      Object.defineProperty(e, r, {
        __proto__: null,
        value: h(t, n),
        writable: true,
        enumerable: true,
        configurable: true
      });
    } else {
      Object.defineProperty(e, r, {
        __proto__: null,
        value: t,
        writable: true,
        enumerable: true,
        configurable: true
      });
    }
  }, {
    allOwnKeys: r
  });
  return e;
};
var De = e => {
  if (e.charCodeAt(0) === 65279) {
    e = e.slice(1);
  }
  return e;
};
var Oe = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r);
  Object.defineProperty(e.prototype, "constructor", {
    __proto__: null,
    value: e,
    writable: true,
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(e, "super", {
    __proto__: null,
    value: t.prototype
  });
  if (n) {
    Object.assign(e.prototype, n);
  }
};
var ke = (e, t, n, r) => {
  let i;
  let a;
  let o;
  let s = {};
  t ||= {};
  if (e == null) {
    return t;
  }
  do {
    i = Object.getOwnPropertyNames(e);
    a = i.length;
    while (a-- > 0) {
      o = i[a];
      if ((!r || !!r(o, e, t)) && !s[o]) {
        t[o] = e[o];
        s[o] = true;
      }
    }
    e = n !== false && _(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
};
var Ae = (e, t, n) => {
  e = String(e);
  if (n === undefined || n > e.length) {
    n = e.length;
  }
  n -= t.length;
  let r = e.indexOf(t, n);
  return r !== -1 && r === n;
};
var je = e => {
  if (!e) {
    return null;
  }
  if (k(e)) {
    return e;
  }
  let t = e.length;
  if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) {
    return null;
  }
  let n = new Set();
  let r = new Set();
  let i = e;
  while (i != null && n.size < t) {
    if (r.has(i)) {
      return null;
    }
    r.add(i);
    let a = _(i);
    if (S(i, a, i === e)) {
      break;
    }
    Object.getOwnPropertyNames(i).forEach(e => {
      let r = +e;
      if (Number.isInteger(r) && r >= 0 && r < t && String(r) === e && b(i, e)) {
        n.add(r);
      }
    });
    i = a;
  }
  if (n.size !== t) {
    return null;
  }
  let a = Array(t);
  while (t-- > 0) {
    a[t] = e[t];
  }
  return a;
};
var Me = (e => t => e && t instanceof e)(typeof Uint8Array < `u` && _(Uint8Array));
var Ne = (e, t) => {
  let n = (e && e[v]).call(e);
  let r;
  while ((r = n.next()) && !r.done) {
    let n = r.value;
    t.call(e, n[0], n[1]);
  }
};
var Pe = (e, t) => {
  let n;
  let r = [];
  while ((n = e.exec(t)) !== null) {
    r.push(n);
  }
  return r;
};
var Fe = D(`HTMLFormElement`);
var Ie = e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (e, t, n) {
  return t.toUpperCase() + n;
});
var {
  propertyIsEnumerable: Le
} = Object.prototype;
var Re = D(`RegExp`);
var ze = (e, t) => {
  let n = Object.getOwnPropertyDescriptors(e);
  let r = {};
  xe(n, (n, i) => {
    let a;
    if ((a = t(n, i, e)) !== false) {
      r[i] = a || n;
    }
  });
  Object.defineProperties(e, r);
};
var Be = e => {
  ze(e, (t, n) => {
    if (P(e) && [`arguments`, `caller`, `callee`].includes(n)) {
      return false;
    }
    let r = e[n];
    if (P(r)) {
      t.enumerable = false;
      if (`writable` in t) {
        t.writable = false;
      } else {
        t.set ||= () => {
          throw Error(`Can not rewrite read-only method '${n}'`);
        };
      }
    }
  });
};
var Ve = (e, t) => {
  let n = {};
  let r = e => {
    e.forEach(e => {
      n[e] = true;
    });
  };
  if (k(e)) {
    r(e);
  } else {
    r(String(e).split(t));
  }
  return n;
};
var He = () => {};
var Ue = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function We(e) {
  return !!e && !!P(e.append) && e[y] === `FormData` && !!e[v];
}
var Ge = e => {
  let t = new WeakSet();
  let n = e => {
    if (re(e)) {
      if (t.has(e)) {
        return;
      }
      if (j(e)) {
        return e;
      }
      if (!(`toJSON` in e)) {
        t.add(e);
        let r;
        if (ue(e)) {
          r = [];
          for (let t of e) {
            let e = n(t);
            if (!A(e)) {
              r.push(e);
            }
          }
        } else {
          r = k(e) ? [] : {};
          xe(e, (e, t) => {
            let i = n(e);
            if (!A(i)) {
              r[t] = i;
            }
          });
        }
        t.delete(e);
        return r;
      }
    }
    return e;
  };
  return n(e);
};
var Ke = D(`AsyncFunction`);
var qe = e => e && (re(e) || P(e)) && P(e.then) && P(e.catch);
var Je = ((e, t) => e ? setImmediate : t ? ((e, t) => {
  Ce.addEventListener(`message`, ({
    source: n,
    data: r
  }) => {
    if (n === Ce && r === e && t.length) {
      t.shift()();
    }
  }, false);
  return n => {
    t.push(n);
    Ce.postMessage(e, `*`);
  };
})(`axios@${Math.random()}`, []) : e => setTimeout(e))(typeof setImmediate == `function`, P(Ce.postMessage));
var Ye = typeof queueMicrotask < `u` ? queueMicrotask.bind(Ce) : typeof process < `u` && process.nextTick || Je;
var Xe = e => e != null && P(e[v]);
var z = {
  isArray: k,
  isArrayBuffer: M,
  isBuffer: j,
  isFormData: me,
  isArrayBufferView: N,
  isString: te,
  isNumber: ne,
  isBoolean: ie,
  isObject: re,
  isPlainObject: ae,
  isEmptyObject: oe,
  isReadableStream: ge,
  isRequest: _e,
  isResponse: ve,
  isHeaders: ye,
  isUndefined: A,
  isDate: se,
  isFile: ce,
  isReactNativeBlob: F,
  isReactNative: I,
  isBlob: L,
  isRegExp: Re,
  isFunction: P,
  isStream: R,
  isURLSearchParams: he,
  isTypedArray: Me,
  isFileList: le,
  forEach: xe,
  merge: Te,
  extend: Ee,
  trim: be,
  stripBOM: De,
  inherits: Oe,
  toFlatObject: ke,
  kindOf: E,
  kindOfTest: D,
  endsWith: Ae,
  toArray: je,
  forEachEntry: Ne,
  matchAll: Pe,
  isHTMLForm: Fe,
  hasOwnProperty: b,
  hasOwnProp: b,
  hasOwnInPrototypeChain: w,
  getSafeProp: ee,
  toSafeFlatObject: T,
  reduceDescriptors: ze,
  freezeMethods: Be,
  toObjectSet: Ve,
  toCamelCase: Ie,
  noop: He,
  toFiniteNumber: Ue,
  findKey: Se,
  global: Ce,
  isContextDefined: we,
  isSpecCompliantForm: We,
  toJSONObject: Ge,
  isAsyncFn: Ke,
  isThenable: qe,
  setImmediate: Je,
  asap: Ye,
  isIterable: Xe,
  isSafeIterable: e => e != null && w(e, v) && Xe(e)
};
var Ze = z.toObjectSet([`age`, `authorization`, `content-length`, `content-type`, `etag`, `expires`, `from`, `host`, `if-modified-since`, `if-unmodified-since`, `last-modified`, `location`, `max-forwards`, `proxy-authorization`, `referer`, `retry-after`, `user-agent`]);
var Qe = e => {
  let t = Object.create(null);
  let n;
  let r;
  let i;
  if (e) {
    e.split(`
`).forEach(function (e) {
      i = e.indexOf(`:`);
      n = e.substring(0, i).trim().toLowerCase();
      r = e.substring(i + 1).trim();
      let a = z.hasOwnProp(t, n);
      if (!!n && (!a || !z.hasOwnProp(Ze, n))) {
        if (n === `set-cookie`) {
          if (a) {
            t[n].push(r);
          } else {
            t[n] = [r];
          }
        } else {
          t[n] = a ? `${t[n]}, ${r}` : r;
        }
      }
    });
  }
  return t;
};
function $e(e) {
  let t = 0;
  let n = e.length;
  while (t < n) {
    let n = e.charCodeAt(t);
    if (n !== 9 && n !== 32) {
      break;
    }
    t += 1;
  }
  while (n > t) {
    let t = e.charCodeAt(n - 1);
    if (t !== 9 && t !== 32) {
      break;
    }
    --n;
  }
  if (t === 0 && n === e.length) {
    return e;
  } else {
    return e.slice(t, n);
  }
}
var et = RegExp(`[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+`, `g`);
var tt = RegExp(`[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+`, `g`);
function nt(e, t) {
  if (z.isArray(e)) {
    return e.map(e => nt(e, t));
  } else {
    return $e(String(e).replace(t, ``));
  }
}
var rt = e => nt(e, et);
var it = e => nt(e, tt);
function at(e) {
  let t = Object.create(null);
  z.forEach(e.toJSON(), (e, n) => {
    t[n] = it(e);
  });
  return t;
}
var ot = Symbol(`internals`);
function st(e) {
  return e && String(e).trim().toLowerCase();
}
function ct(e) {
  if (e === false || e == null) {
    return e;
  } else if (z.isArray(e)) {
    return e.map(ct);
  } else {
    return rt(String(e));
  }
}
function lt(e) {
  let t = Object.create(null);
  let n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  while (r = n.exec(e)) {
    t[r[1]] = r[2];
  }
  return t;
}
var ut = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
function dt(e) {
  let t = 0;
  let n = e.length;
  while (t < n) {
    let n = e.charCodeAt(t);
    if (n !== 9 && n !== 32) {
      break;
    }
    t += 1;
  }
  while (n > t) {
    let t = e.charCodeAt(n - 1);
    if (t !== 9 && t !== 32) {
      break;
    }
    --n;
  }
  if (t === 0 && n === e.length) {
    return e;
  } else {
    return e.slice(t, n);
  }
}
function ft(e) {
  let t = e.length - 1;
  if (t < 1 || e.charCodeAt(0) !== 34 || e.charCodeAt(t) !== 34) {
    return e;
  }
  let n = ``;
  for (let r = 1; r < t; r++) {
    let i = e.charCodeAt(r);
    if (i === 34 || i === 92 && (r += 1, r >= t)) {
      return e;
    }
    n += e[r];
  }
  return n;
}
function pt(e) {
  let t = Object.create(null);
  let n = String(e);
  let r = 0;
  let i = false;
  let a = false;
  function o(e) {
    let i = dt(n.slice(r, e));
    let a = i.indexOf(`=`);
    if (a < 1) {
      return;
    }
    let o = dt(i.slice(0, a));
    if (!ut.test(o)) {
      return;
    }
    let s = o.toLowerCase();
    if (s === `__proto__` || s === `constructor` || s === `prototype`) {
      return;
    }
    let c = dt(i.slice(a + 1));
    t[s] = ft(c);
  }
  for (let e = 0; e < n.length; e++) {
    let t = n.charCodeAt(e);
    if (i) {
      if (a) {
        a = false;
      } else if (t === 92) {
        a = true;
      } else if (t === 34) {
        i = false;
      }
    } else if (t === 34) {
      i = true;
    } else if (t === 44 || t === 59) {
      o(e);
      r = e + 1;
    }
  }
  o(n.length);
  return t;
}
var mt = e => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
var ht = `__Proto__`;
var gt = e => e === `__proto__` ? ht : e;
function _t(e, t, n, r, i) {
  if (z.isFunction(r)) {
    return r.call(e, t, n);
  }
  if (i) {
    t = n;
  }
  if (z.isString(t)) {
    if (z.isString(r)) {
      return t.indexOf(r) !== -1;
    }
    if (z.isRegExp(r)) {
      return r.test(t);
    }
  }
}
function vt(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n);
}
function yt(e, t) {
  let n = z.toCamelCase(` ${t}`);
  [`get`, `set`, `has`].forEach(r => {
    Object.defineProperty(e, r + n, {
      __proto__: null,
      value: function (e, n, i) {
        return this[r].call(this, t, e, n, i);
      },
      configurable: true
    });
  });
}
var B = class {
  constructor(e) {
    if (e) {
      this.set(e);
    }
  }
  set(e, t, n) {
    let r = this;
    function i(e, t, n) {
      let i = st(t);
      if (!i) {
        return;
      }
      let a = z.findKey(r, i);
      if (!a || r[a] === undefined || n === true || n === undefined && r[a] !== false) {
        r[gt(a || t)] = ct(e);
      }
    }
    let a = (e, t) => z.forEach(e, (e, n) => i(e, n, t));
    if (z.isPlainObject(e) || e instanceof this.constructor) {
      a(e, t);
    } else if (z.isString(e) && (e = e.trim()) && !mt(e)) {
      a(Qe(e), t);
    } else if (z.isObject(e) && z.isSafeIterable(e)) {
      let n = Object.create(null);
      let r;
      let i;
      for (let t of e) {
        if (!z.isArray(t)) {
          throw TypeError(`Object iterator must return a key-value pair`);
        }
        i = t[0];
        if (z.hasOwnProp(n, i)) {
          r = n[i];
          n[i] = z.isArray(r) ? [...r, t[1]] : [r, t[1]];
        } else {
          n[i] = t[1];
        }
      }
      a(n, t);
    } else if (e != null) {
      i(t, e, n);
    }
    return this;
  }
  get(e, t) {
    e = st(e);
    if (e) {
      let n = z.findKey(this, e);
      if (n) {
        let e = this[n];
        if (!t) {
          return e;
        }
        if (t === true) {
          return lt(e);
        }
        if (z.isFunction(t)) {
          return t.call(this, e, n);
        }
        if (z.isRegExp(t)) {
          return t.exec(e);
        }
        throw TypeError(`parser must be boolean|regexp|function`);
      }
    }
  }
  has(e, t) {
    e = st(e);
    if (e) {
      let n = z.findKey(this, e);
      return !!n && this[n] !== undefined && (!t || !!_t(this, this[n], n, t));
    }
    return false;
  }
  delete(e, t) {
    let n = this;
    let r = false;
    function i(e) {
      e = st(e);
      if (e) {
        let i = z.findKey(n, e);
        if (i && (!t || _t(n, n[i], i, t))) {
          delete n[i];
          r = true;
        }
      }
    }
    if (z.isArray(e)) {
      e.forEach(i);
    } else {
      i(e);
    }
    return r;
  }
  clear(e) {
    let t = Object.keys(this);
    let n = t.length;
    let r = false;
    while (n--) {
      let i = t[n];
      if (!e || _t(this, this[i], i, e, true)) {
        delete this[i];
        r = true;
      }
    }
    return r;
  }
  normalize(e) {
    let t = this;
    let n = Object.create(null);
    z.forEach(this, (r, i) => {
      let a = z.findKey(n, i);
      if (a) {
        t[a] = ct(r);
        delete t[i];
        return;
      }
      let o = gt(e ? vt(i) : String(i).trim());
      if (o !== i) {
        delete t[i];
      }
      t[o] = ct(r);
      n[o] = true;
    });
    return this;
  }
  concat(...e) {
    return this.constructor.concat(this, ...e);
  }
  toJSON(e) {
    let t = Object.create(null);
    z.forEach(this, (n, r) => {
      if (n != null && n !== false) {
        t[r] = e && z.isArray(n) ? n.join(`, `) : n;
      }
    });
    return t;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([e, t]) => `${e}: ${t}`).join(`
`);
  }
  getSetCookie() {
    let e = this.get(`set-cookie`);
    if (z.isArray(e)) {
      return e;
    } else if (e == null || e === false) {
      return [];
    } else {
      return [e];
    }
  }
  get [Symbol.toStringTag]() {
    return `AxiosHeaders`;
  }
  static from(e) {
    if (e instanceof this) {
      return e;
    } else {
      return new this(e);
    }
  }
  static parseParameters(e) {
    return pt(e);
  }
  static concat(e, ...t) {
    let n = new this(e);
    t.forEach(e => n.set(e));
    return n;
  }
  static accessor(e) {
    let t = (this[ot] = this[ot] = {
      accessors: {}
    }).accessors;
    let n = this.prototype;
    function r(e) {
      let r = st(e);
      if (!t[r]) {
        yt(n, e);
        t[r] = true;
      }
    }
    if (z.isArray(e)) {
      e.forEach(r);
    } else {
      r(e);
    }
    return this;
  }
};
B.accessor([`Content-Type`, `Content-Length`, `Content-Encoding`, `Accept`, `Accept-Encoding`, `User-Agent`, `Authorization`]);
z.reduceDescriptors(B.prototype, ({
  value: e
}, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(e) {
      this[n] = e;
    }
  };
});
z.freezeMethods(B);
var bt = `[REDACTED ****]`;
function xt(e) {
  if (z.hasOwnProp(e, `toJSON`)) {
    return true;
  }
  let t = Object.getPrototypeOf(e);
  while (t && t !== Object.prototype) {
    if (z.hasOwnProp(t, `toJSON`)) {
      return true;
    }
    t = Object.getPrototypeOf(t);
  }
  return false;
}
function St(e, t) {
  let n = new Set(t.map(e => String(e).toLowerCase()));
  let r = [];
  let i = e => {
    if (typeof e != `object` || !e || z.isBuffer(e)) {
      return e;
    }
    if (r.indexOf(e) !== -1) {
      return;
    }
    if (e instanceof B) {
      e = e.toJSON();
    }
    r.push(e);
    let t;
    if (z.isArray(e)) {
      t = [];
      e.forEach((e, n) => {
        let r = i(e);
        if (!z.isUndefined(r)) {
          t[n] = r;
        }
      });
    } else {
      if (!z.isPlainObject(e) && xt(e)) {
        r.pop();
        return e;
      }
      t = Object.create(null);
      for (let [r, a] of Object.entries(e)) {
        let e = n.has(r.toLowerCase()) ? bt : i(a);
        if (!z.isUndefined(e)) {
          t[r] = e;
        }
      }
    }
    r.pop();
    return t;
  };
  return i(e);
}
function Ct(e) {
  try {
    return String(e);
  } catch {
    return ``;
  }
}
function wt(e) {
  return e.errors.map(e => {
    try {
      if (e && e.message) {
        return Ct(e.message);
      } else {
        return Ct(e);
      }
    } catch {
      return ``;
    }
  }).filter(Boolean).join(`; `) || e.name || `AggregateError`;
}
var Tt = `
Caused by: `;
var Et = Symbol(`causeStack`);
function Dt(e, t) {
  let n = z.hasOwnProp(e, Et) && e[Et];
  if (n && t.endsWith(n)) {
    return t.length - n.length;
  } else {
    return -1;
  }
}
function Ot(e, t) {
  try {
    let n = t && t.stack;
    if (typeof n != `string` || !n) {
      return;
    }
    let r = e.stack;
    if (typeof r != `string` || !r) {
      return;
    }
    let i = Tt + n;
    e.stack = r + i;
    Object.defineProperty(e, Et, {
      __proto__: null,
      value: i
    });
  } catch {}
}
var V = class e extends Error {
  static from(t, n, r, i, a, o) {
    let s = t.message;
    if (!s && z.isArray(t.errors) && t.errors.length) {
      s = wt(t);
    }
    let c = new e(s, n || t.code, r, i, a);
    Object.defineProperty(c, "cause", {
      __proto__: null,
      value: t,
      writable: true,
      enumerable: false,
      configurable: true
    });
    c.name = t.name;
    Ot(c, t);
    if (t.status != null && c.status == null) {
      c.status = t.status;
    }
    if (o) {
      Object.assign(c, o);
    }
    return c;
  }
  constructor(e, t, n, r, i) {
    super(e);
    Object.defineProperty(this, "message", {
      __proto__: null,
      value: e,
      enumerable: true,
      writable: true,
      configurable: true
    });
    this.name = `AxiosError`;
    this.isAxiosError = true;
    if (t) {
      this.code = t;
    }
    if (n) {
      this.config = n;
    }
    if (r) {
      this.request = r;
    }
    if (i) {
      this.response = i;
      this.status = i.status;
    }
  }
  toJSON() {
    let e = this.config;
    let t = e && z.hasOwnProp(e, `redact`) ? e.redact : undefined;
    let n = z.isArray(t) && t.length > 0 ? St(e, t) : z.toJSONObject(e);
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: n,
      code: this.code,
      status: this.status
    };
  }
};
V.ERR_BAD_OPTION_VALUE = `ERR_BAD_OPTION_VALUE`;
V.ERR_BAD_OPTION = `ERR_BAD_OPTION`;
V.ECONNABORTED = `ECONNABORTED`;
V.ETIMEDOUT = `ETIMEDOUT`;
V.ECONNREFUSED = `ECONNREFUSED`;
V.ERR_NETWORK = `ERR_NETWORK`;
V.ERR_FR_TOO_MANY_REDIRECTS = `ERR_FR_TOO_MANY_REDIRECTS`;
V.ERR_DEPRECATED = `ERR_DEPRECATED`;
V.ERR_BAD_RESPONSE = `ERR_BAD_RESPONSE`;
V.ERR_BAD_REQUEST = `ERR_BAD_REQUEST`;
V.ERR_CANCELED = `ERR_CANCELED`;
V.ERR_NOT_SUPPORT = `ERR_NOT_SUPPORT`;
V.ERR_INVALID_URL = `ERR_INVALID_URL`;
V.ERR_FORM_DATA_DEPTH_EXCEEDED = `ERR_FORM_DATA_DEPTH_EXCEEDED`;
function kt(e) {
  return z.isPlainObject(e) || z.isArray(e);
}
function At(e) {
  if (z.endsWith(e, `[]`)) {
    return e.slice(0, -2);
  } else {
    return e;
  }
}
function jt(e, t, n) {
  if (e) {
    return e.concat(t).map(function (e, t) {
      e = At(e);
      if (!n && t) {
        return `[${e}]`;
      } else {
        return e;
      }
    }).join(n ? `.` : ``);
  } else {
    return t;
  }
}
function Mt(e) {
  return z.isArray(e) && !e.some(kt);
}
var Nt = z.toFlatObject(z, {}, null, function (e) {
  return /^is[A-Z]/.test(e);
});
function Pt(e, t, n) {
  if (!z.isObject(e)) {
    throw TypeError(`target must be an object`);
  }
  t ||= new FormData();
  let r = (e, t) => {
    let r = z.getSafeProp(n, e);
    if (z.isUndefined(r)) {
      return t;
    } else {
      return r;
    }
  };
  let i = r(`metaTokens`, true);
  let a = r(`visitor`) || h;
  let o = r(`dots`, false);
  let s = r(`indexes`, false);
  let c = r(`Blob`) || typeof Blob < `u` && Blob;
  let l = r(`maxDepth`, 100);
  let u = c && z.isSpecCompliantForm(t);
  let d = [];
  if (!z.isFunction(a)) {
    throw TypeError(`visitor must be a function`);
  }
  function f(e) {
    if (e === null) {
      return ``;
    }
    if (z.isDate(e)) {
      return e.toISOString();
    }
    if (z.isBoolean(e)) {
      return e.toString();
    }
    if (!u && z.isBlob(e)) {
      throw new V(`Blob is not supported. Use a Buffer instead.`);
    }
    if (z.isArrayBuffer(e) || z.isTypedArray(e)) {
      if (u && typeof c == `function`) {
        return new c([e]);
      }
      throw new V(`Blob is not supported. Use a Buffer instead.`, V.ERR_NOT_SUPPORT);
    }
    return e;
  }
  function p(e) {
    if (e > l) {
      throw new V(`Object is too deeply nested (${e} levels). Max depth: ${l}`, V.ERR_FORM_DATA_DEPTH_EXCEEDED);
    }
  }
  function m(e, t) {
    if (l === Infinity) {
      return JSON.stringify(e);
    }
    let n = [];
    return JSON.stringify(e, function (e, r) {
      if (!z.isObject(r)) {
        return r;
      }
      while (n.length && n[n.length - 1] !== this) {
        n.pop();
      }
      n.push(r);
      p(t + n.length - 1);
      return r;
    });
  }
  function h(e, n, r) {
    let a = e;
    if (z.isReactNative(t) && z.isReactNativeBlob(e)) {
      t.append(jt(r, n, o), f(e));
      return false;
    }
    if (e && !r && typeof e == `object`) {
      if (z.endsWith(n, `{}`)) {
        n = i ? n : n.slice(0, -2);
        e = m(e, 1);
      } else if (z.isArray(e) && Mt(e) || (z.isFileList(e) || z.endsWith(n, `[]`)) && (a = z.toArray(e))) {
        n = At(n);
        a.forEach(function (e, r) {
          if (!z.isUndefined(e) && e !== null) {
            t.append(s === true ? jt([n], r, o) : s === null ? n : `${n}[]`, f(e));
          }
        });
        return false;
      }
    }
    if (kt(e)) {
      return true;
    } else {
      t.append(jt(r, n, o), f(e));
      return false;
    }
  }
  let g = Object.assign(Nt, {
    defaultVisitor: h,
    convertValue: f,
    isVisitable: kt
  });
  function _(e, n, r = 0) {
    if (!z.isUndefined(e)) {
      p(r);
      if (d.indexOf(e) !== -1) {
        throw Error(`Circular reference detected in ${n.join(`.`)}`);
      }
      d.push(e);
      z.forEach(e, function (e, i) {
        if ((!z.isUndefined(e) && e !== null && a.call(t, e, z.isString(i) ? i.trim() : i, n, g)) === true) {
          _(e, n ? n.concat(i) : [i], r + 1);
        }
      });
      d.pop();
    }
  }
  if (!z.isObject(e)) {
    throw TypeError(`data must be an object`);
  }
  _(e);
  return t;
}
function Ft(e) {
  let t = {
    "!": `%21`,
    "'": `%27`,
    "(": `%28`,
    ")": `%29`,
    "~": `%7E`,
    "%20": `+`
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20/g, function (e) {
    return t[e];
  });
}
function It(e, t) {
  this._pairs = [];
  if (e) {
    Pt(e, this, t);
  }
}
var Lt = It.prototype;
Lt.append = function (e, t) {
  this._pairs.push([e, t]);
};
Lt.toString = function (e) {
  let t = e ? t => e.call(this, t, Ft) : Ft;
  return this._pairs.map(function (e) {
    return `${t(e[0])}=${t(e[1])}`;
  }, ``).join(`&`);
};
function Rt(e) {
  return encodeURIComponent(e).replace(/%3A/gi, `:`).replace(/%24/g, `$`).replace(/%2C/gi, `,`).replace(/%20/g, `+`);
}
function zt(e, t, n) {
  if (!t) {
    return e;
  }
  e ||= ``;
  let r = z.isFunction(n) ? {
    serialize: n
  } : n;
  let i = z.getSafeProp(r, `encode`) || Rt;
  let a = z.getSafeProp(r, `serialize`);
  let o;
  o = a ? a(t, r) : z.isURLSearchParams(t) ? t.toString() : new It(t, r).toString(i);
  if (o) {
    let t = e.indexOf(`#`);
    if (t !== -1) {
      e = e.slice(0, t);
    }
    e += (e.indexOf(`?`) === -1 ? `?` : `&`) + o;
  }
  return e;
}
var Bt = Symbol(`internals`);
function Vt(e) {
  if (e) {
    return e.length;
  } else {
    return 0;
  }
}
function Ht(e) {
  if (e) {
    while (e.length && e[e.length - 1] === null) {
      e.pop();
    }
  }
}
function Ut(e) {
  if (typeof e == `string` && e !== `` && String(Number(e)) === e) {
    return Number(e);
  } else {
    return e;
  }
}
function Wt(e, t) {
  let n = e.handlers;
  let r = Vt(n);
  if (n === t.handlersRef) {
    if (r !== t.handlersLength) {
      if (r) {
        t.handlerEntries.forEach(function (e, r) {
          if (n[e.index] !== e.handler) {
            t.handlerEntries.delete(r);
          }
        });
      } else {
        t.handlerEntries.clear();
      }
    }
  } else {
    t.handlersRef = n;
    t.handlerEntries.clear();
  }
  t.handlersLength = r;
}
var Gt = class {
  constructor() {
    this.handlers = [];
    this[Bt] = {
      handlersRef: this.handlers,
      handlersLength: this.handlers.length,
      handlerEntries: new Map(),
      iterationDepth: 0,
      nextId: 0
    };
  }
  use(e, t, n) {
    let r = {
      fulfilled: e,
      rejected: t,
      synchronous: n && z.hasOwnInPrototypeChain(n, `synchronous`) ? n.synchronous : false,
      runWhen: n && z.hasOwnInPrototypeChain(n, `runWhen`) ? n.runWhen : null
    };
    let i = this[Bt];
    this.handlers ??= [];
    Wt(this, i);
    let a = i.nextId++;
    this.handlers.push(r);
    i.handlerEntries.set(a, {
      handler: r,
      index: this.handlers.length - 1
    });
    i.handlersLength = this.handlers.length;
    return a;
  }
  eject(e) {
    let t = this[Bt];
    Wt(this, t);
    let n = Ut(e);
    let r = t.handlerEntries.get(n);
    if (r) {
      t.handlerEntries.delete(n);
      if (this.handlers[r.index] !== r.handler) {
        return;
      }
      this.handlers[r.index] = null;
      if (!t.iterationDepth) {
        Ht(this.handlers);
        t.handlersLength = this.handlers.length;
      }
    }
  }
  clear() {
    if (this.handlers) {
      this.handlers = [];
      Wt(this, this[Bt]);
    }
  }
  forEach(e) {
    let t = this[Bt];
    Wt(this, t);
    t.iterationDepth++;
    try {
      z.forEach(this.handlers, function (t) {
        if (t !== null) {
          e(t);
        }
      });
    } finally {
      if (! --t.iterationDepth) {
        Wt(this, t);
        Ht(this.handlers);
        t.handlersLength = Vt(this.handlers);
      }
    }
  }
};
var Kt = {
  silentJSONParsing: true,
  forcedJSONParsing: true,
  clarifyTimeoutError: false,
  legacyInterceptorReqResOrdering: true,
  advertiseZstdAcceptEncoding: false,
  validateStatusUndefinedResolves: true,
  encodeBasicAuthUsername: false
};
var qt = {
  isBrowser: true,
  classes: {
    URLSearchParams: typeof URLSearchParams < `u` ? URLSearchParams : It,
    FormData: typeof FormData < `u` ? FormData : null,
    Blob: typeof Blob < `u` ? Blob : null
  },
  protocols: [`http`, `https`, `file`, `blob`, `url`, `data`]
};
var Jt = s({
  hasBrowserEnv: () => Yt,
  hasStandardBrowserEnv: () => Zt,
  hasStandardBrowserWebWorkerEnv: () => Qt,
  navigator: () => Xt,
  origin: () => $t
});
var Yt = typeof window < `u` && typeof document < `u`;
var Xt = typeof navigator == `object` && navigator || undefined;
var Zt = Yt && (!Xt || [`ReactNative`, `NativeScript`, `NS`].indexOf(Xt.product) < 0);
var Qt = typeof WorkerGlobalScope < `u` && self instanceof WorkerGlobalScope && typeof self.importScripts == `function`;
var $t = Yt && window.location.href || `http://localhost`;
var H = {
  ...Jt,
  ...qt
};
function en(e, t) {
  return Pt(e, new H.classes.URLSearchParams(), {
    visitor: function (e, t, n, r) {
      if (H.isNode && z.isBuffer(e)) {
        this.append(t, e.toString(`base64`));
        return false;
      } else {
        return r.defaultVisitor.apply(this, arguments);
      }
    },
    ...t
  });
}
var tn = 100;
function nn(e) {
  if (e > tn) {
    throw new V(`FormData field is too deeply nested (${e} levels). Max depth: ${tn}`, V.ERR_FORM_DATA_DEPTH_EXCEEDED);
  }
}
function rn(e) {
  let t = [];
  let n = /[^.[\]]+|\[([^.[\]]*)]/g;
  let r;
  while ((r = n.exec(e)) !== null) {
    nn(t.length);
    t.push(r[0] === `[]` ? `` : r[1] || r[0]);
  }
  return t;
}
function an(e) {
  let t = {};
  let n = Object.keys(e);
  let r;
  let i = n.length;
  let a;
  for (r = 0; r < i; r++) {
    a = n[r];
    t[a] = e[a];
  }
  return t;
}
function on(e) {
  if (!z.isArray(e)) {
    return e;
  }
  let t = Object.keys(e);
  if (t.length !== e.length || t.some((e, t) => e !== String(t))) {
    return an(e);
  } else {
    return e;
  }
}
function sn(e) {
  let t = [e];
  while (t.length) {
    let e = t.pop();
    Object.keys(e).forEach(n => {
      let r = e[n] = on(e[n]);
      if (z.isArray(r) || z.isPlainObject(r)) {
        t.push(r);
      }
    });
  }
  return e;
}
function cn(e) {
  function t(e, n, r, i) {
    nn(i);
    let a = e[i++];
    if (a === `__proto__`) {
      return true;
    }
    let o = Number.isFinite(+a);
    let s = i >= e.length;
    a = !a && z.isArray(r) ? r.length : a;
    if (s) {
      if (z.hasOwnProp(r, a)) {
        r[a] = on(r[a]);
        r[a] = z.isArray(r[a]) ? r[a].concat(n) : [r[a], n];
      } else {
        r[a] = n;
      }
      return !o;
    } else {
      if (!z.hasOwnProp(r, a) || !z.isObject(r[a])) {
        r[a] = [];
      }
      if (t(e, n, r[a], i) && z.isArray(r[a])) {
        r[a] = an(r[a]);
      }
      return !o;
    }
  }
  if (z.isFormData(e) && z.isFunction(e.entries)) {
    let n = {};
    z.forEachEntry(e, (e, r) => {
      t(rn(e), r, n, 0);
    });
    return sn(n);
  }
  return null;
}
var ln = Object.freeze([`get`, `delete`, `head`, `options`, `post`, `put`, `patch`, `purge`, `link`, `unlink`, `query`]);
var un = (e, t) => e != null && z.hasOwnProp(e, t) ? e[t] : undefined;
function dn(e, t, n) {
  if (z.isString(e)) {
    try {
      (t || JSON.parse)(e);
      return z.trim(e);
    } catch (e) {
      if (e.name !== `SyntaxError`) {
        throw e;
      }
    }
  }
  return (n || JSON.stringify)(e);
}
var fn = {
  transitional: Kt,
  adapter: [`xhr`, `http`, `fetch`],
  transformRequest: [function (e, t) {
    let n = t.getContentType() || ``;
    let r = n.indexOf(`application/json`) > -1;
    let i = z.isObject(e);
    if (i && z.isHTMLForm(e)) {
      e = new FormData(e);
    }
    if (z.isFormData(e)) {
      if (r) {
        return JSON.stringify(cn(e));
      } else {
        return e;
      }
    }
    if (z.isArrayBuffer(e) || z.isBuffer(e) || z.isStream(e) || z.isFile(e) || z.isBlob(e) || z.isReadableStream(e)) {
      return e;
    }
    if (z.isArrayBufferView(e)) {
      return e.buffer;
    }
    if (z.isURLSearchParams(e)) {
      t.setContentType(`application/x-www-form-urlencoded;charset=utf-8`, false);
      return e.toString();
    }
    let a;
    if (i) {
      let t = un(this, `formSerializer`);
      if (n.indexOf(`application/x-www-form-urlencoded`) > -1) {
        return en(e, t).toString();
      }
      if ((a = z.isFileList(e)) || n.indexOf(`multipart/form-data`) > -1) {
        let n = un(this, `env`);
        let r = n && n.FormData;
        return Pt(a ? {
          "files[]": e
        } : e, r && new r(), t);
      }
    }
    if (i || r) {
      t.setContentType(`application/json`, false);
      return dn(e);
    } else {
      return e;
    }
  }],
  transformResponse: [function (e) {
    let t = un(this, `transitional`) || fn.transitional;
    let n = t && t.forcedJSONParsing;
    let r = un(this, `responseType`);
    let i = r === `json`;
    if (z.isResponse(e) || z.isReadableStream(e)) {
      return e;
    }
    if (e && z.isString(e) && (n && !r || i)) {
      let n = (!t || !t.silentJSONParsing) && i;
      try {
        return JSON.parse(e, un(this, `parseReviver`));
      } catch (e) {
        if (n) {
          throw e.name === `SyntaxError` ? V.from(e, V.ERR_BAD_RESPONSE, this, null, un(this, `response`)) : e;
        }
      }
    }
    return e;
  }],
  timeout: 0,
  xsrfCookieName: `XSRF-TOKEN`,
  xsrfHeaderName: `X-XSRF-TOKEN`,
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: H.classes.FormData,
    Blob: H.classes.Blob
  },
  validateStatus: function (e) {
    return e >= 200 && e < 300;
  },
  headers: {
    common: {
      Accept: `application/json, text/plain, */*`,
      "Content-Type": undefined
    }
  }
};
z.forEach(ln, e => {
  fn.headers[e] = {};
});
function pn(e, t) {
  let n = this || fn;
  let r = t || n;
  let i = B.from(r.headers);
  let a = r.data;
  z.forEach(e, function (e) {
    a = e.call(n, a, i.normalize(), t ? t.status : undefined);
  });
  i.normalize();
  return a;
}
function mn(e) {
  return !!e && !!e.__CANCEL__;
}
var hn = class extends V {
  constructor(e, t, n) {
    super(e ?? `canceled`, V.ERR_CANCELED, t, n);
    this.name = `CanceledError`;
    this.__CANCEL__ = true;
  }
};
function gn(e, t, n) {
  let r = n.config.validateStatus;
  if (!n.status || !r || r(n.status)) {
    e(n);
  } else {
    t(new V(`Request failed with status code ${n.status}`, n.status >= 400 && n.status < 500 ? V.ERR_BAD_REQUEST : V.ERR_BAD_RESPONSE, n.config, n.request, n));
  }
}
var _n = /[\t\n\r]/g;
function vn(e) {
  if (typeof e != `string`) {
    return e;
  }
  let t = 0;
  while (t < e.length && e.charCodeAt(t) <= 32) {
    t++;
  }
  return e.slice(t).replace(_n, ``);
}
function yn(e) {
  let t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
  return t && t[1].toLowerCase() || ``;
}
var bn = e => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
};
var xn = H.hasStandardBrowserEnv ? {
  write(e, t, n, r, i, a, o) {
    if (typeof document > `u`) {
      return;
    }
    let s = [`${e}=${encodeURIComponent(t)}`];
    if (z.isNumber(n)) {
      s.push(`expires=${new Date(n).toUTCString()}`);
    }
    if (z.isString(r)) {
      s.push(`path=${r}`);
    }
    if (z.isString(i)) {
      s.push(`domain=${i}`);
    }
    if (a === true) {
      s.push(`secure`);
    }
    if (z.isString(o)) {
      s.push(`SameSite=${o}`);
    }
    document.cookie = s.join(`; `);
  },
  read(e) {
    if (typeof document > `u`) {
      return null;
    }
    let t = document.cookie;
    if (!t) {
      return null;
    }
    let n = t.split(`;`);
    for (let t = 0; t < n.length; t++) {
      let r = n[t].replace(/^\s+/, ``);
      let i = r.indexOf(`=`);
      if (i !== -1 && r.slice(0, i) === e) {
        return bn(r.slice(i + 1));
      }
    }
    return null;
  },
  async readAsync(e) {
    try {
      let t = typeof window < `u` && window.cookieStore;
      if (t && z.isFunction(t.get)) {
        let n = await t.get(e);
        if (n) {
          return bn(n.value);
        } else {
          return null;
        }
      }
    } catch {}
    return this.read(e);
  },
  remove(e) {
    this.write(e, ``, Date.now() - 86400000, `/`);
  }
} : {
  write() {},
  read() {
    return null;
  },
  async readAsync() {
    return null;
  },
  remove() {}
};
function Sn(e, t) {
  e ||= 10;
  let n = Array(e);
  let r = Array(e);
  let i = 0;
  let a = 0;
  let o;
  t = t === undefined ? 1000 : t;
  return function (s) {
    let c = Date.now();
    let l = r[a];
    o ||= c;
    n[i] = s;
    r[i] = c;
    let u = a;
    let d = 0;
    while (u !== i) {
      d += n[u++];
      u %= e;
    }
    i = (i + 1) % e;
    if (i === a) {
      a = (a + 1) % e;
    }
    if (c - o < t) {
      return;
    }
    let f = l && c - l;
    if (f) {
      return Math.round(d * 1000 / f);
    } else {
      return undefined;
    }
  };
}
function Cn(e, t) {
  let n = 0;
  let r = 1000 / t;
  let i;
  let a;
  let o = (t, r = Date.now()) => {
    n = r;
    i = null;
    a &&= (clearTimeout(a), null);
    e(...t);
  };
  return [(...e) => {
    let t = Date.now();
    let s = t - n;
    if (s >= r) {
      o(e, t);
    } else {
      i = e;
      a ||= setTimeout(() => {
        a = null;
        o(i);
      }, r - s);
    }
  }, () => i && o(i), (...e) => o(e)];
}
var wn = (e, t, n = 3) => {
  let r = 0;
  let i = Sn(50, 250);
  return Cn(n => {
    if (!n || !z.isNumber(n.loaded)) {
      return;
    }
    let a = n.loaded;
    let o = n.lengthComputable ? n.total : undefined;
    let s = Math.max(0, o == null ? a : Math.min(a, o));
    let c = Math.max(0, s - r);
    let l = i(c);
    r = Math.max(r, s);
    e({
      loaded: s,
      total: o,
      progress: o ? s / o : undefined,
      bytes: c,
      rate: l || undefined,
      estimated: l && o ? (o - s) / l : undefined,
      event: n,
      lengthComputable: o != null,
      [t ? `download` : `upload`]: true
    });
  }, n);
};
var Tn = (e, t) => {
  let n = e != null;
  return [r => t[0]({
    lengthComputable: n,
    total: e,
    loaded: r
  }), t[1]];
};
var En = (e, t = z.asap) => (...n) => t(() => e(...n));
var Dn = H.hasStandardBrowserEnv ? (e => t => {
  t = new URL(t, document.baseURI || H.origin);
  return e.protocol === t.protocol && e.host === t.host && e.port === t.port;
})(new URL(H.origin)) : () => true;
function On(e) {
  return typeof e == `string` && /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function kn(e, t) {
  if (!t) {
    return e;
  }
  let n = e.length;
  while (n > 0 && e.charCodeAt(n - 1) === 47) {
    n--;
  }
  if (n === 0) {
    return `/${t.replace(/^[/\\\t\n\r]+/, ``)}`;
  } else {
    return `${e.slice(0, n)}/${t.replace(/^\/+/, ``)}`;
  }
}
var An = /^https?:(?!\/\/)/i;
function jn(e) {
  return e && e.replace(/(^|&)([^=&]*=)?[^&]+/g, (e, t, n = ``) => `${t}${n}${bt}`);
}
function Mn(e) {
  let t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${bt}@`);
  let n = t.indexOf(`#`);
  let r = (n === -1 ? t : t.slice(0, n)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${bt}`);
  if (n === -1) {
    return r;
  } else {
    return `${r}#${jn(t.slice(n + 1))}`;
  }
}
function Nn(e, t) {
  if (typeof e == `string`) {
    let n = vn(e);
    if (An.test(n)) {
      throw new V(`Invalid URL ${JSON.stringify(Mn(n))}: missing "//" after protocol`, V.ERR_INVALID_URL, t);
    }
  }
}
function Pn(e, t, n, r) {
  Nn(t, r);
  let i = !On(t);
  if (e && (i || n === false)) {
    Nn(e, r);
    return kn(e, t);
  } else {
    return t;
  }
}
function Fn(e) {
  let t = [{
    value: e
  }];
  let n = new WeakSet();
  let r = new WeakSet();
  while (t.length) {
    let {
      value: e,
      done: i
    } = t.pop();
    if (!z.isPlainObject(e) && !z.isArray(e)) {
      continue;
    }
    if (i) {
      n.delete(e);
      continue;
    }
    if (n.has(e)) {
      throw new V(`Circular reference detected in params`, V.ERR_BAD_OPTION_VALUE);
    }
    if (r.has(e)) {
      continue;
    }
    r.add(e);
    n.add(e);
    t.push({
      value: e,
      done: true
    });
    let a = Object.keys(e);
    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
      Object.getOwnPropertySymbols(e).forEach(t => {
        let n = Object.getOwnPropertyDescriptor(e, t);
        if (n && n.enumerable) {
          a.push(t);
        }
      });
    }
    a.forEach(n => {
      if (n === `__proto__` || n === `constructor` || n === `prototype`) {
        let r = Object.getOwnPropertyDescriptor(e, n);
        if (r && z.hasOwnProp(r, `value`)) {
          t.push({
            value: r.value
          });
        }
      } else {
        t.push({
          value: e[n]
        });
      }
    });
  }
}
var In = e => e instanceof B ? {
  ...e
} : e;
var Ln = e => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t => {
  let n = Object.getOwnPropertyDescriptor(e, t);
  return n && n.enumerable;
})) : Object.keys(e);
function Rn(e, t) {
  let n = [];
  let r = new WeakMap();
  let i = {};
  function a(e, t) {
    if (!z.isPlainObject(t)) {
      if (z.isArray(t)) {
        return t.slice();
      } else {
        return t;
      }
    }
    let a = z.isPlainObject(e) ? e : i;
    let o = r.get(t);
    if (!o) {
      o = new WeakMap();
      r.set(t, o);
    }
    if (o.has(a)) {
      return o.get(a);
    }
    let s = {};
    o.set(a, s);
    n.push({
      base: a,
      source: t,
      result: s
    });
    return s;
  }
  let o = z.isUndefined(t) ? a(undefined, e) : a(e, t);
  while (n.length) {
    let {
      base: e,
      source: t,
      result: r
    } = n.pop();
    let i = new Set(Ln(e));
    let o = new Set(Ln(t));
    new Set([...i, ...o]).forEach(n => {
      if (n === `__proto__` || n === `constructor` || n === `prototype`) {
        return;
      }
      let s = o.has(n);
      let c = s ? t[n] : undefined;
      let l = (!s || z.isPlainObject(c)) && i.has(n) ? e[n] : undefined;
      r[n] = s ? a(l, c) : a(undefined, l);
    });
  }
  Fn(o);
  return o;
}
function zn(e, t, n, r) {
  if (z.isPlainObject(e) && z.isPlainObject(t)) {
    return z.merge.call({
      caseless: r
    }, e, t);
  } else if (z.isPlainObject(t)) {
    return z.merge({}, t);
  } else if (z.isArray(t)) {
    return t.slice();
  } else {
    return t;
  }
}
function Bn(e, t, n, r) {
  if (!z.isUndefined(t)) {
    return zn(e, t, n, r);
  }
  if (!z.isUndefined(e)) {
    return zn(undefined, e, n, r);
  }
}
function Vn(e, t) {
  if (!z.isUndefined(t)) {
    return zn(undefined, t);
  }
}
function U(e, t) {
  if (!z.isUndefined(t)) {
    return zn(undefined, t);
  }
  if (!z.isUndefined(e)) {
    return zn(undefined, e);
  }
}
function Hn(e, t, n) {
  let r = z.hasOwnProp(t, `transitional`) ? t.transitional : undefined;
  if (!z.isUndefined(r)) {
    if (z.isPlainObject(r)) {
      if (z.hasOwnProp(r, n)) {
        return r[n];
      }
    } else {
      return;
    }
  }
  let i = z.hasOwnProp(e, `transitional`) ? e.transitional : undefined;
  if (z.isPlainObject(i) && z.hasOwnProp(i, n)) {
    return i[n];
  }
}
function Un(e, t, n, r, i) {
  if (z.hasOwnProp(i, n)) {
    return zn(e, t);
  }
  if (z.hasOwnProp(r, n)) {
    return zn(undefined, e);
  }
}
function Wn(e, t, n) {
  return Bn(In(e), In(t), n, true);
}
var Gn = Object.freeze({
  __proto__: null,
  value: Object.prototype.hasOwnProperty,
  enumerable: false,
  writable: true,
  configurable: true
});
var Kn = {
  url: Vn,
  method: Vn,
  data: Vn,
  baseURL: U,
  transformRequest: U,
  transformResponse: U,
  params: Rn,
  paramsSerializer: U,
  timeout: U,
  timeoutErrorMessage: U,
  withCredentials: U,
  withXSRFToken: U,
  adapter: U,
  responseType: U,
  xsrfCookieName: U,
  xsrfHeaderName: U,
  onUploadProgress: U,
  onDownloadProgress: U,
  decompress: U,
  maxContentLength: U,
  maxBodyLength: U,
  beforeRedirect: U,
  transport: U,
  httpAgent: U,
  httpsAgent: U,
  cancelToken: U,
  socketPath: U,
  allowedSocketPaths: U,
  responseEncoding: U,
  validateStatus: Un,
  headers: Wn
};
function qn(e, t) {
  e ||= {};
  t ||= {};
  let n = Object.create(null);
  Object.defineProperty(n, "hasOwnProperty", Gn);
  let r = Ln({
    ...e,
    ...t
  });
  for (let i = 0, a = r.length; i < a; i++) {
    let a = r[i];
    if (a === `__proto__` || a === `constructor` || a === `prototype`) {
      continue;
    }
    let o = z.hasOwnProp(Kn, a) ? Kn[a] : Bn;
    let s = z.hasOwnProp(e, a) ? e[a] : undefined;
    let c = z.hasOwnProp(t, a) ? t[a] : undefined;
    let l = o === Un ? o(s, c, a, e, t) : o(s, c, a);
    if (!z.isUndefined(l) || o === Un) {
      n[a] = l;
    }
  }
  if (z.hasOwnProp(t, `validateStatus`) && z.isUndefined(t.validateStatus) && Hn(e, t, `validateStatusUndefinedResolves`) === false) {
    if (z.hasOwnProp(e, `validateStatus`)) {
      n.validateStatus = zn(undefined, e.validateStatus);
    } else {
      delete n.validateStatus;
    }
  }
  return n;
}
var Jn = [`content-type`, `content-length`];
function Yn(e, t, n) {
  if (n === `content-only`) {
    Object.entries(t || {}).forEach(([t, n]) => {
      if (Jn.includes(t.toLowerCase())) {
        e.set(t, n);
      }
    });
  } else {
    e.set(t);
  }
}
var Xn = e => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16)));
var Zn = e => xn.read(e);
function Qn(e, t = Zn) {
  let n = qn({}, e);
  let r = e => z.hasOwnProp(n, e) ? n[e] : undefined;
  let i = r(`data`);
  let a = r(`withXSRFToken`);
  let o = r(`xsrfHeaderName`);
  let s = r(`xsrfCookieName`);
  let c = r(`headers`);
  let l = r(`auth`);
  let u = r(`baseURL`);
  let d = r(`allowAbsoluteUrls`);
  let f = r(`url`);
  n.headers = c = B.from(c);
  n.url = zt(Pn(u, f, d, n), r(`params`), r(`paramsSerializer`));
  if (l) {
    let t = z.getSafeProp(l, `username`) || ``;
    let n = z.getSafeProp(l, `password`) || ``;
    let i = r(`transitional`);
    let a = i && z.hasOwnProp(i, `encodeBasicAuthUsername`) && i.encodeBasicAuthUsername === true;
    try {
      c.set(`Authorization`, `Basic ${btoa(`${a ? Xn(t) : t}:${n ? Xn(n) : ``}`)}`);
    } catch (t) {
      throw V.from(t, V.ERR_BAD_OPTION_VALUE, e);
    }
  }
  if (z.isFormData(i)) {
    let e = z.getSafeProp(i, `getHeaders`);
    if (H.hasStandardBrowserEnv || H.hasStandardBrowserWebWorkerEnv || z.isReactNative(i)) {
      c.setContentType(undefined);
    } else if (z.isFunction(e)) {
      Yn(c, e.call(i), r(`formDataHeaderPolicy`));
    }
  }
  if (H.hasStandardBrowserEnv && (z.isFunction(a) && (a = a(n)), a === true || a == null && Dn(n.url))) {
    let e = o && s && t(s);
    if (e) {
      c.set(o, e);
    }
  }
  return n;
}
var $n = typeof XMLHttpRequest < `u` && function (e) {
  return new Promise(function (t, n) {
    let r;
    try {
      let e = H.hasStandardBrowserEnv && typeof window < `u` && window.cookieStore;
      r = e && z.isFunction(e.get);
    } catch {}
    let i;
    let a = Qn(e, r ? e => {
      i = e;
      return null;
    } : undefined);
    let o = a.data;
    let s = B.from(a.headers).normalize();
    let {
      responseType: c,
      onUploadProgress: l,
      onDownloadProgress: u
    } = a;
    let d;
    let f;
    let p;
    let m;
    let h;
    let g;
    let _;
    function v() {
      clearTimeout(f);
      try {
        if (h) {
          h();
        }
      } catch (e) {
        setTimeout(() => {
          throw e;
        });
      }
      try {
        if (g) {
          g();
        }
      } catch (e) {
        setTimeout(() => {
          throw e;
        });
      }
      if (y) {
        if (m) {
          y.removeEventListener(`progress`, m);
        }
        if (y.upload) {
          if (p) {
            y.upload.removeEventListener(`progress`, p);
          }
          if (h) {
            y.upload.removeEventListener(`loadend`, h);
          }
        }
      }
      if (a.cancelToken) {
        a.cancelToken.unsubscribe(d);
      }
      if (a.signal) {
        a.signal.removeEventListener(`abort`, d);
      }
    }
    let y = new XMLHttpRequest();
    y.open(a.method.toUpperCase(), a.url, true);
    y.timeout = a.timeout;
    function b(r) {
      if (!y) {
        return;
      }
      if (y.status === 0 && (yn(vn(a.url)) || yn(H.origin)) !== `file` && (!y.responseURL || !y.responseURL.startsWith(`file:`))) {
        n(new V(`Request aborted`, V.ECONNABORTED, e, y));
        v();
        y = null;
        return;
      }
      try {
        if (r) {
          if (_) {
            _(r);
          }
        } else if (g) {
          g();
        }
      } catch (e) {
        setTimeout(() => {
          throw e;
        });
      }
      if (!y) {
        return;
      }
      let i = B.from(`getAllResponseHeaders` in y && y.getAllResponseHeaders());
      gn(function (e) {
        t(e);
        v();
      }, function (e) {
        n(e);
        v();
      }, {
        data: !c || c === `text` || c === `json` ? y.responseText : y.response,
        status: y.status,
        statusText: y.statusText,
        headers: i,
        config: e,
        request: y
      });
      y = null;
    }
    if (`onloadend` in y) {
      y.onloadend = b;
    } else {
      y.onreadystatechange = function () {
        if (y && y.readyState === 4 && (y.status !== 0 || y.responseURL && y.responseURL.startsWith(`file:`))) {
          setTimeout(b);
        }
      };
    }
    y.onabort = function () {
      y &&= (n(new V(`Request aborted`, V.ECONNABORTED, e, y)), v(), null);
    };
    y.onerror = function (t) {
      let r = new V(t && t.message ? t.message : `Network Error`, V.ERR_NETWORK, e, y);
      r.event = t || null;
      n(r);
      v();
      y = null;
    };
    y.ontimeout = function () {
      if (!y) {
        return;
      }
      let t = a.timeout ? `timeout of ${a.timeout}ms exceeded` : `timeout exceeded`;
      let r = a.transitional || Kt;
      if (a.timeoutErrorMessage) {
        t = a.timeoutErrorMessage;
      }
      n(new V(t, r.clarifyTimeoutError ? V.ETIMEDOUT : V.ECONNABORTED, e, y));
      v();
      y = null;
    };
    if (o === undefined) {
      s.setContentType(null);
    }
    if (!z.isUndefined(a.withCredentials)) {
      y.withCredentials = !!a.withCredentials;
    }
    if (c && c !== `json`) {
      y.responseType = a.responseType;
    }
    if (u) {
      [m, g, _] = wn(u, true);
      y.addEventListener(`progress`, m);
    }
    if (l && y.upload) {
      [p, h] = wn(l);
      y.upload.addEventListener(`progress`, p);
      y.upload.addEventListener(`loadend`, h);
    }
    if (a.cancelToken || a.signal) {
      d = t => {
        if (!y) {
          return;
        }
        n(!t || t.type ? new hn(null, e, y) : t);
        let r = y;
        v();
        y = null;
        r.abort();
      };
      if (a.cancelToken) {
        a.cancelToken.subscribe(d);
      }
      if (!y) {
        return;
      }
      if (a.signal) {
        if (a.signal.aborted) {
          d();
        } else {
          a.signal.addEventListener(`abort`, d);
        }
      }
    }
    if (!y) {
      return;
    }
    let x = yn(a.url);
    if (x && !H.protocols.includes(x)) {
      n(new V(`Unsupported protocol ${x}:`, V.ERR_BAD_REQUEST, e));
      v();
      return;
    }
    let S = () => {
      if (y) {
        if (`setRequestHeader` in y) {
          z.forEach(at(s), function (e, t) {
            y.setRequestHeader(t, e);
          });
        }
        y.send(o || null);
      }
    };
    if (i) {
      let t = typeof performance < `u` && z.isFunction(performance.now) ? () => performance.now() : Date.now;
      let r = y.timeout > 0 ? t() + Number(y.timeout) : undefined;
      let o = () => {
        if (!y) {
          return;
        }
        let e = y;
        e.ontimeout();
        e.abort();
      };
      if (r !== undefined) {
        let e = () => {
          let n = r - t();
          if (n > 0) {
            f = setTimeout(e, Math.min(n, 2147483647));
          } else {
            o();
          }
        };
        e();
      }
      xn.readAsync(i).then(e => {
        if (y) {
          if (r !== undefined && t() >= r) {
            o();
          } else {
            if (e) {
              let t = z.hasOwnProp(a, `xsrfHeaderName`) && a.xsrfHeaderName;
              s.set(t, e);
            }
            S();
          }
        }
      }).catch(t => {
        y &&= (n(V.from(t, null, e, y)), v(), null);
      });
    } else {
      S();
    }
  });
};
var er = (e, t) => {
  e = e ? e.filter(Boolean) : [];
  if (!t && !e.length) {
    return;
  }
  let n = new AbortController();
  let r = false;
  let i = function (e) {
    if (!r) {
      r = true;
      o();
      let t = e instanceof Error ? e : this.reason;
      n.abort(t instanceof V ? t : new hn(t instanceof Error ? t.message : t));
    }
  };
  let a = t && setTimeout(() => {
    a = null;
    i(new V(`timeout of ${t}ms exceeded`, V.ETIMEDOUT));
  }, t);
  let o = () => {
    e &&= (a && clearTimeout(a), a = null, e.forEach(e => {
      let t = z.getSafeProp(e, `unsubscribe`);
      if (z.isFunction(t)) {
        t.call(e, i);
      } else {
        e.removeEventListener(`abort`, i);
      }
    }), null);
  };
  e.forEach(e => {
    if (!r) {
      if (e.aborted) {
        i.call(e);
      } else {
        e.addEventListener(`abort`, i, {
          once: true
        });
      }
    }
  });
  let {
    signal: s
  } = n;
  s.unsubscribe = () => z.asap(o);
  return s;
};
function* tr(e, t) {
  let n = e.byteLength;
  if (!t || n < t) {
    yield e;
    return;
  }
  let r = 0;
  let i;
  while (r < n) {
    i = r + t;
    yield e.slice(r, i);
    r = i;
  }
}
async function* nr(e, t) {
  for await (let n of rr(e)) {
    yield* tr(n, t);
  }
}
async function* rr(e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  let t = e.getReader();
  try {
    while (true) {
      let {
        done: e,
        value: n
      } = await t.read();
      if (e) {
        break;
      }
      yield n;
    }
  } finally {
    await t.cancel();
  }
}
var ir = (e, t, n, r) => {
  let i = nr(e, t);
  let a = 0;
  let o;
  let s = e => {
    if (!o) {
      o = true;
      if (r) {
        r(e);
      }
    }
  };
  return new ReadableStream({
    async pull(e) {
      try {
        let {
          done: t,
          value: r
        } = await i.next();
        if (t) {
          s();
          e.close();
          return;
        }
        let o = r.byteLength;
        if (n) {
          n(a += o);
        }
        e.enqueue(new Uint8Array(r));
      } catch (e) {
        i.return().catch(() => {});
        s(e);
        throw e;
      }
    },
    cancel(e) {
      s(e);
      return i.return();
    }
  }, {
    highWaterMark: 2
  });
};
var ar = `\r
`;
var or = e => String(e).replace(/\r\n|\r|\n/g, ar);
var sr = e => String(e).replace(/[\r\n"]/g, e => e === `\r` ? `%0D` : e === `
` ? `%0A` : `%22`);
var cr = (e, t) => {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e.charCodeAt(r);
    if (t && (i === 13 || i === 10)) {
      if (i === 13 && e.charCodeAt(r + 1) === 10) {
        r++;
      }
      n += 2;
    } else if (i < 128) {
      n++;
    } else if (i < 2048) {
      n += 2;
    } else if (i >= 55296 && i <= 56319 && e.charCodeAt(r + 1) >= 56320 && e.charCodeAt(r + 1) <= 57343) {
      n += 4;
      r++;
    } else {
      n += 3;
    }
  }
  return n;
};
var lr = class extends TypeError {
  constructor(e, t) {
    super(e);
    this.name = `FormDataError`;
    this.reason = t;
  }
};
function ur(e, t, n, r, i) {
  if (!z.isFunction(t)) {
    throw new lr(`Blob is not supported`, `blob`);
  }
  if (!z.isString(i) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(i) || / $/.test(i)) {
    throw new lr(`Invalid multipart boundary`, `boundary`);
  }
  let a = `--${i}--\r
`;
  let o = a.length;
  let s = [];
  let c = e => {
    if (o + e > n) {
      throw r();
    }
  };
  c(0);
  for (let [t, n] of e) {
    let e = z.isString(n);
    let r = e ? cr(n, true) : n.size;
    if (!Number.isFinite(r) || r < 0) {
      throw new lr(`Unsupported FormData part size`, `part`);
    }
    c(r + cr(t, true) + (!e && n.name ? cr(n.name, false) : 0) + (!e && n.type ? cr(n.type, false) : 0));
    let a = `--${i}\r
Content-Disposition: form-data; name="${sr(or(t))}"`;
    if (!e) {
      a += `; filename="${sr(z.isString(n.name) ? n.name : `blob`)}"\r
Content-Type: ${String(n.type || `application/octet-stream`).replace(/[\r\n]/g, ``)}`;
    }
    a += `\r
\r
`;
    let l = cr(a, false) + r + 2;
    c(l);
    o += l;
    s.push({
      header: a,
      value: n,
      isString: e
    });
  }
  let l = [];
  for (let e of s) {
    l.push(e.header, e.isString ? or(e.value) : e.value, ar);
  }
  l.push(a);
  return new t(l, {
    type: `multipart/form-data; boundary=${i}`
  });
}
function dr(e, t, n, r, i) {
  if (!z.isFunction(t)) {
    throw new V(`Blob is not supported`, V.ERR_NOT_SUPPORT);
  }
  if (i === undefined) {
    if (z.isFunction(H.generateString)) {
      i = `axios-${H.generateString(36, `0123456789abcdef`)}`;
    } else {
      let e = z.global.crypto;
      if (!e || !z.isFunction(e.getRandomValues)) {
        throw new V(`Random byte generation is not supported`, V.ERR_NOT_SUPPORT);
      }
      let t = new Uint8Array(18);
      e.getRandomValues(t);
      i = `axios-${Array.from(t, e => `0${e.toString(16)}`.slice(-2)).join(``)}`;
    }
  }
  try {
    return ur(e, t, n, r, i);
  } catch (e) {
    if (e instanceof lr) {
      let t = e.reason === `boundary` ? V.ERR_BAD_OPTION_VALUE : V.ERR_BAD_REQUEST;
      throw new V(e.message, t);
    }
    throw e;
  }
}
var fr = e => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
var pr = (e, t, n) => t + 2 < n && fr(e.charCodeAt(t + 1)) && fr(e.charCodeAt(t + 2));
var mr = e => e <= 57 ? e - 48 : (e & 223) - 55;
var hr = e => e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 47 || e === 45 || e === 95;
var gr = e => e === 9 || e === 10 || e === 12 || e === 13 || e === 32;
var _r = e => {
  let t = Math.floor(e / 4);
  let n = e % 4;
  return t * 3 + (n === 2 ? 1 : n === 3 ? 2 : 0);
};
var vr = e => {
  let t = e.length;
  let n = 0;
  if (t > 0 && e.charCodeAt(t - 1) === 61) {
    n++;
    if (t > 1 && e.charCodeAt(t - 2) === 61) {
      n++;
    }
  }
  return Math.floor((t - n) * 3 / 4);
};
var yr = e => {
  let t = e.length;
  let n = 0;
  let r = 0;
  let i = false;
  for (let a = 0; a < t; a++) {
    let o = e.charCodeAt(a);
    if (o === 37 && pr(e, a, t)) {
      o = mr(e.charCodeAt(a + 1)) * 16 + mr(e.charCodeAt(a + 2));
      a += 2;
    }
    if (!gr(o)) {
      if (o === 61) {
        r++;
      } else if (!hr(o) || r > 0) {
        i = true;
      } else {
        n++;
      }
    }
  }
  if (i || r > 2 || r > 0 && (n + r) % 4 != 0 || n % 4 == 1) {
    return vr(e);
  } else {
    return _r(n);
  }
};
var br = (e, t, n) => {
  if (!e || typeof e != `string` || !/^data:/i.test(e)) {
    return 0;
  }
  let r = e.indexOf(`,`);
  if (r < 0) {
    return 0;
  }
  let i = e.slice(5, r);
  let a = e.slice(r + 1);
  if (n.test(i)) {
    return t(a);
  }
  let o = 0;
  for (let e = 0, t = a.length; e < t; e++) {
    let n = a.charCodeAt(e);
    if (n === 37 && pr(a, e, t)) {
      o += 1;
      e += 2;
    } else if (n < 128) {
      o += 1;
    } else if (n < 2048) {
      o += 2;
    } else if (n >= 55296 && n <= 56319 && e + 1 < t) {
      let t = a.charCodeAt(e + 1);
      if (t >= 56320 && t <= 57343) {
        o += 4;
        e++;
      } else {
        o += 3;
      }
    } else {
      o += 3;
    }
  }
  return o;
};
function xr(e) {
  let t = typeof e == `string` ? e.indexOf(`#`) : -1;
  return br(t === -1 ? e : e.slice(0, t), yr, /; *base64[\t\n\f\r ]*$/i);
}
var Sr = `1.22.0`;
var Cr = 65536;
var wr = {
  cache: `default`,
  redirect: `follow`,
  referrer: `about:client`,
  referrerPolicy: ``,
  mode: `cors`,
  integrity: ``,
  keepalive: false,
  priority: `auto`,
  window: null
};
var {
  isFunction: Tr
} = z;
var Er = e => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16)));
var Dr = e => {
  if (!z.isString(e)) {
    return e;
  }
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
};
var Or = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return false;
  }
};
var kr = e => {
  try {
    if (e !== null && (typeof e == `object` || typeof e == `function`)) {
      let t = e.then;
      if (Tr(t)) {
        t.call(e, undefined, z.noop);
      }
    }
  } catch {}
};
var Ar = e => {
  if (e != null) {
    try {
      let t = e.cancel;
      if (Tr(t)) {
        kr(t.call(e));
      }
    } catch {}
  }
};
var jr = e => {
  let t = e.indexOf(`://`);
  let n = e;
  if (t !== -1) {
    n = n.slice(t + 3);
  }
  return n.includes(`@`) || n.includes(`:`);
};
var Mr = e => {
  let t = z.global !== undefined && z.global !== null ? z.global : globalThis;
  let {
    ReadableStream: n,
    TextEncoder: r
  } = t;
  e = z.merge.call({
    skipUndefined: true
  }, {
    Request: t.Request,
    Response: t.Response,
    Blob: t.Blob
  }, e);
  let i = z.hasOwnProp(e, `fetch`) ? e.fetch : undefined;
  let {
    Request: a,
    Response: o,
    Blob: s
  } = e;
  let c = i ? Tr(i) : typeof fetch == `function`;
  let l = Tr(a);
  let u = Tr(o);
  if (!c) {
    return false;
  }
  let d = c && Tr(n);
  let f = c && (typeof r == `function` ? (e => t => e.encode(t))(new r()) : async e => new Uint8Array(await new a(e).arrayBuffer()));
  let p = l && d && Or(() => {
    let e = false;
    let t = new a(H.origin, {
      body: new n(),
      method: `POST`,
      get duplex() {
        e = true;
        return `half`;
      }
    });
    let r = t.headers.has(`Content-Type`);
    if (t.body != null) {
      kr(t.body.cancel());
    }
    return e && !r;
  });
  let m = u && d && Or(() => {
    let e = new o(``).body;
    try {
      return z.isReadableStream(e);
    } finally {
      Ar(e);
    }
  });
  let h = Object.assign(Object.create(null), wr);
  if (l && !Or(() => new a(H.origin, h))) {
    delete h.cache;
    if (!Or(() => new a(H.origin, h))) {
      h.cache = wr.cache;
    }
  }
  let g = {
    stream: m && (e => e.body)
  };
  if (c) {
    [`text`, `arrayBuffer`, `blob`, `formData`, `stream`].forEach(e => {
      if (!g[e]) {
        g[e] = (t, n) => {
          let r = t && t[e];
          if (r) {
            return r.call(t);
          }
          throw new V(`Response type '${e}' is not supported`, V.ERR_NOT_SUPPORT, n);
        };
      }
    });
  }
  let _ = async e => {
    if (e == null) {
      return 0;
    }
    if (z.isBlob(e)) {
      return e.size;
    }
    if (z.isArrayBufferView(e) || z.isArrayBuffer(e)) {
      return e.byteLength;
    }
    if (z.isURLSearchParams(e)) {
      e += ``;
    }
    if (z.isString(e)) {
      return (await f(e)).byteLength;
    }
  };
  let v = async (e, t) => z.toFiniteNumber(e.getContentLength()) ?? _(t);
  return async e => {
    let {
      url: t,
      method: n,
      data: c,
      signal: u,
      cancelToken: f,
      timeout: y,
      onDownloadProgress: b,
      onUploadProgress: x,
      responseType: S,
      headers: C,
      withCredentials: w = `same-origin`,
      fetchOptions: ee,
      maxContentLength: T,
      maxBodyLength: E,
      maxRedirects: D
    } = Qn(e);
    let O = z.isNumber(T) && T > -1;
    let k = z.isNumber(E) && E > -1;
    let A = t => z.hasOwnProp(e, t) ? e[t] : undefined;
    let j = i || fetch;
    S = S ? `${S}`.toLowerCase() : `text`;
    let M = er([u, f && f.toAbortSignal()], y);
    let N = null;
    let te = M && M.unsubscribe && (() => {
      M.unsubscribe();
    });
    let P;
    let ne = null;
    let re = null;
    let ie = () => new V(`Request body larger than maxBodyLength limit`, V.ERR_BAD_REQUEST, e, N);
    try {
      let i;
      let u = A(`auth`);
      if (u) {
        i = {
          username: z.getSafeProp(u, `username`) || ``,
          password: z.getSafeProp(u, `password`) || ``
        };
      }
      let f;
      if (jr(t)) {
        f = new URL(t, H.origin);
        if (!i && (f.username || f.password)) {
          i = {
            username: Dr(f.username),
            password: Dr(f.password)
          };
        }
        if (f.username || f.password) {
          f.username = ``;
          f.password = ``;
          t = f.href;
        }
      }
      if (i) {
        C.delete(`authorization`);
        C.set(`Authorization`, `Basic ${btoa(Er(`${i.username || ``}:${i.password || ``}`))}`);
      }
      if (O && f && f.protocol === `data:` && xr(f.href) > T) {
        throw new V(`maxContentLength size of ${T} exceeded`, V.ERR_BAD_RESPONSE, e, N);
      }
      let y = z.isSpecCompliantForm(c) && B.from(A(`headers`)).getContentType();
      let ae;
      if (z.isString(y) && /^multipart\/form-data(?:\s*;|$)/i.test(y.trim())) {
        let e = B.parseParameters(y);
        if (z.hasOwnProp(e, `boundary`)) {
          ae = e.boundary;
        }
      }
      if (z.isSpecCompliantForm(c) && n !== `get` && n !== `head` && (k || x && p || ae !== undefined)) {
        c = dr(c, s, k ? E : Infinity, ie, ae);
        C.setContentType(ae === undefined ? c.type : y);
        P = c.size;
      }
      if (k && n !== `get` && n !== `head`) {
        let e = await _(c);
        if (typeof e == `number` && isFinite(e) && (P = e, e > E)) {
          throw ie();
        }
      }
      let oe = k && (z.isReadableStream(c) || z.isStream(c));
      let se = (e, t, n) => ir(e, Cr, e => {
        if (k && e > E) {
          throw ne = ie();
        }
        if (t) {
          t(e);
        }
      }, n);
      if (p && n !== `get` && n !== `head` && (x || oe)) {
        P ??= await v(C, c);
        if (P !== 0 || oe) {
          let e = new a(t, {
            method: `POST`,
            body: c,
            duplex: `half`
          });
          let n;
          if (z.isFormData(c) && (n = e.headers.get(`content-type`))) {
            C.setContentType(n);
          }
          if (e.body) {
            let [t, n] = x && Tn(P, wn(En(x))) || [];
            c = se(e.body, t, n);
          }
        }
      } else if (oe && !l && d && n !== `get` && n !== `head`) {
        c = se(c);
      } else if (oe && l && !p && n !== `get` && n !== `head`) {
        throw new V(`Stream request bodies are not supported by the current fetch implementation`, V.ERR_NOT_SUPPORT, e, N);
      }
      if (!z.isString(w)) {
        w = w ? `include` : `omit`;
      }
      let ce = l && `credentials` in a.prototype;
      if (z.isFormData(c)) {
        let e = C.getContentType();
        if (e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e)) {
          C.delete(`content-type`);
        }
      }
      C.set(`User-Agent`, `axios/${Sr}`, false);
      let F = ee == null ? ee : Object.assign(Object.create(null), ee);
      if (F) {
        delete F.body;
        delete F.headers;
        delete F.method;
        delete F.signal;
        delete F.duplex;
        delete F.credentials;
      }
      let I = Object.assign(Object.create(null), F, {
        signal: M,
        method: n.toUpperCase(),
        headers: at(C.normalize()),
        body: c,
        duplex: `half`,
        credentials: ce ? w : undefined
      });
      if (l) {
        z.forEach(h, (e, t) => {
          if (I[t] === undefined) {
            I[t] = e;
          }
        });
        if (I.signal === undefined) {
          I.signal = null;
        }
        if (I.body === undefined) {
          I.body = null;
        }
      }
      if (D === 0) {
        I.redirect = `manual`;
        if (F) {
          F.redirect = `manual`;
        }
      }
      N = l && new a(t, I);
      let L = await (l ? j(N, F) : j(t, I));
      let le = B.from(L.headers);
      if (O) {
        let t = z.toFiniteNumber(le.getContentLength());
        if (t != null && t > T) {
          throw new V(`maxContentLength size of ${T} exceeded`, V.ERR_BAD_RESPONSE, e, N);
        }
      }
      let ue = m && (S === `stream` || S === `response`);
      if (m && L.body && (b || O || ue && te)) {
        let t = {};
        [`status`, `statusText`, `headers`].forEach(e => {
          t[e] = L[e];
        });
        let n = z.toFiniteNumber(le.getContentLength());
        let [r, i] = b && Tn(n, wn(En(b), true)) || [];
        let a = 0;
        L = new o(ir(L.body, Cr, t => {
          if (O && (a = t, a > T)) {
            throw re = new V(`maxContentLength size of ${T} exceeded`, V.ERR_BAD_RESPONSE, e, N);
          }
          if (r) {
            r(t);
          }
        }, () => {
          if (i) {
            i();
          }
          if (te) {
            te();
          }
        }), t);
      }
      S ||= `text`;
      let R = await g[z.findKey(g, S) || `text`](L, e);
      if (O && !m && !ue) {
        let t;
        if (R != null) {
          if (typeof R.byteLength == `number`) {
            t = R.byteLength;
          } else if (typeof R.size == `number`) {
            t = R.size;
          } else if (typeof R == `string`) {
            t = typeof r == `function` ? new r().encode(R).byteLength : R.length;
          }
        }
        if (typeof t == `number` && t > T) {
          throw new V(`maxContentLength size of ${T} exceeded`, V.ERR_BAD_RESPONSE, e, N);
        }
      }
      if (!ue && te) {
        te();
      }
      return await new Promise((t, n) => {
        gn(t, n, {
          data: R,
          headers: B.from(L.headers),
          status: L.status,
          statusText: L.statusText,
          config: e,
          request: N
        });
      });
    } catch (t) {
      if (te) {
        te();
      }
      if (M && M.aborted && M.reason instanceof V) {
        let n = M.reason;
        n.config = e;
        if (N) {
          n.request = N;
        }
        if (t !== n) {
          Object.defineProperty(n, "cause", {
            __proto__: null,
            value: t,
            writable: true,
            enumerable: false,
            configurable: true
          });
        }
        throw n;
      }
      if (ne) {
        if (N && !ne.request) {
          ne.request = N;
        }
        throw ne;
      }
      if (re) {
        throw re;
      }
      if (t instanceof V) {
        if (N && !t.request) {
          t.request = N;
        }
        throw t;
      }
      if (t && t.name === `TypeError` && /Load failed|fetch/i.test(t.message)) {
        let n = new V(`Network Error`, V.ERR_NETWORK, e, N, t && t.response);
        Object.defineProperty(n, "cause", {
          __proto__: null,
          value: t.cause || t,
          writable: true,
          enumerable: false,
          configurable: true
        });
        throw n;
      }
      throw V.from(t, t && t.code, e, N, t && t.response);
    }
  };
};
var Nr = new Map();
var Pr = new WeakSet();
var Fr = e => {
  let t = Mr(e);
  if (t) {
    Pr.add(t);
  }
  return t;
};
var Ir = e => Pr.has(e);
var Lr = e => {
  let t = Object.create(null);
  let n = e && z.hasOwnProp(e, `env`) && e.env;
  [`fetch`, `Request`, `Response`, `Blob`].forEach(e => {
    if (n && z.hasOwnProp(n, e)) {
      t[e] = n[e];
    }
  });
  let {
    fetch: r,
    Request: i,
    Response: a,
    Blob: o
  } = t;
  let s = [i, a, r, o];
  let c = s.length;
  let l;
  let u;
  let d = Nr;
  while (c--) {
    l = s[c];
    u = d.get(l);
    if (u === undefined) {
      d.set(l, u = c ? new Map() : Fr(t));
    }
    d = u;
  }
  return u;
};
Lr();
var Rr = {
  http: null,
  xhr: $n,
  fetch: {
    get: Lr
  }
};
z.forEach(Rr, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", {
        __proto__: null,
        value: t
      });
    } catch {}
    Object.defineProperty(e, "adapterName", {
      __proto__: null,
      value: t
    });
  }
});
var zr = e => `- ${e}`;
var Br = e => z.isFunction(e) || e === null || e === false;
function Vr(e, t) {
  e = z.isArray(e) ? e : [e];
  let {
    length: n
  } = e;
  let r;
  let i;
  let a = {};
  for (let o = 0; o < n; o++) {
    r = e[o];
    let n;
    i = r;
    if (!Br(r) && (i = Rr[(n = String(r)).toLowerCase()], i === undefined)) {
      throw new V(`Unknown adapter '${n}'`);
    }
    if (i && (z.isFunction(i) || (i = i.get(t)))) {
      break;
    }
    a[n || `#${o}`] = i;
  }
  if (!i) {
    let e = Object.entries(a).map(([e, t]) => `adapter ${e} ${t === false ? `is not supported by the environment` : `is not available in the build`}`);
    throw new V(`There is no suitable adapter to dispatch the request ${n ? e.length > 1 ? `since :
${e.map(zr).join(`
`)}` : ` ${zr(e[0])}` : `as no adapter specified`}`, V.ERR_NOT_SUPPORT);
  }
  return i;
}
function Hr(e) {
  return !!e && (e === Rr.xhr || e === Rr.http || Ir(e));
}
var Ur = {
  getAdapter: Vr,
  isBuiltinAdapter: Hr,
  adapters: Rr
};
function Wr(e, t) {
  let n = z.getSafeProp(e, `url`);
  if (n != null || z.getSafeProp(e, `baseURL`)) {
    return;
  }
  let r = t();
  let i = Ur.adapters.http;
  if ((!i || r !== i || !z.getSafeProp(e, `socketPath`)) && Ur.isBuiltinAdapter(r)) {
    throw new V(`Invalid URL: url cannot be ${n === null ? `null` : `undefined`} when baseURL is not set`, V.ERR_INVALID_URL, e);
  }
}
function Gr(e) {
  if (e.cancelToken) {
    e.cancelToken.throwIfRequested();
  }
  if (e.signal && e.signal.aborted) {
    throw new hn(null, e);
  }
}
function Kr() {
  if (typeof performance < `u` && z.isFunction(performance.now)) {
    return () => performance.now();
  } else {
    return Date.now;
  }
}
function qr(e, t) {
  return Math.max(0, Math.round(e() - t));
}
function Jr(e) {
  let t = z.toSafeFlatObject(e);
  Gr(t);
  t.headers = B.from(z.getSafeProp(t, `headers`));
  t.data = pn.call(t, t.transformRequest);
  if ([`post`, `put`, `patch`].indexOf(t.method) !== -1) {
    t.headers.setContentType(`application/x-www-form-urlencoded`, false);
  }
  let n = Ur.getAdapter(t.adapter || fn.adapter, t);
  Wr(t, () => n);
  let r = Kr();
  let i = r();
  return n(t).then(function (e) {
    Gr(t);
    e.duration = qr(r, i);
    t.response = e;
    try {
      e.data = pn.call(t, t.transformResponse, e);
    } finally {
      delete t.response;
    }
    e.headers = B.from(e.headers);
    return e;
  }, function (e) {
    if (!mn(e) && (Gr(t), e && e.response)) {
      e.response.duration = qr(r, i);
      t.response = e.response;
      try {
        e.response.data = pn.call(t, t.transformResponse, e.response);
      } finally {
        delete t.response;
      }
      e.response.headers = B.from(e.response.headers);
    }
    return Promise.reject(e);
  });
}
var Yr = {};
[`object`, `boolean`, `number`, `function`, `string`, `symbol`].forEach((e, t) => {
  Yr[e] = function (n) {
    return typeof n === e || `a${t < 1 ? `n ` : ` `}${e}`;
  };
});
var Xr = {};
Yr.transitional = function (e, t, n) {
  function r(e, t) {
    return `[Axios v${Sr}] Transitional option '${e}'${t}${n ? `. ${n}` : ``}`;
  }
  return (n, i, a) => {
    if (e === false) {
      throw new V(r(i, ` has been removed${t ? ` in ${t}` : ``}`), V.ERR_DEPRECATED);
    }
    if (t && !Xr[i]) {
      Xr[i] = true;
      console.warn(r(i, ` has been deprecated since v${t} and will be removed in the near future`));
    }
    return !e || e(n, i, a);
  };
};
Yr.spelling = function (e) {
  return (t, n) => {
    console.warn(`${n} is likely a misspelling of ${e}`);
    return true;
  };
};
function Zr(e, t, n) {
  if (typeof e != `object` || !e) {
    throw new V(`options must be an object`, V.ERR_BAD_OPTION_VALUE);
  }
  let r = Object.keys(e);
  let i = r.length;
  while (i-- > 0) {
    let a = r[i];
    let o = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : undefined;
    if (o) {
      let t = e[a];
      let n = t === undefined || o(t, a, e);
      if (n !== true) {
        throw new V(`option ${a} must be ${n}`, V.ERR_BAD_OPTION_VALUE);
      }
    } else if (n !== true) {
      throw new V(`Unknown option ${a}`, V.ERR_BAD_OPTION);
    }
  }
}
var Qr = {
  assertOptions: Zr,
  validators: Yr
};
var W = Qr.validators;
var $r = e => {
  if (e == null || z.isPlainObject(e) || e instanceof B) {
    return true;
  }
  try {
    return z.isObject(e) && z.getSafeProp(e, Symbol.toStringTag) === `AxiosHeaders` && [`toJSON`, `set`, `get`, `has`, `delete`, `clear`, `normalize`, `concat`, `toString`, Symbol.iterator].every(t => z.isFunction(z.getSafeProp(e, t)));
  } catch {
    return false;
  }
};
var ei = class {
  constructor(e) {
    this.defaults = e || {};
    this.interceptors = {
      request: new Gt(),
      response: new Gt()
    };
  }
  async request(e, t) {
    try {
      return await this._request(e, t);
    } catch (e) {
      if (e instanceof Error) {
        try {
          let t = {};
          if (Error.captureStackTrace) {
            Error.captureStackTrace(t);
          } else {
            t = Error();
          }
          let n = t.stack;
          let r = ``;
          if (typeof n == `string`) {
            let e = n.indexOf(`
`);
            r = e === -1 ? `` : n.slice(e + 1);
          }
          if (!e.stack) {
            e.stack = r;
          } else if (r) {
            let t = r.indexOf(`
`);
            let n = t === -1 ? -1 : r.indexOf(`
`, t + 1);
            let i = n === -1 ? r : r.slice(n + 1);
            let a = String(e.stack);
            let o = Dt(e, a);
            let s = o === -1 ? a : a.slice(0, o);
            let c = o === -1 ? `` : a.slice(o);
            if (!s.endsWith(i)) {
              e.stack = `${s}
${r}${c}`;
            }
          }
        } catch {}
      }
      throw e;
    }
  }
  _request(e, t) {
    if (typeof e == `string`) {
      t ||= {};
      t.url = e;
    } else {
      t = e || {};
    }
    t = qn(this.defaults, t);
    let {
      transitional: n,
      paramsSerializer: r,
      headers: i
    } = t;
    if (n !== undefined) {
      Qr.assertOptions(n, {
        silentJSONParsing: W.transitional(W.boolean),
        forcedJSONParsing: W.transitional(W.boolean),
        clarifyTimeoutError: W.transitional(W.boolean),
        legacyInterceptorReqResOrdering: W.transitional(W.boolean),
        advertiseZstdAcceptEncoding: W.transitional(W.boolean),
        validateStatusUndefinedResolves: W.transitional(W.boolean),
        encodeBasicAuthUsername: W.transitional(W.boolean)
      }, false);
    }
    if (r != null) {
      if (z.isFunction(r)) {
        t.paramsSerializer = {
          serialize: r
        };
      } else {
        Qr.assertOptions(r, {
          encode: W.function,
          serialize: W.function
        }, true);
      }
    }
    if (t.allowAbsoluteUrls === undefined) {
      if (z.hasOwnProp(this.defaults, `allowAbsoluteUrls`) && this.defaults.allowAbsoluteUrls !== undefined) {
        t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
      } else {
        t.allowAbsoluteUrls = true;
      }
    }
    Qr.assertOptions(t, {
      baseUrl: W.spelling(`baseURL`),
      withXsrfToken: W.spelling(`withXSRFToken`)
    }, true);
    t.method = (z.getSafeProp(t, `method`) || z.getSafeProp(this.defaults, `method`) || `get`).toLowerCase();
    let a = z.getSafeProp(i, `common`);
    let o = z.getSafeProp(i, t.method);
    let s = i && z.merge($r(a) ? a : undefined, $r(o) ? o : undefined);
    if (i) {
      z.forEach(ln.concat(`common`), e => {
        if ($r(z.getSafeProp(i, e))) {
          delete i[e];
        }
      });
    }
    t.headers = B.concat(s, i);
    let c = [];
    let l = true;
    this.interceptors.request.forEach(function (e) {
      if (typeof e.runWhen == `function` && e.runWhen(t) === false) {
        return;
      }
      l &&= e.synchronous;
      let n = t.transitional || Kt;
      if (n && n.legacyInterceptorReqResOrdering) {
        c.unshift(e.fulfilled, e.rejected);
      } else {
        c.push(e.fulfilled, e.rejected);
      }
    });
    let u = [];
    this.interceptors.response.forEach(function (e) {
      u.push(e.fulfilled, e.rejected);
    });
    let d;
    let f = 0;
    let p;
    if (!l) {
      let e = [Jr.bind(this), undefined];
      e.unshift(...c);
      e.push(...u);
      p = e.length;
      d = Promise.resolve(t);
      while (f < p) {
        d = d.then(e[f++], e[f++]);
      }
      return d;
    }
    p = c.length;
    let m = t;
    while (f < p) {
      let e = c[f++];
      let t = c[f++];
      try {
        m = e ? e(m) : m;
      } catch (e) {
        if (!t) {
          d = Promise.reject(e);
          break;
        }
        try {
          let n = t.call(this, e);
          if (z.isThenable(n)) {
            d = Promise.resolve(n).then(() => Jr.call(this, m));
          }
        } catch (e) {
          d = Promise.reject(e);
        }
        break;
      }
    }
    if (!d) {
      try {
        d = Jr.call(this, m);
      } catch (e) {
        d = Promise.reject(e);
      }
    }
    f = 0;
    p = u.length;
    while (f < p) {
      d = d.then(u[f++], u[f++]);
    }
    return d;
  }
  getUri(e) {
    e = qn(this.defaults, e);
    Wr(e, () => Ur.getAdapter(e.adapter || fn.adapter, e));
    return zt(Pn(e.baseURL, e.url, e.allowAbsoluteUrls, e), e.params, e.paramsSerializer);
  }
};
z.forEach([`delete`, `get`, `head`, `options`], function (e) {
  ei.prototype[e] = async function (t, n) {
    return this.request(qn(n || {}, {
      method: e,
      url: t,
      data: n && z.hasOwnProp(n, `data`) ? n.data : undefined
    }));
  };
});
z.forEach([`post`, `put`, `patch`, `query`], function (e) {
  function t(t) {
    return async function (n, r, i) {
      return this.request(qn(i || {}, {
        method: e,
        headers: t ? {
          "Content-Type": `multipart/form-data`
        } : {},
        url: n,
        data: r
      }));
    };
  }
  ei.prototype[e] = t();
  if (e !== `query`) {
    ei.prototype[`${e}Form`] = t(true);
  }
});
var ti = class e {
  constructor(e) {
    if (typeof e != `function`) {
      throw TypeError(`executor must be a function.`);
    }
    let t;
    this.promise = new Promise(function (e) {
      t = e;
    });
    let n = this;
    this.promise.then(e => {
      if (!n._listeners) {
        return;
      }
      let t = n._listeners.length;
      while (t-- > 0) {
        n._listeners[t](e);
      }
      n._listeners = null;
    });
    this.promise.then = e => {
      let t;
      let r = new Promise(e => {
        n.subscribe(e);
        t = e;
      }).then(e);
      r.cancel = function () {
        n.unsubscribe(t);
      };
      return r;
    };
    e(function (e, r, i) {
      if (!n.reason) {
        n.reason = new hn(e, r, i);
        t(n.reason);
      }
    });
  }
  throwIfRequested() {
    if (this.reason) {
      throw this.reason;
    }
  }
  subscribe(e) {
    if (this.reason) {
      e(this.reason);
    } else if (this._listeners) {
      this._listeners.push(e);
    } else {
      this._listeners = [e];
    }
  }
  unsubscribe(e) {
    if (!this._listeners) {
      return;
    }
    let t = this._listeners.indexOf(e);
    if (t !== -1) {
      this._listeners.splice(t, 1);
    }
  }
  toAbortSignal() {
    let e = new AbortController();
    let t = t => {
      e.abort(t);
    };
    this.subscribe(t);
    e.signal.unsubscribe = () => this.unsubscribe(t);
    return e.signal;
  }
  static source() {
    let t;
    return {
      token: new e(function (e) {
        t = e;
      }),
      cancel: t
    };
  }
};
function ni(e) {
  return function (t) {
    return e.apply(null, t);
  };
}
function ri(e) {
  return z.isObject(e) && e.isAxiosError === true;
}
var ii = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  ContentTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  UnprocessableContent: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerReturnsAnUnknownError: 520,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(ii).forEach(([e, t]) => {
  if (ii[t] === undefined) {
    ii[t] = e;
  }
});
function ai(e) {
  let t = new ei(e);
  let n = h(ei.prototype.request, t);
  z.extend(n, ei.prototype, t, {
    allOwnKeys: true
  });
  z.extend(n, t, null, {
    allOwnKeys: true
  });
  n.create = function (t) {
    return ai(qn(e, t));
  };
  return n;
}
var G = ai(fn);
G.Axios = ei;
G.CanceledError = hn;
G.CancelToken = ti;
G.isCancel = mn;
G.VERSION = Sr;
G.toFormData = Pt;
G.AxiosError = V;
G.Cancel = G.CanceledError;
G.all = function (e) {
  return Promise.all(e);
};
G.spread = ni;
G.isAxiosError = ri;
G.mergeConfig = qn;
G.AxiosHeaders = B;
G.formToJSON = e => cn(z.isHTMLForm(e) ? new FormData(e) : e);
G.getAdapter = Ur.getAdapter;
G.HttpStatusCode = ii;
G.default = G;
var oi = typeof window > `u`;
var si = !oi && window.self !== window.top;
var ci = !oi && typeof document > `u`;
var li = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
var K = [];
for (let e = 0; e < 256; ++e) {
  K.push((e + 256).toString(16).slice(1));
}
function ui(e, t = 0) {
  return `${K[e[t + 0]] + K[e[t + 1]] + K[e[t + 2]] + K[e[t + 3]]}-${K[e[t + 4]]}${K[e[t + 5]]}-${K[e[t + 6]]}${K[e[t + 7]]}-${K[e[t + 8]]}${K[e[t + 9]]}-${K[e[t + 10]]}${K[e[t + 11]]}${K[e[t + 12]]}${K[e[t + 13]]}${K[e[t + 14]]}${K[e[t + 15]]}`.toLowerCase();
}
var di;
var fi = new Uint8Array(16);
function pi() {
  if (!di) {
    if (typeof crypto > `u` || !crypto.getRandomValues) {
      throw Error(`crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported`);
    }
    di = crypto.getRandomValues.bind(crypto);
  }
  return di(fi);
}
var mi = {
  randomUUID: typeof crypto < `u` && crypto.randomUUID && crypto.randomUUID.bind(crypto)
};
function hi(e, t, n) {
  e ||= {};
  let r = e.random ?? e.rng?.() ?? pi();
  if (r.length < 16) {
    throw Error(`Random bytes length must be >= 16`);
  }
  r[6] = r[6] & 15 | 64;
  r[8] = r[8] & 63 | 128;
  if (t) {
    n ||= 0;
    if (n < 0 || n + 16 > t.length) {
      throw RangeError(`UUID byte range ${n}:${n + 15} is out of buffer bounds`);
    }
    for (let e = 0; e < 16; ++e) {
      t[n + e] = r[e];
    }
    return t;
  }
  return ui(r);
}
function gi(e, t, n) {
  if (mi.randomUUID && !t && !e) {
    return mi.randomUUID();
  } else {
    return hi(e, t, n);
  }
}
var _i = typeof window < `u` ? window : {
  base44SharedInstances: {}
};
function vi(e, t) {
  _i.base44SharedInstances ||= {};
  _i.base44SharedInstances[e] ||= {
    instance: t()
  };
  return _i.base44SharedInstances[e].instance;
}
var yi = `__user_heartbeat_event__`;
var bi = `__initialization_event__`;
var xi = `__session_duration_event__`;
var Si = `analytics-enable`;
var Ci = `base44_analytics_session_id`;
var wi = `base44_analytics_denied`;
function Ti() {
  try {
    return localStorage.getItem(wi) === `1`;
  } catch {
    return false;
  }
}
function Ei(e) {
  try {
    if (e) {
      localStorage.setItem(wi, `1`);
    } else {
      localStorage.removeItem(wi);
    }
  } catch {}
}
function Di(e) {
  if (e === `consent`) {
    return false;
  } else {
    return e !== `on` || !Ti();
  }
}
function Oi() {
  if (typeof document > `u`) {
    return null;
  }
  try {
    let e = document.querySelector(`meta[name="base44-analytics"]`)?.getAttribute(`content`);
    if (e === `off` || e === `consent` || e === `on`) {
      return e;
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
var ki = {
  enabled: true,
  maxQueueSize: 1000,
  throttleTime: 1000,
  batchSize: 30,
  heartBeatInterval: 60000
};
var q = vi(`analytics`, () => ({
  requestsQueue: [],
  isProcessing: false,
  isHeartBeatProcessing: false,
  wasInitializationTracked: false,
  sessionContext: null,
  sessionStartTime: null,
  fallbackSessionId: null,
  config: {
    ...ki,
    ...Yi()
  }
}));
var Ai = vi(`analytics-consent`, () => {
  let e = Oi();
  return {
    analyticsMode: e,
    consentGranted: Di(e),
    isWatchingConsent: false,
    listeners: []
  };
});
function ji() {
  let {
    analyticsMode: e,
    consentGranted: t
  } = Ai;
  return e !== `off` && t;
}
function Mi(e) {
  Ei(!e);
  if (Ai.consentGranted !== e) {
    Ai.consentGranted = e;
    if (!e) {
      try {
        let e = localStorage.getItem(Ci);
        if (e) {
          q.fallbackSessionId ??= e;
        }
        localStorage.removeItem(Ci);
      } catch {}
    }
    for (let t of [...Ai.listeners]) {
      t(e);
    }
  }
}
function Ni() {
  let e = Ai;
  if (!e.isWatchingConsent && !(e.isWatchingConsent = true, e.analyticsMode !== `consent` && e.analyticsMode !== `on`)) {
    (typeof window < `u` ? window.__b44Consent : undefined)?.on(`analytics_storage`, () => Mi(true), () => Mi(false));
  }
}
function Pi(e) {
  Ai.listeners.push(e);
  return () => {
    let t = Ai.listeners;
    let n = t.indexOf(e);
    if (n >= 0) {
      t.splice(n, 1);
    }
  };
}
var Fi = ({
  axiosClient: e,
  serverUrl: t,
  appId: n,
  userAuthModule: r,
  enabled: i
}) => {
  let {
    maxQueueSize: a,
    throttleTime: o,
    batchSize: s
  } = q.config;
  Ni();
  if (!i || !q.config?.enabled || ci || Ai.analyticsMode === `off`) {
    return {
      track: () => {},
      cleanup: () => {}
    };
  }
  let c;
  let l = `${t}/api/apps/${n}/analytics/track/batch`;
  let u = async t => {
    await e.request({
      method: `POST`,
      url: `/apps/${n}/analytics/track/batch`,
      data: {
        events: t
      }
    });
  };
  let d = e => {
    try {
      let t = JSON.stringify({
        events: e
      });
      let n = new Blob([t], {
        type: `application/json`
      });
      return typeof navigator > `u` || t.length > 60000 || !navigator.sendBeacon(l, n);
    } catch {
      return false;
    }
  };
  let f = async (e, t = {}) => {
    if (e.length === 0 || !ji()) {
      return;
    }
    let n = await Ji(r);
    let i = e.map(Gi(n));
    try {
      if (!t.isBeacon || !d(i)) {
        await u(i);
      }
    } catch {}
  };
  let p = () => {
    Li(f, {
      throttleTime: o,
      batchSize: s
    });
  };
  let m = e => {
    if (!ji() || q.requestsQueue.length >= a) {
      return;
    }
    let t = Wi();
    q.requestsQueue.push({
      ...e,
      ...t
    });
    p();
  };
  let h = () => {
    Li(f, {
      throttleTime: o,
      batchSize: s
    });
    c = Ri(m);
    Hi();
  };
  let g = () => {
    Ii();
    c?.();
    Ui(m);
    let e = q.requestsQueue.splice(0);
    f(e, {
      isBeacon: true
    });
  };
  let _ = () => {
    if (typeof window < `u`) {
      if (document.visibilityState === `hidden`) {
        g();
      } else if (document.visibilityState === `visible`) {
        h();
      }
    }
  };
  let v = false;
  let y = () => {
    if (!v) {
      v = true;
      p();
      c = Ri(m);
      zi(m);
      if (typeof window < `u`) {
        window.addEventListener(`visibilitychange`, _);
      }
    }
  };
  let b = () => {
    v = false;
    Ii();
    c?.();
    if (typeof window < `u`) {
      window.removeEventListener(`visibilitychange`, _);
    }
  };
  let x = Pi(e => {
    if (e) {
      y();
    } else {
      b();
      q.requestsQueue.splice(0);
    }
  });
  if (ji()) {
    y();
  }
  return {
    track: m,
    cleanup: () => {
      x();
      b();
    }
  };
};
function Ii() {
  q.isProcessing = false;
}
async function Li(e, t) {
  if (q.isProcessing) {
    return;
  }
  q.isProcessing = true;
  let {
    throttleTime: n = 1000,
    batchSize: r = 30
  } = t ?? {};
  while (q.isProcessing && q.requestsQueue.length > 0) {
    let t = q.requestsQueue.splice(0, r);
    if (t.length) {
      await e(t);
    }
    await new Promise(e => setTimeout(e, n));
  }
  q.isProcessing = false;
}
function Ri(e) {
  if (typeof window > `u` || q.isHeartBeatProcessing || (q.config.heartBeatInterval ?? 0) < 10) {
    return () => {};
  }
  q.isHeartBeatProcessing = true;
  let t = setInterval(() => {
    e({
      eventName: yi
    });
  }, q.config.heartBeatInterval);
  return () => {
    clearInterval(t);
    q.isHeartBeatProcessing = false;
  };
}
function zi(e) {
  if (!(typeof window > `u`) && !q.wasInitializationTracked) {
    q.wasInitializationTracked = true;
    e({
      eventName: bi,
      properties: {
        referrer: document == null ? undefined : document.referrer,
        ...Vi()
      }
    });
  }
}
var Bi = [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`, `gclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`];
function Vi() {
  try {
    let e = new URLSearchParams(window.location.search);
    let t = {};
    for (let n of Bi) {
      let r = e.get(n);
      if (r) {
        t[n] = r.slice(0, 500);
      }
    }
    return t;
  } catch {
    return {};
  }
}
function Hi() {
  if (typeof window < `u` && q.sessionStartTime === null) {
    q.sessionStartTime = new Date().toISOString();
  }
}
function Ui(e) {
  if (typeof window > `u` || q.sessionStartTime === null) {
    return;
  }
  let t = new Date().getTime() - new Date(q.sessionStartTime).getTime();
  q.sessionStartTime = null;
  e({
    eventName: xi,
    properties: {
      sessionDuration: t
    }
  });
}
function Wi() {
  return {
    timestamp: new Date().toISOString(),
    pageUrl: typeof window < `u` ? window.location?.pathname ?? null : null
  };
}
function Gi(e) {
  return t => ({
    event_name: t.eventName,
    properties: t.properties,
    timestamp: t.timestamp,
    page_url: t.pageUrl,
    ...e
  });
}
var Ki = null;
function qi() {
  q.sessionContext = null;
  Ki = null;
}
async function Ji(e) {
  if (!q.sessionContext) {
    if (!e.hasToken()) {
      return {
        user_id: null,
        session_id: Zi()
      };
    }
    if (!Ki) {
      let t = Zi();
      Ki = e.me().then(e => ({
        user_id: e.id,
        session_id: t
      })).catch(() => ({
        user_id: null,
        session_id: t
      }));
    }
    let t = Ki;
    let n = await t;
    if (Ki === t) {
      q.sessionContext = n;
    }
    return n;
  }
  return q.sessionContext;
}
function Yi() {
  if (typeof window > `u` || !window.location) {
    return;
  }
  let e = new URLSearchParams(window.location.search).get(Si);
  if (e == null || !e.length) {
    return;
  }
  let t = new URLSearchParams(window.location.search);
  t.delete(Si);
  let n = window.location.pathname + (t.toString() ? `?${t.toString()}` : ``);
  window.history.replaceState({}, ``, n);
  return {
    enabled: e === `true`
  };
}
function Xi() {
  return q.fallbackSessionId ??= li();
}
function Zi() {
  if (typeof window > `u` || !ji()) {
    return Xi();
  }
  try {
    let e = localStorage.getItem(Ci);
    if (!e) {
      let e = q.fallbackSessionId ?? li();
      localStorage.setItem(Ci, e);
      return e;
    }
    return e;
  } catch {
    return Xi();
  }
}
var Qi = {
  "X-Base44-Client": `javascript-sdk/0.8.75`
};
var $i = class extends Error {
  constructor(e, t, n, r, i) {
    super(e);
    this.name = `Base44Error`;
    this.status = t;
    this.code = n;
    this.data = r;
    Object.defineProperty(this, "originalError", {
      value: i,
      writable: true,
      configurable: true,
      enumerable: false
    });
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      code: this.code,
      data: this.data
    };
  }
};
var ea = [`authorization`, `base44-service-authorization`, `on-behalf-of`];
var ta = `[REDACTED]`;
function na(e) {
  for (let t of [e?.config?.headers, e?.response?.config?.headers]) {
    if (t && typeof t == `object`) {
      for (let e of Object.keys(t)) {
        if (ea.includes(e.toLowerCase())) {
          t[e] = ta;
        }
      }
    }
  }
  for (let t of [e, e?.response]) {
    if (t && typeof t == `object` && `request` in t) {
      Object.defineProperty(t, "request", {
        value: t.request,
        writable: true,
        configurable: true,
        enumerable: false
      });
    }
  }
}
function ra({
  baseURL: e,
  headers: t = {},
  token: n,
  interceptResponses: r = true,
  onError: i
}) {
  let a = G.create({
    baseURL: e,
    headers: {
      "Content-Type": `application/json`,
      Accept: `application/json`,
      ...t,
      ...Qi
    }
  });
  if (n) {
    a.defaults.headers.common.Authorization = `Bearer ${n}`;
  }
  a.interceptors.request.use(t => {
    if (typeof window < `u`) {
      if (window.location) {
        t.headers.set(`X-Origin-URL`, window.location.href);
      }
      if (!t.headers.get(`Authorization`)) {
        t.headers.set(`X-Base44-Anonymous-Id`, Zi());
      }
    }
    let n = gi();
    t.requestId = n;
    if (si) {
      try {
        window.parent.postMessage({
          type: `api-request-start`,
          requestId: n,
          data: {
            url: e + t.url,
            method: t.method,
            body: t.data instanceof FormData ? `[FormData object]` : t.data
          }
        }, `*`);
      } catch {}
    }
    return t;
  });
  a.interceptors.response.use(undefined, e => {
    na(e);
    return Promise.reject(e);
  });
  if (r) {
    a.interceptors.response.use(e => {
      let t = e.config?.requestId;
      try {
        if (si && t) {
          window.parent.postMessage({
            type: `api-request-end`,
            requestId: t,
            data: {
              statusCode: e.status,
              response: e.data
            }
          }, `*`);
        }
      } catch {}
      return e.data;
    }, e => {
      var t;
      let n = e.response?.data;
      let r = new $i(n?.error?.message || n?.message || n?.detail || e.message, e.response?.status, n?.error?.code ?? n?.code ?? (t = e.response?.headers)?.get?.call(t, `x-base44-connector-error`) ?? e.response?.headers?.[`x-base44-connector-error`], n, e);
      i?.(r);
      return Promise.reject(r);
    });
  }
  return a;
}
function ia(e) {
  let {
    axios: t,
    appId: n,
    getSocket: r
  } = e;
  return new Proxy({}, {
    get(e, i) {
      if (typeof i == `string` && i !== `then` && !i.startsWith(`_`)) {
        return ca(t, n, i, r);
      }
    }
  });
}
function aa(e) {
  try {
    let t = JSON.parse(e);
    return {
      type: t.type,
      data: t.data,
      id: t.id || t.data?.id,
      timestamp: t.timestamp || new Date().toISOString()
    };
  } catch (e) {
    console.warn(`[Base44 SDK] Failed to parse realtime message:`, e);
    return null;
  }
}
var oa = 100;
function sa(e) {
  return typeof e == `object` && !!e;
}
function ca(e, t, n, r) {
  let i = `/apps/${t}/entities/${n}`;
  let a = e => Array.isArray(e) ? e.join(`,`) : e;
  let o = (t, n, r, o, s) => {
    let c = {};
    if (s) {
      c.q = JSON.stringify(s);
    }
    if (t) {
      c.sort = t;
    }
    if (n) {
      c.limit = n;
    }
    if (r) {
      c.skip = r;
    }
    if (o) {
      c.fields = a(o);
    }
    return e.get(i, {
      params: c
    });
  };
  let s = (t, n) => {
    let r = {};
    if (n) {
      r.q = JSON.stringify(n);
    }
    r.limit = t.limit || oa;
    if (t.cursor) {
      r.cursor = t.cursor;
    }
    if (`distinct` in t) {
      r.distinct = t.distinct;
    } else {
      if (t.sort) {
        r.sort = t.sort;
      }
      if (t.fields) {
        r.fields = a(t.fields);
      }
    }
    return e.get(`${i}/v2/list`, {
      params: r
    });
  };
  return {
    async list(...e) {
      let [t, n, r, i] = e;
      if (sa(t)) {
        return s(t);
      } else {
        return o(t, n, r, i);
      }
    },
    async filter(e, ...t) {
      let [n, r, i, a] = t;
      if (sa(n)) {
        return s(n, e);
      } else {
        return o(n, r, i, a, e);
      }
    },
    async get(t) {
      return e.get(`${i}/${t}`);
    },
    async create(t) {
      return e.post(i, t);
    },
    async update(t, n) {
      return e.put(`${i}/${t}`, n);
    },
    async delete(t) {
      return e.delete(`${i}/${t}`);
    },
    async deleteMany(t) {
      return e.delete(i, {
        data: t
      });
    },
    async bulkCreate(t) {
      return e.post(`${i}/bulk`, t);
    },
    async updateMany(t, n) {
      return e.patch(`${i}/update-many`, {
        query: t,
        data: n
      });
    },
    async count(t) {
      let n = {};
      if (t) {
        n.q = JSON.stringify(t);
      }
      return (await e.get(`${i}/count`, {
        params: n
      })).count;
    },
    async aggregate(t) {
      return e.post(`${i}/aggregate`, t);
    },
    async upsert(t, n) {
      return e.post(`${i}/upsert`, {
        records: t,
        key: n.key
      });
    },
    async bulkUpdate(t) {
      return e.put(`${i}/bulk`, t);
    },
    async importEntities(t) {
      let n = new FormData();
      n.append(`file`, t, t.name);
      return e.post(`${i}/import`, n, {
        headers: {
          "Content-Type": `multipart/form-data`
        }
      });
    },
    subscribe(e) {
      let i = `entities:${t}:${n}`;
      return r().subscribeToRoom(i, {
        update_model: t => {
          let r = aa(t.data);
          if (r) {
            if (r.type !== `delete` && r.data?._oversize) {
              console.error(`[Base44 SDK] Realtime broadcast for ${n}#${r.id} was oversize and got slimmed for transport. Fields >10 KB are empty and the rest of the record may be a stub. Call \`entities.${n}.get("${r.id}")\` to fetch the full record.`);
            }
            try {
              e(r);
            } catch (e) {
              console.error(`[Base44 SDK] Subscription callback error:`, e);
            }
          }
        }
      });
    }
  };
}
function la(e, t) {
  return {
    async call(n, r, i) {
      if (!n?.trim()) {
        throw Error(`Integration slug is required and cannot be empty`);
      }
      if (!r?.trim()) {
        throw Error(`Operation ID is required and cannot be empty`);
      }
      let {
        pathParams: a,
        queryParams: o,
        ...s
      } = i ?? {};
      let c = {
        ...s,
        ...(a && {
          path_params: a
        }),
        ...(o && {
          query_params: o
        })
      };
      return await e.post(`/apps/${t}/integrations/custom/${n}/${r}`, c);
    }
  };
}
function ua(e, t) {
  let n = la(e, t);
  return new Proxy({}, {
    get(r, i) {
      if (typeof i == `string` && i !== `then` && !i.startsWith(`_`)) {
        if (i === `custom`) {
          return n;
        } else {
          return new Proxy({}, {
            get(n, r) {
              if (typeof r == `string` && r !== `then` && !r.startsWith(`_`)) {
                return async n => {
                  if (typeof n == `string`) {
                    throw Error(`Integration ${r} must receive an object with named parameters, received: ${n}`);
                  }
                  let a;
                  let o;
                  if (n instanceof FormData || n && Object.values(n).some(e => e instanceof File)) {
                    a = new FormData();
                    Object.keys(n).forEach(e => {
                      if (n[e] instanceof File) {
                        a.append(e, n[e], n[e].name);
                      } else if (typeof n[e] == `object` && n[e] !== null) {
                        a.append(e, JSON.stringify(n[e]));
                      } else {
                        a.append(e, n[e]);
                      }
                    });
                    o = `multipart/form-data`;
                  } else {
                    a = n;
                    o = `application/json`;
                  }
                  if (i === `Core`) {
                    return e.post(`/apps/${t}/integration-endpoints/Core/${r}`, a || n, {
                      headers: {
                        "Content-Type": o
                      }
                    });
                  } else {
                    return e.post(`/apps/${t}/integration-endpoints/installable/${i}/integration-endpoints/${r}`, a || n, {
                      headers: {
                        "Content-Type": o
                      }
                    });
                  }
                };
              }
            }
          });
        }
      }
    }
  });
}
function da() {
  if (typeof window > `u`) {
    return null;
  }
  try {
    return window.localStorage ?? null;
  } catch {
    return null;
  }
}
function J(e = {}) {
  let {
    storageKey: t = `base44_access_token`,
    paramName: n = `access_token`,
    saveToStorage: r = true,
    removeFromUrl: i = true
  } = e;
  let a = null;
  if (typeof window < `u` && window.location) {
    try {
      let e = new URLSearchParams(window.location.search);
      a = e.get(n);
      if (a) {
        if (r) {
          fa(a, {
            storageKey: t
          });
        }
        if (i) {
          e.delete(n);
          let t = `${window.location.pathname}${e.toString() ? `?${e.toString()}` : ``}${window.location.hash}`;
          window.history.replaceState({}, document.title, t);
        }
        return a;
      }
    } catch (e) {
      console.error(`Error retrieving token from URL:`, e);
    }
  }
  let o = da();
  if (!o) {
    return null;
  }
  try {
    return o.getItem(t) ?? null;
  } catch {
    return null;
  }
}
function fa(e, t) {
  let {
    storageKey: n = `base44_access_token`
  } = t;
  if (!e) {
    return false;
  }
  let r = da();
  if (!r) {
    return false;
  }
  try {
    r.setItem(n, e);
    r.setItem(`token`, e);
    return true;
  } catch (e) {
    console.error(`Error saving token to local storage:`, e);
    return false;
  }
}
function pa(e) {
  let {
    storageKey: t = `base44_access_token`
  } = e;
  let n = da();
  if (!n) {
    return false;
  }
  try {
    n.removeItem(t);
    return true;
  } catch (e) {
    console.error(`Error removing token from local storage:`, e);
    return false;
  }
}
function ma() {
  if (typeof window > `u`) {
    return false;
  } else {
    return window !== window.parent;
  }
}
function ha(e, t, n) {
  let r = Math.round(window.screenX + (window.outerWidth - 500) / 2);
  let i = Math.round(window.screenY + (window.outerHeight - 600) / 2);
  let a = window.open(e, `base44_auth`, `width=500,height=600,left=${r},top=${i},resizable=yes,scrollbars=yes`);
  if (!a) {
    return;
  }
  let o = () => {
    window.removeEventListener(`message`, s);
    clearInterval(c);
    if (!a.closed) {
      a.close();
    }
  };
  let s = e => {
    if (e.origin !== n || e.source !== a || !e.data?.access_token) {
      return;
    }
    o();
    let r = new URL(t);
    let {
      access_token: i,
      is_new_user: s
    } = e.data;
    r.searchParams.set(`access_token`, i);
    if (s != null) {
      r.searchParams.set(`is_new_user`, String(s));
    }
    window.location.href = r.toString();
  };
  let c = setInterval(() => {
    if (a.closed) {
      o();
    }
  }, 500);
  window.addEventListener(`message`, s);
}
function ga() {
  pa({});
  pa({
    storageKey: `token`
  });
}
var _a = e => e === `Bearer ${J({
  saveToStorage: false,
  removeFromUrl: false
})}`;
function va(e, t) {
  if (e.status === 401 && _a(t)) {
    ga();
  }
}
function ya(e, t, n, r) {
  let i = null;
  let a = () => {
    i = null;
  };
  let o = !!r.token;
  return {
    hasToken() {
      return o;
    },
    async me() {
      let t = e.defaults.headers.common.Authorization;
      let r = i ?? e.get(`/apps/${n}/entities/User/me`).catch(e => {
        va(e, t);
        throw e;
      }).finally(() => {
        if (i === r) {
          i = null;
        }
      });
      i = r;
      return r;
    },
    async updateMe(t) {
      return e.put(`/apps/${n}/entities/User/me`, t);
    },
    redirectToLogin(e) {
      if (typeof window > `u`) {
        throw Error(`Login method can only be used in a browser environment`);
      }
      let t = e ? new URL(e, window.location.origin).toString() : window.location.href;
      let n = `${r.appBaseUrl}/login?from_url=${encodeURIComponent(t)}`;
      window.location.href = n;
    },
    loginWithProvider(e, t = `/`) {
      let i = new URL(t, window.location.origin).toString();
      let a = `app_id=${n}&from_url=${encodeURIComponent(i)}`;
      let o;
      o = e === `sso` ? `/apps/${n}/auth/sso/login` : `/apps/auth${e === `google` ? `` : `/${e}`}/login`;
      let s = `${r.appBaseUrl}/api${o}?${a}`;
      if (ma()) {
        return ha(`${s}&popup_origin=${encodeURIComponent(window.location.origin)}`, i, window.location.origin);
      }
      window.location.href = s;
    },
    logout(t) {
      delete e.defaults.headers.common.Authorization;
      a();
      qi();
      o = false;
      if (typeof window < `u`) {
        ga();
        let e = t || window.location.href;
        let n = `${r.appBaseUrl}/api/apps/auth/logout?from_url=${encodeURIComponent(e)}`;
        window.location.href = n;
      }
    },
    setToken(n, r = true) {
      if (n) {
        a();
        qi();
        o = true;
        e.defaults.headers.common.Authorization = `Bearer ${n}`;
        t.defaults.headers.common.Authorization = `Bearer ${n}`;
        if (r) {
          fa(n, {});
        }
      }
    },
    async loginViaEmailPassword(t, r, i) {
      try {
        let {
          access_token: a,
          user: o
        } = await e.post(`/apps/${n}/auth/login`, {
          email: t,
          password: r,
          ...(i && {
            turnstile_token: i
          })
        });
        if (a) {
          this.setToken(a);
        }
        return {
          access_token: a,
          user: o
        };
      } catch (e) {
        if (e.response?.status === 401) {
          await this.logout();
        }
        throw e;
      }
    },
    async isAuthenticated() {
      try {
        await this.me();
        return true;
      } catch {
        return false;
      }
    },
    inviteUser(t, r) {
      return e.post(`/apps/${n}/users/invite-user`, {
        user_email: t,
        role: r
      });
    },
    register(t) {
      return e.post(`/apps/${n}/auth/register`, t);
    },
    verifyOtp({
      email: t,
      otpCode: r
    }) {
      return e.post(`/apps/${n}/auth/verify-otp`, {
        email: t,
        otp_code: r
      });
    },
    resendOtp(t) {
      return e.post(`/apps/${n}/auth/resend-otp`, {
        email: t
      });
    },
    resetPasswordRequest(t) {
      return e.post(`/apps/${n}/auth/reset-password-request`, {
        email: t
      });
    },
    resetPassword({
      resetToken: t,
      newPassword: r
    }) {
      return e.post(`/apps/${n}/auth/reset-password`, {
        reset_token: t,
        new_password: r
      });
    },
    changePassword({
      userId: t,
      currentPassword: r,
      newPassword: i
    }) {
      return e.post(`/apps/${n}/auth/change-password`, {
        user_id: t,
        current_password: r,
        new_password: i
      });
    }
  };
}
function ba(e, t) {
  return {
    async getAccessToken(n) {
      let r = `/apps/${t}/auth/sso/accesstoken/${n}`;
      return e.get(r);
    },
    async getIdToken(n) {
      let r = `/apps/${t}/auth/sso/idtoken/${n}`;
      return e.get(r);
    }
  };
}
function xa(e) {
  let t = async t => {
    if (!t || typeof t != `string`) {
      throw Error(`Session ID is required and must be a string`);
    }
    await e.delete(`/v1/browser-sessions/${encodeURIComponent(t)}`);
  };
  return {
    async getSession(n = {}) {
      let r = await e.post(`/v1/browser-sessions`, {
        capture_debug_artifacts: n.captureDebugArtifacts ?? true,
        ...(n.sessionTimeoutSeconds !== undefined && {
          session_timeout_seconds: n.sessionTimeoutSeconds
        })
      });
      return {
        sessionId: r.session_id,
        connectionUrl: r.connection_url,
        connectionScope: r.connection_scope,
        ...(r.connection_expires_at && {
          connectionExpiresAt: r.connection_expires_at
        }),
        ...(r.session_expires_at && {
          sessionExpiresAt: r.session_expires_at
        }),
        end: () => t(r.session_id)
      };
    },
    endSession: t
  };
}
function Sa(e, {
  functionsVersion: t
} = {}) {
  return {
    async create(n) {
      let r = await e.post(`/v1/voice-sessions`, {
        sdp: n.sdp,
        mcp_profile_id: n.mcpProfileId,
        voice_instructions: n.voiceInstructions,
        agent_instructions: n.agentInstructions,
        ...(n.voiceModel !== undefined && {
          voice_model: n.voiceModel
        }),
        ...(n.agentModel !== undefined && {
          agent_model: n.agentModel
        }),
        ...(n.voice !== undefined && {
          voice: n.voice
        }),
        ...(n.initialMessages !== undefined && {
          initial_messages: n.initialMessages
        }),
        ...(n.video !== undefined && {
          video: n.video
        })
      }, {
        headers: t ? {
          "Base44-Functions-Version": t
        } : undefined
      });
      return {
        sessionId: r.session_id,
        sdp: r.sdp,
        expiresAt: r.expires_at,
        environment: r.environment
      };
    },
    async end(t) {
      if (!t || typeof t != `string`) {
        throw Error(`Session ID is required and must be a string`);
      }
      await e.delete(`/v1/voice-sessions/${encodeURIComponent(t)}`);
    }
  };
}
function Ca(e, t = {}) {
  let {
    create: n,
    end: r
  } = Sa(e, t);
  return {
    createSession: n,
    endSession: r
  };
}
var wa = new Set([`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`]);
function Ta(e, t) {
  return {
    async getAccessToken(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Integration type is required and must be a string`);
      }
      return (await e.get(`/apps/${t}/external-auth/tokens/${encodeURIComponent(n)}`)).access_token;
    },
    async getConnection(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Integration type is required and must be a string`);
      }
      let r = await e.get(`/apps/${t}/external-auth/tokens/${encodeURIComponent(n)}`);
      return {
        accessToken: r.access_token,
        connectionConfig: r.connection_config ?? null
      };
    },
    async getWorkspaceConnection(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Connector ID is required and must be a string`);
      }
      let r = await e.get(`/apps/${t}/external-auth/tokens/connectors/${encodeURIComponent(n)}`);
      return {
        accessToken: r.access_token,
        connectionConfig: r.connection_config ?? null
      };
    },
    async getCurrentAppUserAccessToken(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Connector ID is required and must be a string`);
      }
      return (await e.get(`/apps/${t}/app-user-auth/connectors/${encodeURIComponent(n)}/token`)).access_token;
    },
    async getCurrentAppUserConnection(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Connector ID is required and must be a string`);
      }
      let r = await e.get(`/apps/${t}/app-user-auth/connectors/${encodeURIComponent(n)}/token`);
      return {
        accessToken: r.access_token,
        connectionConfig: r.connection_config ?? null
      };
    },
    async callApi(n, r) {
      Ea(n, `Integration type`);
      return Da(e, `/apps/${t}/connectors/${encodeURIComponent(n)}/call`, r);
    }
  };
}
function Ea(e, t) {
  if (!e || typeof e != `string`) {
    throw Error(`${t} is required and must be a string`);
  }
}
async function Da(e, t, n) {
  if (!n || typeof n != `object`) {
    throw Error(`Request is required and must be an object`);
  }
  Ea(n.path, `Request path`);
  let r = n.method ?? `GET`;
  if (!wa.has(r)) {
    throw Error(`Request method must be one of GET, POST, PUT, PATCH, DELETE, or HEAD`);
  }
  let i = await e.post(t, {
    method: r,
    ...(n.host == null ? {} : {
      host: n.host
    }),
    path: n.path,
    query: n.query ?? {},
    headers: n.headers ?? {},
    body: n.body ?? null
  });
  return {
    success: i.success,
    phase: i.phase,
    status: i.status_code ?? null,
    data: i.data,
    dataBase64: i.data_base64 ?? null,
    contentType: i.content_type ?? null,
    headers: i.headers ?? {},
    creditsCharged: i.credits_charged ?? 0
  };
}
function Oa(e, t) {
  return {
    async connectAppUser(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Connector ID is required and must be a string`);
      }
      return (await e.post(`/apps/${t}/app-user-auth/connectors/${encodeURIComponent(n)}/initiate`)).redirect_url;
    },
    async disconnectAppUser(n) {
      if (!n || typeof n != `string`) {
        throw Error(`Connector ID is required and must be a string`);
      }
      await e.delete(`/apps/${t}/app-user-auth/connectors/${encodeURIComponent(n)}`);
    }
  };
}
function ka({
  axios: e,
  serviceRoleAxios: t,
  appId: n,
  serverUrl: r,
  functionsVersion: i,
  platformHeaders: a
}) {
  let o = new Headers(a);
  let s = e => {
    let t = e.defaults.headers.common.Authorization;
    if (typeof t == `string` && t.startsWith(`Bearer `)) {
      return t;
    } else {
      return null;
    }
  };
  return async function (a, c = {}) {
    Aa(a);
    let {
      fetch: l = fetch,
      ...u
    } = c;
    let d = new Headers(c.headers);
    let f = (e, t) => {
      if (t && !d.has(e)) {
        d.set(e, t);
      }
    };
    f(`Authorization`, s(e));
    f(`Base44-Service-Authorization`, s(t));
    f(`Base44-App-Id`, n);
    f(`Base44-Api-Url`, r);
    f(`Base44-Functions-Version`, i);
    f(`Base44-State`, o.get(`Base44-State`));
    f(`X-Data-Env`, o.get(`X-Data-Env`));
    return l(a, {
      ...u,
      headers: d
    });
  };
}
function Aa(e) {
  if (typeof e != `string` || e === ``) {
    throw Error(`fetchWithAuth() requires a path, such as '/api/orders'.`);
  }
  let t = e.replace(/[\t\n\r]/g, ``).replace(/^[\x00-\x20]+/, ``);
  if (!t.startsWith(`/`) || t.startsWith(`//`) || t.startsWith(`/\\`)) {
    throw Error(`fetchWithAuth() only sends requests to your app's own origin, so your app's credentials never reach a third party. "${e}" is not a path on it — pass a relative path such as '/api/orders'. Use base44.functions.fetch() to call a Base44 backend function, or plain fetch() for another origin.`);
  }
}
function ja() {
  try {
    return `d319567f53dd384c0029fb3211cc0de0caf3927b`;
  } catch {
    return;
  }
}
var Ma = `X-Base44-Build`;
var Na = /^[a-f0-9]{40}$/;
function Pa() {
  if (oi || ci) {
    return {};
  }
  let e = ja();
  if (typeof e == `string` && Na.test(e)) {
    return {
      [Ma]: e
    };
  } else {
    return {};
  }
}
function Fa(e, t, n) {
  let r = (e, t) => e ? `${String(e).replace(/\/$/, ``)}${t}` : t;
  let i = e => {
    let t = new Headers();
    if (n?.getAuthHeaders) {
      let e = n.getAuthHeaders();
      Object.entries(e).forEach(([e, n]) => {
        if (n != null) {
          t.set(e, String(n));
        }
      });
    }
    if (e) {
      new Headers(e).forEach((e, n) => {
        t.set(n, e);
      });
    }
    return t;
  };
  return {
    async invoke(n, r) {
      if (typeof r == `string`) {
        throw Error(`Function ${n} must receive an object with named parameters, received: ${r}`);
      }
      let i;
      let a;
      if (r instanceof FormData || r && Object.values(r).some(e => e instanceof File)) {
        i = new FormData();
        Object.keys(r).forEach(e => {
          if (r[e] instanceof File) {
            i.append(e, r[e], r[e].name);
          } else if (typeof r[e] == `object` && r[e] !== null) {
            i.append(e, JSON.stringify(r[e]));
          } else {
            i.append(e, r[e]);
          }
        });
        a = `multipart/form-data`;
      } else {
        i = r;
        a = `application/json`;
      }
      return e.post(`/apps/${t}/functions/${n}`, i || r, {
        headers: {
          "Content-Type": a
        }
      });
    },
    async fetch(e, t = {}) {
      let a = `/functions${e.startsWith(`/`) ? e : `/${e}`}`;
      let o = i(t.headers);
      let s = {
        ...t,
        headers: o
      };
      return await fetch(r(n?.baseURL, a), s);
    }
  };
}
function Ia({
  axios: e,
  getSocket: t,
  appId: n,
  serverUrl: r,
  token: i
}) {
  let a = `/apps/${n}/agents`;
  let o = {};
  let s = () => e.get(`${a}/conversations`);
  let c = t => e.get(`${a}/conversations/${t}`);
  let l = t => e.get(`${a}/conversations`, {
    params: t
  });
  let u = t => e.post(`${a}/conversations`, t);
  let d = async (t, n) => e.post(`${a}/conversations/v2/${t.id}/messages`, n);
  let f = (e, n) => {
    let r = `/agent-conversations/${e}`;
    let i = t();
    let a = c(e).then(t => {
      o[e] = t;
      return t;
    });
    return i.subscribeToRoom(r, {
      connect: () => {},
      update_model: async ({
        data: t
      }) => {
        let r = JSON.parse(t);
        if (r._message) {
          await a;
          let t = r._message;
          let i = o[e];
          if (i) {
            let r = i.messages || [];
            let a = r.findIndex(e => e.id === t.id);
            let s = a === -1 ? [...r, t] : r.map((e, n) => n === a ? t : e);
            o[e] = {
              ...i,
              messages: s
            };
            n?.(o[e]);
          }
        }
      }
    });
  };
  let p = e => {
    let t = `${r}/api/apps/${n}/agents/${encodeURIComponent(e)}/whatsapp`;
    let a = i ?? J();
    if (a) {
      return `${t}?token=${a}`;
    } else {
      return t;
    }
  };
  let m = e => {
    let t = `${r}/api/apps/${n}/agents/${encodeURIComponent(e)}/telegram`;
    let a = i ?? J();
    if (a) {
      return `${t}?token=${a}`;
    } else {
      return t;
    }
  };
  let h = (e, t) => `${a}/conversations/${encodeURIComponent(e)}/${t}`;
  let g = t => (n, {
    content: r,
    idempotencyKey: i
  }) => e.post(h(n, t), {
    content: r
  }, i ? {
    headers: {
      "Idempotency-Key": i
    }
  } : undefined);
  return {
    getConversations: s,
    getConversation: c,
    listConversations: l,
    createConversation: u,
    addMessage: d,
    subscribeToConversation: f,
    getWhatsAppConnectURL: p,
    getTelegramConnectURL: m,
    sendAgentMessage: g(`agent-messages`),
    sendSystemMessage: g(`system-messages`)
  };
}
var La = {
  openai: `openai`,
  typesafe: `typesafe`
};
function Ra({
  serverUrl: e,
  token: t,
  appId: n,
  headers: r = {}
}) {
  return {
    connection: ({
      provider: i = `openai`
    } = {}) => {
      if (!Object.prototype.hasOwnProperty.call(La, i)) {
        throw Error(`Unsupported AI Gateway provider: ${i}`);
      }
      return {
        baseURL: `${e}/api/apps/${n}/ai/${La[i]}/v1`,
        token: t ?? J() ?? ``,
        headers: {
          ...r
        }
      };
    }
  };
}
function za(e, t) {
  let n = `/app-logs/${t}`;
  return {
    async logUserInApp(t) {
      if (ji()) {
        await e.post(`${n}/log-user-in-app/${t}`);
      }
    },
    async fetchLogs(t = {}) {
      return await e.get(n, {
        params: t
      });
    },
    async getStats(t = {}) {
      return await e.get(`${n}/stats`, {
        params: t
      });
    }
  };
}
function Ba(e, t) {
  return {
    async getPublicSettings() {
      return e.get(`/apps/public/prod/public-settings/by-id/${t}`);
    }
  };
}
function Va(e, t) {
  let n = {
    withCredentials: true
  };
  return {
    async getConsentInfo(r) {
      return e.get(`/apps/${t}/mcp/consent-info`, {
        ...n,
        params: {
          handle: r
        }
      });
    },
    async respondToConsent(r, i) {
      return e.post(`/apps/${t}/mcp/authorize-grant`, {
        ctx: r,
        action: i
      }, n);
    }
  };
}
function Ha(e, t) {
  return {
    async inviteUser(n, r) {
      if (r !== `user` && r !== `admin`) {
        throw Error(`Invalid role: "${r}". Role must be either "user" or "admin".`);
      }
      return await e.post(`/apps/${t}/runtime/users/invite-user`, {
        user_email: n,
        role: r
      });
    }
  };
}
var Y = Object.create(null);
Y.open = `0`;
Y.close = `1`;
Y.ping = `2`;
Y.pong = `3`;
Y.message = `4`;
Y.upgrade = `5`;
Y.noop = `6`;
var Ua = Object.create(null);
Object.keys(Y).forEach(e => {
  Ua[Y[e]] = e;
});
var Wa = {
  type: `error`,
  data: `parser error`
};
var Ga = typeof Blob == `function` || typeof Blob < `u` && Object.prototype.toString.call(Blob) === `[object BlobConstructor]`;
var Ka = typeof ArrayBuffer == `function`;
var qa = e => typeof ArrayBuffer.isView == `function` ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer;
var Ja = ({
  type: e,
  data: t
}, n, r) => Ga && t instanceof Blob ? n ? r(t) : Ya(t, r) : Ka && (t instanceof ArrayBuffer || qa(t)) ? n ? r(t) : Ya(new Blob([t]), r) : r(Y[e] + (t || ``));
var Ya = (e, t) => {
  let n = new FileReader();
  n.onload = function () {
    let e = n.result.split(`,`)[1];
    t(`b${e || ``}`);
  };
  return n.readAsDataURL(e);
};
function Xa(e) {
  if (e instanceof Uint8Array) {
    return e;
  } else if (e instanceof ArrayBuffer) {
    return new Uint8Array(e);
  } else {
    return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  }
}
var Za;
function Qa(e, t) {
  if (Ga && e.data instanceof Blob) {
    return e.data.arrayBuffer().then(Xa).then(t);
  }
  if (Ka && (e.data instanceof ArrayBuffer || qa(e.data))) {
    return t(Xa(e.data));
  }
  Ja(e, false, e => {
    Za ||= new TextEncoder();
    t(Za.encode(e));
  });
}
var $a = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`;
var eo = typeof Uint8Array > `u` ? [] : new Uint8Array(256);
for (let e = 0; e < 64; e++) {
  eo[$a.charCodeAt(e)] = e;
}
var to = e => {
  let t = e.length * 0.75;
  let n = e.length;
  let r;
  let i = 0;
  let a;
  let o;
  let s;
  let c;
  if (e[e.length - 1] === `=`) {
    t--;
    if (e[e.length - 2] === `=`) {
      t--;
    }
  }
  let l = new ArrayBuffer(t);
  let u = new Uint8Array(l);
  for (r = 0; r < n; r += 4) {
    a = eo[e.charCodeAt(r)];
    o = eo[e.charCodeAt(r + 1)];
    s = eo[e.charCodeAt(r + 2)];
    c = eo[e.charCodeAt(r + 3)];
    u[i++] = a << 2 | o >> 4;
    u[i++] = (o & 15) << 4 | s >> 2;
    u[i++] = (s & 3) << 6 | c & 63;
  }
  return l;
};
var no = typeof ArrayBuffer == `function`;
var ro = (e, t) => {
  if (typeof e != `string`) {
    return {
      type: `message`,
      data: ao(e, t)
    };
  }
  let n = e.charAt(0);
  if (n === `b`) {
    return {
      type: `message`,
      data: io(e.substring(1), t)
    };
  } else if (Ua[n]) {
    if (e.length > 1) {
      return {
        type: Ua[n],
        data: e.substring(1)
      };
    } else {
      return {
        type: Ua[n]
      };
    }
  } else {
    return Wa;
  }
};
var io = (e, t) => no ? ao(to(e), t) : {
  base64: true,
  data: e
};
var ao = (e, t) => {
  switch (t) {
    case `blob`:
      if (e instanceof Blob) {
        return e;
      } else {
        return new Blob([e]);
      }
    default:
      if (e instanceof ArrayBuffer) {
        return e;
      } else {
        return e.buffer;
      }
  }
};
var oo = ``;
var so = (e, t) => {
  let n = e.length;
  let r = Array(n);
  let i = 0;
  e.forEach((e, a) => {
    Ja(e, false, e => {
      r[a] = e;
      if (++i === n) {
        t(r.join(oo));
      }
    });
  });
};
var co = (e, t) => {
  let n = e.split(oo);
  let r = [];
  for (let e = 0; e < n.length; e++) {
    let i = ro(n[e], t);
    r.push(i);
    if (i.type === `error`) {
      break;
    }
  }
  return r;
};
function lo() {
  return new TransformStream({
    transform(e, t) {
      Qa(e, n => {
        let r = n.length;
        let i;
        if (r < 126) {
          i = new Uint8Array(1);
          new DataView(i.buffer).setUint8(0, r);
        } else if (r < 65536) {
          i = new Uint8Array(3);
          let e = new DataView(i.buffer);
          e.setUint8(0, 126);
          e.setUint16(1, r);
        } else {
          i = new Uint8Array(9);
          let e = new DataView(i.buffer);
          e.setUint8(0, 127);
          e.setBigUint64(1, BigInt(r));
        }
        if (e.data && typeof e.data != `string`) {
          i[0] |= 128;
        }
        t.enqueue(i);
        t.enqueue(n);
      });
    }
  });
}
var uo;
function fo(e) {
  return e.reduce((e, t) => e + t.length, 0);
}
function po(e, t) {
  if (e[0].length === t) {
    return e.shift();
  }
  let n = new Uint8Array(t);
  let r = 0;
  for (let i = 0; i < t; i++) {
    n[i] = e[0][r++];
    if (r === e[0].length) {
      e.shift();
      r = 0;
    }
  }
  if (e.length && r < e[0].length) {
    e[0] = e[0].slice(r);
  }
  return n;
}
function mo(e, t) {
  uo ||= new TextDecoder();
  let n = [];
  let r = 0;
  let i = -1;
  let a = false;
  return new TransformStream({
    transform(o, s) {
      for (n.push(o);;) {
        if (r === 0) {
          if (fo(n) < 1) {
            break;
          }
          let e = po(n, 1);
          a = (e[0] & 128) == 128;
          i = e[0] & 127;
          r = i < 126 ? 3 : i === 126 ? 1 : 2;
        } else if (r === 1) {
          if (fo(n) < 2) {
            break;
          }
          let e = po(n, 2);
          i = new DataView(e.buffer, e.byteOffset, e.length).getUint16(0);
          r = 3;
        } else if (r === 2) {
          if (fo(n) < 8) {
            break;
          }
          let e = po(n, 8);
          let t = new DataView(e.buffer, e.byteOffset, e.length);
          let a = t.getUint32(0);
          if (a > 2097151) {
            s.enqueue(Wa);
            break;
          }
          i = a * 4294967296 + t.getUint32(4);
          r = 3;
        } else {
          if (fo(n) < i) {
            break;
          }
          let e = po(n, i);
          s.enqueue(ro(a ? e : uo.decode(e), t));
          r = 0;
        }
        if (i === 0 || i > e) {
          s.enqueue(Wa);
          break;
        }
      }
    }
  });
}
function X(e) {
  if (e) {
    return ho(e);
  }
}
function ho(e) {
  for (var t in X.prototype) {
    e[t] = X.prototype[t];
  }
  return e;
}
X.prototype.on = X.prototype.addEventListener = function (e, t) {
  this._callbacks = this._callbacks || {};
  (this._callbacks[`$${e}`] = this._callbacks[`$${e}`] || []).push(t);
  return this;
};
X.prototype.once = function (e, t) {
  function n() {
    this.off(e, n);
    t.apply(this, arguments);
  }
  n.fn = t;
  this.on(e, n);
  return this;
};
X.prototype.off = X.prototype.removeListener = X.prototype.removeAllListeners = X.prototype.removeEventListener = function (e, t) {
  this._callbacks = this._callbacks || {};
  if (arguments.length == 0) {
    this._callbacks = {};
    return this;
  }
  var n = this._callbacks[`$${e}`];
  if (!n) {
    return this;
  }
  if (arguments.length == 1) {
    delete this._callbacks[`$${e}`];
    return this;
  }
  var r;
  for (var i = 0; i < n.length; i++) {
    r = n[i];
    if (r === t || r.fn === t) {
      n.splice(i, 1);
      break;
    }
  }
  if (n.length === 0) {
    delete this._callbacks[`$${e}`];
  }
  return this;
};
X.prototype.emit = function (e) {
  this._callbacks = this._callbacks || {};
  var t = Array(arguments.length - 1);
  var n = this._callbacks[`$${e}`];
  for (var r = 1; r < arguments.length; r++) {
    t[r - 1] = arguments[r];
  }
  if (n) {
    n = n.slice(0);
    for (var r = 0, i = n.length; r < i; ++r) {
      n[r].apply(this, t);
    }
  }
  return this;
};
X.prototype.emitReserved = X.prototype.emit;
X.prototype.listeners = function (e) {
  this._callbacks = this._callbacks || {};
  return this._callbacks[`$${e}`] || [];
};
X.prototype.hasListeners = function (e) {
  return !!this.listeners(e).length;
};
var go = typeof Promise == `function` && typeof Promise.resolve == `function` ? e => Promise.resolve().then(e) : (e, t) => t(e, 0);
var Z = typeof self < `u` ? self : typeof window < `u` ? window : Function(`return this`)();
var _o = `arraybuffer`;
function vo(e, ...t) {
  return t.reduce((t, n) => {
    if (e.hasOwnProperty(n)) {
      t[n] = e[n];
    }
    return t;
  }, {});
}
var yo = Z.setTimeout;
var bo = Z.clearTimeout;
function xo(e, t) {
  if (t.useNativeTimers) {
    e.setTimeoutFn = yo.bind(Z);
    e.clearTimeoutFn = bo.bind(Z);
  } else {
    e.setTimeoutFn = Z.setTimeout.bind(Z);
    e.clearTimeoutFn = Z.clearTimeout.bind(Z);
  }
}
var So = 1.33;
function Co(e) {
  if (typeof e == `string`) {
    return wo(e);
  } else {
    return Math.ceil((e.byteLength || e.size) * So);
  }
}
function wo(e) {
  let t = 0;
  let n = 0;
  for (let r = 0, i = e.length; r < i; r++) {
    t = e.charCodeAt(r);
    if (t < 128) {
      n += 1;
    } else if (t < 2048) {
      n += 2;
    } else if (t < 55296 || t >= 57344) {
      n += 3;
    } else {
      r++;
      n += 4;
    }
  }
  return n;
}
function To() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function Eo(e) {
  let t = ``;
  for (let n in e) {
    if (e.hasOwnProperty(n)) {
      if (t.length) {
        t += `&`;
      }
      t += `${encodeURIComponent(n)}=${encodeURIComponent(e[n])}`;
    }
  }
  return t;
}
function Do(e) {
  let t = {};
  let n = e.split(`&`);
  for (let e = 0, r = n.length; e < r; e++) {
    let r = n[e].split(`=`);
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
var Oo = class extends Error {
  constructor(e, t, n) {
    super(e);
    this.description = t;
    this.context = n;
    this.type = `TransportError`;
  }
};
var ko = class extends X {
  constructor(e) {
    super();
    this.writable = false;
    xo(this, e);
    this.opts = e;
    this.query = e.query;
    this.socket = e.socket;
    this.supportsBinary = !e.forceBase64;
  }
  onError(e, t, n) {
    super.emitReserved(`error`, new Oo(e, t, n));
    return this;
  }
  open() {
    this.readyState = `opening`;
    this.doOpen();
    return this;
  }
  close() {
    if (this.readyState === `opening` || this.readyState === `open`) {
      this.doClose();
      this.onClose();
    }
    return this;
  }
  send(e) {
    if (this.readyState === `open`) {
      this.write(e);
    }
  }
  onOpen() {
    this.readyState = `open`;
    this.writable = true;
    super.emitReserved(`open`);
  }
  onData(e) {
    let t = ro(e, this.socket.binaryType);
    this.onPacket(t);
  }
  onPacket(e) {
    super.emitReserved(`packet`, e);
  }
  onClose(e) {
    this.readyState = `closed`;
    super.emitReserved(`close`, e);
  }
  pause(e) {}
  createUri(e, t = {}) {
    return `${e}://${this._hostname()}${this._port()}${this.opts.path}${this._query(t)}`;
  }
  _hostname() {
    let e = this.opts.hostname;
    if (e.indexOf(`:`) === -1) {
      return e;
    } else {
      return `[${e}]`;
    }
  }
  _port() {
    if (this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80)) {
      return `:${this.opts.port}`;
    } else {
      return ``;
    }
  }
  _query(e) {
    let t = Eo(e);
    if (t.length) {
      return `?${t}`;
    } else {
      return ``;
    }
  }
};
var Ao = class extends ko {
  constructor() {
    super(...arguments);
    this._polling = false;
  }
  get name() {
    return `polling`;
  }
  doOpen() {
    this._poll();
  }
  pause(e) {
    this.readyState = `pausing`;
    let t = () => {
      this.readyState = `paused`;
      e();
    };
    if (this._polling || !this.writable) {
      let e = 0;
      if (this._polling) {
        e++;
        this.once(`pollComplete`, function () {
          if (! --e) {
            t();
          }
        });
      }
      if (!this.writable) {
        e++;
        this.once(`drain`, function () {
          if (! --e) {
            t();
          }
        });
      }
    } else {
      t();
    }
  }
  _poll() {
    this._polling = true;
    this.doPoll();
    this.emitReserved(`poll`);
  }
  onData(e) {
    co(e, this.socket.binaryType).forEach(e => {
      if (this.readyState === `opening` && e.type === `open`) {
        this.onOpen();
      }
      if (e.type === `close`) {
        this.onClose({
          description: `transport closed by the server`
        });
        return false;
      }
      this.onPacket(e);
    });
    if (this.readyState !== `closed`) {
      this._polling = false;
      this.emitReserved(`pollComplete`);
      if (this.readyState === `open`) {
        this._poll();
      }
    }
  }
  doClose() {
    let e = () => {
      this.write([{
        type: `close`
      }]);
    };
    if (this.readyState === `open`) {
      e();
    } else {
      this.once(`open`, e);
    }
  }
  write(e) {
    this.writable = false;
    so(e, e => {
      this.doWrite(e, () => {
        this.writable = true;
        this.emitReserved(`drain`);
      });
    });
  }
  uri() {
    let e = this.opts.secure ? `https` : `http`;
    let t = this.query || {};
    if (this.opts.timestampRequests !== false) {
      t[this.opts.timestampParam] = To();
    }
    if (!this.supportsBinary && !t.sid) {
      t.b64 = 1;
    }
    return this.createUri(e, t);
  }
};
var jo = false;
try {
  jo = typeof XMLHttpRequest < `u` && `withCredentials` in new XMLHttpRequest();
} catch {}
var Mo = jo;
function No() {}
var Po = class extends Ao {
  constructor(e) {
    super(e);
    if (typeof location < `u`) {
      let t = location.protocol === `https:`;
      let n = location.port;
      n ||= t ? `443` : `80`;
      this.xd = typeof location < `u` && e.hostname !== location.hostname || n !== e.port;
    }
  }
  doWrite(e, t) {
    let n = this.request({
      method: `POST`,
      data: e
    });
    n.on(`success`, t);
    n.on(`error`, (e, t) => {
      this.onError(`xhr post error`, e, t);
    });
  }
  doPoll() {
    let e = this.request();
    e.on(`data`, this.onData.bind(this));
    e.on(`error`, (e, t) => {
      this.onError(`xhr poll error`, e, t);
    });
    this.pollXhr = e;
  }
};
var Fo = class e extends X {
  constructor(e, t, n) {
    super();
    this.createRequest = e;
    xo(this, n);
    this._opts = n;
    this._method = n.method || `GET`;
    this._uri = t;
    this._data = n.data === undefined ? null : n.data;
    this._create();
  }
  _create() {
    var t;
    let n = vo(this._opts, `agent`, `pfx`, `key`, `passphrase`, `cert`, `ca`, `ciphers`, `rejectUnauthorized`, `autoUnref`);
    n.xdomain = !!this._opts.xd;
    let r = this._xhr = this.createRequest(n);
    try {
      r.open(this._method, this._uri, true);
      try {
        if (this._opts.extraHeaders) {
          if (r.setDisableHeaderCheck) {
            r.setDisableHeaderCheck(true);
          }
          for (let e in this._opts.extraHeaders) {
            if (this._opts.extraHeaders.hasOwnProperty(e)) {
              r.setRequestHeader(e, this._opts.extraHeaders[e]);
            }
          }
        }
      } catch {}
      if (this._method === `POST`) {
        try {
          r.setRequestHeader(`Content-type`, `text/plain;charset=UTF-8`);
        } catch {}
      }
      try {
        r.setRequestHeader(`Accept`, `*/*`);
      } catch {}
      if ((t = this._opts.cookieJar) != null) {
        t.addCookies(r);
      }
      if (`withCredentials` in r) {
        r.withCredentials = this._opts.withCredentials;
      }
      if (this._opts.requestTimeout) {
        r.timeout = this._opts.requestTimeout;
      }
      r.onreadystatechange = () => {
        var e;
        if (r.readyState === 3) {
          if ((e = this._opts.cookieJar) != null) {
            e.parseCookies(r.getResponseHeader(`set-cookie`));
          }
        }
        if (r.readyState === 4) {
          if (r.status === 200 || r.status === 1223) {
            this._onLoad();
          } else {
            this.setTimeoutFn(() => {
              this._onError(typeof r.status == `number` ? r.status : 0);
            }, 0);
          }
        }
      };
      r.send(this._data);
    } catch (e) {
      this.setTimeoutFn(() => {
        this._onError(e);
      }, 0);
      return;
    }
    if (typeof document < `u`) {
      this._index = e.requestsCount++;
      e.requests[this._index] = this;
    }
  }
  _onError(e) {
    this.emitReserved(`error`, e, this._xhr);
    this._cleanup(true);
  }
  _cleanup(t) {
    if (this._xhr !== undefined && this._xhr !== null) {
      this._xhr.onreadystatechange = No;
      if (t) {
        try {
          this._xhr.abort();
        } catch {}
      }
      if (typeof document < `u`) {
        delete e.requests[this._index];
      }
      this._xhr = null;
    }
  }
  _onLoad() {
    let e = this._xhr.responseText;
    if (e !== null) {
      this.emitReserved(`data`, e);
      this.emitReserved(`success`);
      this._cleanup();
    }
  }
  abort() {
    this._cleanup();
  }
};
Fo.requestsCount = 0;
Fo.requests = {};
if (typeof document < `u`) {
  if (typeof attachEvent == `function`) {
    attachEvent(`onunload`, Io);
  } else if (typeof addEventListener == `function`) {
    let e = `onpagehide` in Z ? `pagehide` : `unload`;
    addEventListener(e, Io, false);
  }
}
function Io() {
  for (let e in Fo.requests) {
    if (Fo.requests.hasOwnProperty(e)) {
      Fo.requests[e].abort();
    }
  }
}
var Lo = function () {
  let e = zo({
    xdomain: false
  });
  return e && e.responseType !== null;
}();
var Ro = class extends Po {
  constructor(e) {
    super(e);
    let t = e && e.forceBase64;
    this.supportsBinary = Lo && !t;
  }
  request(e = {}) {
    Object.assign(e, {
      xd: this.xd
    }, this.opts);
    return new Fo(zo, this.uri(), e);
  }
};
function zo(e) {
  let t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < `u` && (!t || Mo)) {
      return new XMLHttpRequest();
    }
  } catch {}
  if (!t) {
    try {
      return new Z.ActiveXObject(`Microsoft.XMLHTTP`);
    } catch {}
  }
}
var Bo = typeof navigator < `u` && typeof navigator.product == `string` && navigator.product.toLowerCase() === `reactnative`;
var Vo = class extends ko {
  get name() {
    return `websocket`;
  }
  doOpen() {
    let e = this.uri();
    let t = this.opts.protocols;
    let n = Bo ? {} : vo(this.opts, `agent`, `perMessageDeflate`, `pfx`, `key`, `passphrase`, `cert`, `ca`, `ciphers`, `rejectUnauthorized`, `localAddress`, `protocolVersion`, `origin`, `maxPayload`, `family`, `checkServerIdentity`);
    if (this.opts.extraHeaders) {
      n.headers = this.opts.extraHeaders;
    }
    try {
      this.ws = this.createSocket(e, t, n);
    } catch (e) {
      return this.emitReserved(`error`, e);
    }
    this.ws.binaryType = this.socket.binaryType;
    this.addEventListeners();
  }
  addEventListeners() {
    this.ws.onopen = () => {
      if (this.opts.autoUnref) {
        this.ws._socket.unref();
      }
      this.onOpen();
    };
    this.ws.onclose = e => this.onClose({
      description: `websocket connection closed`,
      context: e
    });
    this.ws.onmessage = e => this.onData(e.data);
    this.ws.onerror = e => this.onError(`websocket error`, e);
  }
  write(e) {
    this.writable = false;
    for (let t = 0; t < e.length; t++) {
      let n = e[t];
      let r = t === e.length - 1;
      Ja(n, this.supportsBinary, e => {
        try {
          this.doWrite(n, e);
        } catch {}
        if (r) {
          go(() => {
            this.writable = true;
            this.emitReserved(`drain`);
          }, this.setTimeoutFn);
        }
      });
    }
  }
  doClose() {
    if (this.ws !== undefined) {
      this.ws.onerror = () => {};
      this.ws.close();
      this.ws = null;
    }
  }
  uri() {
    let e = this.opts.secure ? `wss` : `ws`;
    let t = this.query || {};
    if (this.opts.timestampRequests) {
      t[this.opts.timestampParam] = To();
    }
    if (!this.supportsBinary) {
      t.b64 = 1;
    }
    return this.createUri(e, t);
  }
};
var Ho = Z.WebSocket || Z.MozWebSocket;
var Uo = {
  websocket: class extends Vo {
    createSocket(e, t, n) {
      if (Bo) {
        return new Ho(e, t, n);
      } else if (t) {
        return new Ho(e, t);
      } else {
        return new Ho(e);
      }
    }
    doWrite(e, t) {
      this.ws.send(t);
    }
  },
  webtransport: class extends ko {
    get name() {
      return `webtransport`;
    }
    doOpen() {
      try {
        this._transport = new WebTransport(this.createUri(`https`), this.opts.transportOptions[this.name]);
      } catch (e) {
        return this.emitReserved(`error`, e);
      }
      this._transport.closed.then(() => {
        this.onClose();
      }).catch(e => {
        this.onError(`webtransport error`, e);
      });
      this._transport.ready.then(() => {
        this._transport.createBidirectionalStream().then(e => {
          let t = mo(9007199254740991, this.socket.binaryType);
          let n = e.readable.pipeThrough(t).getReader();
          let r = lo();
          r.readable.pipeTo(e.writable);
          this._writer = r.writable.getWriter();
          let i = () => {
            n.read().then(({
              done: e,
              value: t
            }) => {
              if (!e) {
                this.onPacket(t);
                i();
              }
            }).catch(e => {});
          };
          i();
          let a = {
            type: `open`
          };
          if (this.query.sid) {
            a.data = `{"sid":"${this.query.sid}"}`;
          }
          this._writer.write(a).then(() => this.onOpen());
        });
      });
    }
    write(e) {
      this.writable = false;
      for (let t = 0; t < e.length; t++) {
        let n = e[t];
        let r = t === e.length - 1;
        this._writer.write(n).then(() => {
          if (r) {
            go(() => {
              this.writable = true;
              this.emitReserved(`drain`);
            }, this.setTimeoutFn);
          }
        });
      }
    }
    doClose() {
      var e;
      if ((e = this._transport) != null) {
        e.close();
      }
    }
  },
  polling: Ro
};
var Wo = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
var Go = [`source`, `protocol`, `authority`, `userInfo`, `user`, `password`, `host`, `port`, `relative`, `path`, `directory`, `file`, `query`, `anchor`];
function Ko(e) {
  if (e.length > 8000) {
    throw `URI too long`;
  }
  let t = e;
  let n = e.indexOf(`[`);
  let r = e.indexOf(`]`);
  if (n != -1 && r != -1) {
    e = e.substring(0, n) + e.substring(n, r).replace(/:/g, `;`) + e.substring(r, e.length);
  }
  let i = Wo.exec(e || ``);
  let a = {};
  let o = 14;
  while (o--) {
    a[Go[o]] = i[o] || ``;
  }
  if (n != -1 && r != -1) {
    a.source = t;
    a.host = a.host.substring(1, a.host.length - 1).replace(/;/g, `:`);
    a.authority = a.authority.replace(`[`, ``).replace(`]`, ``).replace(/;/g, `:`);
    a.ipv6uri = true;
  }
  a.pathNames = qo(a, a.path);
  a.queryKey = Jo(a, a.query);
  return a;
}
function qo(e, t) {
  let n = t.replace(/\/{2,9}/g, `/`).split(`/`);
  if (t.slice(0, 1) == `/` || t.length === 0) {
    n.splice(0, 1);
  }
  if (t.slice(-1) == `/`) {
    n.splice(n.length - 1, 1);
  }
  return n;
}
function Jo(e, t) {
  let n = {};
  t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function (e, t, r) {
    if (t) {
      n[t] = r;
    }
  });
  return n;
}
var Yo = typeof addEventListener == `function` && typeof removeEventListener == `function`;
var Xo = [];
if (Yo) {
  addEventListener(`offline`, () => {
    Xo.forEach(e => e());
  }, false);
}
var Zo = class e extends X {
  constructor(e, t) {
    super();
    this.binaryType = _o;
    this.writeBuffer = [];
    this._prevBufferLen = 0;
    this._pingInterval = -1;
    this._pingTimeout = -1;
    this._maxPayload = -1;
    this._pingTimeoutTime = Infinity;
    if (e && typeof e == `object`) {
      t = e;
      e = null;
    }
    if (e) {
      let n = Ko(e);
      t.hostname = n.host;
      t.secure = n.protocol === `https` || n.protocol === `wss`;
      t.port = n.port;
      if (n.query) {
        t.query = n.query;
      }
    } else if (t.host) {
      t.hostname = Ko(t.host).host;
    }
    xo(this, t);
    this.secure = t.secure == null ? typeof location < `u` && location.protocol === `https:` : t.secure;
    if (t.hostname && !t.port) {
      t.port = this.secure ? `443` : `80`;
    }
    this.hostname = t.hostname || (typeof location < `u` ? location.hostname : `localhost`);
    this.port = t.port || (typeof location < `u` && location.port ? location.port : this.secure ? `443` : `80`);
    this.transports = [];
    this._transportsByName = {};
    t.transports.forEach(e => {
      let t = e.prototype.name;
      this.transports.push(t);
      this._transportsByName[t] = e;
    });
    this.opts = Object.assign({
      path: `/engine.io`,
      agent: false,
      withCredentials: false,
      upgrade: true,
      timestampParam: `t`,
      rememberUpgrade: false,
      addTrailingSlash: true,
      rejectUnauthorized: true,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: false
    }, t);
    this.opts.path = this.opts.path.replace(/\/$/, ``) + (this.opts.addTrailingSlash ? `/` : ``);
    if (typeof this.opts.query == `string`) {
      this.opts.query = Do(this.opts.query);
    }
    if (Yo) {
      if (this.opts.closeOnBeforeunload) {
        this._beforeunloadEventListener = () => {
          if (this.transport) {
            this.transport.removeAllListeners();
            this.transport.close();
          }
        };
        addEventListener(`beforeunload`, this._beforeunloadEventListener, false);
      }
      if (this.hostname !== `localhost`) {
        this._offlineEventListener = () => {
          this._onClose(`transport close`, {
            description: `network connection lost`
          });
        };
        Xo.push(this._offlineEventListener);
      }
    }
    if (this.opts.withCredentials) {
      this._cookieJar = undefined;
    }
    this._open();
  }
  createTransport(e) {
    let t = Object.assign({}, this.opts.query);
    t.EIO = 4;
    t.transport = e;
    if (this.id) {
      t.sid = this.id;
    }
    let n = Object.assign({}, this.opts, {
      query: t,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[e]);
    return new this._transportsByName[e](n);
  }
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved(`error`, `No transports available`);
      }, 0);
      return;
    }
    let t = this.opts.rememberUpgrade && e.priorWebsocketSuccess && this.transports.indexOf(`websocket`) !== -1 ? `websocket` : this.transports[0];
    this.readyState = `opening`;
    let n = this.createTransport(t);
    n.open();
    this.setTransport(n);
  }
  setTransport(e) {
    if (this.transport) {
      this.transport.removeAllListeners();
    }
    this.transport = e;
    e.on(`drain`, this._onDrain.bind(this)).on(`packet`, this._onPacket.bind(this)).on(`error`, this._onError.bind(this)).on(`close`, e => this._onClose(`transport close`, e));
  }
  onOpen() {
    this.readyState = `open`;
    e.priorWebsocketSuccess = this.transport.name === `websocket`;
    this.emitReserved(`open`);
    this.flush();
  }
  _onPacket(e) {
    if (this.readyState === `opening` || this.readyState === `open` || this.readyState === `closing`) {
      this.emitReserved(`packet`, e);
      this.emitReserved(`heartbeat`);
      switch (e.type) {
        case `open`:
          this.onHandshake(JSON.parse(e.data));
          break;
        case `ping`:
          this._sendPacket(`pong`);
          this.emitReserved(`ping`);
          this.emitReserved(`pong`);
          this._resetPingTimeout();
          break;
        case `error`:
          let t = Error(`server error`);
          t.code = e.data;
          this._onError(t);
          break;
        case `message`:
          this.emitReserved(`data`, e.data);
          this.emitReserved(`message`, e.data);
      }
    }
  }
  onHandshake(e) {
    this.emitReserved(`handshake`, e);
    this.id = e.sid;
    this.transport.query.sid = e.sid;
    this._pingInterval = e.pingInterval;
    this._pingTimeout = e.pingTimeout;
    this._maxPayload = e.maxPayload;
    this.onOpen();
    if (this.readyState !== `closed`) {
      this._resetPingTimeout();
    }
  }
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    let e = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + e;
    this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose(`ping timeout`);
    }, e);
    if (this.opts.autoUnref) {
      this._pingTimeoutTimer.unref();
    }
  }
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen);
    this._prevBufferLen = 0;
    if (this.writeBuffer.length === 0) {
      this.emitReserved(`drain`);
    } else {
      this.flush();
    }
  }
  flush() {
    if (this.readyState !== `closed` && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      let e = this._getWritablePackets();
      this.transport.send(e);
      this._prevBufferLen = e.length;
      this.emitReserved(`flush`);
    }
  }
  _getWritablePackets() {
    if (!this._maxPayload || this.transport.name !== `polling` || !(this.writeBuffer.length > 1)) {
      return this.writeBuffer;
    }
    let e = 1;
    for (let t = 0; t < this.writeBuffer.length; t++) {
      let n = this.writeBuffer[t].data;
      if (n) {
        e += Co(n);
      }
      if (t > 0 && e > this._maxPayload) {
        return this.writeBuffer.slice(0, t);
      }
      e += 2;
    }
    return this.writeBuffer;
  }
  _hasPingExpired() {
    if (!this._pingTimeoutTime) {
      return true;
    }
    let e = Date.now() > this._pingTimeoutTime;
    if (e) {
      this._pingTimeoutTime = 0;
      go(() => {
        this._onClose(`ping timeout`);
      }, this.setTimeoutFn);
    }
    return e;
  }
  write(e, t, n) {
    this._sendPacket(`message`, e, t, n);
    return this;
  }
  send(e, t, n) {
    this._sendPacket(`message`, e, t, n);
    return this;
  }
  _sendPacket(e, t, n, r) {
    if (typeof t == `function`) {
      r = t;
      t = undefined;
    }
    if (typeof n == `function`) {
      r = n;
      n = null;
    }
    if (this.readyState === `closing` || this.readyState === `closed`) {
      return;
    }
    n ||= {};
    n.compress = n.compress !== false;
    let i = {
      type: e,
      data: t,
      options: n
    };
    this.emitReserved(`packetCreate`, i);
    this.writeBuffer.push(i);
    if (r) {
      this.once(`flush`, r);
    }
    this.flush();
  }
  close() {
    let e = () => {
      this._onClose(`forced close`);
      this.transport.close();
    };
    let t = () => {
      this.off(`upgrade`, t);
      this.off(`upgradeError`, t);
      e();
    };
    let n = () => {
      this.once(`upgrade`, t);
      this.once(`upgradeError`, t);
    };
    if (this.readyState === `opening` || this.readyState === `open`) {
      this.readyState = `closing`;
      if (this.writeBuffer.length) {
        this.once(`drain`, () => {
          if (this.upgrading) {
            n();
          } else {
            e();
          }
        });
      } else if (this.upgrading) {
        n();
      } else {
        e();
      }
    }
    return this;
  }
  _onError(t) {
    e.priorWebsocketSuccess = false;
    if (this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === `opening`) {
      this.transports.shift();
      return this._open();
    }
    this.emitReserved(`error`, t);
    this._onClose(`transport error`, t);
  }
  _onClose(e, t) {
    if (this.readyState === `opening` || this.readyState === `open` || this.readyState === `closing`) {
      this.clearTimeoutFn(this._pingTimeoutTimer);
      this.transport.removeAllListeners(`close`);
      this.transport.close();
      this.transport.removeAllListeners();
      if (Yo && (this._beforeunloadEventListener && removeEventListener(`beforeunload`, this._beforeunloadEventListener, false), this._offlineEventListener)) {
        let e = Xo.indexOf(this._offlineEventListener);
        if (e !== -1) {
          Xo.splice(e, 1);
        }
      }
      this.readyState = `closed`;
      this.id = null;
      this.emitReserved(`close`, e, t);
      this.writeBuffer = [];
      this._prevBufferLen = 0;
    }
  }
};
Zo.protocol = 4;
var Qo = class extends Zo {
  constructor() {
    super(...arguments);
    this._upgrades = [];
  }
  onOpen() {
    super.onOpen();
    if (this.readyState === `open` && this.opts.upgrade) {
      for (let e = 0; e < this._upgrades.length; e++) {
        this._probe(this._upgrades[e]);
      }
    }
  }
  _probe(e) {
    let t = this.createTransport(e);
    let n = false;
    Zo.priorWebsocketSuccess = false;
    let r = () => {
      if (!n) {
        t.send([{
          type: `ping`,
          data: `probe`
        }]);
        t.once(`packet`, e => {
          if (!n) {
            if (e.type === `pong` && e.data === `probe`) {
              this.upgrading = true;
              this.emitReserved(`upgrading`, t);
              if (!t) {
                return;
              }
              Zo.priorWebsocketSuccess = t.name === `websocket`;
              this.transport.pause(() => {
                if (!n) {
                  if (this.readyState !== `closed`) {
                    l();
                    this.setTransport(t);
                    t.send([{
                      type: `upgrade`
                    }]);
                    this.emitReserved(`upgrade`, t);
                    t = null;
                    this.upgrading = false;
                    this.flush();
                  }
                }
              });
            } else {
              let e = Error(`probe error`);
              e.transport = t.name;
              this.emitReserved(`upgradeError`, e);
            }
          }
        });
      }
    };
    function i() {
      if (!n) {
        n = true;
        l();
        t.close();
        t = null;
      }
    }
    let a = e => {
      let n = Error(`probe error: ${e}`);
      n.transport = t.name;
      i();
      this.emitReserved(`upgradeError`, n);
    };
    function o() {
      a(`transport closed`);
    }
    function s() {
      a(`socket closed`);
    }
    function c(e) {
      if (t && e.name !== t.name) {
        i();
      }
    }
    let l = () => {
      t.removeListener(`open`, r);
      t.removeListener(`error`, a);
      t.removeListener(`close`, o);
      this.off(`close`, s);
      this.off(`upgrading`, c);
    };
    t.once(`open`, r);
    t.once(`error`, a);
    t.once(`close`, o);
    this.once(`close`, s);
    this.once(`upgrading`, c);
    if (this._upgrades.indexOf(`webtransport`) !== -1 && e !== `webtransport`) {
      this.setTimeoutFn(() => {
        if (!n) {
          t.open();
        }
      }, 200);
    } else {
      t.open();
    }
  }
  onHandshake(e) {
    this._upgrades = this._filterUpgrades(e.upgrades);
    super.onHandshake(e);
  }
  _filterUpgrades(e) {
    let t = [];
    for (let n = 0; n < e.length; n++) {
      if (~this.transports.indexOf(e[n])) {
        t.push(e[n]);
      }
    }
    return t;
  }
};
var $o = class extends Qo {
  constructor(e, t = {}) {
    let n = typeof e == `object`;
    let r = n ? {
      ...e
    } : {
      ...t
    };
    if (!r.transports || r.transports && typeof r.transports[0] == `string`) {
      r.transports = (r.transports || [`polling`, `websocket`, `webtransport`]).map(e => Uo[e]).filter(e => !!e);
    }
    super(n ? r : e, r);
  }
};
$o.protocol;
function es(e, t = ``, n) {
  let r = e;
  n ||= typeof location < `u` && location;
  e ??= `${n.protocol}//${n.host}`;
  if (typeof e == `string`) {
    if (e.charAt(0) === `/`) {
      e = e.charAt(1) === `/` ? n.protocol + e : n.host + e;
    }
    if (!/^(https?|wss?):\/\//.test(e)) {
      e = n === undefined ? `https://${e}` : `${n.protocol}//${e}`;
    }
    r = Ko(e);
  }
  if (!r.port) {
    if (/^(http|ws)$/.test(r.protocol)) {
      r.port = `80`;
    } else if (/^(http|ws)s$/.test(r.protocol)) {
      r.port = `443`;
    }
  }
  r.path = r.path || `/`;
  let i = r.host.indexOf(`:`) === -1 ? r.host : `[${r.host}]`;
  r.id = `${r.protocol}://${i}:${r.port}${t}`;
  r.href = `${r.protocol}://${i}${n && n.port === r.port ? `` : `:${r.port}`}`;
  return r;
}
var ts = typeof ArrayBuffer == `function`;
var ns = e => typeof ArrayBuffer.isView == `function` ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer;
var rs = Object.prototype.toString;
var is = typeof Blob == `function` || typeof Blob < `u` && rs.call(Blob) === `[object BlobConstructor]`;
var as = typeof File == `function` || typeof File < `u` && rs.call(File) === `[object FileConstructor]`;
function os(e) {
  return ts && (e instanceof ArrayBuffer || ns(e)) || is && e instanceof Blob || as && e instanceof File;
}
function ss(e, t) {
  if (!e || typeof e != `object`) {
    return false;
  }
  if (Array.isArray(e)) {
    for (let t = 0, n = e.length; t < n; t++) {
      if (ss(e[t])) {
        return true;
      }
    }
    return false;
  }
  if (os(e)) {
    return true;
  }
  if (e.toJSON && typeof e.toJSON == `function` && arguments.length === 1) {
    return ss(e.toJSON(), true);
  }
  for (let t in e) {
    if (Object.prototype.hasOwnProperty.call(e, t) && ss(e[t])) {
      return true;
    }
  }
  return false;
}
function cs(e) {
  let t = [];
  let n = e.data;
  let r = e;
  r.data = ls(n, t);
  r.attachments = t.length;
  return {
    packet: r,
    buffers: t
  };
}
function ls(e, t, n) {
  if (!e) {
    return e;
  }
  if (os(e)) {
    let n = {
      _placeholder: true,
      num: t.length
    };
    t.push(e);
    return n;
  }
  if (Array.isArray(e)) {
    let n = Array(e.length);
    for (let r = 0; r < e.length; r++) {
      n[r] = ls(e[r], t);
    }
    return n;
  }
  if (typeof e == `object` && !(e instanceof Date)) {
    if (e.toJSON && typeof e.toJSON == `function` && !n) {
      return ls(e.toJSON(), t, true);
    }
    let r = {};
    for (let n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        r[n] = ls(e[n], t);
      }
    }
    return r;
  }
  return e;
}
function us(e, t) {
  e.data = ds(e.data, t);
  delete e.attachments;
  return e;
}
function ds(e, t) {
  if (!e) {
    return e;
  }
  if (e && e._placeholder === true) {
    if (typeof e.num == `number` && e.num >= 0 && e.num < t.length) {
      return t[e.num];
    }
    throw Error(`illegal attachments`);
  }
  if (Array.isArray(e)) {
    for (let n = 0; n < e.length; n++) {
      e[n] = ds(e[n], t);
    }
  } else if (typeof e == `object`) {
    for (let n in e) {
      if (Object.prototype.hasOwnProperty.call(e, n)) {
        e[n] = ds(e[n], t);
      }
    }
  }
  return e;
}
var fs = s({
  Decoder: () => hs,
  Encoder: () => ms,
  PacketType: () => Q,
  isPacketValid: () => Ss,
  protocol: () => 5
});
var ps = [`connect`, `connect_error`, `disconnect`, `disconnecting`, `newListener`, `removeListener`];
var Q;
(function (e) {
  e[e.CONNECT = 0] = `CONNECT`;
  e[e.DISCONNECT = 1] = `DISCONNECT`;
  e[e.EVENT = 2] = `EVENT`;
  e[e.ACK = 3] = `ACK`;
  e[e.CONNECT_ERROR = 4] = `CONNECT_ERROR`;
  e[e.BINARY_EVENT = 5] = `BINARY_EVENT`;
  e[e.BINARY_ACK = 6] = `BINARY_ACK`;
})(Q ||= {});
var ms = class {
  constructor(e) {
    this.replacer = e;
  }
  encode(e) {
    if ((e.type === Q.EVENT || e.type === Q.ACK) && ss(e)) {
      return this.encodeAsBinary({
        type: e.type === Q.EVENT ? Q.BINARY_EVENT : Q.BINARY_ACK,
        nsp: e.nsp,
        data: e.data,
        id: e.id
      });
    } else {
      return [this.encodeAsString(e)];
    }
  }
  encodeAsString(e) {
    let t = `${e.type}`;
    if (e.type === Q.BINARY_EVENT || e.type === Q.BINARY_ACK) {
      t += `${e.attachments}-`;
    }
    if (e.nsp && e.nsp !== `/`) {
      t += `${e.nsp},`;
    }
    if (e.id != null) {
      t += e.id;
    }
    if (e.data != null) {
      t += JSON.stringify(e.data, this.replacer);
    }
    return t;
  }
  encodeAsBinary(e) {
    let t = cs(e);
    let n = this.encodeAsString(t.packet);
    let r = t.buffers;
    r.unshift(n);
    return r;
  }
};
var hs = class e extends X {
  constructor(e) {
    super();
    this.opts = Object.assign({
      reviver: undefined,
      maxAttachments: 10
    }, typeof e == `function` ? {
      reviver: e
    } : e);
  }
  add(e) {
    let t;
    if (typeof e == `string`) {
      if (this.reconstructor) {
        throw Error(`got plaintext data when reconstructing a packet`);
      }
      t = this.decodeString(e);
      let n = t.type === Q.BINARY_EVENT;
      if (n || t.type === Q.BINARY_ACK) {
        t.type = n ? Q.EVENT : Q.ACK;
        this.reconstructor = new gs(t);
      } else {
        super.emitReserved(`decoded`, t);
      }
    } else if (os(e) || e.base64) {
      if (this.reconstructor) {
        t = this.reconstructor.takeBinaryData(e);
        if (t) {
          this.reconstructor = null;
          super.emitReserved(`decoded`, t);
        }
      } else {
        throw Error(`got binary data when not reconstructing a packet`);
      }
    } else {
      throw Error(`Unknown type: ${e}`);
    }
  }
  decodeString(t) {
    let n = 0;
    let r = {
      type: Number(t.charAt(0))
    };
    if (Q[r.type] === undefined) {
      throw Error(`unknown packet type ${r.type}`);
    }
    if (r.type === Q.BINARY_EVENT || r.type === Q.BINARY_ACK) {
      let e = n + 1;
      while (t.charAt(++n) !== `-` && n != t.length);
      let i = t.substring(e, n);
      if (i != Number(i) || t.charAt(n) !== `-`) {
        throw Error(`Illegal attachments`);
      }
      let a = Number(i);
      if (!vs(a) || a < 1) {
        throw Error(`Illegal attachments`);
      }
      if (a > this.opts.maxAttachments) {
        throw Error(`too many attachments`);
      }
      r.attachments = a;
    }
    if (t.charAt(n + 1) === `/`) {
      let e = n + 1;
      while (++n && t.charAt(n) !== `,` && n !== t.length);
      r.nsp = t.substring(e, n);
    } else {
      r.nsp = `/`;
    }
    let i = t.charAt(n + 1);
    if (i !== `` && Number(i) == i) {
      let e = n + 1;
      while (++n) {
        let e = t.charAt(n);
        if (e == null || Number(e) != e) {
          --n;
          break;
        }
        if (n === t.length) {
          break;
        }
      }
      r.id = Number(t.substring(e, n + 1));
    }
    if (t.charAt(++n)) {
      let i = this.tryParse(t.substr(n));
      if (e.isPayloadValid(r.type, i)) {
        r.data = i;
      } else {
        throw Error(`invalid payload`);
      }
    }
    return r;
  }
  tryParse(e) {
    try {
      return JSON.parse(e, this.opts.reviver);
    } catch {
      return false;
    }
  }
  static isPayloadValid(e, t) {
    switch (e) {
      case Q.CONNECT:
        return bs(t);
      case Q.DISCONNECT:
        return t === undefined;
      case Q.CONNECT_ERROR:
        return typeof t == `string` || bs(t);
      case Q.EVENT:
      case Q.BINARY_EVENT:
        return Array.isArray(t) && (typeof t[0] == `number` || typeof t[0] == `string` && ps.indexOf(t[0]) === -1);
      case Q.ACK:
      case Q.BINARY_ACK:
        return Array.isArray(t);
    }
  }
  destroy() {
    this.reconstructor &&= (this.reconstructor.finishedReconstruction(), null);
  }
};
var gs = class {
  constructor(e) {
    this.packet = e;
    this.buffers = [];
    this.reconPack = e;
  }
  takeBinaryData(e) {
    this.buffers.push(e);
    if (this.buffers.length === this.reconPack.attachments) {
      let e = us(this.reconPack, this.buffers);
      this.finishedReconstruction();
      return e;
    }
    return null;
  }
  finishedReconstruction() {
    this.reconPack = null;
    this.buffers = [];
  }
};
function _s(e) {
  return typeof e == `string`;
}
var vs = Number.isInteger || function (e) {
  return typeof e == `number` && isFinite(e) && Math.floor(e) === e;
};
function ys(e) {
  return e === undefined || vs(e);
}
function bs(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function xs(e, t) {
  switch (e) {
    case Q.CONNECT:
      return t === undefined || bs(t);
    case Q.DISCONNECT:
      return t === undefined;
    case Q.EVENT:
      return Array.isArray(t) && (typeof t[0] == `number` || typeof t[0] == `string` && ps.indexOf(t[0]) === -1);
    case Q.ACK:
      return Array.isArray(t);
    case Q.CONNECT_ERROR:
      return typeof t == `string` || bs(t);
    default:
      return false;
  }
}
function Ss(e) {
  return _s(e.nsp) && ys(e.id) && xs(e.type, e.data);
}
function $(e, t, n) {
  e.on(t, n);
  return function () {
    e.off(t, n);
  };
}
var Cs = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  newListener: 1,
  removeListener: 1
});
var ws = class extends X {
  constructor(e, t, n) {
    super();
    this.connected = false;
    this.recovered = false;
    this.receiveBuffer = [];
    this.sendBuffer = [];
    this._queue = [];
    this._queueSeq = 0;
    this.ids = 0;
    this.acks = {};
    this.flags = {};
    this.io = e;
    this.nsp = t;
    if (n && n.auth) {
      this.auth = n.auth;
    }
    this._opts = Object.assign({}, n);
    if (this.io._autoConnect) {
      this.open();
    }
  }
  get disconnected() {
    return !this.connected;
  }
  subEvents() {
    if (this.subs) {
      return;
    }
    let e = this.io;
    this.subs = [$(e, `open`, this.onopen.bind(this)), $(e, `packet`, this.onpacket.bind(this)), $(e, `error`, this.onerror.bind(this)), $(e, `close`, this.onclose.bind(this))];
  }
  get active() {
    return !!this.subs;
  }
  connect() {
    if (!this.connected) {
      this.subEvents();
      if (!this.io._reconnecting) {
        this.io.open();
      }
      if (this.io._readyState === `open`) {
        this.onopen();
      }
    }
    return this;
  }
  open() {
    return this.connect();
  }
  send(...e) {
    e.unshift(`message`);
    this.emit.apply(this, e);
    return this;
  }
  emit(e, ...t) {
    if (Cs.hasOwnProperty(e)) {
      throw Error(`"${e.toString()}" is a reserved event name`);
    }
    t.unshift(e);
    if (this._opts.retries && !this.flags.fromQueue && !this.flags.volatile) {
      this._addToQueue(t);
      return this;
    }
    let n = {
      type: Q.EVENT,
      data: t
    };
    n.options = {};
    n.options.compress = this.flags.compress !== false;
    if (typeof t[t.length - 1] == `function`) {
      let e = this.ids++;
      let r = t.pop();
      this._registerAckCallback(e, r);
      n.id = e;
    }
    let r = this.io.engine?.transport?.writable;
    let i = this.connected && !this.io.engine?._hasPingExpired();
    if (!this.flags.volatile || !!r) {
      if (i) {
        this.notifyOutgoingListeners(n);
        this.packet(n);
      } else {
        this.sendBuffer.push(n);
      }
    }
    this.flags = {};
    return this;
  }
  _registerAckCallback(e, t) {
    let n = this.flags.timeout ?? this._opts.ackTimeout;
    if (n === undefined) {
      this.acks[e] = t;
      return;
    }
    let r = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let t = 0; t < this.sendBuffer.length; t++) {
        if (this.sendBuffer[t].id === e) {
          this.sendBuffer.splice(t, 1);
        }
      }
      t.call(this, Error(`operation has timed out`));
    }, n);
    let i = (...e) => {
      this.io.clearTimeoutFn(r);
      t.apply(this, e);
    };
    i.withError = true;
    this.acks[e] = i;
  }
  emitWithAck(e, ...t) {
    return new Promise((n, r) => {
      let i = (e, t) => e ? r(e) : n(t);
      i.withError = true;
      t.push(i);
      this.emit(e, ...t);
    });
  }
  _addToQueue(e) {
    let t;
    if (typeof e[e.length - 1] == `function`) {
      t = e.pop();
    }
    let n = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: false,
      args: e,
      flags: Object.assign({
        fromQueue: true
      }, this.flags)
    };
    e.push((e, ...r) => {
      this._queue[0];
      if (e === null) {
        this._queue.shift();
        if (t) {
          t(null, ...r);
        }
      } else if (n.tryCount > this._opts.retries) {
        this._queue.shift();
        if (t) {
          t(e);
        }
      }
      n.pending = false;
      return this._drainQueue();
    });
    this._queue.push(n);
    this._drainQueue();
  }
  _drainQueue(e = false) {
    if (!this.connected || this._queue.length === 0) {
      return;
    }
    let t = this._queue[0];
    if (!t.pending || e) {
      t.pending = true;
      t.tryCount++;
      this.flags = t.flags;
      this.emit.apply(this, t.args);
    }
  }
  packet(e) {
    e.nsp = this.nsp;
    this.io._packet(e);
  }
  onopen() {
    if (typeof this.auth == `function`) {
      this.auth(e => {
        this._sendConnectPacket(e);
      });
    } else {
      this._sendConnectPacket(this.auth);
    }
  }
  _sendConnectPacket(e) {
    this.packet({
      type: Q.CONNECT,
      data: this._pid ? Object.assign({
        pid: this._pid,
        offset: this._lastOffset
      }, e) : e
    });
  }
  onerror(e) {
    if (!this.connected) {
      this.emitReserved(`connect_error`, e);
    }
  }
  onclose(e, t) {
    this.connected = false;
    delete this.id;
    this.emitReserved(`disconnect`, e, t);
    this._clearAcks();
  }
  _clearAcks() {
    Object.keys(this.acks).forEach(e => {
      if (!this.sendBuffer.some(t => String(t.id) === e)) {
        let t = this.acks[e];
        delete this.acks[e];
        if (t.withError) {
          t.call(this, Error(`socket has been disconnected`));
        }
      }
    });
  }
  onpacket(e) {
    if (e.nsp === this.nsp) {
      switch (e.type) {
        case Q.CONNECT:
          if (e.data && e.data.sid) {
            this.onconnect(e.data.sid, e.data.pid);
          } else {
            this.emitReserved(`connect_error`, Error(`It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)`));
          }
          break;
        case Q.EVENT:
        case Q.BINARY_EVENT:
          this.onevent(e);
          break;
        case Q.ACK:
        case Q.BINARY_ACK:
          this.onack(e);
          break;
        case Q.DISCONNECT:
          this.ondisconnect();
          break;
        case Q.CONNECT_ERROR:
          this.destroy();
          let t = Error(e.data.message);
          t.data = e.data.data;
          this.emitReserved(`connect_error`, t);
      }
    }
  }
  onevent(e) {
    let t = e.data || [];
    if (e.id != null) {
      t.push(this.ack(e.id));
    }
    if (this.connected) {
      this.emitEvent(t);
    } else {
      this.receiveBuffer.push(Object.freeze(t));
    }
  }
  emitEvent(e) {
    if (this._anyListeners && this._anyListeners.length) {
      let t = this._anyListeners.slice();
      for (let n of t) {
        n.apply(this, e);
      }
    }
    super.emit.apply(this, e);
    if (this._pid && e.length && typeof e[e.length - 1] == `string`) {
      this._lastOffset = e[e.length - 1];
    }
  }
  ack(e) {
    let t = this;
    let n = false;
    return function (...r) {
      if (!n) {
        n = true;
        t.packet({
          type: Q.ACK,
          id: e,
          data: r
        });
      }
    };
  }
  onack(e) {
    let t = this.acks[e.id];
    if (typeof t == `function`) {
      delete this.acks[e.id];
      if (t.withError) {
        e.data.unshift(null);
      }
      t.apply(this, e.data);
    }
  }
  onconnect(e, t) {
    this.id = e;
    this.recovered = t && this._pid === t;
    this._pid = t;
    this.connected = true;
    this.emitBuffered();
    this._drainQueue(true);
    this.emitReserved(`connect`);
  }
  emitBuffered() {
    this.receiveBuffer.forEach(e => this.emitEvent(e));
    this.receiveBuffer = [];
    this.sendBuffer.forEach(e => {
      this.notifyOutgoingListeners(e);
      this.packet(e);
    });
    this.sendBuffer = [];
  }
  ondisconnect() {
    this.destroy();
    this.onclose(`io server disconnect`);
  }
  destroy() {
    this.subs &&= (this.subs.forEach(e => e()), undefined);
    this.io._destroy(this);
  }
  disconnect() {
    if (this.connected) {
      this.packet({
        type: Q.DISCONNECT
      });
    }
    this.destroy();
    if (this.connected) {
      this.onclose(`io client disconnect`);
    }
    return this;
  }
  close() {
    return this.disconnect();
  }
  compress(e) {
    this.flags.compress = e;
    return this;
  }
  get volatile() {
    this.flags.volatile = true;
    return this;
  }
  timeout(e) {
    this.flags.timeout = e;
    return this;
  }
  onAny(e) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.push(e);
    return this;
  }
  prependAny(e) {
    this._anyListeners = this._anyListeners || [];
    this._anyListeners.unshift(e);
    return this;
  }
  offAny(e) {
    if (!this._anyListeners) {
      return this;
    }
    if (e) {
      let t = this._anyListeners;
      for (let n = 0; n < t.length; n++) {
        if (e === t[n]) {
          t.splice(n, 1);
          return this;
        }
      }
    } else {
      this._anyListeners = [];
    }
    return this;
  }
  listenersAny() {
    return this._anyListeners || [];
  }
  onAnyOutgoing(e) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.push(e);
    return this;
  }
  prependAnyOutgoing(e) {
    this._anyOutgoingListeners = this._anyOutgoingListeners || [];
    this._anyOutgoingListeners.unshift(e);
    return this;
  }
  offAnyOutgoing(e) {
    if (!this._anyOutgoingListeners) {
      return this;
    }
    if (e) {
      let t = this._anyOutgoingListeners;
      for (let n = 0; n < t.length; n++) {
        if (e === t[n]) {
          t.splice(n, 1);
          return this;
        }
      }
    } else {
      this._anyOutgoingListeners = [];
    }
    return this;
  }
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  notifyOutgoingListeners(e) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      let t = this._anyOutgoingListeners.slice();
      for (let n of t) {
        n.apply(this, e.data);
      }
    }
  }
};
function Ts(e) {
  e ||= {};
  this.ms = e.min || 100;
  this.max = e.max || 10000;
  this.factor = e.factor || 2;
  this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0;
  this.attempts = 0;
}
Ts.prototype.duration = function () {
  var e = this.ms * this.factor ** +this.attempts++;
  if (this.jitter) {
    var t = Math.random();
    var n = Math.floor(t * this.jitter * e);
    e = Math.floor(t * 10) & 1 ? e + n : e - n;
  }
  return Math.min(e, this.max) | 0;
};
Ts.prototype.reset = function () {
  this.attempts = 0;
};
Ts.prototype.setMin = function (e) {
  this.ms = e;
};
Ts.prototype.setMax = function (e) {
  this.max = e;
};
Ts.prototype.setJitter = function (e) {
  this.jitter = e;
};
var Es = class extends X {
  constructor(e, t) {
    super();
    this.nsps = {};
    this.subs = [];
    if (e && typeof e == `object`) {
      t = e;
      e = undefined;
    }
    t ||= {};
    t.path = t.path || `/socket.io`;
    this.opts = t;
    xo(this, t);
    this.reconnection(t.reconnection !== false);
    this.reconnectionAttempts(t.reconnectionAttempts || Infinity);
    this.reconnectionDelay(t.reconnectionDelay || 1000);
    this.reconnectionDelayMax(t.reconnectionDelayMax || 5000);
    this.randomizationFactor(t.randomizationFactor ?? 0.5);
    this.backoff = new Ts({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    });
    this.timeout(t.timeout == null ? 20000 : t.timeout);
    this._readyState = `closed`;
    this.uri = e;
    let n = t.parser || fs;
    this.encoder = new n.Encoder();
    this.decoder = new n.Decoder();
    this._autoConnect = t.autoConnect !== false;
    if (this._autoConnect) {
      this.open();
    }
  }
  reconnection(e) {
    if (arguments.length) {
      this._reconnection = !!e;
      if (!e) {
        this.skipReconnect = true;
      }
      return this;
    } else {
      return this._reconnection;
    }
  }
  reconnectionAttempts(e) {
    if (e === undefined) {
      return this._reconnectionAttempts;
    } else {
      this._reconnectionAttempts = e;
      return this;
    }
  }
  reconnectionDelay(e) {
    var t;
    if (e === undefined) {
      return this._reconnectionDelay;
    } else {
      this._reconnectionDelay = e;
      if ((t = this.backoff) != null) {
        t.setMin(e);
      }
      return this;
    }
  }
  randomizationFactor(e) {
    var t;
    if (e === undefined) {
      return this._randomizationFactor;
    } else {
      this._randomizationFactor = e;
      if ((t = this.backoff) != null) {
        t.setJitter(e);
      }
      return this;
    }
  }
  reconnectionDelayMax(e) {
    var t;
    if (e === undefined) {
      return this._reconnectionDelayMax;
    } else {
      this._reconnectionDelayMax = e;
      if ((t = this.backoff) != null) {
        t.setMax(e);
      }
      return this;
    }
  }
  timeout(e) {
    if (arguments.length) {
      this._timeout = e;
      return this;
    } else {
      return this._timeout;
    }
  }
  maybeReconnectOnOpen() {
    if (!this._reconnecting && this._reconnection && this.backoff.attempts === 0) {
      this.reconnect();
    }
  }
  open(e) {
    if (~this._readyState.indexOf(`open`)) {
      return this;
    }
    this.engine = new $o(this.uri, this.opts);
    let t = this.engine;
    let n = this;
    this._readyState = `opening`;
    this.skipReconnect = false;
    let r = $(t, `open`, function () {
      n.onopen();
      if (e) {
        e();
      }
    });
    let i = t => {
      this.cleanup();
      this._readyState = `closed`;
      this.emitReserved(`error`, t);
      if (e) {
        e(t);
      } else {
        this.maybeReconnectOnOpen();
      }
    };
    let a = $(t, `error`, i);
    if (this._timeout !== false) {
      let e = this._timeout;
      let n = this.setTimeoutFn(() => {
        r();
        i(Error(`timeout`));
        t.close();
      }, e);
      if (this.opts.autoUnref) {
        n.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(n);
      });
    }
    this.subs.push(r);
    this.subs.push(a);
    return this;
  }
  connect(e) {
    return this.open(e);
  }
  onopen() {
    this.cleanup();
    this._readyState = `open`;
    this.emitReserved(`open`);
    let e = this.engine;
    this.subs.push($(e, `ping`, this.onping.bind(this)), $(e, `data`, this.ondata.bind(this)), $(e, `error`, this.onerror.bind(this)), $(e, `close`, this.onclose.bind(this)), $(this.decoder, `decoded`, this.ondecoded.bind(this)));
  }
  onping() {
    this.emitReserved(`ping`);
  }
  ondata(e) {
    try {
      this.decoder.add(e);
    } catch (e) {
      this.onclose(`parse error`, e);
    }
  }
  ondecoded(e) {
    go(() => {
      this.emitReserved(`packet`, e);
    }, this.setTimeoutFn);
  }
  onerror(e) {
    this.emitReserved(`error`, e);
  }
  socket(e, t) {
    let n = this.nsps[e];
    if (n) {
      if (this._autoConnect && !n.active) {
        n.connect();
      }
    } else {
      n = new ws(this, e, t);
      this.nsps[e] = n;
    }
    return n;
  }
  _destroy(e) {
    let t = Object.keys(this.nsps);
    for (let e of t) {
      if (this.nsps[e].active) {
        return;
      }
    }
    this._close();
  }
  _packet(e) {
    let t = this.encoder.encode(e);
    for (let n = 0; n < t.length; n++) {
      this.engine.write(t[n], e.options);
    }
  }
  cleanup() {
    this.subs.forEach(e => e());
    this.subs.length = 0;
    this.decoder.destroy();
  }
  _close() {
    this.skipReconnect = true;
    this._reconnecting = false;
    this.onclose(`forced close`);
  }
  disconnect() {
    return this._close();
  }
  onclose(e, t) {
    var n;
    this.cleanup();
    if ((n = this.engine) != null) {
      n.close();
    }
    this.backoff.reset();
    this._readyState = `closed`;
    this.emitReserved(`close`, e, t);
    if (this._reconnection && !this.skipReconnect) {
      this.reconnect();
    }
  }
  reconnect() {
    if (this._reconnecting || this.skipReconnect) {
      return this;
    }
    let e = this;
    if (this.backoff.attempts >= this._reconnectionAttempts) {
      this.backoff.reset();
      this.emitReserved(`reconnect_failed`);
      this._reconnecting = false;
    } else {
      let t = this.backoff.duration();
      this._reconnecting = true;
      let n = this.setTimeoutFn(() => {
        if (!e.skipReconnect) {
          this.emitReserved(`reconnect_attempt`, e.backoff.attempts);
          if (!e.skipReconnect) {
            e.open(t => {
              if (t) {
                e._reconnecting = false;
                e.reconnect();
                this.emitReserved(`reconnect_error`, t);
              } else {
                e.onreconnect();
              }
            });
          }
        }
      }, t);
      if (this.opts.autoUnref) {
        n.unref();
      }
      this.subs.push(() => {
        this.clearTimeoutFn(n);
      });
    }
  }
  onreconnect() {
    let e = this.backoff.attempts;
    this._reconnecting = false;
    this.backoff.reset();
    this.emitReserved(`reconnect`, e);
  }
};
var Ds = {};
function Os(e, t) {
  if (typeof e == `object`) {
    t = e;
    e = undefined;
  }
  t ||= {};
  let n = es(e, t.path || `/socket.io`);
  let r = n.source;
  let i = n.id;
  let a = n.path;
  let o = Ds[i] && a in Ds[i].nsps;
  let s = t.forceNew || t[`force new connection`] || t.multiplex === false || o;
  let c;
  if (s) {
    c = new Es(r, t);
  } else {
    Ds[i] ||= new Es(r, t);
    c = Ds[i];
  }
  if (n.query && !t.query) {
    t.query = n.queryKey;
  }
  return c.socket(n.path, t);
}
Object.assign(Os, {
  Manager: Es,
  Socket: ws,
  io: Os,
  connect: Os
});
var ks = 250;
function As(e, t) {
  let n = e.token ?? J();
  let r = {
    app_id: e.appId
  };
  if (n) {
    r.token = n;
  } else {
    r.anonymous_id = Zi();
  }
  let i = Os(e.serverUrl, {
    path: e.mountPath,
    transports: e.transports,
    query: r
  });
  i.on(`connect`, async () => {
    console.log(`connect`, i.id);
    return t.connect?.call(t);
  });
  i.on(`update_model`, async e => t.update_model?.call(t, e));
  i.on(`error`, async e => t.error?.call(t, e));
  i.on(`connect_error`, async e => {
    console.error(`connect_error`, e);
    return t.error?.call(t, e);
  });
  return i;
}
function js({
  config: e
}) {
  let t = {
    ...e
  };
  let n = {};
  let r = {};
  let i = {
    connect: async () => {
      let e = [];
      Object.keys(n).forEach(t => {
        let n = f(t);
        if (n.length !== 0) {
          l(t);
          n.forEach(({
            connect: t
          }) => {
            e.push((async () => t?.())());
          });
        }
      });
      await Promise.all(e);
    },
    update_model: async e => {
      let t = f(e.room).map(t => t.update_model?.call(t, e));
      await Promise.all(t);
    },
    error: async e => {
      console.error(`error`, e);
      let t = Object.values(n).flat().map(t => t.error?.call(t, e));
      await Promise.all(t);
    }
  };
  let a = As(e, i);
  function o() {
    s();
  }
  function s() {
    m();
    if (a) {
      a.disconnect();
    }
  }
  function c(e) {
    o();
    t = {
      ...t,
      ...e
    };
    a = As(t, i);
  }
  function l(e) {
    a.emit(`join`, e);
  }
  function u(e) {
    a.emit(`leave`, e);
  }
  async function d(e, t) {
    let n = JSON.stringify(t);
    return i.update_model?.call(i, {
      room: e,
      data: n
    });
  }
  function f(e) {
    return n[e] ?? [];
  }
  function p(e) {
    let t = r[e];
    if (t) {
      clearTimeout(t);
      delete r[e];
    }
  }
  function m() {
    Object.keys(r).forEach(e => {
      clearTimeout(r[e]);
      delete r[e];
      if ((n[e]?.length ?? 0) === 0) {
        delete n[e];
      }
    });
  }
  function h(e) {
    p(e);
    r[e] = setTimeout(() => {
      delete r[e];
      if (!((n[e]?.length ?? 0) > 0)) {
        u(e);
        delete n[e];
      }
    }, ks);
  }
  return {
    socket: a,
    subscribeToRoom: (e, t) => {
      if (n[e]) {
        p(e);
      } else {
        l(e);
        n[e] = [];
      }
      n[e].push(t);
      let r = false;
      return () => {
        if (!r) {
          r = true;
          n[e] = n[e]?.filter(e => e !== t) ?? [];
          if (n[e].length === 0) {
            h(e);
          }
        }
      };
    },
    updateConfig: c,
    updateModel: d,
    disconnect: s
  };
}
var Ms = {
  paypal: [`www.paypal.com`, `www.sandbox.paypal.com`],
  stripe: [`js.stripe.com`],
  wix: [`tpa.wixapps.net`]
};
async function Ns(e, t) {
  let n = (await t.getConfig())?.[e]?.script_url;
  let r;
  try {
    r = n ? new URL(n) : undefined;
  } catch {
    r = undefined;
  }
  if (!r || r.protocol !== `https:` || r.port !== `` || r.username !== `` || r.password !== `` || !Ms[e].includes(r.hostname)) {
    let t = {
      paypal: `PayPal`,
      stripe: `Stripe`,
      wix: `Wix`
    }[e];
    throw Error(`The payments config has no valid ${t} script URL`);
  }
  return r.href;
}
function Ps() {
  return window;
}
var Fs = new Map();
var Is = e => {
  let t = Fs.get(e);
  if (!t) {
    t = new Promise((t, n) => {
      let r = document.createElement(`script`);
      r.src = e;
      r.async = true;
      r.onload = () => t();
      r.onerror = () => {
        Fs.delete(e);
        r.remove();
        n(Error(`Failed to load ${e}`));
      };
      document.head.appendChild(r);
    });
    Fs.set(e, t);
  }
  return t;
};
async function Ls(e, t, n) {
  if (!t()) {
    await n(e);
  }
  let r = t();
  if (!r) {
    throw Error(`${e} loaded but didn't define its global`);
  }
  return r;
}
var Rs = new Map();
var zs = Promise.resolve();
var Bs = null;
function Vs(e, t, n, r) {
  let i = zs.then(async () => {
    let i = await Ls(t, () => Ps().Stripe, r.loadScript);
    let a = Rs.get(n.publishable_key);
    if (!a) {
      a = i(n.publishable_key);
      Rs.set(n.publishable_key, a);
    }
    let o = a.initEmbeddedCheckout ?? a.createEmbeddedCheckoutPage;
    if (typeof o != `function`) {
      throw Error(`Stripe.js doesn't support Embedded Checkout`);
    }
    Bs?.destroy();
    let s = await o.call(a, {
      fetchClientSecret: () => Promise.resolve(n.client_secret)
    });
    try {
      s.mount(e);
    } catch (e) {
      s.destroy();
      throw e;
    }
    let c = false;
    let l = {
      destroy() {
        if (!c) {
          c = true;
          if (Bs === l) {
            Bs = null;
          }
          s.destroy();
        }
      },
      setDisabled: () => undefined
    };
    Bs = l;
    return l;
  });
  zs = i.catch(() => undefined);
  return i;
}
async function Hs(e, t, n, r, i, a, o) {
  let s = await Ls(t, () => Ps().paypal, o.loadScript);
  if (typeof s.createInstance != `function`) {
    throw Error(`Another PayPal JS SDK version is already loaded on this page. Remove it to use mountCheckout().`);
  }
  let c = r.intent === `subscription`;
  let l = await s.createInstance({
    clientId: r.client_id,
    merchantId: r.merchant_id,
    ...(r.partner_attribution_id ? {
      partnerAttributionId: r.partner_attribution_id
    } : {}),
    components: [c ? `paypal-subscriptions` : `paypal-payments`],
    pageType: `checkout`
  });
  if (!(await l.findEligibleMethods({
    currencyCode: n.toUpperCase(),
    ...(c ? {
      paymentFlow: `RECURRING_PAYMENT`
    } : {})
  })).isEligible(`paypal`)) {
    throw Error(`PayPal isn't available for this checkout`);
  }
  let u = c ? l.createPayPalSubscriptionPaymentSession ?? l.createPayPalSubscriptionSession : l.createPayPalOneTimePaymentSession;
  if (typeof u != `function`) {
    throw Error(`The loaded PayPal JS SDK can't create this checkout`);
  }
  let d = false;
  let f = false;
  let p = false;
  let m = false;
  let h = typeof i == `string` ? i : undefined;
  let g = e => {
    if (!d) {
      try {
        e();
      } catch (e) {
        console.error(`[Base44 SDK] A mountCheckout() callback threw`, e);
      }
    }
  };
  let _ = document.createElement(`paypal-button`);
  let v = u.call(l, {
    async onApprove() {
      f = true;
      _.disabled = true;
      let e;
      try {
        if (!h) {
          throw Error(`PayPal approved a checkout that wasn't created`);
        }
        e = await o.completeCheckout(h);
      } catch (e) {
        f = false;
        _.disabled = false;
        g(() => a.onError?.call(a, e));
        return;
      }
      f = false;
      p = true;
      g(() => a.onComplete?.call(a, e));
    },
    onCancel() {
      g(() => a.onCancel?.call(a));
    },
    onError(e) {
      g(() => a.onError?.call(a, e));
    }
  });
  _.setAttribute(`type`, c ? `subscribe` : `pay`);
  let y = () => {
    if (p || f || m || _.disabled) {
      return;
    }
    m = true;
    let e = Promise.resolve().then(typeof i == `string` ? () => i : i).then(e => {
      h = e;
      if (c) {
        return {
          subscriptionId: e
        };
      } else {
        return {
          orderId: e
        };
      }
    });
    let t = e => g(() => a.onError?.call(a, e));
    try {
      Promise.resolve(v.start({
        presentationMode: `auto`
      }, e)).catch(t).finally(() => {
        m = false;
      });
    } catch (e) {
      m = false;
      t(e);
    }
  };
  _.addEventListener(`click`, y);
  e.appendChild(_);
  return {
    destroy() {
      var e;
      if (!d) {
        d = true;
        _.removeEventListener(`click`, y);
        _.remove();
        if ((e = v.destroy) != null) {
          e.call(v);
        }
      }
    },
    setDisabled(e) {
      if (!f && !p) {
        _.disabled = e;
      }
    }
  };
}
var Us = `https://www.wixapis.com/oauth2/token`;
var Ws = 60000;
var Gs = new Map();
async function Ks(e) {
  let t = await fetch(Us, {
    method: `POST`,
    headers: {
      "Content-Type": `application/json`
    },
    body: JSON.stringify(e)
  });
  if (!t.ok) {
    throw Error(`The Wix ${e.grantType} token request failed with status ${t.status}`);
  }
  let n = await t.json();
  return {
    accessToken: n.access_token,
    refreshToken: n.refresh_token,
    expiresAt: Date.now() + n.expires_in * 1000
  };
}
async function qs(e, t) {
  if (t) {
    try {
      return await Ks({
        refresh_token: t.refreshToken,
        grantType: `refresh_token`
      });
    } catch {}
  }
  return Ks({
    clientId: e,
    grantType: `anonymous`
  });
}
function Js(e) {
  return async ({
    renew: t = false
  } = {}) => {
    let n = Gs.get(e) ?? {};
    Gs.set(e, n);
    if (t && n.tokens) {
      n.tokens = {
        ...n.tokens,
        expiresAt: 0
      };
    }
    let {
      tokens: r
    } = n;
    if (r && r.expiresAt - Ws > Date.now()) {
      return r.accessToken;
    } else {
      n.pending ??= qs(e, r).then(e => n.tokens = e).finally(() => n.pending = undefined);
      return (await n.pending).accessToken;
    }
  };
}
var Ys = [1000, 2000];
async function Xs(e) {
  for (let t of Ys) {
    try {
      return await e();
    } catch (e) {
      let n = e?.status;
      if (typeof n == `number` && n >= 400 && n < 500) {
        throw e;
      }
      await new Promise(e => setTimeout(e, t));
    }
  }
  return e();
}
async function Zs(e, t, n, r, i, a) {
  let o = await Ls(t, () => Ps().wpe, a.loadScript);
  let s = (document.documentElement?.lang || navigator.language || `en`).split(`-`)[0];
  let c = o({
    getAccessToken: Js(r),
    locale: s
  }).create(`checkout`, {
    intentId: n
  });
  let l = false;
  let u = false;
  let d = false;
  let f = false;
  let p = e => {
    if (!l) {
      try {
        e();
      } catch (e) {
        console.error(`[Base44 SDK] A mountCheckout() callback threw`, e);
      }
    }
  };
  let m = false;
  let h = false;
  let g = () => {
    if (m && u !== h) {
      h = u;
      p(() => i.onReadyChange?.call(i, u));
    }
  };
  c.on(`ready`, () => {
    u = true;
    g();
  });
  c.on(`loaderror`, () => {
    u = false;
    g();
  });
  let _ = document.createElement(`div`);
  e.appendChild(_);
  try {
    await c.mount(_);
  } catch (e) {
    _.remove();
    c.destroy();
    throw e;
  }
  setTimeout(() => {
    m = true;
    g();
  });
  return {
    pay() {
      if (l || !u || d || f) {
        return Promise.resolve();
      } else {
        d = true;
        return new Promise(e => e(c.confirmPayment())).then(async ({
          status: e
        }) => {
          if (e !== `succeeded`) {
            p(() => i.onCancel?.call(i));
            return;
          }
          f = true;
          let t = await Xs(() => a.completeCheckout(n));
          p(() => i.onComplete?.call(i, t));
        }).catch(e => {
          f = true;
          p(() => i.onError?.call(i, e));
        }).finally(() => {
          d = false;
        });
      }
    },
    destroy() {
      if (!l) {
        l = true;
        _.remove();
        c.destroy();
      }
    },
    setDisabled: () => undefined
  };
}
function Qs(e, t) {
  return async () => {
    let n = await e.createCheckout();
    let r = n?.embedded;
    if (r?.provider !== `paypal` || r.intent !== e.intent || r.merchant_id !== t.merchant_id || n.currency?.toLowerCase() !== e.currency.toLowerCase()) {
      throw Error(`createCheckout() returned a checkout that doesn't match the PayPal button. Check its provider, intent and currency.`);
    }
    return n.checkout_id;
  };
}
async function $s(e, t) {
  if (typeof window > `u` || typeof document > `u`) {
    return;
  }
  let n = () => ({
    paypal: Ps().paypal,
    stripe: Ps().Stripe,
    wix: Ps().wpe
  })[e];
  try {
    if (!n()) {
      await t.loadScript(await Ns(e, t));
    }
  } catch {}
}
async function ec(e, t, n, r) {
  if (typeof window > `u` || typeof document > `u`) {
    throw Error(`mountCheckout() requires a browser environment`);
  }
  if (!e) {
    throw Error(`mountCheckout() requires an element to render in`);
  }
  if (`createCheckout` in t) {
    return tc(e, t, n, r);
  }
  let i = t?.embedded;
  if (!i) {
    throw Error(`This checkout isn't embedded. Create it with presentation: 'embedded', or send the buyer to its redirect_url.`);
  }
  switch (i.provider) {
    case `stripe`:
      return Vs(e, await Ns(`stripe`, r), i, r);
    case `paypal`:
      return Hs(e, await Ns(`paypal`, r), t.currency, i, t.checkout_id, n, r);
    case `wix`:
      if (!i.client_id) {
        throw Error(`This Base44 Payments checkout has no client ID to render with`);
      }
      return Zs(e, await Ns(`wix`, r), t.checkout_id, i.client_id, n, r);
    default:
      throw Error(`Embedded checkout isn't supported for provider ${i.provider}`);
  }
}
async function tc(e, t, n, r) {
  if (t.provider !== `paypal` || typeof t.createCheckout != `function`) {
    throw Error(`Only PayPal can create its checkout on click`);
  }
  let i = await Ns(`paypal`, r);
  let a = (await r.getConfig())?.paypal?.button;
  if (!a?.client_id || !a.merchant_id) {
    throw Error(`PayPal isn't ready to take payments in this app yet`);
  }
  let o = {
    provider: `paypal`,
    ...a,
    intent: t.intent
  };
  return Hs(e, i, t.currency, o, Qs(t, a), n, r);
}
function nc(e, t) {
  if (!e || typeof e != `string`) {
    throw Error(`${t} is required and must be a string`);
  }
  return encodeURIComponent(e);
}
function rc(e, t) {
  let n = `/apps/${t}/payments`;
  return {
    async completeCheckout(t) {
      let r = nc(t, `Checkout ID`);
      return e.post(`${n}/checkout-sessions/${r}/complete`);
    },
    async listPurchases(t = {}) {
      return e.get(`${n}/purchases`, {
        params: t
      });
    },
    async createCheckout(t) {
      return e.post(`${n}/checkout-sessions`, t);
    },
    async refund(t) {
      return e.post(`${n}/refunds`, t);
    },
    async cancelSubscription(t, r = {}) {
      let i = nc(t, `Subscription ID`);
      return e.post(`${n}/subscriptions/${i}/cancel`, r);
    },
    async pauseSubscription(t) {
      let r = nc(t, `Subscription ID`);
      return e.post(`${n}/subscriptions/${r}/pause`);
    },
    async resumeSubscription(t) {
      let r = nc(t, `Subscription ID`);
      return e.post(`${n}/subscriptions/${r}/resume`);
    }
  };
}
function ic(e, t) {
  let n = rc(e, t);
  let r;
  let i = () => {
    r ??= e.get(`/apps/${t}/payments/config`).catch(e => {
      r = undefined;
      throw e;
    });
    return r;
  };
  return {
    completeCheckout: n.completeCheckout,
    listPurchases: n.listPurchases,
    mountCheckout(e, t, r = {}) {
      return ec(e, t, r, {
        completeCheckout: n.completeCheckout,
        getConfig: i,
        loadScript: Is
      });
    },
    preloadCheckout(e) {
      return $s(e, {
        getConfig: i,
        loadScript: Is
      });
    }
  };
}
function ac(e, t) {
  return rc(e, t);
}
if (!globalThis.EventTarget || !globalThis.Event) {
  console.error(`
  PartySocket requires a global 'EventTarget' class to be available!
  You can polyfill this global by adding this to your code before any partysocket imports: 
  
  \`\`\`
  import 'partysocket/event-target-polyfill';
  \`\`\`
  Please file an issue at https://github.com/partykit/partykit if you're still having trouble.
`);
}
var oc = class extends Event {
  message;
  error;
  constructor(e, t) {
    super(`error`, t);
    this.message = e.message;
    this.error = e;
  }
};
var sc = class extends Event {
  code;
  reason;
  wasClean = true;
  constructor(e = 1000, t = ``, n) {
    super(`close`, n);
    this.code = e;
    this.reason = t;
  }
};
var cc = {
  Event,
  ErrorEvent: oc,
  CloseEvent: sc
};
function lc(e, t) {
  if (!e) {
    throw Error(t);
  }
}
function uc(e) {
  return new e.constructor(e.type, e);
}
function dc(e) {
  if (`data` in e) {
    return new MessageEvent(e.type, e);
  } else if (`code` in e || `reason` in e) {
    return new sc(e.code || 1999, e.reason || `unknown reason`, e);
  } else if (`error` in e) {
    return new oc(e.error, e);
  } else {
    return new Event(e.type, e);
  }
}
var fc = typeof process < `u` && process.versions?.node !== undefined && typeof document > `u` ? dc : uc;
var pc = {
  maxReconnectionDelay: 10000,
  minReconnectionDelay: 1000 + Math.random() * 4000,
  minUptime: 5000,
  reconnectionDelayGrowFactor: 1.3,
  connectionTimeout: 4000,
  maxRetries: Infinity,
  maxEnqueuedMessages: Infinity,
  startClosed: false,
  debug: false
};
var mc = false;
var hc = class e extends EventTarget {
  _ws;
  _retryCount = -1;
  _uptimeTimeout;
  _connectTimeout;
  _shouldReconnect = true;
  _connectLock = false;
  _binaryType = `blob`;
  _closeCalled = false;
  _messageQueue = [];
  _url;
  _protocols;
  _options;
  constructor(e, t, n = {}) {
    super();
    this._url = e;
    this._protocols = t;
    this._options = n;
    if (this._options.startClosed) {
      this._shouldReconnect = false;
    }
    this._connect();
  }
  static get CONNECTING() {
    return 0;
  }
  static get OPEN() {
    return 1;
  }
  static get CLOSING() {
    return 2;
  }
  static get CLOSED() {
    return 3;
  }
  get CONNECTING() {
    return e.CONNECTING;
  }
  get OPEN() {
    return e.OPEN;
  }
  get CLOSING() {
    return e.CLOSING;
  }
  get CLOSED() {
    return e.CLOSED;
  }
  get binaryType() {
    if (this._ws) {
      return this._ws.binaryType;
    } else {
      return this._binaryType;
    }
  }
  set binaryType(e) {
    this._binaryType = e;
    if (this._ws) {
      this._ws.binaryType = e;
    }
  }
  get retryCount() {
    return Math.max(this._retryCount, 0);
  }
  get bufferedAmount() {
    return this._messageQueue.reduce((e, t) => {
      if (typeof t == `string`) {
        e += t.length;
      } else if (t instanceof Blob) {
        e += t.size;
      } else {
        e += t.byteLength;
      }
      return e;
    }, 0) + (this._ws ? this._ws.bufferedAmount : 0);
  }
  get extensions() {
    if (this._ws) {
      return this._ws.extensions;
    } else {
      return ``;
    }
  }
  get protocol() {
    if (this._ws) {
      return this._ws.protocol;
    } else {
      return ``;
    }
  }
  get readyState() {
    if (this._ws) {
      return this._ws.readyState;
    } else if (this._options.startClosed) {
      return e.CLOSED;
    } else {
      return e.CONNECTING;
    }
  }
  get url() {
    if (this._ws) {
      return this._ws.url;
    } else {
      return ``;
    }
  }
  get shouldReconnect() {
    return this._shouldReconnect;
  }
  onclose = null;
  onerror = null;
  onmessage = null;
  onopen = null;
  close(e = 1000, t) {
    this._closeCalled = true;
    this._shouldReconnect = false;
    this._clearTimeouts();
    if (this._ws) {
      if (this._ws.readyState === this.CLOSED) {
        this._debug(`close: already closed`);
      } else {
        this._ws.close(e, t);
      }
    } else {
      this._debug(`close enqueued: no ws instance`);
    }
  }
  reconnect(e, t) {
    this._shouldReconnect = true;
    this._closeCalled = false;
    this._retryCount = -1;
    if (!!this._ws && this._ws.readyState !== this.CLOSED) {
      this._disconnect(e, t);
    }
    this._connect();
  }
  send(e) {
    if (this._ws && this._ws.readyState === this.OPEN) {
      this._debug(`send`, e);
      this._ws.send(e);
    } else {
      let {
        maxEnqueuedMessages: t = pc.maxEnqueuedMessages
      } = this._options;
      if (this._messageQueue.length < t) {
        this._debug(`enqueue`, e);
        this._messageQueue.push(e);
      }
    }
  }
  _debug(...e) {
    if (this._options.debug) {
      console.log.apply(console, [`RWS>`, ...e]);
    }
  }
  _getNextDelay() {
    let {
      reconnectionDelayGrowFactor: e = pc.reconnectionDelayGrowFactor,
      minReconnectionDelay: t = pc.minReconnectionDelay,
      maxReconnectionDelay: n = pc.maxReconnectionDelay
    } = this._options;
    let r = 0;
    if (this._retryCount > 0) {
      r = t * e ** (this._retryCount - 1);
      if (r > n) {
        r = n;
      }
    }
    this._debug(`next delay`, r);
    return r;
  }
  _wait() {
    return new Promise(e => {
      setTimeout(e, this._getNextDelay());
    });
  }
  _getNextProtocols(e) {
    if (!e) {
      return Promise.resolve(null);
    }
    if (typeof e == `string` || Array.isArray(e)) {
      return Promise.resolve(e);
    }
    if (typeof e == `function`) {
      let t = e();
      if (!t) {
        return Promise.resolve(null);
      }
      if (typeof t == `string` || Array.isArray(t)) {
        return Promise.resolve(t);
      }
      if (t.then) {
        return t;
      }
    }
    throw Error(`Invalid protocols`);
  }
  _getNextUrl(e) {
    if (typeof e == `string`) {
      return Promise.resolve(e);
    }
    if (typeof e == `function`) {
      let t = e();
      if (typeof t == `string`) {
        return Promise.resolve(t);
      }
      if (t.then) {
        return t;
      }
    }
    throw Error(`Invalid URL`);
  }
  _connect() {
    if (this._connectLock || !this._shouldReconnect) {
      return;
    }
    this._connectLock = true;
    let {
      maxRetries: e = pc.maxRetries,
      connectionTimeout: t = pc.connectionTimeout
    } = this._options;
    if (this._retryCount >= e) {
      this._debug(`max retries reached`, this._retryCount, `>=`, e);
    } else {
      this._retryCount++;
      this._debug(`connect`, this._retryCount);
      this._removeListeners();
      this._wait().then(() => Promise.all([this._getNextUrl(this._url), this._getNextProtocols(this._protocols || null)])).then(([e, n]) => {
        if (this._closeCalled) {
          this._connectLock = false;
          return;
        }
        if (!this._options.WebSocket && typeof WebSocket > `u` && !mc) {
          console.error(`‼️ No WebSocket implementation available. You should define options.WebSocket. 

For example, if you're using node.js, run \`npm install ws\`, and then in your code:

import PartySocket from 'partysocket';
import WS from 'ws';

const partysocket = new PartySocket({
  host: "127.0.0.1:1999",
  room: "test-room",
  WebSocket: WS
});

`);
          mc = true;
        }
        let r = this._options.WebSocket || WebSocket;
        this._debug(`connect`, {
          url: e,
          protocols: n
        });
        this._ws = n ? new r(e, n) : new r(e);
        this._ws.binaryType = this._binaryType;
        this._connectLock = false;
        this._addListeners();
        this._connectTimeout = setTimeout(() => this._handleTimeout(), t);
      }).catch(e => {
        this._connectLock = false;
        this._handleError(new cc.ErrorEvent(Error(e.message), this));
      });
    }
  }
  _handleTimeout() {
    this._debug(`timeout event`);
    this._handleError(new cc.ErrorEvent(Error(`TIMEOUT`), this));
  }
  _disconnect(e = 1000, t) {
    this._clearTimeouts();
    if (this._ws) {
      this._removeListeners();
      try {
        this._ws.close(e, t);
        this._handleClose(new cc.CloseEvent(e, t, this));
      } catch {}
    }
  }
  _acceptOpen() {
    this._debug(`accept open`);
    this._retryCount = 0;
  }
  _handleOpen = e => {
    this._debug(`open event`);
    let {
      minUptime: t = pc.minUptime
    } = this._options;
    clearTimeout(this._connectTimeout);
    this._uptimeTimeout = setTimeout(() => this._acceptOpen(), t);
    lc(this._ws, `WebSocket is not defined`);
    this._ws.binaryType = this._binaryType;
    this._messageQueue.forEach(e => this._ws?.send(e));
    this._messageQueue = [];
    if (this.onopen) {
      this.onopen(e);
    }
    this.dispatchEvent(fc(e));
  };
  _handleMessage = e => {
    this._debug(`message event`);
    if (this.onmessage) {
      this.onmessage(e);
    }
    this.dispatchEvent(fc(e));
  };
  _handleError = e => {
    this._debug(`error event`, e.message);
    this._disconnect(undefined, e.message === `TIMEOUT` ? `timeout` : undefined);
    if (this.onerror) {
      this.onerror(e);
    }
    this._debug(`exec error listeners`);
    this.dispatchEvent(fc(e));
    this._connect();
  };
  _handleClose = e => {
    this._debug(`close event`);
    this._clearTimeouts();
    if (this._shouldReconnect) {
      this._connect();
    }
    if (this.onclose) {
      this.onclose(e);
    }
    this.dispatchEvent(fc(e));
  };
  _removeListeners() {
    if (this._ws) {
      this._debug(`removeListeners`);
      this._ws.removeEventListener(`open`, this._handleOpen);
      this._ws.removeEventListener(`close`, this._handleClose);
      this._ws.removeEventListener(`message`, this._handleMessage);
      this._ws.removeEventListener(`error`, this._handleError);
    }
  }
  _addListeners() {
    if (this._ws) {
      this._debug(`addListeners`);
      this._ws.addEventListener(`open`, this._handleOpen);
      this._ws.addEventListener(`close`, this._handleClose);
      this._ws.addEventListener(`message`, this._handleMessage);
      this._ws.addEventListener(`error`, this._handleError);
    }
  }
  _clearTimeouts() {
    clearTimeout(this._connectTimeout);
    clearTimeout(this._uptimeTimeout);
  }
};
var gc = new Set([`then`, `catch`, `finally`, `toJSON`, `asymmetricMatch`, `nodeType`, `constructor`]);
function _c(e, t) {
  return typeof t == `string` && !(t in e) && !gc.has(t) && !t.startsWith(`$$`) && !t.startsWith(`@@`);
}
function vc(e, t) {
  return new Proxy(e, {
    get(e, n) {
      if (_c(e, n)) {
        return e => t(n, e);
      } else {
        return Reflect.get(e, n);
      }
    }
  });
}
var yc = 1000;
var bc = 3000;
var xc = new Set([405, 409, 422, 503]);
var Sc = new Set([400, 403, 404]);
function Cc(e) {
  let t = e && typeof e == `object` ? e.status : undefined;
  if (typeof t == `number`) {
    return t;
  } else {
    return undefined;
  }
}
function wc(e) {
  if (e instanceof Error) {
    return e;
  } else {
    return Error(String(e));
  }
}
var Tc = class {
  constructor(e, t, n, r, i) {
    this.onClose = i;
    this.listeners = new Set();
    this.heartbeat = null;
    this.closed = false;
    this.id = r?.id ?? crypto.randomUUID();
    let a = n.transport === `proxy`;
    let o = new hc(async () => {
      var r;
      if (this.closed) {
        throw Error(`Actor connection is closed`);
      }
      if (!a) {
        try {
          let {
            websocket_url: r,
            token: i
          } = await n.mintConnectionToken(e, t, this.id);
          return `${r}${r.includes(`?`) ? `&` : `?`}token=${encodeURIComponent(i)}`;
        } catch (e) {
          let t = Cc(e);
          if (n.transport === `direct` || t === undefined || !xc.has(t)) {
            if (t !== undefined && Sc.has(t)) {
              this.close();
            }
            try {
              if ((r = n.onMintError) != null) {
                r.call(n, wc(e));
              }
            } catch {}
            throw e;
          }
          a = true;
        }
      }
      return Dc(n.host, e, t, this.id, n.appId, n.getAuthToken(), n.functionsVersion);
    });
    this.ws = o;
    let s = Date.now();
    let c = () => {
      s = Date.now();
    };
    o.addEventListener(`open`, c);
    o.addEventListener(`message`, e => {
      c();
      let t;
      try {
        t = JSON.parse(e.data);
      } catch {
        return;
      }
      if ((t && typeof t == `object` ? t.type : undefined) !== `__pong`) {
        for (let e of this.listeners) {
          e(t);
        }
      }
    });
    this.heartbeat = setInterval(() => {
      if (Date.now() - s > bc) {
        c();
        if (o.readyState === o.OPEN) {
          o.reconnect();
        }
      } else {
        try {
          o.send(JSON.stringify({
            type: `__ping`
          }));
        } catch {}
      }
    }, yc);
  }
  subscribe(e) {
    this.listeners.add(e);
    return {
      unsubscribe: () => {
        this.listeners.delete(e);
      }
    };
  }
  send(e) {
    if (!this.closed) {
      this.ws.send(JSON.stringify(e));
    }
  }
  close() {
    if (!this.closed) {
      this.closed = true;
      this.heartbeat &&= (clearInterval(this.heartbeat), null);
      this.listeners.clear();
      this.ws.close();
      this.onClose();
    }
  }
};
function Ec(e, t, n, r) {
  let i = null;
  return vc({
    connect(a) {
      if (i) {
        return i;
      }
      let o = new Tc(e, t, n, a, () => {
        r.delete(o);
        if (i === o) {
          i = null;
        }
      });
      i = o;
      r.add(o);
      return o;
    }
  }, (r, i) => n.callMethod(e, t, r, i));
}
function Dc(e, t, n, r, i, a, o) {
  let s = e.replace(/^(http|https|ws|wss):\/\//, ``);
  if (s.endsWith(`/`)) {
    s = s.slice(0, -1);
  }
  let c = s.startsWith(`localhost:`) || s.startsWith(`127.0.0.1:`) || s.startsWith(`192.168.`) || s.startsWith(`10.`) || s.startsWith(`172.`) && s.split(`.`)[1] >= `16` && s.split(`.`)[1] <= `31` || s.startsWith(`[::ffff:7f00:1]:`);
  let l = new URLSearchParams([[`_pk`, r], [`app_id`, i], [`handler`, t]]);
  if (a) {
    l.append(`token`, a);
  }
  if (o) {
    l.append(`fv`, o);
  }
  return `${c ? `ws` : `wss`}://${s}/parties/${t}/${n}?${l}`;
}
function Oc(e, t) {
  if (e && !e.startsWith(`/`)) {
    return e;
  } else {
    return t ?? e;
  }
}
function kc(e) {
  let t = new Set();
  return {
    module: new Proxy({}, {
      get(n, r) {
        if (typeof r == `string` && r !== `then`) {
          return n => Ec(r, n, e, t);
        }
      }
    }),
    closeAll: () => {
      for (let e of [...t]) {
        e.close();
      }
    }
  };
}
function Ac(e) {
  return new Proxy({}, {
    get(t, n) {
      if (typeof n == `string` && n !== `then`) {
        return t => vc({}, (r, i) => e(n, t, r, i));
      }
    }
  });
}
function jc(e) {
  return Mc(e, {
    sendBuildCommit: true
  });
}
function Mc(e, {
  sendBuildCommit: t
}) {
  let {
    serverUrl: n = `https://base44.app`,
    appId: r,
    analytics: i,
    token: a,
    serviceToken: o,
    requiresAuth: s = false,
    appBaseUrl: c,
    options: l,
    functionsVersion: u,
    headers: d
  } = e;
  let f = typeof c == `string` ? c : ``;
  let p = {
    serverUrl: n,
    mountPath: `/ws-user-apps/socket.io/`,
    transports: [`websocket`],
    appId: r,
    token: a
  };
  let h = null;
  let g = () => {
    h ||= js({
      config: p
    });
    return h;
  };
  let _ = Object.entries(d ?? {}).find(([e]) => e.toLowerCase() === Ma.toLowerCase());
  let v = _ ? {
    [Ma]: _[1]
  } : t ? Pa() : {};
  let y = {
    ...(_ ? {} : v),
    ...d,
    "X-App-Id": String(r)
  };
  let b = d?.[`Base44-State`];
  let x = b ? {
    "Base44-State": b
  } : {};
  let S = u ? {
    ...y,
    "Base44-Functions-Version": u
  } : y;
  let C = ra({
    baseURL: `${n}/api`,
    headers: y,
    token: a,
    onError: l?.onError
  });
  let w = ra({
    baseURL: `${n}/api`,
    headers: S,
    token: a,
    interceptResponses: false,
    onError: l?.onError
  });
  let ee = {
    ...y,
    ...(a ? {
      "on-behalf-of": `Bearer ${a}`
    } : {})
  };
  let T = ra({
    baseURL: `${n}/api`,
    headers: ee,
    token: o,
    onError: l?.onError
  });
  let E = ra({
    baseURL: `${n}/api`,
    headers: S,
    token: o,
    interceptResponses: false
  });
  let D = e => async (t, n, i, a) => (await e.post(`/apps/${r}/actors/${encodeURIComponent(t)}/rooms/${encodeURIComponent(n)}/requests`, JSON.stringify({
    method: i,
    args: a
  }), {
    headers: {
      "Content-Type": `application/json`,
      ...(u ? {
        "Base44-Functions-Version": u
      } : {})
    }
  }))?.reply ?? undefined;
  let O = ra({
    baseURL: `${n}/api`,
    headers: y
  });
  let k = ya(C, w, r, {
    appBaseUrl: f,
    serverUrl: n,
    token: a
  });
  if (typeof window < `u`) {
    let e = a || J();
    if (e) {
      k.setToken(e);
    }
  }
  let A = kc({
    appId: r,
    host: Oc(n, typeof window < `u` ? window.location?.origin : undefined),
    functionsVersion: u,
    getAuthToken: () => a || J(),
    mintConnectionToken: async (e, t, n) => {
      let i = a || J();
      return await O.post(`/apps/${r}/actors/${encodeURIComponent(e)}/connection-token`, {
        room: t,
        connection_id: n
      }, {
        headers: {
          ...(i ? {
            Authorization: `Bearer ${i}`
          } : {}),
          ...(u ? {
            "Base44-Functions-Version": u
          } : {})
        }
      });
    },
    transport: l?.actorsTransport,
    onMintError: l?.onError,
    callMethod: D(C)
  });
  let j = {
    entities: ia({
      axios: C,
      appId: r,
      getSocket: g
    }),
    integrations: ua(C, r),
    connectors: Oa(C, r),
    auth: k,
    functions: Fa(w, r, {
      getAuthHeaders: () => {
        let e = {
          ...v,
          ...Qi
        };
        let t = a || J();
        if (t) {
          e.Authorization = `Bearer ${t}`;
        }
        return e;
      },
      baseURL: w.defaults?.baseURL
    }),
    agents: Ia({
      axios: C,
      getSocket: g,
      appId: r,
      serverUrl: n,
      token: a
    }),
    aiGateway: Ra({
      serverUrl: n,
      token: a,
      appId: r,
      headers: x
    }),
    appLogs: za(C, r),
    app: Ba(C, r),
    mcp: Va(C, r),
    users: Ha(C, r),
    payments: ic(C, r),
    analytics: Fi({
      axiosClient: C,
      serverUrl: n,
      appId: r,
      userAuthModule: k,
      enabled: i?.enabled ?? true
    }),
    actors: A.module,
    cleanup: () => {
      j.analytics.cleanup();
      A.closeAll();
      if (h) {
        h.disconnect();
      }
    }
  };
  let M = {
    entities: ia({
      axios: T,
      appId: r,
      getSocket: g
    }),
    integrations: ua(T, r),
    sso: ba(T, r),
    browser: xa(T),
    voice: Ca(T, {
      functionsVersion: u
    }),
    appConnections: m(T, r),
    liveSessions: Sa(T, {
      functionsVersion: u
    }),
    connectors: Ta(T, r),
    functions: Fa(E, r, {
      getAuthHeaders: () => {
        let e = {
          ...Qi
        };
        if (o) {
          e.Authorization = `Bearer ${o}`;
        }
        return e;
      },
      baseURL: E.defaults?.baseURL
    }),
    agents: Ia({
      axios: T,
      getSocket: g,
      appId: r,
      serverUrl: n,
      token: a
    }),
    aiGateway: Ra({
      serverUrl: n,
      token: o,
      appId: r,
      headers: x
    }),
    appLogs: za(T, r),
    payments: ac(T, r),
    actors: Ac(D(T)),
    cleanup: () => {
      if (h) {
        h.disconnect();
      }
    }
  };
  if (s && typeof window < `u`) {
    setTimeout(async () => {
      try {
        if (!(await j.auth.isAuthenticated())) {
          j.auth.redirectToLogin(window.location.href);
        }
      } catch (e) {
        console.error(`Authentication check failed:`, e);
        j.auth.redirectToLogin(window.location.href);
      }
    }, 0);
  }
  return {
    ...j,
    fetchWithAuth: ka({
      axios: C,
      serviceRoleAxios: T,
      appId: String(r),
      serverUrl: n,
      functionsVersion: u,
      platformHeaders: d
    }),
    setToken(e) {
      j.auth.setToken(e);
      if (h) {
        h.updateConfig({
          token: e
        });
      }
      p.token = e;
    },
    getConfig() {
      return {
        serverUrl: n,
        appId: r,
        requiresAuth: s
      };
    },
    get asServiceRole() {
      if (!o) {
        throw Error(`Service token is required to use asServiceRole. Move this call to a backend function and use createClientFromRequest().`);
      }
      return M;
    }
  };
}
export { o as a, d as i, J as n, s as o, p as r, l as s, jc as t };