import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./dist-T4uQSJVa.js";
import { o as i, t as a } from "./utils-BYDY7HDO.js";
import { c as o, d as s, f as c, l, m as u, o as d, p as f, s as p, u as m } from "./dialog-ps1kMREp.js";
import { O as h, it as g } from "./index-K8mVq2Lp.js";
var _ = n(e(), 1);
var v = t();
var y = Object.defineProperty;
var b = (e, t) => y(e, `name`, {
  value: t,
  configurable: true
});
var [x, S] = r(`AlertDialog`, [u]);
var C = u();
var w = b(e => {
  let {
    __scopeAlertDialog: t,
    ...n
  } = e;
  let r = C(t);
  return (0, v.jsx)(d, {
    ...r,
    ...n,
    modal: true
  });
}, `AlertDialog`);
_.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let i = C(n);
  return (0, v.jsx)(f, {
    ...i,
    ...r,
    ref: t
  });
}, `AlertDialogTrigger`));
var T = b(e => {
  let {
    __scopeAlertDialog: t,
    ...n
  } = e;
  let r = C(t);
  return (0, v.jsx)(s, {
    ...r,
    ...n
  });
}, `AlertDialogPortal`);
var E = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let i = C(n);
  return (0, v.jsx)(m, {
    ...i,
    ...r,
    ref: t
  });
}, `AlertDialogOverlay`));
var [D, O] = x(`AlertDialogContent`);
var k = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    children: r,
    ...a
  } = e;
  let s = C(n);
  let c = _.useRef(null);
  let l = i(t, c);
  let u = _.useRef(null);
  return (0, v.jsx)(D, {
    scope: n,
    cancelRef: u,
    children: (0, v.jsx)(o, {
      role: `alertdialog`,
      ...s,
      ...a,
      ref: l,
      onOpenAutoFocus: h(a.onOpenAutoFocus, e => {
        e.preventDefault();
        u.current?.focus({
          preventScroll: true
        });
      }),
      onPointerDownOutside: e => e.preventDefault(),
      onInteractOutside: e => e.preventDefault(),
      children: r
    })
  });
}, `AlertDialogContent`));
var A = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let i = C(n);
  return (0, v.jsx)(c, {
    ...i,
    ...r,
    ref: t
  });
}, `AlertDialogTitle`));
var j = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let i = C(n);
  return (0, v.jsx)(l, {
    ...i,
    ...r,
    ref: t
  });
}, `AlertDialogDescription`));
var M = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let i = C(n);
  return (0, v.jsx)(p, {
    ...i,
    ...r,
    ref: t
  });
}, `AlertDialogAction`));
var N = `AlertDialogCancel`;
var P = _.forwardRef(b(function (e, t) {
  let {
    __scopeAlertDialog: n,
    ...r
  } = e;
  let {
    cancelRef: a
  } = O(N, n);
  let o = C(n);
  let s = i(t, a);
  return (0, v.jsx)(p, {
    ...o,
    ...r,
    ref: s
  });
}, `AlertDialogCancel`));
var F = w;
var I = T;
var L = E;
var R = k;
var z = M;
var B = P;
var V = A;
var H = j;
var U = F;
var W = I;
var G = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsx)(L, {
  className: a(`fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`, e),
  ...t,
  ref: n
}));
G.displayName = L.displayName;
var K = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsxs)(W, {
  children: [(0, v.jsx)(G, {}), (0, v.jsx)(R, {
    ref: n,
    className: a(`fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg`, e),
    ...t
  })]
}));
K.displayName = R.displayName;
var q = ({
  className: e,
  ...t
}) => (0, v.jsx)(`div`, {
  className: a(`flex flex-col space-y-2 text-center sm:text-left`, e),
  ...t
});
q.displayName = `AlertDialogHeader`;
var J = ({
  className: e,
  ...t
}) => (0, v.jsx)(`div`, {
  className: a(`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2`, e),
  ...t
});
J.displayName = `AlertDialogFooter`;
var Y = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsx)(V, {
  ref: n,
  className: a(`text-lg font-semibold`, e),
  ...t
}));
Y.displayName = V.displayName;
var X = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsx)(H, {
  ref: n,
  className: a(`text-sm text-muted-foreground`, e),
  ...t
}));
X.displayName = H.displayName;
var Z = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsx)(z, {
  ref: n,
  className: a(g(), e),
  ...t
}));
Z.displayName = z.displayName;
var Q = _.forwardRef(({
  className: e,
  ...t
}, n) => (0, v.jsx)(B, {
  ref: n,
  className: a(g({
    variant: `outline`
  }), `mt-2 sm:mt-0`, e),
  ...t
}));
Q.displayName = B.displayName;
export { X as a, Y as c, K as i, Z as n, J as o, Q as r, q as s, U as t };