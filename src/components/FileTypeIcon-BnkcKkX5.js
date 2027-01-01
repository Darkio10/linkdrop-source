import { t as e } from "./createLucideIcon-Du4ldW8w.js";
import { t } from "./film-Bp4iDqr4.js";
import { t as n } from "./file-CDIuLWlr.js";
import { r } from "./dist-C9x2Kq7m.js";
var i = e(`Archive`, [[`rect`, {
  width: `20`,
  height: `5`,
  x: `2`,
  y: `3`,
  rx: `1`,
  key: `1wp1u1`
}], [`path`, {
  d: `M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,
  key: `1s80jp`
}], [`path`, {
  d: `M10 12h4`,
  key: `a56b0p`
}]]);
var a = e(`FileText`, [[`path`, {
  d: `M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,
  key: `1rqfz7`
}], [`path`, {
  d: `M14 2v4a2 2 0 0 0 2 2h4`,
  key: `tnqrlb`
}], [`path`, {
  d: `M10 9H8`,
  key: `b1mrlr`
}], [`path`, {
  d: `M16 13H8`,
  key: `t4e002`
}], [`path`, {
  d: `M16 17H8`,
  key: `z1uh3a`
}]]);
var o = e(`Image`, [[`rect`, {
  width: `18`,
  height: `18`,
  x: `3`,
  y: `3`,
  rx: `2`,
  ry: `2`,
  key: `1m3agn`
}], [`circle`, {
  cx: `9`,
  cy: `9`,
  r: `2`,
  key: `af1f0g`
}], [`path`, {
  d: `m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,
  key: `1xmnt7`
}]]);
var s = e(`Music`, [[`path`, {
  d: `M9 18V5l12-2v13`,
  key: `1jmyc2`
}], [`circle`, {
  cx: `6`,
  cy: `18`,
  r: `3`,
  key: `fqmcym`
}], [`circle`, {
  cx: `18`,
  cy: `16`,
  r: `3`,
  key: `1hluhg`
}]]);
var c = r();
var l = {
  image: o,
  video: t,
  audio: s,
  document: a,
  archive: i,
  other: n
};
function u({
  category: e = `other`,
  className: t = `h-4 w-4`
}) {
  let r = l[e] || n;
  return (0, c.jsx)(r, {
    className: t
  });
}
export { u as t };