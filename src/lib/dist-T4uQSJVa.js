import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./createLucideIcon-Du4ldW8w.js";
var i = r(`Check`, [[`path`, {
  d: `M20 6 9 17l-5-5`,
  key: `1gmf2c`
}]]);
var a = n(e(), 1);
var o = t();
var s = Object.defineProperty;
var c = (e, t) => s(e, `name`, {
  value: t,
  configurable: true
});
function l(e, t) {
  let n = a.createContext(t);
  n.displayName = `${e}Context`;
  let r = c(e => {
    let {
      children: t,
      ...r
    } = e;
    let i = a.useMemo(() => r, Object.values(r));
    return (0, o.jsx)(n.Provider, {
      value: i,
      children: t
    });
  }, `Provider`);
  r.displayName = `${e}Provider`;
  function i(r, i = {}) {
    let {
      optional: o = false
    } = i;
    let s = a.useContext(n);
    if (s) {
      return s;
    }
    if (t !== undefined) {
      return t;
    }
    if (!o) {
      throw Error(`\`${r}\` must be used within \`${e}\``);
    }
  }
  c(i, `useContext`);
  return [r, i];
}
c(l, `createContext`);
function u(e, t = []) {
  let n = [];
  function r(t, r) {
    let i = a.createContext(r);
    i.displayName = `${t}Context`;
    let s = n.length;
    n = [...n, r];
    let l = c(t => {
      let {
        scope: n,
        children: r,
        ...c
      } = t;
      let l = n?.[e]?.[s] || i;
      let u = a.useMemo(() => c, Object.values(c));
      return (0, o.jsx)(l.Provider, {
        value: u,
        children: r
      });
    }, `Provider`);
    l.displayName = `${t}Provider`;
    function u(n, o, c = {}) {
      let {
        optional: l = false
      } = c;
      let u = o?.[e]?.[s] || i;
      let d = a.useContext(u);
      if (d) {
        return d;
      }
      if (r !== undefined) {
        return r;
      }
      if (!l) {
        throw Error(`\`${n}\` must be used within \`${t}\``);
      }
    }
    c(u, `useContext`);
    return [l, u];
  }
  c(r, `createContext`);
  let i = c(() => {
    let t = n.map(e => a.createContext(e));
    return c(function (n) {
      let r = n?.[e] || t;
      return a.useMemo(() => ({
        [`__scope${e}`]: {
          ...n,
          [e]: r
        }
      }), [n, r]);
    }, `useScope`);
  }, `createScope`);
  i.scopeName = e;
  return [r, d(i, ...t)];
}
c(u, `createContextScope`);
function d(...e) {
  let t = e[0];
  if (e.length === 1) {
    return t;
  }
  let n = c(() => {
    let n = e.map(e => ({
      useScope: e(),
      scopeName: e.scopeName
    }));
    return c(function (e) {
      let r = n.reduce((t, {
        useScope: n,
        scopeName: r
      }) => {
        let i = n(e)[`__scope${r}`];
        return {
          ...t,
          ...i
        };
      }, {});
      return a.useMemo(() => ({
        [`__scope${t.scopeName}`]: r
      }), [r]);
    }, `useComposedScopes`);
  }, `createScope`);
  n.scopeName = t.scopeName;
  return n;
}
c(d, `composeContextScopes`);
export { i as n, u as t };