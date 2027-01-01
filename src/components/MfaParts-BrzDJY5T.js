import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { n as r, t as i } from "./dist-T4uQSJVa.js";
import { t as a } from "./createLucideIcon-Du4ldW8w.js";
import { t as o } from "./copy-CpxiOgOA.js";
import { t as s } from "./shield-check-DaPOyKvh.js";
import { $ as c, O as l, _ as u, b as d, c as f, d as p, f as m, h, l as ee, m as g, p as _, rt as v, s as y, u as b, w as x, x as S, y as C } from "./index-K8mVq2Lp.js";
import { c as w, d as T, o as E, u as D } from "./dialog-ps1kMREp.js";
import { a as O, i as k, o as A, t as j } from "./utils-BYDY7HDO.js";
import { t as M } from "./search-D1qpWUTZ.js";
import { t as N } from "./input-D2N9OaT6.js";
import { t as P } from "./label-BZVjigPr.js";
import { r as F } from "./authMfaFlow-sA0U4D8g.js";
var I = a(`ChevronsUpDown`, [[`path`, {
  d: `m7 15 5 5 5-5`,
  key: `1hf1tw`
}], [`path`, {
  d: `m7 9 5-5 5 5`,
  key: `sgt6xg`
}]]);
var L = a(`Minus`, [[`path`, {
  d: `M5 12h14`,
  key: `1ays0h`
}]]);
var R = n(e(), 1);
var z = 1;
var te = 0.9;
var ne = 0.8;
var re = 0.17;
var B = 0.1;
var V = 0.999;
var ie = 0.9999;
var ae = 0.99;
var oe = /[\\\/_+.#"@\[\(\{&]/;
var se = /[\\\/_+.#"@\[\(\{&]/g;
var ce = /[\s-]/;
var le = /[\s-]/g;
function ue(e, t, n, r, i, a, o) {
  if (a === t.length) {
    if (i === e.length) {
      return z;
    } else {
      return ae;
    }
  }
  var s = `${i},${a}`;
  if (o[s] !== undefined) {
    return o[s];
  }
  var c = r.charAt(a);
  for (var l = n.indexOf(c, i), u = 0, d, f, p, m; l >= 0;) {
    d = ue(e, t, n, r, l + 1, a + 1, o);
    if (d > u) {
      if (l === i) {
        d *= z;
      } else if (oe.test(e.charAt(l - 1))) {
        d *= ne;
        p = e.slice(i, l - 1).match(se);
        if (p && i > 0) {
          d *= V ** +p.length;
        }
      } else if (ce.test(e.charAt(l - 1))) {
        d *= te;
        m = e.slice(i, l - 1).match(le);
        if (m && i > 0) {
          d *= V ** +m.length;
        }
      } else {
        d *= re;
        if (i > 0) {
          d *= V ** +(l - i);
        }
      }
      if (e.charAt(l) !== t.charAt(a)) {
        d *= ie;
      }
    }
    if (d < B && n.charAt(l - 1) === r.charAt(a + 1) || r.charAt(a + 1) === r.charAt(a) && n.charAt(l - 1) !== r.charAt(a)) {
      f = ue(e, t, n, r, l + 1, a + 2, o);
      if (f * B > d) {
        d = f * B;
      }
    }
    if (d > u) {
      u = d;
    }
    l = n.indexOf(c, l + 1);
  }
  o[s] = u;
  return u;
}
function de(e) {
  return e.toLowerCase().replace(le, ` `);
}
function fe(e, t, n) {
  e = n && n.length > 0 ? `${`${e} ${n.join(` `)}`}` : e;
  return ue(e, t, de(e), de(t), 0, 0, {});
}
var H = `[cmdk-group=""]`;
var pe = `[cmdk-group-items=""]`;
var me = `[cmdk-group-heading=""]`;
var he = `[cmdk-item=""]`;
var ge = `${he}:not([aria-disabled="true"])`;
var _e = `cmdk-item-select`;
var U = `data-value`;
var ve = (e, t, n) => fe(e, t, n);
var ye = R.createContext(undefined);
var W = () => R.useContext(ye);
var be = R.createContext(undefined);
var xe = () => R.useContext(be);
var Se = R.createContext(undefined);
var Ce = R.forwardRef((e, t) => {
  let n = q(() => ({
    search: ``,
    value: e.value ?? e.defaultValue ?? ``,
    selectedItemId: undefined,
    filtered: {
      count: 0,
      items: new Map(),
      groups: new Set()
    }
  }));
  let r = q(() => new Set());
  let i = q(() => new Map());
  let a = q(() => new Map());
  let o = q(() => new Set());
  let s = Pe(e);
  let {
    label: c,
    children: l,
    value: d,
    onValueChange: f,
    filter: p,
    shouldFilter: m,
    loop: h,
    disablePointerSelection: ee = false,
    vimBindings: g = true,
    ..._
  } = e;
  let v = u();
  let y = u();
  let b = u();
  let S = R.useRef(null);
  let C = Ie();
  K(() => {
    if (d !== undefined) {
      let e = d.trim();
      n.current.value = e;
      w.emit();
    }
  }, [d]);
  K(() => {
    C(6, A);
  }, []);
  let w = R.useMemo(() => ({
    subscribe: e => {
      o.current.add(e);
      return () => o.current.delete(e);
    },
    snapshot: () => n.current,
    setState: (e, t, r) => {
      var i;
      var a;
      var o;
      if (!Object.is(n.current[e], t)) {
        n.current[e] = t;
        if (e === `search`) {
          k();
          D();
          C(1, O);
        } else if (e === `value`) {
          if (document.activeElement.hasAttribute(`cmdk-input`) || document.activeElement.hasAttribute(`cmdk-root`)) {
            let e = document.getElementById(b);
            if (e) {
              e.focus();
            } else if ((i = document.getElementById(v)) != null) {
              i.focus();
            }
          }
          C(7, () => {
            n.current.selectedItemId = j()?.id;
            w.emit();
          });
          if (!r) {
            C(5, A);
          }
          if (s.current?.value !== undefined) {
            let e = t ?? ``;
            if ((o = (a = s.current).onValueChange) != null) {
              o.call(a, e);
            }
            return;
          }
        }
        w.emit();
      }
    },
    emit: () => {
      o.current.forEach(e => e());
    }
  }), []);
  let T = R.useMemo(() => ({
    value: (e, t, r) => {
      if (t !== a.current.get(e)?.value) {
        a.current.set(e, {
          value: t,
          keywords: r
        });
        n.current.filtered.items.set(e, E(t, r));
        C(2, () => {
          D();
          w.emit();
        });
      }
    },
    item: (e, t) => {
      r.current.add(e);
      if (t) {
        if (i.current.has(t)) {
          i.current.get(t).add(e);
        } else {
          i.current.set(t, new Set([e]));
        }
      }
      C(3, () => {
        k();
        D();
        if (!n.current.value) {
          O();
        }
        w.emit();
      });
      return () => {
        a.current.delete(e);
        r.current.delete(e);
        n.current.filtered.items.delete(e);
        let t = j();
        C(4, () => {
          k();
          if (t?.getAttribute(`id`) === e) {
            O();
          }
          w.emit();
        });
      };
    },
    group: e => {
      if (!i.current.has(e)) {
        i.current.set(e, new Set());
      }
      return () => {
        a.current.delete(e);
        i.current.delete(e);
      };
    },
    filter: () => s.current.shouldFilter,
    label: c || e[`aria-label`],
    getDisablePointerSelection: () => s.current.disablePointerSelection,
    listId: v,
    inputId: b,
    labelId: y,
    listInnerRef: S
  }), []);
  function E(e, t) {
    let r = s.current?.filter ?? ve;
    if (e) {
      return r(e, n.current.search, t);
    } else {
      return 0;
    }
  }
  function D() {
    if (!n.current.search || s.current.shouldFilter === false) {
      return;
    }
    let e = n.current.filtered.items;
    let t = [];
    n.current.filtered.groups.forEach(n => {
      let r = i.current.get(n);
      let a = 0;
      r.forEach(t => {
        let n = e.get(t);
        a = Math.max(n, a);
      });
      t.push([n, a]);
    });
    let r = S.current;
    M().sort((t, n) => {
      let r = t.getAttribute(`id`);
      let i = n.getAttribute(`id`);
      return (e.get(i) ?? 0) - (e.get(r) ?? 0);
    }).forEach(e => {
      let t = e.closest(pe);
      if (t) {
        t.appendChild(e.parentElement === t ? e : e.closest(`${pe} > *`));
      } else {
        r.appendChild(e.parentElement === r ? e : e.closest(`${pe} > *`));
      }
    });
    t.sort((e, t) => t[1] - e[1]).forEach(e => {
      let t = S.current?.querySelector(`${H}[${U}="${encodeURIComponent(e[0])}"]`);
      t?.parentElement.appendChild(t);
    });
  }
  function O() {
    let e = M().find(e => e.getAttribute(`aria-disabled`) !== `true`)?.getAttribute(U);
    w.setState(`value`, e || undefined);
  }
  function k() {
    if (!n.current.search || s.current.shouldFilter === false) {
      n.current.filtered.count = r.current.size;
      return;
    }
    n.current.filtered.groups = new Set();
    let e = 0;
    for (let t of r.current) {
      let r = E(a.current.get(t)?.value ?? ``, a.current.get(t)?.keywords ?? []);
      n.current.filtered.items.set(t, r);
      if (r > 0) {
        e++;
      }
    }
    for (let [e, t] of i.current) {
      for (let r of t) {
        if (n.current.filtered.items.get(r) > 0) {
          n.current.filtered.groups.add(e);
          break;
        }
      }
    }
    n.current.filtered.count = e;
  }
  function A() {
    var e;
    let t = j();
    if (t) {
      if (t.parentElement?.firstChild === t) {
        if ((e = t.closest(H)?.querySelector(me)) != null) {
          e.scrollIntoView({
            block: `nearest`
          });
        }
      }
      t.scrollIntoView({
        block: `nearest`
      });
    }
  }
  function j() {
    return S.current?.querySelector(`${he}[aria-selected="true"]`);
  }
  function M() {
    return Array.from(S.current?.querySelectorAll(ge) || []);
  }
  function N(e) {
    let t = M()[e];
    if (t) {
      w.setState(`value`, t.getAttribute(U));
    }
  }
  function P(e) {
    var t;
    let n = j();
    let r = M();
    let i = r.findIndex(e => e === n);
    let a = r[i + e];
    if ((t = s.current) != null && t.loop) {
      a = i + e < 0 ? r[r.length - 1] : i + e === r.length ? r[0] : r[i + e];
    }
    if (a) {
      w.setState(`value`, a.getAttribute(U));
    }
  }
  function F(e) {
    let t = j()?.closest(H);
    let n;
    while (t && !n) {
      t = e > 0 ? Me(t, H) : Ne(t, H);
      n = t?.querySelector(ge);
    }
    if (n) {
      w.setState(`value`, n.getAttribute(U));
    } else {
      P(e);
    }
  }
  let I = () => N(M().length - 1);
  let L = e => {
    e.preventDefault();
    if (e.metaKey) {
      I();
    } else if (e.altKey) {
      F(1);
    } else {
      P(1);
    }
  };
  let z = e => {
    e.preventDefault();
    if (e.metaKey) {
      N(0);
    } else if (e.altKey) {
      F(-1);
    } else {
      P(-1);
    }
  };
  return R.createElement(x.div, {
    ref: t,
    tabIndex: -1,
    ..._,
    "cmdk-root": ``,
    onKeyDown: e => {
      var t;
      if ((t = _.onKeyDown) != null) {
        t.call(_, e);
      }
      let n = e.nativeEvent.isComposing || e.keyCode === 229;
      if (!e.defaultPrevented && !n) {
        switch (e.key) {
          case `n`:
          case `j`:
            if (g && e.ctrlKey) {
              L(e);
            }
            break;
          case `ArrowDown`:
            L(e);
            break;
          case `p`:
          case `k`:
            if (g && e.ctrlKey) {
              z(e);
            }
            break;
          case `ArrowUp`:
            z(e);
            break;
          case `Home`:
            e.preventDefault();
            N(0);
            break;
          case `End`:
            e.preventDefault();
            I();
            break;
          case `Enter`:
            {
              e.preventDefault();
              let t = j();
              if (t) {
                let e = new Event(_e);
                t.dispatchEvent(e);
              }
            }
        }
      }
    }
  }, R.createElement(`label`, {
    "cmdk-label": ``,
    htmlFor: T.inputId,
    id: T.labelId,
    style: ze
  }, c), Re(e, e => R.createElement(be.Provider, {
    value: w
  }, R.createElement(ye.Provider, {
    value: T
  }, e))));
});
var we = R.forwardRef((e, t) => {
  let n = u();
  let r = R.useRef(null);
  let i = R.useContext(Se);
  let a = W();
  let o = Pe(e);
  let s = o.current?.forceMount ?? i?.forceMount;
  K(() => {
    if (!s) {
      return a.item(n, i?.id);
    }
  }, [s]);
  let c = Fe(n, r, [e.value, e.children, r], e.keywords);
  let l = xe();
  let d = J(e => e.value && e.value === c.current);
  let f = J(e => s || a.filter() === false ? true : !e.search || e.filtered.items.get(n) > 0);
  R.useEffect(() => {
    let t = r.current;
    if (t && !e.disabled) {
      t.addEventListener(_e, p);
      return () => t.removeEventListener(_e, p);
    }
  }, [f, e.onSelect, e.disabled]);
  function p() {
    var e;
    var t;
    m();
    if ((t = (e = o.current).onSelect) != null) {
      t.call(e, c.current);
    }
  }
  function m() {
    l.setState(`value`, c.current, true);
  }
  if (!f) {
    return null;
  }
  let {
    disabled: h,
    value: ee,
    onSelect: g,
    forceMount: _,
    keywords: v,
    ...y
  } = e;
  return R.createElement(x.div, {
    ref: O(r, t),
    ...y,
    id: n,
    "cmdk-item": ``,
    role: `option`,
    "aria-disabled": !!h,
    "aria-selected": !!d,
    "data-disabled": !!h,
    "data-selected": !!d,
    onPointerMove: h || a.getDisablePointerSelection() ? undefined : m,
    onClick: h ? undefined : p
  }, e.children);
});
var Te = R.forwardRef((e, t) => {
  let {
    heading: n,
    children: r,
    forceMount: i,
    ...a
  } = e;
  let o = u();
  let s = R.useRef(null);
  let c = R.useRef(null);
  let l = u();
  let d = W();
  let f = J(e => i || d.filter() === false ? true : !e.search || e.filtered.groups.has(o));
  K(() => d.group(o), []);
  Fe(o, s, [e.value, e.heading, c]);
  let p = R.useMemo(() => ({
    id: o,
    forceMount: i
  }), [i]);
  return R.createElement(x.div, {
    ref: O(s, t),
    ...a,
    "cmdk-group": ``,
    role: `presentation`,
    hidden: !f || undefined
  }, n && R.createElement(`div`, {
    ref: c,
    "cmdk-group-heading": ``,
    "aria-hidden": true,
    id: l
  }, n), Re(e, e => R.createElement(`div`, {
    "cmdk-group-items": ``,
    role: `group`,
    "aria-labelledby": n ? l : undefined
  }, R.createElement(Se.Provider, {
    value: p
  }, e))));
});
var Ee = R.forwardRef((e, t) => {
  let {
    alwaysRender: n,
    ...r
  } = e;
  let i = R.useRef(null);
  let a = J(e => !e.search);
  if (!n && !a) {
    return null;
  } else {
    return R.createElement(x.div, {
      ref: O(i, t),
      ...r,
      "cmdk-separator": ``,
      role: `separator`
    });
  }
});
var De = R.forwardRef((e, t) => {
  let {
    onValueChange: n,
    ...r
  } = e;
  let i = e.value != null;
  let a = xe();
  let o = J(e => e.search);
  let s = J(e => e.selectedItemId);
  let c = W();
  R.useEffect(() => {
    if (e.value != null) {
      a.setState(`search`, e.value);
    }
  }, [e.value]);
  return R.createElement(x.input, {
    ref: t,
    ...r,
    "cmdk-input": ``,
    autoComplete: `off`,
    autoCorrect: `off`,
    spellCheck: false,
    "aria-autocomplete": `list`,
    role: `combobox`,
    "aria-expanded": true,
    "aria-controls": c.listId,
    "aria-labelledby": c.labelId,
    "aria-activedescendant": s,
    id: c.inputId,
    type: `text`,
    value: i ? e.value : o,
    onChange: e => {
      if (!i) {
        a.setState(`search`, e.target.value);
      }
      n?.(e.target.value);
    }
  });
});
var Oe = R.forwardRef((e, t) => {
  let {
    children: n,
    label: r = `Suggestions`,
    ...i
  } = e;
  let a = R.useRef(null);
  let o = R.useRef(null);
  let s = J(e => e.selectedItemId);
  let c = W();
  R.useEffect(() => {
    if (o.current && a.current) {
      let e = o.current;
      let t = a.current;
      let n;
      let r = new ResizeObserver(() => {
        n = requestAnimationFrame(() => {
          let n = e.offsetHeight;
          t.style.setProperty(`--cmdk-list-height`, `${n.toFixed(1)}px`);
        });
      });
      r.observe(e);
      return () => {
        cancelAnimationFrame(n);
        r.unobserve(e);
      };
    }
  }, []);
  return R.createElement(x.div, {
    ref: O(a, t),
    ...i,
    "cmdk-list": ``,
    role: `listbox`,
    tabIndex: -1,
    "aria-activedescendant": s,
    "aria-label": r,
    id: c.listId
  }, Re(e, e => R.createElement(`div`, {
    ref: O(o, c.listInnerRef),
    "cmdk-list-sizer": ``
  }, e)));
});
var ke = R.forwardRef((e, t) => {
  let {
    open: n,
    onOpenChange: r,
    overlayClassName: i,
    contentClassName: a,
    container: o,
    ...s
  } = e;
  return R.createElement(E, {
    open: n,
    onOpenChange: r
  }, R.createElement(T, {
    container: o
  }, R.createElement(D, {
    "cmdk-overlay": ``,
    className: i
  }), R.createElement(w, {
    "aria-label": e.label,
    "cmdk-dialog": ``,
    className: a
  }, R.createElement(Ce, {
    ref: t,
    ...s
  }))));
});
var Ae = R.forwardRef((e, t) => J(e => e.filtered.count === 0) ? R.createElement(x.div, {
  ref: t,
  ...e,
  "cmdk-empty": ``,
  role: `presentation`
}) : null);
var je = R.forwardRef((e, t) => {
  let {
    progress: n,
    children: r,
    label: i = `Loading...`,
    ...a
  } = e;
  return R.createElement(x.div, {
    ref: t,
    ...a,
    "cmdk-loading": ``,
    role: `progressbar`,
    "aria-valuenow": n,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    "aria-label": i
  }, Re(e, e => R.createElement(`div`, {
    "aria-hidden": true
  }, e)));
});
var G = Object.assign(Ce, {
  List: Oe,
  Item: we,
  Input: De,
  Group: Te,
  Separator: Ee,
  Dialog: ke,
  Empty: Ae,
  Loading: je
});
function Me(e, t) {
  let n = e.nextElementSibling;
  while (n) {
    if (n.matches(t)) {
      return n;
    }
    n = n.nextElementSibling;
  }
}
function Ne(e, t) {
  let n = e.previousElementSibling;
  while (n) {
    if (n.matches(t)) {
      return n;
    }
    n = n.previousElementSibling;
  }
}
function Pe(e) {
  let t = R.useRef(e);
  K(() => {
    t.current = e;
  });
  return t;
}
var K = typeof window > `u` ? R.useEffect : R.useLayoutEffect;
function q(e) {
  let t = R.useRef();
  if (t.current === undefined) {
    t.current = e();
  }
  return t;
}
function J(e) {
  let t = xe();
  let n = () => e(t.snapshot());
  return R.useSyncExternalStore(t.subscribe, n, n);
}
function Fe(e, t, n, r = []) {
  let i = R.useRef();
  let a = W();
  K(() => {
    var o;
    let s = (() => {
      for (let e of n) {
        if (typeof e == `string`) {
          return e.trim();
        }
        if (typeof e == `object` && `current` in e) {
          if (e.current) {
            return e.current.textContent?.trim();
          } else {
            return i.current;
          }
        }
      }
    })();
    let c = r.map(e => e.trim());
    a.value(e, s, c);
    if ((o = t.current) != null) {
      o.setAttribute(U, s);
    }
    i.current = s;
  });
  return i;
}
var Ie = () => {
  let [e, t] = R.useState();
  let n = q(() => new Map());
  K(() => {
    n.current.forEach(e => e());
    n.current = new Map();
  }, [e]);
  return (e, r) => {
    n.current.set(e, r);
    t({});
  };
};
function Le(e) {
  let t = e.type;
  if (typeof t == `function`) {
    return t(e.props);
  } else if (`render` in t) {
    return t.render(e.props);
  } else {
    return e;
  }
}
function Re({
  asChild: e,
  children: t
}, n) {
  if (e && R.isValidElement(t)) {
    return R.cloneElement(Le(t), {
      ref: t.ref
    }, n(t.props.children));
  } else {
    return n(t);
  }
}
var ze = {
  position: `absolute`,
  width: `1px`,
  height: `1px`,
  padding: `0`,
  margin: `-1px`,
  overflow: `hidden`,
  clip: `rect(0, 0, 0, 0)`,
  whiteSpace: `nowrap`,
  borderWidth: `0`
};
var Y = t();
var Be = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(G, {
  ref: n,
  className: j(`flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground`, e),
  ...t
}));
Be.displayName = G.displayName;
var Ve = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsxs)(`div`, {
  className: `flex items-center border-b px-3`,
  "cmdk-input-wrapper": ``,
  children: [(0, Y.jsx)(M, {
    className: `mr-2 h-4 w-4 shrink-0 opacity-50`
  }), (0, Y.jsx)(G.Input, {
    ref: n,
    className: j(`flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50`, e),
    ...t
  })]
}));
Ve.displayName = G.Input.displayName;
var He = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(G.List, {
  ref: n,
  className: j(`max-h-[300px] overflow-y-auto overflow-x-hidden`, e),
  ...t
}));
He.displayName = G.List.displayName;
var Ue = R.forwardRef((e, t) => (0, Y.jsx)(G.Empty, {
  ref: t,
  className: `py-6 text-center text-sm`,
  ...e
}));
Ue.displayName = G.Empty.displayName;
var We = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(G.Group, {
  ref: n,
  className: j(`overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground`, e),
  ...t
}));
We.displayName = G.Group.displayName;
var Ge = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(G.Separator, {
  ref: n,
  className: j(`-mx-1 h-px bg-border`, e),
  ...t
}));
Ge.displayName = G.Separator.displayName;
var Ke = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(G.Item, {
  ref: n,
  className: j(`relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`, e),
  ...t
}));
Ke.displayName = G.Item.displayName;
var qe = Object.defineProperty;
var Je = Object.defineProperties;
var Ye = Object.getOwnPropertyDescriptors;
var Xe = Object.getOwnPropertySymbols;
var Ze = Object.prototype.hasOwnProperty;
var Qe = Object.prototype.propertyIsEnumerable;
var $e = (e, t, n) => t in e ? qe(e, t, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: n
}) : e[t] = n;
var et = (e, t) => {
  for (var n in t ||= {}) {
    if (Ze.call(t, n)) {
      $e(e, n, t[n]);
    }
  }
  if (Xe) {
    for (var n of Xe(t)) {
      if (Qe.call(t, n)) {
        $e(e, n, t[n]);
      }
    }
  }
  return e;
};
var tt = (e, t) => Je(e, Ye(t));
var nt = (e, t) => {
  var n = {};
  for (var r in e) {
    if (Ze.call(e, r) && t.indexOf(r) < 0) {
      n[r] = e[r];
    }
  }
  if (e != null && Xe) {
    for (var r of Xe(e)) {
      if (t.indexOf(r) < 0 && Qe.call(e, r)) {
        n[r] = e[r];
      }
    }
  }
  return n;
};
function rt(e) {
  return [setTimeout(e, 0), setTimeout(e, 10), setTimeout(e, 50)];
}
function it(e) {
  let t = R.useRef();
  R.useEffect(() => {
    t.current = e;
  });
  return t.current;
}
var at = 18;
var ot = 40;
var st = `${ot}px`;
var ct = `[data-lastpass-icon-root],com-1password-button,[data-dashlanecreated],[style$="2147483647 !important;"]`;
function lt({
  containerRef: e,
  inputRef: t,
  pushPasswordManagerStrategy: n,
  isFocused: r
}) {
  let [i, a] = R.useState(false);
  let [o, s] = R.useState(false);
  let [c, l] = R.useState(false);
  let u = R.useMemo(() => n !== `none` && (n === `increase-width` || n === `experimental-no-flickering`) && i && o, [i, o, n]);
  let d = R.useCallback(() => {
    let r = e.current;
    let i = t.current;
    if (!r || !i || c || n === `none`) {
      return;
    }
    let o = r;
    let s = o.getBoundingClientRect().left + o.offsetWidth;
    let u = o.getBoundingClientRect().top + o.offsetHeight / 2;
    let d = s - at;
    let f = u;
    if (document.querySelectorAll(ct).length !== 0 || document.elementFromPoint(d, f) !== r) {
      a(true);
      l(true);
    }
  }, [e, t, c, n]);
  R.useEffect(() => {
    let t = e.current;
    if (!t || n === `none`) {
      return;
    }
    function r() {
      let e = window.innerWidth - t.getBoundingClientRect().right;
      s(e >= ot);
    }
    r();
    let i = setInterval(r, 1000);
    return () => {
      clearInterval(i);
    };
  }, [e, n]);
  R.useEffect(() => {
    let e = r || document.activeElement === t.current;
    if (n === `none` || !e) {
      return;
    }
    let i = setTimeout(d, 0);
    let a = setTimeout(d, 2000);
    let o = setTimeout(d, 5000);
    let s = setTimeout(() => {
      l(true);
    }, 6000);
    return () => {
      clearTimeout(i);
      clearTimeout(a);
      clearTimeout(o);
      clearTimeout(s);
    };
  }, [t, r, n, d]);
  return {
    hasPWMBadge: i,
    willPushPWMBadge: u,
    PWM_BADGE_SPACE_WIDTH: st
  };
}
var ut = R.createContext({});
var dt = R.forwardRef((e, t) => {
  var n = e;
  var {
    value: r,
    onChange: i,
    maxLength: a,
    textAlign: o = `left`,
    pattern: s,
    placeholder: c,
    inputMode: l = `numeric`,
    onComplete: u,
    pushPasswordManagerStrategy: d = `increase-width`,
    pasteTransformer: f,
    containerClassName: p,
    noScriptCSSFallback: m = ft,
    render: h,
    children: ee
  } = n;
  var g = nt(n, [`value`, `onChange`, `maxLength`, `textAlign`, `pattern`, `placeholder`, `inputMode`, `onComplete`, `pushPasswordManagerStrategy`, `pasteTransformer`, `containerClassName`, `noScriptCSSFallback`, `render`, `children`]);
  var _;
  let [v, y] = R.useState(typeof g.defaultValue == `string` ? g.defaultValue : ``);
  let b = r ?? v;
  let x = it(b);
  let S = R.useCallback(e => {
    i?.(e);
    y(e);
  }, [i]);
  let C = R.useMemo(() => s ? typeof s == `string` ? new RegExp(s) : s : null, [s]);
  let w = R.useRef(null);
  let T = R.useRef(null);
  let E = R.useRef({
    value: b,
    onChange: S,
    isIOS: typeof window < `u` && (_ = window == null ? undefined : window.CSS)?.supports?.call(_, `-webkit-touch-callout`, `none`)
  });
  let D = R.useRef({
    prev: [w.current?.selectionStart, w.current?.selectionEnd, w.current?.selectionDirection]
  });
  R.useImperativeHandle(t, () => w.current, []);
  R.useEffect(() => {
    let e = w.current;
    let t = T.current;
    if (!e || !t) {
      return;
    }
    if (E.current.value !== e.value) {
      E.current.onChange(e.value);
    }
    D.current.prev = [e.selectionStart, e.selectionEnd, e.selectionDirection];
    function n() {
      if (document.activeElement !== e) {
        N(null);
        F(null);
        return;
      }
      let t = e.selectionStart;
      let n = e.selectionEnd;
      let r = e.selectionDirection;
      let i = e.maxLength;
      let a = e.value;
      let o = D.current.prev;
      let s = -1;
      let c = -1;
      let l;
      if (a.length !== 0 && t !== null && n !== null) {
        let e = t === n;
        let r = t === a.length && a.length < i;
        if (e && !r) {
          let e = t;
          if (e === 0) {
            s = 0;
            c = 1;
            l = `forward`;
          } else if (e === i) {
            s = e - 1;
            c = e;
            l = `backward`;
          } else if (i > 1 && a.length > 1) {
            let t = 0;
            if (o[0] !== null && o[1] !== null) {
              l = e < o[1] ? `backward` : `forward`;
              let n = o[0] === o[1] && o[0] < i;
              if (l === `backward` && !n) {
                t = -1;
              }
            }
            s = t + e;
            c = t + e + 1;
          }
        }
        if (s !== -1 && c !== -1 && s !== c) {
          w.current.setSelectionRange(s, c, l);
        }
      }
      let u = s === -1 ? t : s;
      let d = c === -1 ? n : c;
      let f = l ?? r;
      N(u);
      F(d);
      D.current.prev = [u, d, f];
    }
    document.addEventListener(`selectionchange`, n, {
      capture: true
    });
    n();
    if (document.activeElement === e) {
      j(true);
    }
    if (!document.getElementById(`input-otp-style`)) {
      let e = document.createElement(`style`);
      e.id = `input-otp-style`;
      document.head.appendChild(e);
      if (e.sheet) {
        let t = `background: transparent !important; color: transparent !important; border-color: transparent !important; opacity: 0 !important; box-shadow: none !important; -webkit-box-shadow: none !important; -webkit-text-fill-color: transparent !important;`;
        X(e.sheet, `[data-input-otp]::selection { background: transparent !important; color: transparent !important; }`);
        X(e.sheet, `[data-input-otp]:autofill { ${t} }`);
        X(e.sheet, `[data-input-otp]:-webkit-autofill { ${t} }`);
        X(e.sheet, `@supports (-webkit-touch-callout: none) { [data-input-otp] { letter-spacing: -.6em !important; font-weight: 100 !important; font-stretch: ultra-condensed; font-optical-sizing: none !important; left: -1px !important; right: 1px !important; } }`);
        X(e.sheet, `[data-input-otp] + * { pointer-events: all !important; }`);
      }
    }
    let r = () => {
      if (t) {
        t.style.setProperty(`--root-height`, `${e.clientHeight}px`);
      }
    };
    r();
    let i = new ResizeObserver(r);
    i.observe(e);
    return () => {
      document.removeEventListener(`selectionchange`, n, {
        capture: true
      });
      i.disconnect();
    };
  }, []);
  let [O, k] = R.useState(false);
  let [A, j] = R.useState(false);
  let [M, N] = R.useState(null);
  let [P, F] = R.useState(null);
  R.useEffect(() => {
    rt(() => {
      var e;
      if ((e = w.current) != null) {
        e.dispatchEvent(new Event(`input`));
      }
      let t = w.current?.selectionStart;
      let n = w.current?.selectionEnd;
      let r = w.current?.selectionDirection;
      if (t !== null && n !== null) {
        N(t);
        F(n);
        D.current.prev = [t, n, r];
      }
    });
  }, [b, A]);
  R.useEffect(() => {
    if (x !== undefined && b !== x && x.length < a && b.length === a) {
      u?.(b);
    }
  }, [a, u, x, b]);
  let I = lt({
    containerRef: T,
    inputRef: w,
    pushPasswordManagerStrategy: d,
    isFocused: A
  });
  let L = R.useCallback(e => {
    let t = e.currentTarget.value.slice(0, a);
    if (t.length > 0 && C && !C.test(t)) {
      e.preventDefault();
    } else {
      if (typeof x == `string` && t.length < x.length) {
        document.dispatchEvent(new Event(`selectionchange`));
      }
      S(t);
    }
  }, [a, S, x, C]);
  let z = R.useCallback(() => {
    var e;
    if (w.current) {
      let t = Math.min(w.current.value.length, a - 1);
      let n = w.current.value.length;
      if ((e = w.current) != null) {
        e.setSelectionRange(t, n);
      }
      N(t);
      F(n);
    }
    j(true);
  }, [a]);
  let te = R.useCallback(e => {
    let t = w.current;
    if (!f && (!E.current.isIOS || !e.clipboardData || !t)) {
      return;
    }
    let n = e.clipboardData.getData(`text/plain`);
    let r = f ? f(n) : n;
    e.preventDefault();
    let i = w.current?.selectionStart;
    let o = w.current?.selectionEnd;
    let s = (i === o ? b.slice(0, i) + r + b.slice(i) : b.slice(0, i) + r + b.slice(o)).slice(0, a);
    if (s.length > 0 && C && !C.test(s)) {
      return;
    }
    t.value = s;
    S(s);
    let c = Math.min(s.length, a - 1);
    let l = s.length;
    t.setSelectionRange(c, l);
    N(c);
    F(l);
  }, [a, S, C, b]);
  let ne = R.useMemo(() => ({
    position: `relative`,
    cursor: g.disabled ? `default` : `text`,
    userSelect: `none`,
    WebkitUserSelect: `none`,
    pointerEvents: `none`
  }), [g.disabled]);
  let re = R.useMemo(() => ({
    position: `absolute`,
    inset: 0,
    width: I.willPushPWMBadge ? `calc(100% + ${I.PWM_BADGE_SPACE_WIDTH})` : `100%`,
    clipPath: I.willPushPWMBadge ? `inset(0 ${I.PWM_BADGE_SPACE_WIDTH} 0 0)` : undefined,
    height: `100%`,
    display: `flex`,
    textAlign: o,
    opacity: `1`,
    color: `transparent`,
    pointerEvents: `all`,
    background: `transparent`,
    caretColor: `transparent`,
    border: `0 solid transparent`,
    outline: `0 solid transparent`,
    boxShadow: `none`,
    lineHeight: `1`,
    letterSpacing: `-.5em`,
    fontSize: `var(--root-height)`,
    fontFamily: `monospace`,
    fontVariantNumeric: `tabular-nums`
  }), [I.PWM_BADGE_SPACE_WIDTH, I.willPushPWMBadge, o]);
  let B = R.useMemo(() => R.createElement(`input`, tt(et({
    autoComplete: g.autoComplete || `one-time-code`
  }, g), {
    "data-input-otp": true,
    "data-input-otp-placeholder-shown": b.length === 0 || undefined,
    "data-input-otp-mss": M,
    "data-input-otp-mse": P,
    inputMode: l,
    pattern: C?.source,
    "aria-placeholder": c,
    style: re,
    maxLength: a,
    value: b,
    ref: w,
    onPaste: e => {
      var t;
      te(e);
      if ((t = g.onPaste) != null) {
        t.call(g, e);
      }
    },
    onChange: L,
    onMouseOver: e => {
      var t;
      k(true);
      if ((t = g.onMouseOver) != null) {
        t.call(g, e);
      }
    },
    onMouseLeave: e => {
      var t;
      k(false);
      if ((t = g.onMouseLeave) != null) {
        t.call(g, e);
      }
    },
    onFocus: e => {
      var t;
      z();
      if ((t = g.onFocus) != null) {
        t.call(g, e);
      }
    },
    onBlur: e => {
      var t;
      j(false);
      if ((t = g.onBlur) != null) {
        t.call(g, e);
      }
    }
  })), [L, z, te, l, re, a, P, M, g, C?.source, b]);
  let V = R.useMemo(() => ({
    slots: Array.from({
      length: a
    }).map((e, t) => {
      let n = A && M !== null && P !== null && (M === P && t === M || t >= M && t < P);
      let r = b[t] === undefined ? null : b[t];
      return {
        char: r,
        placeholderChar: b[0] === undefined ? c?.[t] ?? null : null,
        isActive: n,
        hasFakeCaret: n && r === null
      };
    }),
    isFocused: A,
    isHovering: !g.disabled && O
  }), [A, O, a, P, M, g.disabled, b]);
  let ie = R.useMemo(() => h ? h(V) : R.createElement(ut.Provider, {
    value: V
  }, ee), [ee, V, h]);
  return R.createElement(R.Fragment, null, m !== null && R.createElement(`noscript`, null, R.createElement(`style`, null, m)), R.createElement(`div`, {
    ref: T,
    "data-input-otp-container": true,
    style: ne,
    className: p
  }, ie, R.createElement(`div`, {
    style: {
      position: `absolute`,
      inset: 0,
      pointerEvents: `none`
    }
  }, B)));
});
dt.displayName = `Input`;
function X(e, t) {
  try {
    e.insertRule(t);
  } catch {
    console.error(`input-otp could not insert CSS rule:`, t);
  }
}
var ft = `
[data-input-otp] {
  --nojs-bg: white !important;
  --nojs-fg: black !important;

  background-color: var(--nojs-bg) !important;
  color: var(--nojs-fg) !important;
  caret-color: var(--nojs-fg) !important;
  letter-spacing: .25em !important;
  text-align: center !important;
  border: 1px solid var(--nojs-fg) !important;
  border-radius: 4px !important;
  width: 100% !important;
}
@media (prefers-color-scheme: dark) {
  [data-input-otp] {
    --nojs-bg: black !important;
    --nojs-fg: white !important;
  }
}`;
var pt = `^\\d+$`;
var mt = R.forwardRef(({
  className: e,
  containerClassName: t,
  ...n
}, r) => (0, Y.jsx)(`div`, {
  dir: `ltr`,
  className: `contents`,
  children: (0, Y.jsx)(dt, {
    ref: r,
    containerClassName: j(`flex items-center gap-2 has-[:disabled]:opacity-50`, t),
    className: j(`disabled:cursor-not-allowed`, e),
    ...n
  })
}));
mt.displayName = `InputOTP`;
var ht = R.forwardRef(({
  className: e,
  ...t
}, n) => (0, Y.jsx)(`div`, {
  ref: n,
  className: j(`flex items-center`, e),
  ...t
}));
ht.displayName = `InputOTPGroup`;
var gt = R.forwardRef(({
  index: e,
  className: t,
  ...n
}, r) => {
  let {
    char: i,
    hasFakeCaret: a,
    isActive: o
  } = R.useContext(ut).slots[e];
  return (0, Y.jsxs)(`div`, {
    ref: r,
    className: j(`relative flex h-9 w-9 items-center justify-center border-y border-r border-muted-foreground text-sm shadow-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md`, o && `z-10 ring-2 ring-ring`, t),
    ...n,
    children: [i, a && (0, Y.jsx)(`div`, {
      className: `pointer-events-none absolute inset-0 flex items-center justify-center`,
      children: (0, Y.jsx)(`div`, {
        className: `h-4 w-px animate-caret-blink bg-foreground duration-1000`
      })
    })]
  });
});
gt.displayName = `InputOTPSlot`;
var _t = R.forwardRef(({
  ...e
}, t) => (0, Y.jsx)(`div`, {
  ref: t,
  role: `separator`,
  ...e,
  children: (0, Y.jsx)(L, {})
}));
_t.displayName = `InputOTPSeparator`;
var vt = Object.defineProperty;
var Z = (e, t) => vt(e, `name`, {
  value: t,
  configurable: true
});
var yt = `Popover`;
var [bt, xt] = i(yt, [h]);
var St = h();
var [Ct, Q] = bt(yt);
var wt = Z(e => {
  let {
    __scopePopover: t,
    children: n,
    open: r,
    defaultOpen: i,
    onOpenChange: a,
    modal: o = false
  } = e;
  let s = St(t);
  let c = R.useRef(null);
  let [l, d] = R.useState(false);
  let [f, p] = ee({
    prop: r,
    defaultProp: i ?? false,
    onChange: a,
    caller: yt
  });
  return (0, Y.jsx)(g, {
    ...s,
    children: (0, Y.jsx)(Ct, {
      scope: t,
      contentId: u(),
      triggerRef: c,
      open: f,
      onOpenChange: p,
      onOpenToggle: R.useCallback(() => p(e => !e), [p]),
      hasCustomAnchor: l,
      onCustomAnchorAdd: R.useCallback(() => d(true), []),
      onCustomAnchorRemove: R.useCallback(() => d(false), []),
      modal: o,
      children: n
    })
  });
}, `Popover`);
var Tt = `PopoverTrigger`;
var Et = R.forwardRef(Z(function (e, t) {
  let {
    __scopePopover: n,
    ...r
  } = e;
  let i = Q(Tt, n);
  let a = St(n);
  let o = A(t, i.triggerRef);
  let s = (0, Y.jsx)(x.button, {
    type: `button`,
    "aria-haspopup": `dialog`,
    "aria-expanded": i.open,
    "aria-controls": i.open ? i.contentId : undefined,
    "data-state": It(i.open),
    ...r,
    ref: o,
    onClick: l(e.onClick, i.onOpenToggle)
  });
  if (i.hasCustomAnchor) {
    return s;
  } else {
    return (0, Y.jsx)(m, {
      asChild: true,
      ...a,
      children: s
    });
  }
}, `PopoverTrigger`));
var Dt = `PopoverPortal`;
var [Ot, kt] = bt(Dt, {
  forceMount: undefined
});
var At = Z(e => {
  let {
    __scopePopover: t,
    forceMount: n,
    children: r,
    container: i
  } = e;
  let a = Q(Dt, t);
  return (0, Y.jsx)(Ot, {
    scope: t,
    forceMount: n,
    children: (0, Y.jsx)(b, {
      present: n || a.open,
      children: (0, Y.jsx)(p, {
        asChild: true,
        container: i,
        children: r
      })
    })
  });
}, `PopoverPortal`);
var $ = `PopoverContent`;
var jt = R.forwardRef(Z(function (e, t) {
  let n = kt($, e.__scopePopover);
  let {
    forceMount: r = n.forceMount,
    ...i
  } = e;
  let a = Q($, e.__scopePopover);
  return (0, Y.jsx)(b, {
    present: r || a.open,
    children: a.modal ? (0, Y.jsx)(Nt, {
      ...i,
      ref: t
    }) : (0, Y.jsx)(Pt, {
      ...i,
      ref: t
    })
  });
}, `PopoverContent`));
var Mt = k(`PopoverContent.RemoveScroll`);
var Nt = R.forwardRef(Z(function (e, t) {
  let n = Q($, e.__scopePopover);
  let r = R.useRef(null);
  let i = A(t, r);
  let a = R.useRef(false);
  R.useEffect(() => {
    let e = r.current;
    if (e) {
      return f(e);
    }
  }, []);
  return (0, Y.jsx)(y, {
    as: Mt,
    allowPinchZoom: true,
    children: (0, Y.jsx)(Ft, {
      ...e,
      ref: i,
      trapFocus: n.open,
      disableOutsidePointerEvents: true,
      onCloseAutoFocus: l(e.onCloseAutoFocus, e => {
        e.preventDefault();
        if (!a.current) {
          n.triggerRef.current?.focus();
        }
      }),
      onPointerDownOutside: l(e.onPointerDownOutside, e => {
        let t = e.detail.originalEvent;
        let n = t.button === 0 && t.ctrlKey === true;
        let r = t.button === 2 || n;
        a.current = r;
      }, {
        checkForDefaultPrevented: false
      }),
      onFocusOutside: l(e.onFocusOutside, e => e.preventDefault(), {
        checkForDefaultPrevented: false
      })
    })
  });
}, `PopoverContentModal`));
var Pt = R.forwardRef(Z(function (e, t) {
  let n = Q($, e.__scopePopover);
  let r = R.useRef(false);
  let i = R.useRef(false);
  return (0, Y.jsx)(Ft, {
    ...e,
    ref: t,
    trapFocus: false,
    disableOutsidePointerEvents: false,
    onCloseAutoFocus: t => {
      e.onCloseAutoFocus?.(t);
      if (!t.defaultPrevented) {
        if (!r.current) {
          n.triggerRef.current?.focus();
        }
        t.preventDefault();
      }
      r.current = false;
      i.current = false;
    },
    onInteractOutside: t => {
      e.onInteractOutside?.(t);
      if (!t.defaultPrevented) {
        r.current = true;
        if (t.detail.originalEvent.type === `pointerdown`) {
          i.current = true;
        }
      }
      let a = t.target;
      if (n.triggerRef.current?.contains(a)) {
        t.preventDefault();
      }
      if (t.detail.originalEvent.type === `focusin` && i.current) {
        t.preventDefault();
      }
    }
  });
}, `PopoverContentNonModal`));
var Ft = R.forwardRef(Z(function (e, t) {
  let {
    __scopePopover: n,
    trapFocus: r,
    onOpenAutoFocus: i,
    onCloseAutoFocus: a,
    disableOutsidePointerEvents: o,
    onEscapeKeyDown: s,
    onPointerDownOutside: c,
    onFocusOutside: l,
    onInteractOutside: u,
    ...f
  } = e;
  let p = Q($, n);
  let m = St(n);
  d();
  return (0, Y.jsx)(C, {
    asChild: true,
    loop: true,
    trapped: r,
    onMountAutoFocus: i,
    onUnmountAutoFocus: a,
    children: (0, Y.jsx)(S, {
      asChild: true,
      disableOutsidePointerEvents: o,
      onInteractOutside: u,
      onEscapeKeyDown: s,
      onPointerDownOutside: c,
      onFocusOutside: l,
      onDismiss: () => p.onOpenChange(false),
      deferPointerDownOutside: true,
      children: (0, Y.jsx)(_, {
        "data-state": It(p.open),
        role: `dialog`,
        id: p.contentId,
        ...m,
        ...f,
        ref: t,
        style: {
          ...f.style,
          "--radix-popover-content-transform-origin": `var(--radix-popper-transform-origin)`,
          "--radix-popover-content-available-width": `var(--radix-popper-available-width)`,
          "--radix-popover-content-available-height": `var(--radix-popper-available-height)`,
          "--radix-popover-trigger-width": `var(--radix-popper-anchor-width)`,
          "--radix-popover-trigger-height": `var(--radix-popper-anchor-height)`
        }
      })
    })
  });
}, `PopoverContentImpl`));
function It(e) {
  if (e) {
    return `open`;
  } else {
    return `closed`;
  }
}
Z(It, `getState`);
var Lt = wt;
var Rt = Et;
var zt = At;
var Bt = jt;
var Vt = Lt;
var Ht = Rt;
var Ut = R.forwardRef(({
  className: e,
  align: t = `center`,
  sideOffset: n = 4,
  ...r
}, i) => (0, Y.jsx)(zt, {
  children: (0, Y.jsx)(Bt, {
    ref: i,
    align: t,
    sideOffset: n,
    className: j(`z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`, e),
    ...r
  })
}));
Ut.displayName = Bt.displayName;
var Wt;
function Gt() {
  let [e, t] = (0, R.useState)(null);
  (0, R.useEffect)(() => {
    Wt ||= F().catch(() => {
      Wt = undefined;
      return {};
    });
    Wt.then(e => t(e || {}));
  }, []);
  return e;
}
function Kt({
  children: e
}) {
  return (0, Y.jsx)(`div`, {
    className: `min-h-screen flex items-center justify-center bg-background px-4 py-8`,
    children: (0, Y.jsx)(`div`, {
      className: `w-full max-w-md bg-card rounded-2xl shadow-sm border border-border p-8`,
      children: e
    })
  });
}
function qt({
  title: e,
  description: t
}) {
  return (0, Y.jsxs)(`div`, {
    className: `flex flex-col items-center text-center mb-6`,
    children: [(0, Y.jsx)(`div`, {
      className: `inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary mb-4`,
      children: (0, Y.jsx)(s, {
        className: `w-7 h-7 text-primary-foreground`,
        "aria-hidden": `true`
      })
    }), (0, Y.jsx)(`h1`, {
      className: `text-2xl font-bold tracking-tight text-foreground min-h-[2rem]`,
      children: e
    }), t && (0, Y.jsx)(`p`, {
      className: `text-muted-foreground mt-2`,
      children: t
    })]
  });
}
function Jt({
  id: e,
  label: t = `Enter the 6-digit code`,
  value: n,
  onChange: r,
  onComplete: i,
  hasError: a = false
}) {
  return (0, Y.jsxs)(`div`, {
    className: `space-y-2`,
    children: [(0, Y.jsx)(P, {
      htmlFor: e,
      className: `block text-center font-normal text-muted-foreground`,
      children: t
    }), (0, Y.jsx)(`div`, {
      dir: `ltr`,
      children: (0, Y.jsx)(mt, {
        id: e,
        maxLength: 6,
        pattern: pt,
        pasteTransformer: e => e.replace(/\D/g, ``),
        value: n,
        autoFocus: true,
        autoComplete: `one-time-code`,
        containerClassName: `justify-center`,
        onChange: e => {
          r(e);
          if (e.length === 6) {
            i?.(e);
          }
        },
        onKeyDown: e => {
          if (e.key === `Enter` && i) {
            e.preventDefault();
            i(n);
          }
        },
        children: (0, Y.jsx)(ht, {
          children: [0, 1, 2, 3, 4, 5].map(e => (0, Y.jsx)(gt, {
            index: e,
            className: a ? `bg-background text-foreground border-destructive` : `bg-background text-foreground`
          }, e))
        })
      })
    })]
  });
}
function Yt({
  cooldown: e,
  disabled: t,
  onResend: n,
  error: r
}) {
  return (0, Y.jsxs)(`div`, {
    className: `space-y-1 text-center`,
    children: [(0, Y.jsxs)(`p`, {
      className: `text-sm text-muted-foreground`,
      children: [`Didn't receive a code?`, ` `, e > 0 ? (0, Y.jsxs)(`span`, {
        children: [`Resend in `, cn(e)]
      }) : (0, Y.jsx)(`button`, {
        type: `button`,
        disabled: t,
        onClick: n,
        className: `font-semibold text-foreground hover:underline disabled:opacity-50`,
        children: `Resend`
      })]
    }), r && (0, Y.jsx)(`p`, {
      className: `text-sm text-destructive`,
      children: r
    })]
  });
}
var Xt = `Invalid phone number. Please check the number and try again.`;
var Zt = new Map(`af93 ax358 al355 dz213 as1684 ad376 ao244 ai1264 aq672 ag1268 ar54 am374 aw297 au61 at43 az994 bs1242 bh973 bd880 bb1246 by375 be32 bz501 bj229 bm1441 bt975 bo591 ba387 bw267 bv47 br55 io246 vg1284 bn673 bg359 bf226 bi257 kh855 cm237 ca1 cv238 bq599 ky1345 cf236 td235 cl56 cn86 cx61 cc61 co57 km269 cd243 cg242 ck682 cr506 ci225 hr385 cu53 cw599 cy357 cz420 dk45 dj253 dm1767 do1 ec593 eg20 sv503 gq240 er291 ee372 et251 fk500 fo298 fj679 fi358 fr33 gf594 pf689 tf262 ga241 gm220 ge995 de49 gh233 gi350 gr30 gl299 gd1473 gp590 gu1671 gt502 gg44 gn224 gw245 gy592 ht509 hm672 hn504 hk852 hu36 is354 in91 id62 ir98 iq964 ie353 im44 il972 it39 jm1876 jp81 je44 jo962 kz7 ke254 ki686 xk383 kw965 kg996 la856 lv371 lb961 ls266 lr231 ly218 li423 lt370 lu352 mo853 mk389 mg261 mw265 my60 mv960 ml223 mt356 mh692 mq596 mr222 mu230 yt262 mx52 fm691 md373 mc377 mn976 me382 ms1664 ma212 mz258 mm95 na264 nr674 np977 nl31 nc687 nz64 ni505 ne227 ng234 nu683 nf672 kp850 mp1670 no47 om968 pk92 pw680 ps970 pa507 pg675 py595 pe51 ph63 pn64 pl48 pt351 pr1 qa974 re262 ro40 ru7 rw250 bl590 sh290 kn1869 lc1758 mf590 pm508 vc1784 ws685 sm378 st239 sa966 sn221 rs381 sc248 sl232 sg65 sx1721 sk421 si386 sb677 so252 za27 gs500 kr82 ss211 es34 lk94 sd249 sr597 sj47 sz268 se46 ch41 sy963 tw886 tj992 tz255 th66 tl670 tg228 tk690 to676 tt1868 tn216 tr90 tm993 tc1649 tv688 vi1340 ug256 ua380 ae971 gb44 us1 um1 uy598 uz998 vu678 va39 ve58 vn84 wf681 eh212 ye967 zm260 zw263`.split(` `).map(e => [e.slice(0, 2), e.slice(2)]));
var Qt = [...new Set(Zt.values())].sort((e, t) => Number(e) - Number(t));
function $t() {
  let e = typeof navigator > `u` ? undefined : navigator.language.split(`-`)[1]?.toLowerCase();
  let t = e && Zt.get(e);
  if (t) {
    return `+${t}`;
  } else {
    return `+1`;
  }
}
function en(e) {
  let t = e.replace(/\D/g, ``);
  return t.length >= 7 && t.length <= 15;
}
var tn = (e, t) => {
  let n = t.replace(/\+/g, ``);
  return n === `` || e.startsWith(n);
};
function nn({
  value: e,
  onChange: t
}) {
  let [n, i] = (0, R.useState)(false);
  let a = (0, R.useRef)(``);
  return (0, Y.jsxs)(Vt, {
    open: n,
    onOpenChange: e => {
      if (!e && a.current) {
        let e = Qt.filter(e => tn(e, a.current));
        if (e.length === 1) {
          t(`+${e[0]}`);
        }
        a.current = ``;
      }
      i(e);
    },
    modal: true,
    children: [(0, Y.jsx)(Ht, {
      asChild: true,
      children: (0, Y.jsxs)(v, {
        type: `button`,
        variant: `outline`,
        role: `combobox`,
        "aria-expanded": n,
        "aria-label": `Country code`,
        className: `h-10 w-[100px] justify-between px-2.5 font-normal shadow-none`,
        children: [e, (0, Y.jsx)(I, {
          className: `ml-1 h-3.5 w-3.5 shrink-0 opacity-50`,
          "aria-hidden": `true`
        })]
      })
    }), (0, Y.jsx)(Ut, {
      className: `w-[140px] p-0`,
      align: `start`,
      side: `bottom`,
      avoidCollisions: false,
      children: (0, Y.jsxs)(Be, {
        filter: (e, t) => +!!tn(e, t),
        children: [(0, Y.jsx)(Ve, {
          placeholder: `Search...`,
          className: `h-9`,
          onValueChange: e => {
            a.current = e;
          }
        }), (0, Y.jsxs)(He, {
          children: [(0, Y.jsx)(Ue, {
            children: `No match`
          }), (0, Y.jsx)(We, {
            children: Qt.map(n => (0, Y.jsxs)(Ke, {
              value: n,
              onSelect: () => {
                t(`+${n}`);
                a.current = ``;
                i(false);
              },
              children: [`+`, n, (0, Y.jsx)(r, {
                className: j(`ml-auto h-3.5 w-3.5`, e === `+${n}` ? `opacity-100` : `opacity-0`),
                "aria-hidden": `true`
              })]
            }, n))
          })]
        })]
      })
    })]
  });
}
function rn({
  countryCode: e,
  onCountryCodeChange: t,
  phoneNumber: n,
  onPhoneNumberChange: r,
  error: i,
  onSubmit: a
}) {
  let [o, s] = (0, R.useState)(false);
  let c = o && n.length >= 4 && !en(`${e}${n}`);
  let l = i ?? (c ? `Invalid phone number. Please check the number and try again.` : null);
  return (0, Y.jsxs)(`div`, {
    className: `space-y-1.5`,
    children: [(0, Y.jsxs)(`div`, {
      className: `flex gap-2`,
      children: [(0, Y.jsx)(nn, {
        value: e,
        onChange: t
      }), (0, Y.jsx)(N, {
        id: `mfa-phone`,
        type: `tel`,
        autoComplete: `tel-national`,
        autoFocus: true,
        value: n,
        maxLength: 15,
        placeholder: `5551234567`,
        "aria-invalid": !!l,
        onChange: e => {
          r(e.target.value.replace(/\D/g, ``));
          s(true);
        },
        onKeyDown: e => {
          if (e.key === `Enter` && a) {
            e.preventDefault();
            a();
          }
        },
        className: j(`h-10 flex-1`, l && `border-destructive focus-visible:ring-destructive`)
      })]
    }), l ? (0, Y.jsx)(`p`, {
      className: `text-sm text-destructive`,
      children: l
    }) : (0, Y.jsx)(`p`, {
      className: `text-sm text-muted-foreground`,
      children: `Standard message and data rates may apply.`
    })]
  });
}
function an({
  text: e,
  wide: t = false
}) {
  let [n, i] = (0, R.useState)(false);
  let a = async () => {
    await navigator.clipboard.writeText(e.replace(/\s/g, ``));
    i(true);
    setTimeout(() => i(false), 2000);
  };
  if (t) {
    return (0, Y.jsx)(v, {
      type: `button`,
      variant: `outline`,
      className: `w-full h-11`,
      onClick: a,
      children: n ? `Copied` : `Copy key`
    });
  } else {
    return (0, Y.jsx)(`button`, {
      type: `button`,
      onClick: a,
      title: `Copy to clipboard`,
      "aria-label": `Copy to clipboard`,
      className: `inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-muted`,
      children: n ? (0, Y.jsx)(r, {
        className: `w-4 h-4`,
        "aria-hidden": `true`
      }) : (0, Y.jsx)(o, {
        className: `w-4 h-4`,
        "aria-hidden": `true`
      })
    });
  }
}
function on({
  error: e,
  signInPath: t = `/login`
}) {
  if (!e) {
    return null;
  }
  let n = c();
  return (0, Y.jsx)(`div`, {
    role: `alert`,
    className: `mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm text-center`,
    children: e.mustSignInAgain ? (0, Y.jsxs)(Y.Fragment, {
      children: [`Your sign-in expired.`, ` `, (0, Y.jsx)(`a`, {
        href: t + (n === `/` ? `` : `?returnTo=${encodeURIComponent(n)}`),
        className: `font-medium underline`,
        children: `Sign in again`
      })]
    }) : e.message || `Verification failed. Please try again.`
  });
}
function sn({
  checked: e,
  onChange: t
}) {
  return (0, Y.jsxs)(`label`, {
    className: `flex items-center justify-center gap-2 text-sm text-muted-foreground`,
    children: [(0, Y.jsx)(`input`, {
      type: `checkbox`,
      className: `h-4 w-4 accent-primary`,
      checked: e,
      onChange: e => t(e.target.checked)
    }), `Remember this device for 30 days`]
  });
}
function cn(e) {
  if (e >= 60) {
    return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
  } else {
    return `${e}s`;
  }
}
function ln() {
  let [e, t] = (0, R.useState)(0);
  (0, R.useEffect)(() => {
    if (e <= 0) {
      return;
    }
    let n = setTimeout(() => t(e - 1), 1000);
    return () => clearTimeout(n);
  }, [e]);
  return [e, t];
}
function un() {
  return typeof window < `u` && window.matchMedia?.(`(pointer: coarse)`).matches;
}
export { gt as _, on as a, sn as c, en as d, un as f, ht as g, mt as h, qt as i, Yt as l, ln as m, an as n, Kt as o, Gt as p, Xt as r, rn as s, Jt as t, $t as u, pt as v };