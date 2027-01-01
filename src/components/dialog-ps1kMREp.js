import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { O as r, S as i, _ as a, b as o, c as s, d as c, l, s as u, u as d, v as f, w as p, x as m, y as h } from "./index-K8mVq2Lp.js";
import { i as g, o as _, t as v } from "./utils-BYDY7HDO.js";
import { t as y } from "./dist-T4uQSJVa.js";
import { t as ee } from "./x-DsqPlQnW.js";
var b = n(e(), 1);
var x = t();
var S = Object.defineProperty;
var C = (e, t) => S(e, `name`, {
  value: t,
  configurable: true
});
var w = `Dialog`;
var [T, E] = y(w);
var [te, D] = T(w);
var O = C(e => {
  let {
    __scopeDialog: t,
    children: n,
    open: r,
    defaultOpen: i,
    onOpenChange: o,
    modal: s = true
  } = e;
  let c = b.useRef(null);
  let u = b.useRef(null);
  let [d, f] = l({
    prop: r,
    defaultProp: i ?? false,
    onChange: o,
    caller: w
  });
  let [p, m] = b.useState(0);
  let [h, g] = b.useState(0);
  return (0, x.jsx)(te, {
    scope: t,
    triggerRef: c,
    contentRef: u,
    contentId: a(),
    titleId: a(),
    descriptionId: a(),
    titlePresent: p > 0,
    descriptionPresent: h > 0,
    setTitleCount: m,
    setDescriptionCount: g,
    open: d,
    onOpenChange: f,
    onOpenToggle: b.useCallback(() => f(e => !e), [f]),
    modal: s,
    children: n
  });
}, `Dialog`);
var k = `DialogTrigger`;
var A = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    ...i
  } = e;
  let a = D(k, n);
  let o = _(t, a.triggerRef);
  return (0, x.jsx)(p.button, {
    type: `button`,
    "aria-haspopup": `dialog`,
    "aria-expanded": a.open,
    "aria-controls": a.open ? a.contentId : undefined,
    "data-state": q(a.open),
    ...i,
    ref: o,
    onClick: r(e.onClick, a.onOpenToggle)
  });
}, `DialogTrigger`));
var j = `DialogPortal`;
var [ne, M] = T(j, {
  forceMount: undefined
});
var N = C(e => {
  let {
    __scopeDialog: t,
    forceMount: n,
    children: r,
    container: i
  } = e;
  let a = D(j, t);
  return (0, x.jsx)(ne, {
    scope: t,
    forceMount: n,
    children: b.Children.map(r, e => (0, x.jsx)(d, {
      present: n || a.open,
      children: (0, x.jsx)(c, {
        asChild: true,
        container: i,
        children: e
      })
    }))
  });
}, `DialogPortal`);
var P = `DialogOverlay`;
var F = b.forwardRef(C(function (e, t) {
  let n = M(P, e.__scopeDialog);
  let {
    forceMount: r = n.forceMount,
    ...i
  } = e;
  let a = D(P, e.__scopeDialog);
  if (a.modal) {
    return (0, x.jsx)(d, {
      present: r || a.open,
      children: (0, x.jsx)(I, {
        ...i,
        ref: t
      })
    });
  } else {
    return null;
  }
}, `DialogOverlay`));
var re = g(`DialogOverlay.RemoveScroll`);
var I = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    ...r
  } = e;
  let a = D(P, n);
  let o = i();
  let s = _(t, o);
  return (0, x.jsx)(u, {
    as: re,
    allowPinchZoom: true,
    shards: [a.contentRef],
    children: (0, x.jsx)(p.div, {
      "data-state": q(a.open),
      ...r,
      ref: s,
      style: {
        pointerEvents: `auto`,
        ...r.style
      }
    })
  });
}, `DialogOverlayImpl`));
var L = `DialogContent`;
var R = b.forwardRef(C(function (e, t) {
  let n = M(L, e.__scopeDialog);
  let {
    forceMount: r = n.forceMount,
    ...i
  } = e;
  let a = D(L, e.__scopeDialog);
  return (0, x.jsx)(d, {
    present: r || a.open,
    children: a.modal ? (0, x.jsx)(ie, {
      ...i,
      ref: t
    }) : (0, x.jsx)(z, {
      ...i,
      ref: t
    })
  });
}, `DialogContent`));
var ie = b.forwardRef(C(function (e, t) {
  let n = D(L, e.__scopeDialog);
  let i = b.useRef(null);
  let a = _(t, n.contentRef, i);
  b.useEffect(() => {
    let e = i.current;
    if (e) {
      return s(e);
    }
  }, []);
  return (0, x.jsx)(B, {
    ...e,
    ref: a,
    trapFocus: n.open,
    disableOutsidePointerEvents: n.open,
    onCloseAutoFocus: r(e.onCloseAutoFocus, e => {
      e.preventDefault();
      n.triggerRef.current?.focus();
    }),
    onPointerDownOutside: r(e.onPointerDownOutside, e => {
      let t = e.detail.originalEvent;
      let n = t.button === 0 && t.ctrlKey === true;
      if (t.button === 2 || n) {
        e.preventDefault();
      }
    }),
    onFocusOutside: r(e.onFocusOutside, e => e.preventDefault())
  });
}, `DialogContentModal`));
var z = b.forwardRef(C(function (e, t) {
  let n = D(L, e.__scopeDialog);
  let r = b.useRef(false);
  let i = b.useRef(false);
  return (0, x.jsx)(B, {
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
}, `DialogContentNonModal`));
var B = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    trapFocus: r,
    onOpenAutoFocus: i,
    onCloseAutoFocus: a,
    ...s
  } = e;
  let c = D(L, n);
  o();
  return (0, x.jsx)(x.Fragment, {
    children: (0, x.jsx)(h, {
      asChild: true,
      loop: true,
      trapped: r,
      onMountAutoFocus: i,
      onUnmountAutoFocus: a,
      children: (0, x.jsx)(m, {
        role: `dialog`,
        id: c.contentId,
        "aria-describedby": c.descriptionPresent ? c.descriptionId : undefined,
        "aria-labelledby": c.titlePresent ? c.titleId : undefined,
        "data-state": q(c.open),
        ...s,
        ref: t,
        deferPointerDownOutside: true,
        onDismiss: () => c.onOpenChange(false)
      })
    })
  });
}, `DialogContentImpl`));
var V = `DialogTitle`;
var H = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    ...r
  } = e;
  let i = D(V, n);
  let {
    setTitleCount: a
  } = i;
  f(() => {
    a(e => e + 1);
    return () => a(e => e - 1);
  }, [a]);
  return (0, x.jsx)(p.h2, {
    id: i.titleId,
    ...r,
    ref: t
  });
}, `DialogTitle`));
var U = `DialogDescription`;
var W = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    ...r
  } = e;
  let i = D(U, n);
  let {
    setDescriptionCount: a
  } = i;
  f(() => {
    a(e => e + 1);
    return () => a(e => e - 1);
  }, [a]);
  return (0, x.jsx)(p.p, {
    id: i.descriptionId,
    ...r,
    ref: t
  });
}, `DialogDescription`));
var G = `DialogClose`;
var K = b.forwardRef(C(function (e, t) {
  let {
    __scopeDialog: n,
    ...i
  } = e;
  let a = D(G, n);
  return (0, x.jsx)(p.button, {
    type: `button`,
    ...i,
    ref: t,
    onClick: r(e.onClick, () => a.onOpenChange(false))
  });
}, `DialogClose`));
function q(e) {
  if (e) {
    return `open`;
  } else {
    return `closed`;
  }
}
C(q, `getState`);
var J = O;
var ae = N;
var Y = b.forwardRef(({
  className: e,
  ...t
}, n) => (0, x.jsx)(F, {
  ref: n,
  className: v(`fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0`, e),
  ...t
}));
Y.displayName = F.displayName;
var X = b.forwardRef(({
  className: e,
  children: t,
  ...n
}, r) => (0, x.jsxs)(ae, {
  children: [(0, x.jsx)(Y, {}), (0, x.jsxs)(R, {
    ref: r,
    className: v(`fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg`, e),
    ...n,
    children: [t, (0, x.jsxs)(K, {
      className: `absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground`,
      children: [(0, x.jsx)(ee, {
        className: `h-4 w-4`
      }), (0, x.jsx)(`span`, {
        className: `sr-only`,
        children: `Close`
      })]
    })]
  })]
}));
X.displayName = R.displayName;
var Z = ({
  className: e,
  ...t
}) => (0, x.jsx)(`div`, {
  className: v(`flex flex-col space-y-1.5 text-center sm:text-left`, e),
  ...t
});
Z.displayName = `DialogHeader`;
var Q = b.forwardRef(({
  className: e,
  ...t
}, n) => (0, x.jsx)(H, {
  ref: n,
  className: v(`text-lg font-semibold leading-none tracking-tight`, e),
  ...t
}));
Q.displayName = H.displayName;
var $ = b.forwardRef(({
  className: e,
  ...t
}, n) => (0, x.jsx)(W, {
  ref: n,
  className: v(`text-sm text-muted-foreground`, e),
  ...t
}));
$.displayName = W.displayName;
export { Q as a, R as c, N as d, H as f, Z as i, W as l, E as m, X as n, O as o, A as p, $ as r, K as s, J as t, F as u };