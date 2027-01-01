import { r as e } from "./dist-fQ_55YE0.js";
var t = e();
function n({
  className: e = `h-9 w-9`
}) {
  return (0, t.jsxs)(`svg`, {
    viewBox: `0 0 40 40`,
    className: e,
    role: `img`,
    "aria-label": `LinkDrop Files`,
    children: [(0, t.jsx)(`defs`, {
      children: (0, t.jsxs)(`linearGradient`, {
        id: `ldGrad`,
        x1: `0`,
        y1: `0`,
        x2: `1`,
        y2: `1`,
        children: [(0, t.jsx)(`stop`, {
          offset: `0%`,
          stopColor: `#8B5CF6`
        }), (0, t.jsx)(`stop`, {
          offset: `100%`,
          stopColor: `#D946EF`
        })]
      })
    }), (0, t.jsx)(`rect`, {
      x: `1`,
      y: `1`,
      width: `38`,
      height: `38`,
      rx: `11`,
      fill: `url(#ldGrad)`
    }), (0, t.jsx)(`path`, {
      d: `M20 9.5c-3.9 0-7 3.1-7 7v2.2h3.4V16.5a3.6 3.6 0 1 1 7.2 0v2.2H27v-2.2c0-3.9-3.1-7-7-7Z`,
      fill: `#fff`,
      opacity: `0.92`
    }), (0, t.jsx)(`path`, {
      d: `M13.6 19.4h12.8c1 0 1.8.8 1.8 1.8v6.9c0 1-.8 1.8-1.8 1.8H13.6c-1 0-1.8-.8-1.8-1.8v-6.9c0-1 .8-1.8 1.8-1.8Z`,
      fill: `#fff`
    }), (0, t.jsx)(`path`, {
      d: `M20 22.4v4.6`,
      stroke: `#8B5CF6`,
      strokeWidth: `2`,
      strokeLinecap: `round`
    })]
  });
}
export { n as t };