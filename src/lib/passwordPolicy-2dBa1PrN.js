import { r as e } from "./dist-C9x2Kq7m.js";
import { n as t } from "./dist-T4uQSJVa.js";
import { t as n } from "./circle-BbVfmL7P.js";
import { t as r } from "./shield-alert-BlhWs6u7.js";
import { t as i } from "./x-DsqPlQnW.js";
var a = e();
function o({
  id: e,
  rules: r
}) {
  if (r.length) {
    return (0, a.jsx)(`ul`, {
      id: e,
      "aria-label": `Password requirements`,
      className: `space-y-1 pt-1 text-xs`,
      children: r.map(e => (0, a.jsxs)(`li`, {
        className: `flex items-center gap-2 ${e.met ? `text-foreground` : e.exceeded ? `text-destructive` : `text-muted-foreground`}`,
        children: [e.met ? (0, a.jsx)(t, {
          className: `w-3.5 h-3.5 shrink-0 text-primary`,
          "aria-hidden": `true`
        }) : e.exceeded ? (0, a.jsx)(i, {
          className: `w-3.5 h-3.5 shrink-0`,
          "aria-hidden": `true`
        }) : (0, a.jsx)(n, {
          className: `w-3.5 h-3.5 shrink-0`,
          "aria-hidden": `true`
        }), e.label, (0, a.jsx)(`span`, {
          className: `sr-only`,
          children: e.met ? `(done)` : e.exceeded ? `(too long)` : `(missing)`
        })]
      }, e.code))
    });
  } else {
    return null;
  }
}
function s() {
  return (0, a.jsxs)(`div`, {
    role: `status`,
    className: `mb-4 flex gap-2 p-3 rounded-lg border border-border bg-muted text-sm text-foreground`,
    children: [(0, a.jsx)(r, {
      className: `w-4 h-4 mt-0.5 shrink-0 text-muted-foreground`,
      "aria-hidden": `true`
    }), (0, a.jsx)(`span`, {
      children: `This password has appeared in a data breach. We recommend changing it to one you don't use anywhere else.`
    })]
  });
}
function c(e, t) {
  if (!e) {
    return [];
  }
  let n = [...t];
  let r = [{
    code: `min_length`,
    label: `At least ${e.min_length} characters`,
    met: n.length >= e.min_length
  }];
  if (n.length > e.max_length) {
    r.push({
      code: `max_length`,
      label: `At most ${e.max_length} characters`,
      met: false,
      exceeded: true
    });
  }
  if (e.require_uppercase) {
    r.push({
      code: `uppercase`,
      label: `An uppercase letter`,
      met: /\p{Uppercase}/u.test(t)
    });
  }
  if (e.require_lowercase) {
    r.push({
      code: `lowercase`,
      label: `A lowercase letter`,
      met: /\p{Lowercase}/u.test(t)
    });
  }
  if (e.require_digit) {
    r.push({
      code: `digit`,
      label: `A number (0-9)`,
      met: /[0-9]/.test(t)
    });
  }
  if (e.require_symbol) {
    r.push({
      code: `symbol`,
      label: `A symbol, such as ! or #`,
      met: /[^\p{L}\p{N}\s]/u.test(t)
    });
  }
  return r;
}
var l = `Your password doesn't meet the requirements below.`;
function u(e, t, n) {
  if (e?.code === `password_policy_violation` && t.some(e => !e.met)) {
    return l;
  } else {
    return e?.message || n;
  }
}
export { o as a, s as i, u as n, c as r, l as t };