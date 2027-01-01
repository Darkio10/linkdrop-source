import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./dist-T4uQSJVa.js";
import { w as i } from "./index-K8mVq2Lp.js";
import { t as a } from "./utils-BYDY7HDO.js";
var o = n(e(), 1);
var s = t();
var c = Object.defineProperty;
var l = (e, t) => c(e, `name`, {
  value: t,
  configurable: true
});
var u = `Progress`;
var d = 100;
var [f, p] = r(u);
var [m, h] = f(u);
var g = o.forwardRef(l(function (e, t) {
  let {
    __scopeProgress: n,
    value: r = null,
    max: a,
    getValueLabel: o = y,
    ...c
  } = e;
  if ((a || a === 0) && !S(a)) {
    console.error(w(`${a}`, `Progress`));
  }
  let l = S(a) ? a : d;
  if (r !== null && !C(r, l)) {
    console.error(T(`${r}`, `Progress`));
  }
  let u = C(r, l) ? r : null;
  let f = x(u) ? o(u, l) : undefined;
  return (0, s.jsx)(m, {
    scope: n,
    value: u,
    max: l,
    children: (0, s.jsx)(i.div, {
      "aria-valuemax": l,
      "aria-valuemin": 0,
      "aria-valuenow": x(u) ? u : undefined,
      "aria-valuetext": f,
      role: `progressbar`,
      "data-state": b(u, l),
      "data-value": u ?? undefined,
      "data-max": l,
      ...c,
      ref: t
    })
  });
}, `Progress`));
var _ = `ProgressIndicator`;
var v = o.forwardRef(l(function (e, t) {
  let {
    __scopeProgress: n,
    ...r
  } = e;
  let a = h(_, n);
  return (0, s.jsx)(i.div, {
    "data-state": b(a.value, a.max),
    "data-value": a.value ?? undefined,
    "data-max": a.max,
    ...r,
    ref: t
  });
}, `ProgressIndicator`));
function y(e, t) {
  return `${Math.round(e / t * 100)}%`;
}
l(y, `defaultGetValueLabel`);
function b(e, t) {
  if (e == null) {
    return `indeterminate`;
  } else if (e === t) {
    return `complete`;
  } else {
    return `loading`;
  }
}
l(b, `getProgressState`);
function x(e) {
  return typeof e == `number`;
}
l(x, `isNumber`);
function S(e) {
  return x(e) && !isNaN(e) && e > 0;
}
l(S, `isValidMaxNumber`);
function C(e, t) {
  return x(e) && !isNaN(e) && e <= t && e >= 0;
}
l(C, `isValidValueNumber`);
function w(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${d}\`.`;
}
l(w, `getInvalidMaxError`);
function T(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${d} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
l(T, `getInvalidValueError`);
var E = g;
var D = v;
var O = o.forwardRef(({
  className: e,
  value: t,
  ...n
}, r) => (0, s.jsx)(E, {
  ref: r,
  className: a(`relative h-2 w-full overflow-hidden rounded-full bg-primary/20`, e),
  ...n,
  children: (0, s.jsx)(D, {
    className: `h-full w-full flex-1 bg-primary transition-all`,
    style: {
      transform: `translateX(-${100 - (t || 0)}%)`
    }
  })
}));
O.displayName = E.displayName;
export { O as t };