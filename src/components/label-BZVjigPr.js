import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { at as r, w as i } from "./index-1Vwntnli.js";
import { t as a } from "./utils-BYDY7HDO.js";
var o = n(e(), 1);
var s = t();
var c = Object.defineProperty;
var l = o.forwardRef(((e, t) => c(e, `name`, {
  value: t,
  configurable: true
}))(function (e, t) {
  return (0, s.jsx)(i.label, {
    ...e,
    ref: t,
    onMouseDown: t => {
      if (!t.target.closest(`button, input, select, textarea`)) {
        e.onMouseDown?.(t);
        if (!t.defaultPrevented && t.detail > 1) {
          t.preventDefault();
        }
      }
    }
  });
}, `Label`));
var u = r(`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70`);
var d = o.forwardRef(({
  className: e,
  ...t
}, n) => (0, s.jsx)(l, {
  ref: n,
  className: a(u(), e),
  ...t
}));
d.displayName = l.displayName;
export { d as t };