import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { O as r, g as i, l as a, w as o } from "./index-K8mVq2Lp.js";
import { o as s, t as c } from "./utils-BYDY7HDO.js";
import { t as l } from "./dist-T4uQSJVa.js";
var u = n(e(), 1);
var d = t();
var f = Object.defineProperty;
var p = (e, t) => f(e, `name`, {
  value: t,
  configurable: true
});
var m = `Switch`;
var [h, g] = l(m);
var [_, v] = h(m);
function y(e) {
  let {
    __scopeSwitch: t,
    checked: n,
    children: r,
    defaultChecked: i,
    disabled: o,
    form: s,
    name: c,
    onCheckedChange: l,
    required: f,
    value: p = `on`,
    internal_do_not_use_render: h
  } = e;
  let [g, v] = a({
    prop: n,
    defaultProp: i ?? false,
    onChange: l,
    caller: m
  });
  let [y, b] = u.useState(null);
  let [x, S] = u.useState(null);
  let C = u.useRef(false);
  let [w, T] = u.useReducer(e => e + 1, 0);
  let E = {
    checked: g,
    setChecked: v,
    disabled: o,
    control: y,
    setControl: b,
    name: c,
    form: s,
    value: p,
    hasConsumerStoppedPropagationRef: C,
    userInteractionCount: w,
    onUserInteraction: T,
    required: f,
    defaultChecked: i,
    isFormControl: !y || !!s || !!y.closest(`form`),
    bubbleInput: x,
    setBubbleInput: S
  };
  return (0, d.jsx)(_, {
    scope: t,
    ...E,
    children: D(h) ? h(E) : r
  });
}
p(y, `SwitchProvider`);
var b = `SwitchTrigger`;
var x = u.forwardRef(p(function ({
  __scopeSwitch: e,
  onClick: t,
  ...n
}, i) {
  let {
    control: a,
    form: c,
    value: l,
    disabled: f,
    checked: m,
    required: h,
    setControl: g,
    setChecked: _,
    hasConsumerStoppedPropagationRef: y,
    onUserInteraction: x,
    isFormControl: S,
    bubbleInput: C
  } = v(b, e);
  let w = s(i, g);
  let T = u.useRef(m);
  u.useEffect(() => {
    let e = c ? a?.ownerDocument.getElementById(c) : a?.form;
    if (e instanceof HTMLFormElement) {
      let t = p(() => _(T.current), `reset`);
      e.addEventListener(`reset`, t);
      return () => e.removeEventListener(`reset`, t);
    }
  }, [a, c, _]);
  return (0, d.jsx)(o.button, {
    type: `button`,
    role: `switch`,
    "aria-checked": m,
    "aria-required": h,
    "data-state": O(m),
    "data-disabled": f ? `` : undefined,
    disabled: f,
    value: l,
    ...n,
    ref: w,
    onClick: r(t, e => {
      x();
      _(e => !e);
      if (C && S) {
        y.current = e.isPropagationStopped();
        if (!y.current) {
          e.stopPropagation();
        }
      }
    })
  });
}, `SwitchTrigger`));
var S = u.forwardRef(p(function (e, t) {
  let {
    __scopeSwitch: n,
    name: r,
    checked: i,
    defaultChecked: a,
    required: o,
    disabled: s,
    value: c,
    onCheckedChange: l,
    form: u,
    ...f
  } = e;
  return (0, d.jsx)(y, {
    __scopeSwitch: n,
    checked: i,
    defaultChecked: a,
    disabled: s,
    required: o,
    onCheckedChange: l,
    name: r,
    form: u,
    value: c,
    internal_do_not_use_render: ({
      isFormControl: e
    }) => (0, d.jsxs)(d.Fragment, {
      children: [(0, d.jsx)(x, {
        ...f,
        ref: t,
        __scopeSwitch: n
      }), e && (0, d.jsx)(E, {
        __scopeSwitch: n
      })]
    })
  });
}, `Switch`));
var C = `SwitchThumb`;
var w = u.forwardRef(p(function (e, t) {
  let {
    __scopeSwitch: n,
    ...r
  } = e;
  let i = v(C, n);
  return (0, d.jsx)(o.span, {
    "data-state": O(i.checked),
    "data-disabled": i.disabled ? `` : undefined,
    ...r,
    ref: t
  });
}, `SwitchThumb`));
var T = `SwitchBubbleInput`;
var E = u.forwardRef(p(function ({
  __scopeSwitch: e,
  onClick: t,
  ...n
}, a) {
  let {
    control: c,
    hasConsumerStoppedPropagationRef: l,
    userInteractionCount: f,
    checked: p,
    defaultChecked: m,
    required: h,
    disabled: g,
    name: _,
    value: y,
    form: b,
    bubbleInput: x,
    setBubbleInput: S
  } = v(T, e);
  let C = s(a, S);
  let w = i(c);
  let E = u.useRef(false);
  let D = u.useRef(p);
  let O = u.useRef(f);
  u.useEffect(() => {
    let e = x;
    if (!e) {
      return;
    }
    let t = window.HTMLInputElement.prototype;
    let n = Object.getOwnPropertyDescriptor(t, `checked`).set;
    let r = f !== O.current;
    O.current = f;
    let i = D.current !== p;
    D.current = p;
    let a = !r || !l.current;
    if (i && n) {
      E.current = !r;
      let t = new Event(`click`, {
        bubbles: a
      });
      n.call(e, p);
      e.dispatchEvent(t);
      E.current = false;
    }
  }, [x, p, l, f]);
  let k = u.useRef(p);
  return (0, d.jsx)(o.input, {
    type: `checkbox`,
    "aria-hidden": true,
    defaultChecked: m ?? k.current,
    required: h,
    disabled: g,
    name: _,
    value: y,
    form: b,
    ...n,
    tabIndex: -1,
    ref: C,
    onClick: r(t, e => {
      if (E.current) {
        e.stopPropagation();
      }
    }),
    style: {
      ...n.style,
      ...w,
      position: `absolute`,
      pointerEvents: `none`,
      opacity: 0,
      margin: 0,
      transform: `translateX(-100%)`
    }
  });
}, `SwitchBubbleInput`));
function D(e) {
  return typeof e == `function`;
}
p(D, `isFunction`);
function O(e) {
  if (e) {
    return `checked`;
  } else {
    return `unchecked`;
  }
}
p(O, `getState`);
var k = u.forwardRef(({
  className: e,
  ...t
}, n) => (0, d.jsx)(S, {
  className: c(`peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input`, e),
  ...t,
  ref: n,
  children: (0, d.jsx)(w, {
    className: c(`pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0`)
  })
}));
k.displayName = S.displayName;
export { k as t };