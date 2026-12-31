import { t as e } from "./lock-DswfRq4G.js";
import { t } from "./mail-BVrzeP-h.js";
import { t as n } from "./user-plus-CJvJOxP0.js";
import { i as r, r as i, s as a } from "./dist-fQ_55YE0.js";
import { $ as o, X as s, et as c, nt as l, rt as u, tt as d } from "./index-1Vwntnli.js";
import { t as f } from "./MfaFlow-Ce034ZXP.js";
import { _ as p, g as m, h, o as g, p as _, v } from "./MfaParts-BrzDJY5T.js";
import { a as y, i as b, n as x, r as S, t as C } from "./passwordPolicy-2dBa1PrN.js";
import { a as w, i as T, n as E, r as D, t as O } from "./parts-CifN1WBl.js";
import { t as k } from "./input-D2N9OaT6.js";
import { t as A } from "./label-BZVjigPr.js";
var j = a(r(), 1);
var M = i();
async function N(e) {
  let {
    appId: t
  } = d();
  if (!/^[a-f0-9]{24}$/i.test(t)) {
    throw Error(`Invalid app ID`);
  }
  let n = await fetch(`/api/apps/${t}/access-requests`, {
    method: `POST`,
    headers: {
      "Content-Type": `application/json`
    },
    body: JSON.stringify({
      confirmation_token: e
    })
  });
  if (!n.ok) {
    let {
      detail: e
    } = await n.json().catch(() => ({}));
    throw Error(e || `Could not send your access request. Please try again.`);
  }
}
var P = e => e?.status === 400 && /already verified/i.test(e?.message ?? ``);
function F() {
  let r = o();
  let [i, a] = (0, j.useState)(``);
  let [d, F] = (0, j.useState)(``);
  let [I, L] = (0, j.useState)(``);
  let [R, z] = (0, j.useState)(``);
  let [B, V] = (0, j.useState)(`form`);
  let [H, U] = (0, j.useState)(``);
  let [W, G] = (0, j.useState)(false);
  let [K, q] = (0, j.useState)(null);
  let [J, Y] = (0, j.useState)(null);
  let [X, Z] = (0, j.useState)(false);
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
        Z(!!e?.password_breached);
        V(`otp`);
      } catch (e) {
        U(x(e, Q, `Registration failed`));
      } finally {
        G(false);
      }
    }
  }
  async function ee(e) {
    e.preventDefault();
    U(``);
    G(true);
    try {
      if (J) {
        await N(J);
        V(`access_requested`);
        G(false);
        return;
      }
      let e = await c.auth.verifyOtp({
        email: i,
        otpCode: R
      });
      if (e?.mfa_required) {
        q(e);
        return;
      }
      if (e?.pending_approval) {
        Y(e.confirmation_token);
        await N(e.confirmation_token);
        V(`access_requested`);
        G(false);
        return;
      }
      if (e?.access_token) {
        c.auth.setToken(e.access_token);
      }
      if (e?.password_breached && !X) {
        V(`verified_with_note`);
        G(false);
        return;
      }
      window.location.href = r;
    } catch (e) {
      if (P(e)) {
        V(`already_verified`);
      } else {
        U(e.message || `Invalid verification code`);
      }
      G(false);
    }
  }
  async function te() {
    U(``);
    Y(null);
    try {
      await c.auth.resendOtp(i);
      l(`Code sent`, {
        description: `Check your email for the new code.`
      });
    } catch (e) {
      if (P(e)) {
        V(`already_verified`);
      } else {
        U(e.message || `Failed to resend code`);
      }
    }
  }
  if (K) {
    return (0, M.jsx)(g, {
      children: (0, M.jsx)(f, {
        challenge: K,
        returnTo: r
      })
    });
  } else if (B === `access_requested`) {
    return (0, M.jsx)(s, {
      icon: n,
      title: `Access requested`,
      subtitle: `We'll email ${i} when the app owner approves it.`,
      children: (0, M.jsx)(E, {
        to: `/login`,
        returnTo: r,
        className: `block text-center text-sm font-medium text-primary hover:underline`,
        children: `Back to sign in`
      })
    });
  } else if (B === `already_verified`) {
    return (0, M.jsxs)(s, {
      icon: n,
      title: `Create your account`,
      subtitle: `Sign up to get started`,
      children: [(0, M.jsxs)(`p`, {
        className: `mb-4 text-sm text-muted-foreground`,
        children: [(0, M.jsx)(`span`, {
          className: `font-medium text-foreground`,
          children: i
        }), ` is already verified. Sign in to continue.`]
      }), (0, M.jsx)(E, {
        to: `/login`,
        returnTo: r,
        className: `inline-flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90`,
        children: `Sign in`
      })]
    });
  } else if (B === `verified_with_note`) {
    return (0, M.jsxs)(s, {
      icon: n,
      title: `Email verified`,
      subtitle: `Your account is ready`,
      children: [(0, M.jsx)(b, {}), (0, M.jsx)(u, {
        className: `h-12 w-full font-medium`,
        onClick: () => {
          window.location.href = r;
        },
        children: `Continue`
      })]
    });
  } else if (B === `otp`) {
    return (0, M.jsx)(s, {
      icon: n,
      title: `Create your account`,
      subtitle: `Sign up to get started`,
      children: (0, M.jsxs)(`form`, {
        onSubmit: ee,
        children: [(0, M.jsxs)(`p`, {
          className: `mb-4 text-sm text-muted-foreground`,
          children: [`We sent a 6-digit code to `, (0, M.jsx)(`span`, {
            className: `font-medium text-foreground`,
            children: i
          }), `.`]
        }), (0, M.jsx)(O, {
          children: H
        }), X && (0, M.jsx)(b, {}), (0, M.jsx)(`div`, {
          dir: `ltr`,
          className: `mb-6 flex justify-center`,
          children: (0, M.jsx)(h, {
            maxLength: 6,
            pattern: v,
            pasteTransformer: e => e.replace(/\D/g, ``),
            value: R,
            onChange: z,
            autoFocus: true,
            autoComplete: `one-time-code`,
            children: (0, M.jsx)(m, {
              children: [0, 1, 2, 3, 4, 5].map(e => (0, M.jsx)(p, {
                index: e
              }, e))
            })
          })
        }), (0, M.jsx)(w, {
          busy: W,
          busyLabel: `Verifying...`,
          disabled: W || R.length < 6,
          children: `Verify`
        }), (0, M.jsxs)(`p`, {
          className: `mt-4 text-center text-sm text-muted-foreground`,
          children: [`Didn't receive the code?`, ` `, (0, M.jsx)(`button`, {
            type: `button`,
            onClick: te,
            className: `font-medium text-primary hover:underline`,
            children: `Resend`
          })]
        })]
      })
    });
  } else {
    return (0, M.jsxs)(s, {
      icon: n,
      title: `Create your account`,
      subtitle: `Sign up to get started`,
      children: [(0, M.jsx)(D, {
        returnTo: r,
        onError: U
      }), (0, M.jsx)(T, {}), (0, M.jsx)(O, {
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
}
var I = F;
export { I as component };