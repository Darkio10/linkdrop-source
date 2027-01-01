import { a as e, i as t, r as n, s as r } from "./dist-C9x2Kq7m.js";
import { t as i } from "./useRouter-DRjMuP1E.js";
function a(e) {
  return e[e.length - 1];
}
function o(e, t) {
  if (typeof e == `function`) {
    return e(t);
  } else {
    return e;
  }
}
var s = Object.prototype.hasOwnProperty;
function c(e) {
  for (let t in e) {
    if (s.call(e, t)) {
      return true;
    }
  }
  return false;
}
var l = () => Object.create(null);
var u = (e, t) => d(e, t, true);
function d(e, t, n, r = 0) {
  if (e === t) {
    return e;
  }
  if (r++ > 500) {
    return t;
  }
  let i = Array.isArray(e) && Array.isArray(t);
  if (!i && (!f(e) || !f(t))) {
    return t;
  }
  let o = Object.keys(e);
  let c = o.length;
  let u = Object.keys(t);
  let p = u.length;
  if (i ? c !== e.length || p !== t.length || c && a(o) !== `${c - 1}` || p && a(u) !== `${p - 1}` : c !== Object.getOwnPropertyNames(e).length || p !== Object.getOwnPropertyNames(t).length || Object.getOwnPropertySymbols(t).length) {
    return t;
  }
  let m = 0;
  let h;
  let g;
  let _;
  if (i) {
    for (; m < p && (_ = m, g = e[_], h = t[_], h = g === h ? g : typeof g == `object` ? d(g, h, n, r) : h, h === g); m++);
    if (m === p && c === p) {
      return e;
    }
  } else {
    let i = c === p;
    let a = true;
    for (; m < p; m++) {
      _ = u[m];
      g = e[_];
      let c = t[_];
      h = g === c ? g : typeof g == `object` ? d(g, c, n, r) : c;
      i &&= h === g && (o[m] === _ || s.call(e, _));
      a &&= Object.is(h, c);
      o[m] = h;
    }
    if (i) {
      if (Object.getOwnPropertySymbols(e).length) {
        return t;
      } else {
        return e;
      }
    }
    if (a) {
      return t;
    }
  }
  let v = i ? u.fill(0) : n ? l() : {};
  for (let a = 0; a < p; a++) {
    _ = i ? a : u[a];
    if (i) {
      g = e[_];
      if (a > m) {
        h = t[_];
        h = g === h ? g : typeof g == `object` ? d(g, h, n, r) : h;
      }
      v[_] = a < m ? g : h;
    } else {
      v[_] = o[a];
    }
  }
  return v;
}
function f(e) {
  if (!e || typeof e != `object`) {
    return false;
  } else {
    return (Object.getPrototypeOf(e)?.constructor ?? Object) === Object;
  }
}
function p(e, t, n, r) {
  if (e === t) {
    return true;
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) {
      return false;
    }
    for (let i = 0, a = e.length; i < a; i++) {
      let a = e[i];
      let o = t[i];
      if (a !== o && !p(a, o, n, r)) {
        return false;
      }
    }
    return true;
  }
  if (f(e) && f(t)) {
    if (n) {
      for (let i in t) {
        if ((r || t[i] !== undefined) && !p(e[i], t[i], n, r)) {
          return false;
        }
      }
      return true;
    }
    let i = 0;
    if (r) {
      i = Object.keys(e).length;
    } else {
      for (let t in e) {
        if (e[t] !== undefined) {
          i++;
        }
      }
    }
    for (let a in t) {
      if ((r || t[a] !== undefined) && (i-- === 0 || !p(e[a], t[a], n, r))) {
        return false;
      }
    }
    return i === 0;
  }
  return false;
}
function m(e) {
  if (typeof e?.message == `string`) {
    return e.message.startsWith(`Failed to fetch dynamically imported module`) || e.message.startsWith(`error loading dynamically imported module`) || e.message.startsWith(`Importing a module script failed`);
  } else {
    return false;
  }
}
var h = /[\x00-\x1f\x7f"<>`{}]/g;
function g(e) {
  return e.replace(h, e => `%${e.charCodeAt(0).toString(16).toUpperCase().padStart(2, `0`)}`);
}
function _(e) {
  let t;
  try {
    t = decodeURI(e);
  } catch {
    t = e.replaceAll(/%[0-9A-F]{2}/gi, e => {
      try {
        return decodeURI(e);
      } catch {
        return e;
      }
    });
  }
  return g(t);
}
var v = [`http:`, `https:`, `mailto:`, `tel:`];
function y(e) {
  if (e[0] !== `/` && e.includes(`:`)) {
    return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(e)?.[1]?.replace(/[\t\n\r]/g, ``).toLowerCase();
  }
}
var b = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;
function x(e, t) {
  if (!e) {
    return false;
  }
  if (b.test(e)) {
    return true;
  }
  let n = y(e);
  if (n) {
    return !t.has(n);
  } else {
    return false;
  }
}
var S = {
  "&": `\\u0026`,
  ">": `\\u003e`,
  "<": `\\u003c`,
  "\u2028": `\\u2028`,
  "\u2029": `\\u2029`
};
var C = /[&><\u2028\u2029]/g;
function w(e) {
  return e.replace(C, e => S[e]);
}
function T(e) {
  if (!e) {
    return e;
  }
  let t = e;
  if (/[%\\\x00-\x1f\x7f]/.test(e)) {
    let n = /%25|%5C/gi;
    let r = 0;
    let i;
    for (t = ``; (i = n.exec(e)) !== null;) {
      t += _(e.slice(r, i.index)) + i[0];
      r = n.lastIndex;
    }
    t += _(r ? e.slice(r) : e);
  }
  return t;
}
function E(e) {
  if (/[\s\u0080-\uFFFF]/.test(e)) {
    return e.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent);
  } else {
    return e;
  }
}
function D(e, t) {
  if (e === t) {
    return true;
  }
  if (e.length !== t.length) {
    return false;
  }
  for (let n = 0; n < e.length; n++) {
    if (e[n] !== t[n]) {
      return false;
    }
  }
  return true;
}
function O(e) {
  return e.replace(/\/{2,}/g, `/`);
}
function k(e) {
  if (e === `/`) {
    return e;
  } else {
    return e.replace(/^\/+/, ``);
  }
}
function A(e) {
  let t = e.length;
  if (t > 1 && e[t - 1] === `/`) {
    return e.replace(/\/+$/, ``);
  } else {
    return e;
  }
}
function j(e) {
  return A(k(e));
}
function M(e, t) {
  if (e?.endsWith(`/`) && e !== `/` && e !== `${t}/`) {
    return e.slice(0, -1);
  } else {
    return e;
  }
}
function N(e, t, n = `never`, r) {
  if (t.includes(`//`)) {
    t = O(t);
  }
  if (t.startsWith(`/`)) {
    if (t.length === 1 || n === `preserve`) {
      return t;
    } else if (n === `always`) {
      if (t.endsWith(`/`)) {
        return t;
      } else {
        return `${t}/`;
      }
    } else if (t.endsWith(`/`)) {
      return t.slice(0, -1);
    } else {
      return t;
    }
  }
  let i = t === `.`;
  let o;
  if (r) {
    o = i ? e : `${e}\0${t}`;
    let n = r.get(o);
    if (n) {
      return n;
    }
  }
  let s;
  if (i) {
    s = e.split(`/`);
  } else {
    if (e.includes(`//`)) {
      e = O(e);
    }
    s = e.split(`/`);
    while (s.length > 1 && a(s) === ``) {
      s.pop();
    }
    let n = t.split(`/`);
    for (let e = 0, t = n.length; e < t; e++) {
      let r = n[e];
      if (r === ``) {
        if (e) {
          if (e === t - 1) {
            s.push(r);
          }
        } else {
          s = [r];
        }
      } else if (r === `..`) {
        if (s.length > 1) {
          s.pop();
        } else {
          s = [``];
        }
      } else if (r !== `.`) {
        s.push(r);
      }
    }
  }
  if (s.length > 1) {
    if (a(s) === ``) {
      if (n === `never`) {
        s.pop();
      }
    } else if (n === `always`) {
      s.push(``);
    }
  }
  let c = s.join(`/`);
  let l = (i ? O(c) : c) || `/`;
  if (o && r) {
    r.set(o, l);
  }
  return l;
}
function P(e) {
  let t = new Map(e.map(e => [encodeURIComponent(e), e]));
  let n = new RegExp([...t.keys()].join(`|`).replace(/[.*()]/g, `\\$&`), `g`);
  return e => e.replace(n, e => t.get(e) ?? e);
}
function F(e) {
  return e == null || e === ``;
}
function I(e, t, n) {
  if (typeof t != `string`) {
    return `${t ?? undefined}`;
  }
  let r = e === `_splat`;
  if (r && (!t || /^[a-zA-Z0-9\-._~!/]*$/.test(t))) {
    return t;
  }
  let i = encodeURIComponent(t);
  if (r) {
    i = i.replaceAll(`%2F`, `/`);
  }
  if (n) {
    return n(i);
  } else {
    return i;
  }
}
function L(e, t, n, r, i) {
  let a = e.endsWith(`/`) ? `/` : ``;
  let o = ``;
  for (let e of t) {
    if (typeof e == `string`) {
      o += e;
      continue;
    }
    let [t, s, c, l] = e;
    let u = t === 2;
    let d = u && l !== undefined ? l + a : l;
    let f = n[s];
    if (t !== 3 || f != null) {
      if (i) {
        i[s] = f;
        if (u) {
          i[`*`] = f;
        }
      }
      if (u && F(f)) {
        if (c === `/` && !d) {
          continue;
        }
        f = ``;
      }
      o += c + I(s, f, r) + (d || ``);
    }
  }
  return o + a || `/`;
}
var R = `Error preloading route! ☝️`;
var z = r(t(), 1);
var B = n();
var V = () => true;
var H = () => false;
function U({
  children: e,
  fallback: t = null
}) {
  return (0, B.jsx)(z.Fragment, {
    children: W() ? e : t
  });
}
function W(e = true) {
  return z.useSyncExternalStore(G, V, e ? H : V);
}
function G() {
  return () => {};
}
var K = e(e => {
  var n = t();
  function r(e, t) {
    return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
  }
  var i = typeof Object.is == `function` ? Object.is : r;
  var a = n.useState;
  var o = n.useEffect;
  var s = n.useLayoutEffect;
  var c = n.useDebugValue;
  function l(e, t) {
    var n = t();
    var r = a({
      inst: {
        value: n,
        getSnapshot: t
      }
    });
    var i = r[0].inst;
    var l = r[1];
    s(function () {
      i.value = n;
      i.getSnapshot = t;
      if (u(i)) {
        l({
          inst: i
        });
      }
    }, [e, n, t]);
    o(function () {
      if (u(i)) {
        l({
          inst: i
        });
      }
      return e(function () {
        if (u(i)) {
          l({
            inst: i
          });
        }
      });
    }, [e]);
    c(n);
    return n;
  }
  function u(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !i(e, n);
    } catch {
      return true;
    }
  }
  function d(e, t) {
    return t();
  }
  var f = typeof window > `u` || window.document === undefined || window.document.createElement === undefined ? d : l;
  e.useSyncExternalStore = n.useSyncExternalStore === undefined ? f : n.useSyncExternalStore;
});
var q = e((e, t) => {
  t.exports = K();
});
var ee = e(e => {
  var n = t();
  var r = q();
  function i(e, t) {
    return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
  }
  var a = typeof Object.is == `function` ? Object.is : i;
  var o = r.useSyncExternalStore;
  var s = n.useRef;
  var c = n.useEffect;
  var l = n.useMemo;
  var u = n.useDebugValue;
  e.useSyncExternalStoreWithSelector = function (e, t, n, r, i) {
    var d = s(null);
    if (d.current === null) {
      var f = {
        hasValue: false,
        value: null
      };
      d.current = f;
    } else {
      f = d.current;
    }
    d = l(function () {
      function e(e) {
        if (!o) {
          o = true;
          s = e;
          e = r(e);
          if (i !== undefined && f.hasValue) {
            var t = f.value;
            if (i(t, e)) {
              return c = t;
            }
          }
          return c = e;
        }
        t = c;
        if (a(s, e)) {
          return t;
        }
        var n = r(e);
        if (i !== undefined && i(t, n)) {
          s = e;
          return t;
        } else {
          s = e;
          return c = n;
        }
      }
      var o = false;
      var s;
      var c;
      var l = n === undefined ? null : n;
      return [function () {
        return e(t());
      }, l === null ? undefined : function () {
        return e(l());
      }];
    }, [t, n, r, i]);
    var p = o(e, d[0], d[1]);
    c(function () {
      f.hasValue = true;
      f.value = p;
    }, [p]);
    u(p);
    return p;
  };
});
var te = e((e, t) => {
  t.exports = ee();
})();
function ne(e, t) {
  return e === t;
}
function J(e, t = e => e, n) {
  let r = n?.compare ?? ne;
  let i = (0, z.useCallback)(t => {
    let {
      unsubscribe: n
    } = e.subscribe(t);
    return n;
  }, [e]);
  let a = (0, z.useCallback)(() => e.get(), [e]);
  return (0, te.useSyncExternalStoreWithSelector)(i, a, a, t, r);
}
function re(...e) {
  let t = z.useRef(e);
  let n = t.current;
  e.forEach((e, t) => {
    if (!p(n[t], e, false, true)) {
      n[t] = e;
    }
  });
  return t.current;
}
function Y(e, t) {
  e.preloadRoute(t).catch(e => {
    console.warn(e);
    console.warn(R);
  });
}
var ie = {
  compare: (e, t) => e[0] === t[0] && e[1] === t[1]
};
function ae(e, t) {
  let n = typeof e == `string` && y(e);
  if (n) {
    if (t.has(n)) {
      return e;
    } else {
      return null;
    }
  }
}
function oe(e, t, n, r, i) {
  let a = M(e.pathname, r);
  let o = M(t.pathname, r);
  if ((n?.exact ? a !== o : !a.startsWith(o) || a.length !== o.length && a[o.length] !== `/`) || (n?.includeSearch ?? true) && !p(e.search, t.search, !n?.exact, n?.explicitUndefined)) {
    return false;
  } else {
    return !n?.includeHash || i && e.hash === t.hash;
  }
}
function se(e, t, n) {
  let r = i();
  let a = z.useRef(null);
  let o = z.useCallback(e => {
    a.current = e;
    if (typeof t == `function`) {
      return t(e);
    }
    if (t) {
      t.current = e;
    }
  }, [t]);
  let {
    activeOptions: s,
    to: c,
    preload: l,
    preloadDelay: u,
    hashScrollIntoView: d,
    replace: f,
    startTransition: p,
    resetScroll: m,
    viewTransition: h,
    ignoreBlocker: g,
    disabled: _,
    target: v,
    onClick: b,
    onBlur: x,
    onFocus: S,
    onMouseEnter: C,
    onMouseLeave: w,
    onTouchStart: T
  } = e;
  let E = W(!!s?.includeHash);
  let [D, O, k] = re(e.search, e.params, s);
  let [A, j] = z.useMemo(() => [e, {
    ...e
  }], [r, e.from, e._fromLocation, e.hash, e.to, D, O, e.state, e.mask, e.unsafeRelative]);
  let M = z.useMemo(() => {
    let e = ae(c, r.protocolAllowlist);
    if (e !== undefined) {
      let t = [e ?? undefined];
      return () => t;
    }
    let t;
    let n;
    return e => {
      if (!A._fromLocation) {
        j._fromLocation = e;
      }
      let i = r.buildLocation(j);
      let a = fe(i, r, _);
      if (!t || t[0] !== a) {
        t = [a, !_ && (!a || !!y(a)) && undefined];
        n = [a, true];
      }
      if (t[1] !== undefined && oe(e, i, k, r.basepath, E)) {
        return n;
      } else {
        return t;
      }
    };
  }, [k, _, E, A, j, r, c]);
  let [N, P] = J(r.stores.location, M, ie);
  let F = P === undefined && N;
  let I = _ || N === undefined;
  let L = z.useRef(false);
  let R = e.reloadDocument || F || I ? false : l ?? r.options.defaultPreload;
  let B = u ?? r.options.defaultPreloadDelay ?? 0;
  let V = z.useCallback(e => {
    let t = e?.isIntersecting;
    if (t ?? R === `intent`) {
      if (B) {
        if (!Z.has(a)) {
          Z.set(a, setTimeout(() => {
            Z.delete(a);
            Y(r, A);
          }, B));
        }
      } else {
        Y(r, A);
      }
    } else if (t === false) {
      Q(a);
    }
  }, [r, A, a, R, B]);
  z.useEffect(() => {
    if (!R) {
      return;
    }
    if (R === `render` && !L.current) {
      L.current = true;
      Y(r, A);
    }
    let e = true;
    let t;
    if (R === `viewport` && a.current && typeof IntersectionObserver == `function`) {
      t = new IntersectionObserver(t => {
        if (e) {
          V(t.pop());
        }
      }, {
        rootMargin: `100px`
      });
      t.observe(a.current);
    }
    return () => {
      e = false;
      t?.disconnect();
      Q(a);
    };
  }, [r, A, R, V, a]);
  let H = ue(e, n);
  H.ref = t ? o : a;
  if (F) {
    H.href = F;
    return H;
  }
  let U = e => {
    let t = v ?? e.currentTarget.getAttribute(`target`);
    if (!I && !e.metaKey && !e.altKey && !e.ctrlKey && !e.shiftKey && !e.defaultPrevented && (!t || t === `_self`) && e.button === 0) {
      e.preventDefault();
      r.navigate({
        ...A,
        replace: f,
        resetScroll: m,
        hashScrollIntoView: d,
        startTransition: p,
        viewTransition: h,
        ignoreBlocker: g
      });
    }
  };
  let G = () => {
    if (R === `intent`) {
      Y(r, A);
    }
  };
  let K = () => {
    if (R === `intent`) {
      Q(a);
    }
  };
  H.onClick = $(b, U);
  H.onBlur = $(x, K);
  H.onFocus = $(S, V);
  H.onMouseEnter = $(C, V);
  H.onMouseLeave = $(w, K);
  H.onTouchStart = $(T, G);
  return de(H, e, P, N, I, n);
}
var ce = {};
var le = {
  className: `active`
};
var X = new Set([`to`, `params`, `search`, `hash`, `state`, `mask`, `from`, `unsafeRelative`, `_fromLocation`, `reloadDocument`, `preload`, `preloadDelay`, `preloadIntentProximity`, `hashScrollIntoView`, `replace`, `startTransition`, `resetScroll`, `viewTransition`, `ignoreBlocker`, `activeProps`, `inactiveProps`, `activeOptions`, `_asChild`]);
function ue(e, t) {
  let n = {};
  for (let r in e) {
    if (!X.has(r) && (r !== `type` || t === undefined) && (r !== `disabled` || t !== `a`)) {
      n[r] = e[r];
    }
  }
  return n;
}
function de(e, t, n, r, i, a) {
  let {
    activeProps: s,
    inactiveProps: c,
    className: l,
    style: u,
    target: d
  } = t;
  let f = o(n ? s : c, {}) ?? (n ? le : ce);
  Object.assign(e, f);
  e.href = r;
  if (a !== `a`) {
    e.disabled = i;
  }
  e.target = d;
  let p = f.style;
  if (u || p) {
    e.style = u && p ? {
      ...u,
      ...p
    } : u || p;
  }
  let m = f.className;
  if (l || m) {
    e.className = l ? m ? `${l} ${m}` : l : m;
  }
  if (i) {
    e.role = `link`;
    e[`aria-disabled`] = true;
  }
  if (n) {
    e[`data-status`] = `active`;
    e[`aria-current`] = `page`;
  }
  return e;
}
var Z = new WeakMap();
var Q = e => {
  clearTimeout(Z.get(e));
  Z.delete(e);
};
var $ = (e, t) => e ? n => n.defaultPrevented || (e(n), n.defaultPrevented || t(n)) : t;
function fe(e, t, n) {
  if (n) {
    return;
  }
  let r = e.maskedLocation ?? e;
  let i = r.external ? r.publicHref : t.history.createHref(r.publicHref) || `/`;
  if (!r.external && i === r.publicHref || !x(i, t.protocolAllowlist)) {
    return i;
  }
}
var pe = z.memo(z.forwardRef((e, t) => {
  let n = e._asChild || `a`;
  let r = se(e, t, n);
  let i = typeof e.children == `function` ? e.children({
    isActive: r[`data-status`] === `active`
  }) : e.children;
  return z.createElement(n, r, i);
}), me);
function me(e, t) {
  let n = 0;
  for (let r in t) {
    n++;
    if (e[r] !== t[r] && (!X.has(r) || !p(e[r], t[r], false, true))) {
      return false;
    }
  }
  for (let t in e) {
    n--;
  }
  return n === 0;
}
export { x as C, b as D, u as E, d as O, s as S, a as T, E as _, O as a, y as b, N as c, A as d, v as f, p as g, T as h, W as i, j as l, l as m, J as n, P as o, D as p, U as r, L as s, pe as t, k as u, w as v, m as w, c as x, o as y };