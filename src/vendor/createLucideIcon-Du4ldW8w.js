import { i as e, s as t } from "./dist-C9x2Kq7m.js";
var n = t(e(), 1);
var r = e => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
var i = (...e) => e.filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t).join(` `).trim();
var a = {
  xmlns: `http://www.w3.org/2000/svg`,
  width: 24,
  height: 24,
  viewBox: `0 0 24 24`,
  fill: `none`,
  stroke: `currentColor`,
  strokeWidth: 2,
  strokeLinecap: `round`,
  strokeLinejoin: `round`
};
var o = (0, n.forwardRef)(({
  color: e = `currentColor`,
  size: t = 24,
  strokeWidth: r = 2,
  absoluteStrokeWidth: o,
  className: s = ``,
  children: c,
  iconNode: l,
  ...u
}, d) => (0, n.createElement)(`svg`, {
  ref: d,
  ...a,
  width: t,
  height: t,
  stroke: e,
  strokeWidth: o ? Number(r) * 24 / Number(t) : r,
  className: i(`lucide`, s),
  ...u
}, [...l.map(([e, t]) => (0, n.createElement)(e, t)), ...(Array.isArray(c) ? c : [c])]));
var s = (e, t) => {
  let a = (0, n.forwardRef)(({
    className: a,
    ...s
  }, c) => (0, n.createElement)(o, {
    ref: c,
    iconNode: t,
    className: i(`lucide-${r(e)}`, a),
    ...s
  }));
  a.displayName = `${e}`;
  return a;
};
export { s as t };