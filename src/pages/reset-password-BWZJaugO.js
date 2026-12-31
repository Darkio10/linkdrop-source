import { t as e } from "./link-Dh-RcC56.js";
import { t } from "./createLucideIcon-Du4ldW8w.js";
import { t as n } from "./lock-DswfRq4G.js";
import { i as r, r as i, s as a } from "./dist-fQ_55YE0.js";
import { X as o, et as s, rt as c } from "./index-1Vwntnli.js";
import { p as l } from "./MfaParts-BrzDJY5T.js";
import { a as u, t as d } from "./parts-CifN1WBl.js";
import { a as f, i as p, n as m, r as h, t as g } from "./passwordPolicy-2dBa1PrN.js";
import { t as _ } from "./input-D2N9OaT6.js";
import { t as v } from "./label-BZVjigPr.js";
var y = t(`TriangleAlert`, [[`path`, {
  d: `m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,
  key: `wmoenq`
}], [`path`, {
  d: `M12 9v4`,
  key: `juzpu7`
}], [`path`, {
  d: `M12 17h.01`,
  key: `p32p05`
}]]);
var b = a(r(), 1);
var x = i();
function S() {
  let t = new URLSearchParams(window.location.search).get(`token`);
  let [r, i] = (0, b.useState)(``);
  let [a, S] = (0, b.useState)(``);
  let [C, w] = (0, b.useState)(``);
  let [T, E] = (0, b.useState)(false);
  let [D, O] = (0, b.useState)(false);
  let k = h(l()?.password_policy, r);
  async function A(e) {
    e.preventDefault();
    w(``);
    if (!k.every(e => e.met)) {
      w(g);
    } else if (r !== a) {
      w(`Passwords do not match`);
    } else {
      E(true);
      try {
        if ((await s.auth.resetPassword({
          resetToken: t,
          newPassword: r
        }))?.password_breached) {
          O(true);
          E(false);
          return;
        }
        window.location.href = `/login`;
      } catch (e) {
        w(m(e, k, `Failed to reset password`));
        E(false);
      }
    }
  }
  if (t) {
    if (D) {
      return (0, x.jsxs)(o, {
        icon: n,
        title: `Password updated`,
        subtitle: `You can sign in with your new password`,
        children: [(0, x.jsx)(p, {}), (0, x.jsx)(c, {
          className: `h-12 w-full font-medium`,
          onClick: () => {
            window.location.href = `/login`;
          },
          children: `Continue to sign in`
        })]
      });
    } else {
      return (0, x.jsxs)(o, {
        icon: n,
        title: `New password`,
        subtitle: `Enter your new password below`,
        children: [(0, x.jsx)(d, {
          children: C
        }), (0, x.jsxs)(`form`, {
          onSubmit: A,
          className: `space-y-4`,
          children: [(0, x.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, x.jsx)(v, {
              htmlFor: `reset-password`,
              children: `New password`
            }), (0, x.jsxs)(`div`, {
              className: `relative`,
              children: [(0, x.jsx)(n, {
                className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                "aria-hidden": `true`
              }), (0, x.jsx)(_, {
                id: `reset-password`,
                type: `password`,
                autoComplete: `new-password`,
                autoFocus: true,
                placeholder: `••••••••`,
                value: r,
                onChange: e => i(e.target.value),
                className: `h-12 pl-10`,
                "aria-describedby": k.length ? `reset-password-requirements` : undefined,
                required: true
              })]
            }), (0, x.jsx)(f, {
              id: `reset-password-requirements`,
              rules: k
            })]
          }), (0, x.jsxs)(`div`, {
            className: `space-y-2`,
            children: [(0, x.jsx)(v, {
              htmlFor: `reset-confirm`,
              children: `Confirm password`
            }), (0, x.jsxs)(`div`, {
              className: `relative`,
              children: [(0, x.jsx)(n, {
                className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
                "aria-hidden": `true`
              }), (0, x.jsx)(_, {
                id: `reset-confirm`,
                type: `password`,
                autoComplete: `new-password`,
                placeholder: `••••••••`,
                value: a,
                onChange: e => S(e.target.value),
                className: `h-12 pl-10`,
                required: true
              })]
            })]
          }), (0, x.jsx)(u, {
            busy: T,
            busyLabel: `Resetting...`,
            children: `Reset password`
          })]
        })]
      });
    }
  } else {
    return (0, x.jsx)(o, {
      icon: y,
      title: `Invalid reset link`,
      subtitle: `This password reset link is missing or invalid`,
      footer: (0, x.jsx)(e, {
        to: `/forgot-password`,
        className: `font-medium text-primary hover:underline`,
        children: `Request a new link`
      }),
      children: (0, x.jsx)(`p`, {
        className: `text-center text-sm text-foreground`,
        children: `The link you used appears to be incomplete. Please request a new password reset email.`
      })
    });
  }
}
var C = S;
export { C as component };