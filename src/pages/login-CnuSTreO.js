import { t } from "./lock-DswfRq4G.js";
import { t as n } from "./createLucideIcon-Du4ldW8w.js";
import { t as r } from "./mail-BVrzeP-h.js";
import { i, r as a, s as o } from "./dist-fQ_55YE0.js";
import { $ as ee, X as s, et as c, tt as u } from "./index-1Vwntnli.js";
import { a as d, n as p, t as h } from "./parts-CifN1WBl.js";
import { t as g } from "./input-D2N9OaT6.js";
import { t as _ } from "./label-BZVjigPr.js";
var S = n(`LogIn`, [[`path`, {
  d: `M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4`,
  key: `u53s6r`
}], [`polyline`, {
  points: `10 17 15 12 10 7`,
  key: `1ail0h`
}], [`line`, {
  x1: `15`,
  x2: `3`,
  y1: `12`,
  y2: `12`,
  key: `v6grx8`
}]]);
var C = o(i(), 1);
var D = a();
var w = () => u().appId;
function T(e) {
  if (!/^[a-f0-9]{24}$/i.test(w())) {
    throw Error(`Invalid app ID`);
  }
  return `/api/apps/${w()}/auth/${e}`;
}
async function E(e, t, n) {
  let r = await fetch(T(e), {
    method: `POST`,
    credentials: `include`,
    headers: {
      "Content-Type": `application/json`,
      ...(n ? {
        Authorization: `Bearer ${n}`
      } : {})
    },
    body: JSON.stringify(t)
  });
  let i = await r.json();
  if (!r.ok) {
    throw Error(i.error?.message || i.detail || `Unable to sign in`);
  }
  return i;
}
async function ne(e, t) {
  let n = await E(`login`, {
    email: e,
    password: t
  });
  if (n.access_token) {
    c.auth.setToken(n.access_token);
  }
  return n;
}
// Connexion par email + mot de passe uniquement : la branche « code email »
// a été supprimée, le formulaire s'affiche directement.
function P() {
  let n = ee();
  let [i, a] = (0, C.useState)(``);
  let [o, u] = (0, C.useState)(``);
  let [w, T] = (0, C.useState)(``);
  let [E, k] = (0, C.useState)(false);
  async function se(e) {
    e.preventDefault();
    T(``);
    k(true);
    try {
      await ne(i, o);
      window.location.href = n;
    } catch (e) {
      T(e.message || `Invalid email or password`);
      k(false);
    }
  }
  return (0, D.jsxs)(s, {
    icon: S,
    title: `Welcome back`,
    subtitle: `Log in to your account`,
    children: [(0, D.jsx)(h, {
      children: w
    }), (0, D.jsxs)(`form`, {
      onSubmit: se,
      className: `space-y-4`,
      children: [(0, D.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, D.jsx)(_, {
          htmlFor: `login-email`,
          children: `Email`
        }), (0, D.jsxs)(`div`, {
          className: `relative`,
          children: [(0, D.jsx)(r, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, D.jsx)(g, {
            id: `login-email`,
            type: `email`,
            autoComplete: `email`,
            autoFocus: true,
            placeholder: `you@example.com`,
            value: i,
            onChange: e => a(e.target.value),
            className: `h-12 pl-10`,
            required: true
          })]
        })]
      }), (0, D.jsxs)(`div`, {
        className: `space-y-2`,
        children: [(0, D.jsxs)(`div`, {
          className: `flex items-center justify-between`,
          children: [(0, D.jsx)(_, {
            htmlFor: `login-password`,
            children: `Password`
          }), (0, D.jsx)(p, {
            to: `/forgot-password`,
            returnTo: n,
            className: `text-xs text-primary hover:underline`,
            children: `Forgot password?`
          })]
        }), (0, D.jsxs)(`div`, {
          className: `relative`,
          children: [(0, D.jsx)(t, {
            className: `absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground`,
            "aria-hidden": `true`
          }), (0, D.jsx)(g, {
            id: `login-password`,
            type: `password`,
            autoComplete: `current-password`,
            placeholder: `••••••••`,
            value: o,
            onChange: e => u(e.target.value),
            className: `h-12 pl-10`,
            required: true
          })]
        })]
      }), (0, D.jsx)(d, {
        busy: E,
        busyLabel: `Logging in...`,
        children: `Log in`
      })]
    }), (0, D.jsxs)(`p`, {
      className: `mt-6 text-center text-sm text-muted-foreground`,
      children: [`Don't have an account?`, ` `, (0, D.jsx)(p, {
        to: `/register`,
        returnTo: n,
        children: `Create one`
      })]
    })]
  });
}
var F = P;
export { F as component };
