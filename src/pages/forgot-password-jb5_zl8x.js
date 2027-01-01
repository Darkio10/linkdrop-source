import { t as e } from "./arrow-left-DExVDGJM.js";
import { t } from "./mail-BVrzeP-h.js";
import { i as n, r, s as i } from "./dist-fQ_55YE0.js";
import { $ as a, X as o, et as s } from "./index-1Vwntnli.js";
import { a as c, n as l } from "./parts-CifN1WBl.js";
import { t as u } from "./input-D2N9OaT6.js";
import { t as d } from "./label-BZVjigPr.js";
var f = i(n(), 1);
var p = r();
function m() {
  let n = a();
  let [r, i] = (0, f.useState)(``);
  let [m, h] = (0, f.useState)(false);
  let [g, _] = (0, f.useState)(false);
  async function v(e) {
    e.preventDefault();
    h(true);
    try {
      await s.auth.resetPasswordRequest(r);
    } catch {} finally {
      h(false);
      _(true);
    }
  }
  return (0, p.jsxs)(o, {
    icon: t,
    title: `Reset password`,
    subtitle: `We'll send you a link to reset it`,
    children: [g ? (0, p.jsx)(`p`, {
      className: `text-center text-sm text-foreground`,
      children: `If an account exists with that email, you'll receive a password reset link shortly.`
    }) : (0, p.jsxs)(`form`, {
      onSubmit: v,
      className: `space-y-4`,
      children: [(0, p.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, p.jsx)(d, {
          htmlFor: `forgot-email`,
          children: `Email address`
        }), (0, p.jsxs)(`div`, {
          className: `relative`,
          children: [(0, p.jsx)(t, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, p.jsx)(u, {
            id: `forgot-email`,
            type: `email`,
            autoComplete: `email`,
            autoFocus: true,
            placeholder: `you@example.com`,
            value: r,
            onChange: e => i(e.target.value),
            className: `h-12 pl-10`,
            required: true
          })]
        })]
      }), (0, p.jsx)(c, {
        busy: m,
        busyLabel: `Sending...`,
        children: `Send reset link`
      })]
    }), (0, p.jsx)(`p`, {
      className: `mt-6 text-center text-sm text-muted-foreground`,
      children: (0, p.jsxs)(l, {
        to: `/login`,
        returnTo: n,
        children: [(0, p.jsx)(e, {
          className: `mr-1 inline h-3 w-3`,
          "aria-hidden": `true`
        }), `Back to log in`]
      })
    })]
  });
}
var h = m;
export { h as component };