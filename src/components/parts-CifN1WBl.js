import { t as e } from "./link-Dh-RcC56.js";
import { t } from "./loader-circle-Cpagwrfj.js";
import { Q as n, rt as r } from "./index-K8mVq2Lp.js";
import { c as i, s as a } from "./authMfaFlow-sA0U4D8g.js";
import { r as o } from "./dist-C9x2Kq7m.js";
var s = o();
function c({
  children: e
}) {
  if (e) {
    return (0, s.jsx)(`div`, {
      role: `alert`,
      className: `mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive`,
      children: e
    });
  } else {
    return null;
  }
}
function l({
  busy: e,
  busyLabel: n,
  children: i,
  ...a
}) {
  return (0, s.jsx)(r, {
    type: `submit`,
    className: `h-12 w-full font-medium`,
    disabled: e,
    ...a,
    children: e ? (0, s.jsxs)(s.Fragment, {
      children: [(0, s.jsx)(t, {
        className: `mr-2 h-4 w-4 animate-spin`,
        "aria-hidden": `true`
      }), n]
    }) : i
  });
}
function u({
  returnTo: e,
  onError: t
}) {
  return (0, s.jsxs)(r, {
    type: `button`,
    variant: `outline`,
    className: `mb-6 h-12 w-full text-sm font-medium`,
    onClick: () => a(`google`, e).catch(e => t(e.message || `Unable to sign in with Google`)),
    children: [(0, s.jsx)(i, {
      className: `mr-2 h-5 w-5`
    }), `Continue with Google`]
  });
}
function d() {
  return (0, s.jsxs)(`div`, {
    className: `relative mb-6`,
    children: [(0, s.jsx)(`div`, {
      className: `absolute inset-0 flex items-center`,
      children: (0, s.jsx)(`div`, {
        className: `w-full border-t border-border`
      })
    }), (0, s.jsx)(`div`, {
      className: `relative flex justify-center text-xs uppercase`,
      children: (0, s.jsx)(`span`, {
        className: `bg-card px-3 text-muted-foreground`,
        children: `or`
      })
    })]
  });
}
function f({
  to: t,
  returnTo: r,
  className: i = `font-medium text-primary hover:underline`,
  children: a
}) {
  return (0, s.jsx)(e, {
    to: t,
    search: n(r),
    className: i,
    children: a
  });
}
export { l as a, d as i, f as n, u as r, c as t };