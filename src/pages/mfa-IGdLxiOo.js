import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { $ as r, rt as i, tt as a } from "./index-1Vwntnli.js";
import { t as o } from "./input-D2N9OaT6.js";
import { t as s } from "./label-BZVjigPr.js";
import { t as c } from "./loader-circle-Cpagwrfj.js";
import { t as l } from "./lock-DswfRq4G.js";
import { t as u } from "./mail-BVrzeP-h.js";
import { a as d, c as f, n as p, o as m, s as h, t as g } from "./authMfaFlow-sA0U4D8g.js";
import { n as _, t as v } from "./MfaFlow-Ce034ZXP.js";
import { t as y } from "./createLucideIcon-Du4ldW8w.js";
import { a as b, i as x, l as S, m as C, o as w, p as T, t as E } from "./MfaParts-BrzDJY5T.js";
var D = y(`MessageSquare`, [[`path`, {
  d: `M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`,
  key: `1lielz`
}]]);
var O = y(`Smartphone`, [[`rect`, {
  width: `14`,
  height: `20`,
  x: `5`,
  y: `2`,
  rx: `2`,
  ry: `2`,
  key: `1yt0o3`
}], [`path`, {
  d: `M12 18h.01`,
  key: `mhygvu`
}]]);
var k = n(e(), 1);
var A = t();
var j = [{
  id: `totp`,
  name: `Authenticator app`,
  icon: O,
  description: `Use an app like Google Authenticator or Duo to generate secure sign-in codes.`
}, {
  id: `sms`,
  name: `Text messages`,
  icon: D,
  description: `Get sign-in codes sent to your phone by text message.`
}];
var M = 30;
function N({
  session: e,
  returnTo: t
}) {
  let [n, r] = (0, k.useState)(null);
  let [a, o] = (0, k.useState)({
    name: `list`
  });
  let [s, l] = (0, k.useState)(null);
  let u = async () => {
    l(null);
    try {
      r(await e.status());
    } catch (e) {
      l(e);
    }
  };
  (0, k.useEffect)(() => {
    u();
  }, [e]);
  let d = () => {
    o({
      name: `list`
    });
    u();
  };
  return (0, A.jsxs)(`div`, {
    className: `session-record-block`,
    children: [(0, A.jsx)(x, {
      title: `Two-factor authentication`,
      description: `Add an extra layer of protection when signing in. You'll be asked for a code each time you sign in.`
    }), a.name === `setup` && (0, A.jsx)(_, {
      session: e,
      method: a.method,
      signInPath: `/mfa`,
      onDone: d,
      onBack: () => o({
        name: `list`
      })
    }), a.name === `disable` && (0, A.jsx)(P, {
      session: e,
      method: a.method,
      onDone: d,
      onBack: () => o({
        name: `list`
      })
    }), a.name === `list` && (0, A.jsxs)(`div`, {
      className: `space-y-4`,
      children: [(0, A.jsx)(b, {
        error: s,
        signInPath: `/mfa`
      }), !n && !s && (0, A.jsx)(c, {
        className: `mx-auto w-6 h-6 animate-spin text-muted-foreground`
      }), n && j.map(({
        id: e,
        name: t,
        icon: r,
        description: a
      }) => {
        let s = n.methods.includes(e);
        return (0, A.jsxs)(`div`, {
          className: `flex flex-wrap items-center gap-3 rounded-lg border border-border p-4`,
          children: [(0, A.jsx)(r, {
            className: `w-5 h-5 text-muted-foreground shrink-0`,
            "aria-hidden": `true`
          }), (0, A.jsxs)(`div`, {
            className: `flex-1 min-w-[10rem]`,
            children: [(0, A.jsx)(`p`, {
              className: `font-medium`,
              children: t
            }), (0, A.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: s ? e === `sms` && n.phone_hint ? `Enabled · ${n.phone_hint}` : `Enabled` : a
            })]
          }), (0, A.jsxs)(`div`, {
            className: `flex gap-2 ml-auto`,
            children: [(0, A.jsx)(i, {
              size: `sm`,
              variant: `outline`,
              onClick: () => o({
                name: `setup`,
                method: e
              }),
              children: s ? `Replace` : `Enable`
            }), s && (0, A.jsx)(i, {
              size: `sm`,
              variant: `ghost`,
              onClick: () => o({
                name: `disable`,
                method: e
              }),
              children: `Disable`
            })]
          })]
        }, e);
      }), (0, A.jsx)(i, {
        className: `w-full h-12 font-medium`,
        onClick: () => {
          window.location.href = t;
        },
        children: `Done`
      })]
    })]
  });
}
function P({
  session: e,
  method: t,
  onDone: n,
  onBack: r
}) {
  let [a, o] = (0, k.useState)(``);
  let [s, l] = (0, k.useState)(t === `totp`);
  let [u, d] = (0, k.useState)(null);
  let [f, p] = (0, k.useState)(false);
  let [m, h] = C();
  let g = async e => {
    d(null);
    p(true);
    try {
      return await e();
    } catch (e) {
      d(e);
      return null;
    } finally {
      p(false);
    }
  };
  let _ = async () => {
    if (await g(() => e.sendProofCode())) {
      l(true);
      h(M);
    }
  };
  let v = async (r = a) => {
    if (!f && !(r.length < 6)) {
      if (await g(() => e.removeMethod(t, r, t))) {
        n();
      } else {
        o(``);
      }
    }
  };
  return (0, A.jsxs)(`div`, {
    className: `space-y-4`,
    children: [(0, A.jsx)(`h2`, {
      className: `text-lg font-semibold text-center`,
      children: t === `totp` ? `Enter a code from your authenticator app` : `Verify with a code sent to your phone`
    }), (0, A.jsx)(b, {
      error: u,
      signInPath: `/mfa`
    }), s ? (0, A.jsxs)(A.Fragment, {
      children: [(0, A.jsx)(E, {
        id: `mfa-disable-code`,
        value: a,
        onChange: o,
        onComplete: v
      }), t === `sms` && (0, A.jsx)(S, {
        cooldown: m,
        disabled: f,
        onResend: _
      })]
    }) : (0, A.jsxs)(i, {
      className: `w-full h-11`,
      disabled: f,
      onClick: _,
      children: [f && (0, A.jsx)(c, {
        className: `w-4 h-4 mr-2 animate-spin`
      }), `Send Code`]
    }), (0, A.jsxs)(`div`, {
      className: `grid grid-cols-2 gap-3 pt-2`,
      children: [(0, A.jsx)(i, {
        variant: `outline`,
        className: `h-11`,
        disabled: f,
        onClick: r,
        children: `Cancel`
      }), (0, A.jsxs)(i, {
        className: `h-11`,
        disabled: f || !s || a.length < 6,
        onClick: () => v(),
        children: [f && (0, A.jsx)(c, {
          className: `w-4 h-4 mr-2 animate-spin`
        }), `Verify & Disable`]
      })]
    })]
  });
}
var F = [{
  id: `google`,
  flag: `enable_google_login`,
  name: `Google`
}, {
  id: `microsoft`,
  flag: `enable_microsoft_login`,
  name: `Microsoft`
}, {
  id: `facebook`,
  flag: `enable_facebook_login`,
  name: `Facebook`
}, {
  id: `apple`,
  flag: `enable_apple_login`,
  name: `Apple`
}];
async function I(e, t) {
  let {
    appId: n
  } = a();
  if (!/^[a-f0-9]{24}$/i.test(n)) {
    throw Error(`Invalid app ID`);
  }
  let r = await fetch(`/api/apps/${n}/${e}`, {
    method: `POST`,
    credentials: `include`,
    headers: {
      "Content-Type": `application/json`,
      "X-App-Mfa-Action": `manage`
    },
    body: JSON.stringify(t)
  });
  let i = await r.json().catch(() => ({}));
  if (!r.ok) {
    throw new g(i.error?.message || i.detail || `Something went wrong. Try again.`, r.status);
  }
  return i;
}
// Connexion par code email supprimée : les demandes sont refusées.
var L = () => Promise.reject(new Error(`Email code sign-in is disabled`));
function R() {
  let e = r();
  let [t, n] = (0, k.useState)(null);
  let [i, a] = (0, k.useState)(null);
  let [o, s] = (0, k.useState)(true);
  let [l, u] = (0, k.useState)(null);
  (0, k.useEffect)(() => {
    d().then(t => {
      if (t?.access_token) {
        return p(t.access_token, e);
      }
      if (t) {
        n(t);
      }
      s(false);
    }).catch(e => {
      u(e);
      s(false);
    });
  }, []);
  if (o) {
    return (0, A.jsx)(`div`, {
      className: `min-h-screen flex items-center justify-center bg-background`,
      children: (0, A.jsx)(c, {
        className: `w-8 h-8 animate-spin text-muted-foreground`
      })
    });
  } else {
    return (0, A.jsx)(w, {
      children: i ? (0, A.jsx)(N, {
        session: i,
        returnTo: e
      }) : t ? (0, A.jsx)(v, {
        challenge: t,
        returnTo: e,
        onManage: a
      }) : (0, A.jsx)(z, {
        returnTo: e,
        onChallenge: n,
        initialError: l
      })
    });
  }
}
function z({
  returnTo: e,
  onChallenge: t,
  initialError: n
}) {
  let r = T();
  let a = r ? r.auth_config || {} : null;
  let [d, p] = (0, k.useState)(``);
  let [g, _] = (0, k.useState)(``);
  let [v, y] = (0, k.useState)(n);
  let [S, C] = (0, k.useState)(false);
  let [w, E] = (0, k.useState)(``);
  let [D, O] = (0, k.useState)(false);
  let [j, M] = (0, k.useState)(false);
  let N = a?.enable_username_password;
  let P = a?.enable_email_code_login;
  let R = async () => {
    if (!d) {
      return y(Error(`Enter your email to get a sign-in code`));
    }
    y(null);
    C(true);
    try {
      await L(`request`, {
        email: d
      });
      E(``);
      O(true);
    } catch (e) {
      y(e);
    }
    C(false);
  };
  let z = async e => {
    e.preventDefault();
    if (!D && !N) {
      return R();
    }
    y(null);
    C(true);
    try {
      let e = await (D ? L(`verify`, {
        email: d,
        code: w
      }) : m(d, g));
      if (e.mfa_required) {
        return t(e);
      }
      if (!e.pending_approval) {
        throw Error(`Something went wrong. Try again.`);
      }
      await I(`access-requests`, {
        confirmation_token: e.confirmation_token
      });
      M(true);
      C(false);
    } catch (e) {
      y(e);
      C(false);
    }
  };
  let B = t => h(t, e, {
    manage: true
  }).catch(y);
  let V = a ? F.filter(e => a[e.flag] ?? e.id === `google`) : [];
  return (0, A.jsxs)(A.Fragment, {
    children: [(0, A.jsx)(x, {
      title: r && `Welcome to ${r.name || `the app`}`,
      description: `Sign in to continue`
    }), (0, A.jsx)(b, {
      error: v
    }), j && (0, A.jsx)(`p`, {
      role: `status`,
      className: `mb-4 text-sm text-center text-muted-foreground`,
      children: `Your access request was sent. Once it's approved, sign in here to set up two-step verification.`
    }), !a && !v && (0, A.jsx)(c, {
      className: `mx-auto w-6 h-6 animate-spin text-muted-foreground`
    }), a && (0, A.jsxs)(`div`, {
      className: `space-y-4`,
      children: [V.map(e => (0, A.jsxs)(i, {
        variant: `outline`,
        className: `w-full h-12 text-sm font-medium`,
        onClick: () => B(e.id),
        children: [e.id === `google` && (0, A.jsx)(f, {
          className: `w-5 h-5 mr-2`
        }), `Continue with `, e.name]
      }, e.id)), (a.enable_sso_login || a.use_workspace_sso) && (0, A.jsx)(i, {
        variant: `outline`,
        className: `w-full h-12 text-sm font-medium`,
        onClick: () => B(`sso`),
        children: `Continue with SSO`
      }), (N || P) && (0, A.jsxs)(`form`, {
        onSubmit: z,
        className: `space-y-4`,
        children: [(0, A.jsxs)(`div`, {
          className: `space-y-2`,
          children: [(0, A.jsx)(s, {
            htmlFor: `mfa-email`,
            children: `Email`
          }), (0, A.jsxs)(`div`, {
            className: `relative`,
            children: [(0, A.jsx)(u, {
              className: `absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground`,
              "aria-hidden": `true`
            }), (0, A.jsx)(o, {
              id: `mfa-email`,
              type: `email`,
              autoComplete: `email`,
              placeholder: `you@example.com`,
              value: d,
              onChange: e => p(e.target.value),
              className: `pl-10 h-12`,
              required: true
            })]
          })]
        }), D ? (0, A.jsxs)(`div`, {
          className: `space-y-2 session-record-block`,
          children: [(0, A.jsx)(s, {
            htmlFor: `mfa-email-code`,
            children: `Code from your email`
          }), (0, A.jsx)(o, {
            id: `mfa-email-code`,
            inputMode: `numeric`,
            autoComplete: `one-time-code`,
            maxLength: 6,
            placeholder: `123456`,
            value: w,
            onChange: e => E(e.target.value.replace(/\D/g, ``)),
            className: `h-12`,
            required: true
          })]
        }) : N && (0, A.jsxs)(`div`, {
          className: `space-y-2`,
          children: [(0, A.jsx)(s, {
            htmlFor: `mfa-password`,
            children: `Password`
          }), (0, A.jsxs)(`div`, {
            className: `relative`,
            children: [(0, A.jsx)(l, {
              className: `absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground`,
              "aria-hidden": `true`
            }), (0, A.jsx)(o, {
              id: `mfa-password`,
              type: `password`,
              autoComplete: `current-password`,
              placeholder: `••••••••`,
              value: g,
              onChange: e => _(e.target.value),
              className: `pl-10 h-12`,
              required: true
            })]
          })]
        }), (0, A.jsxs)(i, {
          type: `submit`,
          className: `w-full h-12 font-medium`,
          disabled: S,
          children: [S && (0, A.jsx)(c, {
            className: `w-4 h-4 mr-2 animate-spin`
          }), D || N ? `Continue` : `Email me a sign-in code`]
        }), P && (D || N) && (0, A.jsx)(i, {
          type: `button`,
          variant: `outline`,
          className: `w-full h-12 font-medium`,
          disabled: S,
          onClick: R,
          children: D ? `Send a new code` : `Email me a sign-in code`
        })]
      })]
    })]
  });
}
var B = R;
export { B as component };