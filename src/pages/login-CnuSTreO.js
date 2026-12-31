import { t as e } from "./loader-circle-Cpagwrfj.js";
import { t } from "./lock-DswfRq4G.js";
import { t as n } from "./createLucideIcon-Du4ldW8w.js";
import { t as r } from "./mail-BVrzeP-h.js";
import { i, r as a, s as o } from "./dist-fQ_55YE0.js";
import { $ as ee, X as s, et as c, rt as l, tt as u } from "./index-1Vwntnli.js";
import { a as d, i as f, n as p, r as m, t as h } from "./parts-CifN1WBl.js";
import { t as g } from "./input-D2N9OaT6.js";
import { t as _ } from "./label-BZVjigPr.js";
import { t as te } from "./MfaFlow-Ce034ZXP.js";
import { m as v, o as y, p as b, t as x } from "./MfaParts-BrzDJY5T.js";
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
var D = a();
var re = 60;
var O = `That code didn't work. Check it, or get a new one.`;
var k = `Too many attempts. Wait a minute and try again.`;
var A = `This email can't sign in with a code. Use single sign-on if your organization has it, or contact the app admin.`;
function j(e, t) {
  if (e.status === 429) {
    return k;
  } else if (e.status === 403) {
    return A;
  } else {
    return t;
  }
}
function M(e) {
  if (e >= 60) {
    return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, `0`)}`;
  } else {
    return `${e}s`;
  }
}
async function N(e, t) {
  let {
    appId: n
  } = u();
  if (!/^[a-f0-9]{24}$/i.test(n)) {
    throw Error(`Invalid app ID`);
  }
  let r = await fetch(`/api/apps/${n}/${e}`, {
    method: `POST`,
    credentials: `include`,
    headers: {
      "Content-Type": `application/json`
    },
    body: JSON.stringify(t)
  });
  let i = await r.json().catch(() => ({}));
  if (!r.ok) {
    let e = Error(i.error?.message || i.detail || `Something went wrong. Try again.`);
    e.status = r.status;
    throw e;
  }
  return i;
}
function P() {
  let n = ee();
  let [i, a] = (0, C.useState)(``);
  let [o, u] = (0, C.useState)(``);
  let [w, T] = (0, C.useState)(``);
  let [E, k] = (0, C.useState)(false);
  let [A, P] = (0, C.useState)(null);
  let [F, I] = (0, C.useState)(`form`);
  let [L, R] = (0, C.useState)(false);
  let [ie, z] = (0, C.useState)(false);
  let [B, V] = (0, C.useState)(``);
  let [H, U] = (0, C.useState)(false);
  let [W, ae] = v();
  let G = (0, C.useRef)({});
  let [oe, K] = (0, C.useState)(null);
  let q = b();
  let J = q?.auth_config;
  let Y = !J || J.enable_email_code_login;
  let X = !J || J.enable_username_password;
  async function se(e) {
    e.preventDefault();
    T(``);
    k(true);
    try {
      let e = await ne(i, o);
      if (e.mfa_required) {
        P(e);
        return;
      }
      window.location.href = n;
    } catch (e) {
      T(e.message || `Invalid email or password`);
      k(false);
    }
  }
  async function Z(e) {
    e?.preventDefault();
    if (!i) {
      T(`Enter your email to get a sign-in code`);
    } else {
      T(``);
      R(false);
      U(true);
      try {
        await N(`auth/email-codes`, {
          email: i
        });
        K(null);
        V(``);
        R(F === `code`);
        I(`code`);
        let e = G.current[i] || 0;
        G.current[i] = e + 1;
        ae(Math.min(re * 2 ** e, 600));
      } catch (e) {
        T(e.status === 400 ? `We can't send a code to this address. Check it and try again.` : j(e, `We couldn't send the code. Try again.`));
      } finally {
        U(false);
      }
    }
  }
  async function Q(e = B) {
    if (E || e.length < 6) {
      return;
    }
    T(``);
    R(false);
    k(true);
    let t = oe;
    try {
      if (!t) {
        let r = await N(`auth/email-codes/verifications`, {
          email: i,
          code: e
        });
        if (r.mfa_required) {
          P(r);
          return;
        }
        if (!r.pending_approval) {
          c.auth.setToken(r.access_token);
          window.location.href = n;
          return;
        }
        t = r.confirmation_token;
        K(t);
      }
      await N(`access-requests`, {
        confirmation_token: t
      });
      I(`access_requested`);
      k(false);
    } catch (e) {
      T(t ? `Something went wrong. Try again.` : e.status === 400 ? O : j(e, `Something went wrong. Try again.`));
      k(false);
    }
  }
  function $() {
    T(``);
    R(false);
    I(`form`);
  }
  if (q) {
    if (A) {
      return (0, D.jsx)(y, {
        children: (0, D.jsx)(te, {
          challenge: A,
          returnTo: n
        })
      });
    } else if (F === `access_requested`) {
      return (0, D.jsx)(s, {
        icon: r,
        title: `Access requested`,
        subtitle: (0, D.jsxs)(D.Fragment, {
          children: [`We'll email `, (0, D.jsx)(`bdi`, {
            className: `break-words`,
            children: i
          }), ` when the app owner approves it.`]
        }),
        children: (0, D.jsx)(`button`, {
          type: `button`,
          onClick: $,
          className: `block w-full text-center text-sm font-medium text-primary hover:underline`,
          children: `Back to sign in`
        })
      });
    } else if (F === `code`) {
      return (0, D.jsxs)(s, {
        icon: r,
        title: `Check your email`,
        subtitle: (0, D.jsxs)(D.Fragment, {
          children: [`Enter the 6-digit code we sent to `, (0, D.jsx)(`bdi`, {
            className: `break-words`,
            children: i
          }), `.`]
        }),
        children: [(0, D.jsx)(h, {
          children: w
        }), (0, D.jsxs)(`div`, {
          className: `space-y-4 session-record-block`,
          children: [(0, D.jsx)(x, {
            id: `login-code`,
            value: B,
            onChange: V,
            onComplete: Q
          }), (0, D.jsxs)(l, {
            className: `h-12 w-full font-medium`,
            disabled: E || B.length < 6,
            onClick: () => Q(),
            children: [E && (0, D.jsx)(e, {
              className: `mr-2 h-4 w-4 animate-spin`,
              "aria-hidden": `true`
            }), E ? `Signing in...` : `Sign in`]
          }), (0, D.jsxs)(`div`, {
            className: `space-y-1 text-center text-sm text-muted-foreground`,
            children: [(0, D.jsxs)(`p`, {
              children: [`Didn't get the code?`, ` `, W > 0 ? (0, D.jsxs)(`span`, {
                children: [`Send a new code in `, M(W)]
              }) : (0, D.jsx)(`button`, {
                type: `button`,
                disabled: H,
                onClick: Z,
                className: `font-semibold text-foreground hover:underline disabled:opacity-50`,
                children: `Send a new code`
              })]
            }), (0, D.jsx)(`p`, {
              role: `status`,
              children: L && `We sent a new code. It can take a minute to arrive.`
            })]
          }), (0, D.jsx)(`button`, {
            type: `button`,
            onClick: $,
            className: `block w-full text-center text-sm font-medium text-primary hover:underline`,
            children: `Use a different email`
          }), X && (0, D.jsx)(`button`, {
            type: `button`,
            onClick: () => {
              $();
              z(true);
            },
            className: `block w-full text-center text-sm font-medium text-primary hover:underline`,
            children: `Sign in with a password`
          })]
        })]
      });
    } else if (Y && !ie) {
      return (0, D.jsxs)(s, {
        icon: S,
        title: `Welcome`,
        subtitle: `Sign in or create your account`,
        children: [J?.enable_google_login && (0, D.jsxs)(D.Fragment, {
          children: [(0, D.jsx)(m, {
            returnTo: n,
            onError: T
          }), (0, D.jsx)(f, {})]
        }), (0, D.jsx)(h, {
          children: w
        }), (0, D.jsxs)(`form`, {
          onSubmit: Z,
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
                autoComplete: `username email`,
                autoFocus: true,
                placeholder: `you@example.com`,
                value: i,
                onChange: e => a(e.target.value),
                className: `h-12 pl-10`,
                required: true
              })]
            })]
          }), (0, D.jsx)(d, {
            busy: H,
            busyLabel: `Sending...`,
            children: `Continue`
          }), (0, D.jsx)(`p`, {
            className: `text-center text-sm text-muted-foreground`,
            children: `We'll email you a 6-digit code to sign in or create your account. No password needed.`
          }), X && (0, D.jsx)(`button`, {
            type: `button`,
            onClick: () => {
              T(``);
              z(true);
            },
            className: `block w-full text-center text-sm font-medium text-primary hover:underline`,
            children: `Sign in with a password`
          })]
        }), X && (0, D.jsxs)(`p`, {
          className: `mt-6 text-center text-sm text-muted-foreground`,
          children: [`Don't have an account?`, ` `, (0, D.jsx)(p, {
            to: `/register`,
            returnTo: n,
            children: `Create one`
          })]
        })]
      });
    } else {
      return (0, D.jsxs)(s, {
        icon: S,
        title: `Welcome back`,
        subtitle: `Log in to your account`,
        children: [(0, D.jsx)(m, {
          returnTo: n,
          onError: T
        }), (0, D.jsx)(f, {}), (0, D.jsx)(h, {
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
          }), Y && (0, D.jsx)(`button`, {
            type: `button`,
            onClick: () => {
              T(``);
              z(false);
            },
            className: `block w-full text-center text-sm font-medium text-primary hover:underline`,
            children: `Email me a sign-in code instead`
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
  } else {
    return (0, D.jsx)(`div`, {
      className: `min-h-screen flex items-center justify-center bg-background`,
      children: (0, D.jsx)(e, {
        className: `w-6 h-6 animate-spin text-muted-foreground`,
        "aria-label": `Loading`
      })
    });
  }
}
var F = P;
export { F as component };