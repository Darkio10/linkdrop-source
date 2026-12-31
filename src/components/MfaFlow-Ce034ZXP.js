import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { rt as r } from "./index-1Vwntnli.js";
import { t as i } from "./loader-circle-Cpagwrfj.js";
import { t as a } from "./label-BZVjigPr.js";
import { a as o, c as s, d as c, f as l, i as u, l as d, m as f, n as p, p as m, r as h, s as g, t as _, u as v } from "./MfaParts-BrzDJY5T.js";
import { i as y, n as b } from "./authMfaFlow-sA0U4D8g.js";
var x = n(e(), 1);
var S = t();
var C = 30;
var w = `Enter the full 6-digit code`;
function T({
  session: e,
  method: t,
  onDone: n,
  onBack: s,
  signInPath: u
}) {
  let [m, y] = (0, x.useState)(null);
  let [b, T] = (0, x.useState)(`start`);
  let [E, D] = (0, x.useState)(v);
  let [O, k] = (0, x.useState)(``);
  let [A, j] = (0, x.useState)(``);
  let [M, N] = (0, x.useState)(null);
  let [P, F] = (0, x.useState)(null);
  let [I, L] = (0, x.useState)(null);
  let [R, z] = (0, x.useState)(false);
  let [B, V] = f();
  let H = (0, x.useRef)(false);
  let U = `${E}${O}`;
  let W = async (e, t) => {
    z(true);
    try {
      return await e();
    } catch (e) {
      t(e);
      return null;
    } finally {
      z(false);
    }
  };
  (0, x.useEffect)(() => {
    if (t === `totp` && !H.current) {
      H.current = true;
      W(() => e.setupAuthenticator(), F).then(e => e && y(e));
    }
  }, [t, e]);
  let G = async () => {
    N(null);
    F(null);
    L(null);
    if (c(U)) {
      if (await W(() => e.sendPhoneCode(U), e => {
        if (e.message?.toLowerCase().includes(`phone`)) {
          N(`Invalid phone number. Please check the number and try again.`);
        } else {
          F(e);
        }
      })) {
        T(`code`);
        j(``);
        V(C);
      }
    } else {
      N(h);
    }
  };
  let K = async () => {
    if (!(B > 0)) {
      L(null);
      try {
        await e.sendPhoneCode(U);
        V(C);
      } catch (e) {
        L(e.message || `Failed to resend`);
      }
    }
  };
  let q = async (r = A) => {
    if (R) {
      return;
    }
    if (r.length !== 6) {
      N(w);
      return;
    }
    N(null);
    F(null);
    let i = await W(() => t === `totp` ? e.confirmAuthenticator(r) : e.confirmPhone(r), e => e.mustSignInAgain ? F(e) : N(e.message || `Invalid code`));
    if (i) {
      n(i);
    }
  };
  let J = () => {
    T(`start`);
    j(``);
    N(null);
    F(null);
    L(null);
  };
  let Y = (e, t, n, a, o = false) => (0, S.jsxs)(`div`, {
    className: `grid grid-cols-2 gap-3 pt-2`,
    children: [(0, S.jsx)(r, {
      variant: `outline`,
      className: `h-11`,
      disabled: R,
      onClick: t,
      children: e
    }), (0, S.jsxs)(r, {
      className: `h-11`,
      disabled: R || o,
      onClick: a,
      children: [R && (0, S.jsx)(i, {
        className: `w-4 h-4 mr-2 animate-spin`
      }), n]
    })]
  });
  if (t === `totp` && b === `start`) {
    return (0, S.jsxs)(`div`, {
      className: `space-y-4`,
      children: [(0, S.jsx)(`h2`, {
        className: `text-lg font-semibold text-center`,
        children: `Set up your authenticator app`
      }), (0, S.jsx)(o, {
        error: P,
        signInPath: u
      }), !m && !P && (0, S.jsx)(i, {
        className: `mx-auto w-6 h-6 animate-spin text-muted-foreground`
      }), m && (l() ? (0, S.jsxs)(`div`, {
        className: `space-y-3 text-sm`,
        children: [(0, S.jsxs)(`ol`, {
          className: `list-decimal pl-5 space-y-1 text-muted-foreground`,
          children: [(0, S.jsx)(`li`, {
            children: `Copy the key below.`
          }), (0, S.jsx)(`li`, {
            children: `In your authenticator app, add an account and paste the key.`
          }), (0, S.jsx)(`li`, {
            children: `Come back here and enter the code the app shows.`
          })]
        }), (0, S.jsx)(`code`, {
          className: `block rounded-lg border border-border px-3 py-3 text-center font-mono font-medium tracking-wider break-all`,
          children: m.secret_formatted
        }), (0, S.jsx)(p, {
          text: m.secret_formatted,
          wide: true
        })]
      }) : (0, S.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 text-sm`,
        children: [(0, S.jsx)(`p`, {
          className: `font-medium`,
          children: `Scan the QR code with your authenticator app`
        }), (0, S.jsx)(`img`, {
          src: m.qr_code,
          alt: `QR code for authenticator app setup`,
          className: `w-36 h-36 rounded-lg border border-border bg-white p-1`
        }), (0, S.jsx)(`p`, {
          className: `text-muted-foreground mt-3`,
          children: `Can't scan the code? Enter it manually:`
        }), (0, S.jsxs)(`div`, {
          className: `flex flex-wrap items-center justify-center gap-1`,
          children: [(0, S.jsx)(`code`, {
            className: `font-mono font-medium tracking-wider break-all`,
            children: m.secret_formatted
          }), (0, S.jsx)(p, {
            text: m.secret_formatted
          })]
        })]
      })), Y(`Cancel`, s, `Continue`, () => T(`code`), !m)]
    });
  }
  if (t === `sms` && b === `start`) {
    let e = M ?? (P && !P.mustSignInAgain ? P.message : null);
    return (0, S.jsxs)(`div`, {
      className: `space-y-4`,
      children: [(0, S.jsx)(`h2`, {
        className: `text-lg font-semibold text-center`,
        children: `Enter your phone number`
      }), (0, S.jsx)(`p`, {
        className: `text-sm text-muted-foreground text-center`,
        children: `A verification code will be sent to this number to confirm it's yours.`
      }), (0, S.jsxs)(`div`, {
        className: `space-y-1.5`,
        children: [(0, S.jsx)(a, {
          htmlFor: `mfa-phone`,
          children: `Phone number`
        }), (0, S.jsx)(g, {
          countryCode: E,
          onCountryCodeChange: D,
          phoneNumber: O,
          onPhoneNumberChange: e => {
            k(e);
            N(null);
          },
          error: e,
          onSubmit: !R && O.length >= 4 ? G : undefined
        })]
      }), P?.mustSignInAgain && (0, S.jsx)(o, {
        error: P,
        signInPath: u
      }), Y(`Cancel`, s, `Send Code`, G, O.length < 4)]
    });
  }
  return (0, S.jsxs)(`div`, {
    className: `space-y-4`,
    children: [(0, S.jsx)(`h2`, {
      className: `text-lg font-semibold text-center`,
      children: t === `totp` ? `Enter a code from your authenticator app` : `Verify your phone number`
    }), t === `sms` && (0, S.jsxs)(`p`, {
      className: `text-sm text-muted-foreground text-center`,
      children: [`A 6-digit code sent to `, E, ` `, O]
    }), (0, S.jsxs)(`div`, {
      className: `flex flex-col items-center gap-2`,
      children: [(0, S.jsx)(_, {
        id: `mfa-setup-code`,
        value: A,
        onChange: e => {
          j(e);
          N(null);
        },
        onComplete: q,
        hasError: !!M
      }), M && (0, S.jsx)(`p`, {
        className: `text-sm text-destructive`,
        children: M
      }), t === `totp` ? (0, S.jsx)(`p`, {
        className: `text-xs text-muted-foreground`,
        children: `Codes refresh every 30 seconds.`
      }) : (0, S.jsx)(d, {
        cooldown: B,
        onResend: K,
        error: I
      })]
    }), (0, S.jsx)(o, {
      error: P,
      signInPath: u
    }), Y(`Back`, J, `Verify`, () => q())]
  });
}
var E = 60;
function D({
  challenge: e,
  returnTo: t,
  onManage: n
}) {
  let r = (0, x.useMemo)(() => y(e), [e]);
  let i = e => e.mfa_management_token && n ? n(r) : b(e.access_token, t);
  return (0, S.jsx)(`div`, {
    className: `session-record-block`,
    children: e.next_step === `enroll` ? (0, S.jsx)(O, {
      session: r,
      onDone: i
    }) : (0, S.jsx)(k, {
      session: r,
      challenge: e,
      returnTo: t,
      onDone: i
    })
  });
}
function O({
  session: e,
  onDone: t
}) {
  let [n, i] = (0, x.useState)(null);
  let a = m();
  return (0, S.jsxs)(S.Fragment, {
    children: [(0, S.jsx)(u, {
      title: a && `${a.name || `This app`} requires multi-factor authentication`,
      description: n ? null : `Add a second sign-in step to keep your account secure. Choose how you want to get your codes.`
    }), n ? (0, S.jsx)(T, {
      session: e,
      method: n,
      onDone: t,
      onBack: () => i(null)
    }) : (0, S.jsxs)(`div`, {
      className: `space-y-3`,
      children: [(0, S.jsx)(r, {
        className: `w-full h-12 font-medium`,
        onClick: () => i(`totp`),
        children: `Set up your authenticator app`
      }), (0, S.jsx)(r, {
        variant: `outline`,
        className: `w-full h-12 font-medium`,
        onClick: () => i(`sms`),
        children: `Enter your phone number`
      })]
    })]
  });
}
function k({
  session: e,
  challenge: t,
  returnTo: n,
  onDone: a
}) {
  let c = t.mfa_methods;
  let [l, p] = (0, x.useState)(c.includes(`totp`) ? `totp` : `sms`);
  let [m, h] = (0, x.useState)(``);
  let [g, v] = (0, x.useState)(true);
  let [y, b] = (0, x.useState)(null);
  let [C, w] = (0, x.useState)(false);
  let [T, D] = (0, x.useState)(false);
  let [O, k] = f();
  let A = (0, x.useRef)(false);
  let j = t.phone_hint || `your phone`;
  let M = async () => {
    b(null);
    D(true);
    try {
      await e.sendSignInCode();
      k(E);
    } catch (e) {
      b(e);
    } finally {
      D(false);
    }
  };
  (0, x.useEffect)(() => {
    if (l === `sms` && !A.current) {
      A.current = true;
      M();
    }
  }, [l]);
  let N = async (t = m) => {
    if (!C && !(t.length < 6)) {
      b(null);
      w(true);
      try {
        a(await e.verify(t, l, g));
      } catch (e) {
        b(e);
        h(``);
        w(false);
      }
    }
  };
  let P = c.find(e => e !== l);
  return (0, S.jsxs)(S.Fragment, {
    children: [(0, S.jsx)(u, {
      title: `Verify your identity`
    }), (0, S.jsxs)(`div`, {
      className: `space-y-4`,
      children: [(0, S.jsx)(o, {
        error: y
      }), (0, S.jsx)(`p`, {
        className: `text-sm text-muted-foreground text-center`,
        children: l === `totp` ? `Enter the code from your authenticator app` : T && !O ? `Sending code to ${j}…` : `Enter the code sent to ${j}`
      }), (0, S.jsx)(_, {
        id: `mfa-code`,
        value: m,
        onChange: h,
        onComplete: N
      }), (0, S.jsx)(s, {
        checked: g,
        onChange: v
      }), (0, S.jsxs)(r, {
        className: `w-full h-12 font-medium`,
        disabled: C || m.length < 6,
        onClick: () => N(),
        children: [C && (0, S.jsx)(i, {
          className: `w-4 h-4 mr-2 animate-spin`
        }), C ? `Verifying...` : `Verify`]
      }), l === `sms` && (0, S.jsx)(d, {
        cooldown: O,
        disabled: T,
        onResend: M
      }), P && (0, S.jsx)(r, {
        variant: `outline`,
        className: `w-full`,
        onClick: () => {
          p(P);
          h(``);
          b(null);
        },
        children: P === `sms` ? `Verify via Text Message` : `Verify via Authenticator App`
      }), (0, S.jsx)(`div`, {
        className: `text-center`,
        children: (0, S.jsx)(`a`, {
          href: n && n !== `/` ? `/login?returnTo=${encodeURIComponent(n)}` : `/login`,
          className: `text-sm text-muted-foreground hover:underline`,
          children: `Back to Login`
        })
      })]
    })]
  });
}
export { T as n, D as t };