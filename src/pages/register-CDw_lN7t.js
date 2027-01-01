import { t as e } from "./lock-DswfRq4G.js";
import { t } from "./mail-BVrzeP-h.js";
import { t as n } from "./user-plus-CJvJOxP0.js";
import { i as r, r as i, s as a } from "./dist-fQ_55YE0.js";
import { $ as o, X as s, et as c } from "./index-1Vwntnli.js";
import { p as _ } from "./MfaParts-BrzDJY5T.js";
import { a as y, n as x, r as S, t as C } from "./passwordPolicy-2dBa1PrN.js";
import { a as w, n as E, t as O } from "./parts-CifN1WBl.js";
import { t as k } from "./input-D2N9OaT6.js";
import { t as A } from "./label-BZVjigPr.js";
var j = a(r(), 1);
var M = i();
// Inscription par email + mot de passe : le compte est actif immédiatement,
// la session est ouverte puis l'utilisateur est redirigé (aucun code email).
function F() {
  let r = o();
  let [i, a] = (0, j.useState)(``);
  let [d, F] = (0, j.useState)(``);
  let [I, L] = (0, j.useState)(``);
  let [H, U] = (0, j.useState)(``);
  let [W, G] = (0, j.useState)(false);
  let Q = S(_()?.password_policy, d);
  async function $(e) {
    e.preventDefault();
    U(``);
    if (!Q.every(e => e.met)) {
      U(C);
    } else if (d !== I) {
      U(`Passwords do not match`);
    } else {
      G(true);
      try {
        let e = await c.auth.register({
          email: i,
          password: d
        });
        if (e?.access_token) {
          c.auth.setToken(e.access_token);
        }
        window.location.href = r;
      } catch (e) {
        U(x(e, Q, `Registration failed`));
      } finally {
        G(false);
      }
    }
  }
  return (0, M.jsxs)(s, {
    icon: n,
    title: `Create your account`,
    subtitle: `Sign up to get started`,
    children: [(0, M.jsx)(O, {
      children: H
    }), (0, M.jsxs)(`form`, {
      onSubmit: $,
      className: `space-y-4`,
      children: [(0, M.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, M.jsx)(A, {
          htmlFor: `register-email`,
          children: `Email`
        }), (0, M.jsxs)(`div`, {
          className: `relative`,
          children: [(0, M.jsx)(t, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, M.jsx)(k, {
            id: `register-email`,
            type: `email`,
            autoComplete: `email`,
            autoFocus: true,
            placeholder: `you@example.com`,
            value: i,
            onChange: e => a(e.target.value),
            className: `h-12 pl-10`,
            disabled: W,
            required: true
          })]
        })]
      }), (0, M.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, M.jsx)(A, {
          htmlFor: `register-password`,
          children: `Password`
        }), (0, M.jsxs)(`div`, {
          className: `relative`,
          children: [(0, M.jsx)(e, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, M.jsx)(k, {
            id: `register-password`,
            type: `password`,
            autoComplete: `new-password`,
            placeholder: `••••••••`,
            value: d,
            onChange: e => F(e.target.value),
            className: `h-12 pl-10`,
            disabled: W,
            "aria-describedby": Q.length ? `register-password-requirements` : undefined,
            required: true
          })]
        }), (0, M.jsx)(y, {
          id: `register-password-requirements`,
          rules: Q
        })]
      }), (0, M.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, M.jsx)(A, {
          htmlFor: `register-confirm`,
          children: `Confirm password`
        }), (0, M.jsxs)(`div`, {
          className: `relative`,
          children: [(0, M.jsx)(e, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, M.jsx)(k, {
            id: `register-confirm`,
            type: `password`,
            autoComplete: `new-password`,
            placeholder: `••••••••`,
            value: I,
            onChange: e => L(e.target.value),
            className: `h-12 pl-10`,
            disabled: W,
            required: true
          })]
        })]
      }), (0, M.jsx)(w, {
        busy: W,
        busyLabel: `Creating account...`,
        children: `Create account`
      })]
    }), (0, M.jsxs)(`p`, {
      className: `mt-6 text-center text-sm text-muted-foreground`,
      children: [`Already have an account?`, ` `, (0, M.jsx)(E, {
        to: `/login`,
        returnTo: r,
        children: `Log in`
      })]
    })]
  });
}
var I = F;
export { I as component };
