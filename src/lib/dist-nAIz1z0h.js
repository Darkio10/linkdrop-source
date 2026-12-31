import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { C as r, D as i, E as a, O as o, _ as s, l as c, v as l, w as u } from "./index-1Vwntnli.js";
import { o as d } from "./utils-BYDY7HDO.js";
import { t as f } from "./dist-T4uQSJVa.js";
var p = n(e(), 1);
var m = Object.defineProperty;
var h = (e, t) => m(e, `name`, {
  value: t,
  configurable: true
});
var g = false;
function _() {
  let [e, t] = p.useState(g);
  p.useEffect(() => {
    if (!g) {
      g = true;
      t(true);
    }
  }, []);
  return e;
}
h(_, `useIsHydrated`);
var v = p.useSyncExternalStore;
function y() {
  return () => {};
}
h(y, `subscribe`);
function b() {
  return v(y, () => true, () => false);
}
h(b, `useIsHydratedModern`);
var x = typeof v == `function` ? b : _;
var S = t();
var C = Object.defineProperty;
var w = (e, t) => C(e, `name`, {
  value: t,
  configurable: true
});
var T = `rovingFocusGroup.onEntryFocus`;
var E = {
  bubbles: false,
  cancelable: true
};
var D = `RovingFocusGroup`;
var [O, k, A] = i(D);
var [j, M] = f(D, [A]);
var [N, P] = j(D);
var F = p.forwardRef(w(function (e, t) {
  return (0, S.jsx)(O.Provider, {
    scope: e.__scopeRovingFocusGroup,
    children: (0, S.jsx)(O.Slot, {
      scope: e.__scopeRovingFocusGroup,
      children: (0, S.jsx)(I, {
        ...e,
        ref: t
      })
    })
  });
}, `RovingFocusGroup`));
var I = p.forwardRef(w(function (e, t) {
  let {
    __scopeRovingFocusGroup: n,
    orientation: i,
    loop: s = false,
    dir: l,
    currentTabStopId: f,
    defaultCurrentTabStopId: m,
    onCurrentTabStopIdChange: h,
    onEntryFocus: g,
    preventScrollOnEntryFocus: _ = false,
    ...v
  } = e;
  let y = p.useRef(null);
  let b = d(t, y);
  let x = a(l);
  let [C, w] = c({
    prop: f,
    defaultProp: m ?? null,
    onChange: h,
    caller: D
  });
  let [O, A] = p.useState(false);
  let j = r(g);
  let M = k(n);
  let P = p.useRef(false);
  let [F, I] = p.useState(0);
  p.useEffect(() => {
    let e = y.current;
    if (e) {
      e.addEventListener(T, j);
      return () => e.removeEventListener(T, j);
    }
  }, [j]);
  return (0, S.jsx)(N, {
    scope: n,
    orientation: i,
    dir: x,
    loop: s,
    currentTabStopId: C,
    onItemFocus: p.useCallback(e => w(e), [w]),
    onItemShiftTab: p.useCallback(() => A(true), []),
    onFocusableItemAdd: p.useCallback(() => I(e => e + 1), []),
    onFocusableItemRemove: p.useCallback(() => I(e => e - 1), []),
    children: (0, S.jsx)(u.div, {
      tabIndex: O || F === 0 ? -1 : 0,
      "data-orientation": i,
      ...v,
      ref: b,
      style: {
        outline: `none`,
        ...e.style
      },
      onMouseDown: o(e.onMouseDown, () => {
        P.current = true;
      }),
      onFocus: o(e.onFocus, e => {
        let t = !P.current;
        if (e.target === e.currentTarget && t && !O) {
          let t = new CustomEvent(T, E);
          e.currentTarget.dispatchEvent(t);
          if (!t.defaultPrevented) {
            let e = M().filter(e => e.focusable);
            H([e.find(e => e.active), e.find(e => e.id === C), ...e].filter(Boolean).map(e => e.ref.current), _);
          }
        }
        P.current = false;
      }),
      onBlur: o(e.onBlur, () => A(false))
    })
  });
}, `RovingFocusGroupImpl`));
var L = `RovingFocusGroupItem`;
var R = p.forwardRef(w(function (e, t) {
  let {
    __scopeRovingFocusGroup: n,
    focusable: r = true,
    active: i = false,
    tabStopId: a,
    children: c,
    ...d
  } = e;
  let f = s();
  let m = a || f;
  let h = P(L, n);
  let g = h.currentTabStopId === m;
  let _ = k(n);
  let {
    onFocusableItemAdd: v,
    onFocusableItemRemove: y,
    currentTabStopId: b
  } = h;
  let C = x();
  l(() => {
    if (C && r) {
      v();
      return () => y();
    }
  }, [C, r, v, y]);
  p.useEffect(() => {
    if (!C && r) {
      v();
      return () => y();
    }
  }, [C, r, v, y]);
  return (0, S.jsx)(O.ItemSlot, {
    scope: n,
    id: m,
    focusable: r,
    active: i,
    children: (0, S.jsx)(u.span, {
      tabIndex: g ? 0 : -1,
      "data-orientation": h.orientation,
      ...d,
      ref: t,
      onMouseDown: o(e.onMouseDown, e => {
        if (r) {
          h.onItemFocus(m);
        } else {
          e.preventDefault();
        }
      }),
      onFocus: o(e.onFocus, () => h.onItemFocus(m)),
      onKeyDown: o(e.onKeyDown, e => {
        if (e.key === `Tab` && e.shiftKey) {
          h.onItemShiftTab();
          return;
        }
        if (e.target !== e.currentTarget) {
          return;
        }
        let t = V(e, h.orientation, h.dir);
        if (t !== undefined) {
          if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) {
            return;
          }
          e.preventDefault();
          let n = _().filter(e => e.focusable).map(e => e.ref.current);
          if (t === `last`) {
            n.reverse();
          } else if (t === `prev` || t === `next`) {
            if (t === `prev`) {
              n.reverse();
            }
            let r = n.indexOf(e.currentTarget);
            n = h.loop ? U(n, r + 1) : n.slice(r + 1);
          }
          setTimeout(() => H(n));
        }
      }),
      children: typeof c == `function` ? c({
        isCurrentTabStop: g,
        hasTabStop: b != null
      }) : c
    })
  });
}, `RovingFocusGroupItem`));
var z = {
  ArrowLeft: `prev`,
  ArrowUp: `prev`,
  ArrowRight: `next`,
  ArrowDown: `next`,
  PageUp: `first`,
  Home: `first`,
  PageDown: `last`,
  End: `last`
};
function B(e, t) {
  if (t === `rtl`) {
    if (e === `ArrowLeft`) {
      return `ArrowRight`;
    } else if (e === `ArrowRight`) {
      return `ArrowLeft`;
    } else {
      return e;
    }
  } else {
    return e;
  }
}
w(B, `getDirectionAwareKey`);
function V(e, t, n) {
  let r = B(e.key, n);
  if ((t !== `vertical` || ![`ArrowLeft`, `ArrowRight`].includes(r)) && (t !== `horizontal` || ![`ArrowUp`, `ArrowDown`].includes(r))) {
    return z[r];
  }
}
w(V, `getFocusIntent`);
function H(e, t = false) {
  let n = document.activeElement;
  for (let r of e) {
    if (r === n || (r.focus({
      preventScroll: t
    }), document.activeElement !== n)) {
      return;
    }
  }
}
w(H, `focusFirst`);
function U(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
w(U, `wrapArray`);
var W = F;
var G = R;
export { W as n, M as r, G as t };