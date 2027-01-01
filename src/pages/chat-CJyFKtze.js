import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./send-O0QF6xUK.js";
import { t as i } from "./users-QOmg-l8T.js";
import { t as a } from "./loader-circle-Cpagwrfj.js";
import { et as o, rt as s } from "./index-K8mVq2Lp.js";
import { t as c } from "./input-D2N9OaT6.js";
var l = n(e());
var u = t();
function d() {
  let [e, t] = (0, l.useState)([]);
  let [n, d] = (0, l.useState)(0);
  let [f, p] = (0, l.useState)(`Guest`);
  let [m, h] = (0, l.useState)(``);
  let [g, _] = (0, l.useState)(`connecting`);
  let v = (0, l.useRef)(null);
  let y = (0, l.useRef)(null);
  (0, l.useEffect)(() => {
    let e = window.localStorage.getItem(`linkdrop-chat-name`);
    if (e) {
      p(e);
    }
  }, []);
  (0, l.useEffect)(() => {
    let e = window.sessionStorage.getItem(`linkdrop-chat-conn`);
    if (!e) {
      e = crypto.randomUUID();
      window.sessionStorage.setItem(`linkdrop-chat-conn`, e);
    }
    let n = o.actors.SiteChat(`public`).connect({
      id: e
    });
    v.current = n;
    let r = n.subscribe(e => {
      if (e.type === `history`) {
        t(e.messages || []);
        _(`open`);
      } else if (e.type === `message`) {
        t(t => [...t, e.message].slice(-200));
      } else if (e.type === `presence`) {
        d(e.count || 0);
      }
    });
    let i = setTimeout(() => _(e => e === `connecting` ? `open` : e), 4000);
    return () => {
      clearTimeout(i);
      r.unsubscribe();
      n.close();
    };
  }, []);
  (0, l.useEffect)(() => {
    y.current?.scrollIntoView({
      block: `end`
    });
  }, [e]);
  let b = e => {
    p(e);
    window.localStorage.setItem(`linkdrop-chat-name`, e);
    v.current?.send({
      type: `name`,
      name: e
    });
  };
  return (0, u.jsxs)(`div`, {
    className: `mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12`,
    children: [(0, u.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, u.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, u.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
          children: `Public chat`
        }), (0, u.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: `Everyone on the site is in this room. Be kind.`
        })]
      }), (0, u.jsxs)(`span`, {
        className: `inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60`,
        children: [(0, u.jsx)(i, {
          className: `h-3.5 w-3.5`
        }), ` `, n, ` online`]
      })]
    }), (0, u.jsxs)(`div`, {
      className: `mt-4 rounded-3xl border border-white/10 bg-[#151515]`,
      children: [(0, u.jsxs)(`div`, {
        className: `h-[52vh] min-h-[280px] overflow-y-auto px-3 py-3 sm:px-4`,
        children: [e.length === 0 ? (0, u.jsx)(`div`, {
          className: `grid h-full place-items-center px-6 text-center`,
          children: g === `connecting` ? (0, u.jsx)(a, {
            className: `h-5 w-5 animate-spin text-white/40`
          }) : (0, u.jsx)(`p`, {
            className: `text-sm text-muted-foreground`,
            children: `No messages yet. Say hello and the room will see it instantly.`
          })
        }) : (0, u.jsx)(`ul`, {
          className: `space-y-2`,
          children: e.map(e => (0, u.jsxs)(`li`, {
            className: `min-w-0 rounded-xl border border-white/[0.06] bg-black/30 px-3 py-2`,
            children: [(0, u.jsxs)(`div`, {
              className: `flex items-baseline gap-2`,
              children: [(0, u.jsx)(`span`, {
                className: `truncate text-xs font-semibold text-primary`,
                children: e.name
              }), (0, u.jsx)(`span`, {
                className: `shrink-0 text-[10px] text-white/25`,
                children: new Date(e.at).toLocaleTimeString(`en-US`, {
                  hour: `2-digit`,
                  minute: `2-digit`
                })
              })]
            }), (0, u.jsx)(`p`, {
              className: `mt-0.5 break-words text-sm text-white/85`,
              children: e.text
            })]
          }, e.id))
        }), (0, u.jsx)(`div`, {
          ref: y
        })]
      }), (0, u.jsx)(`form`, {
        onSubmit: e => {
          e.preventDefault();
          let t = m.trim();
          if (t) {
            v.current?.send({
              type: `message`,
              text: t
            });
            h(``);
          }
        },
        className: `border-t border-white/[0.07] p-3`,
        children: (0, u.jsxs)(`div`, {
          className: `flex flex-col gap-2 sm:flex-row`,
          children: [(0, u.jsx)(c, {
            value: f,
            onChange: e => b(e.target.value),
            "aria-label": `Your name`,
            className: `h-11 w-full border-white/10 bg-black/40 text-white sm:w-40`
          }), (0, u.jsx)(c, {
            value: m,
            onChange: e => h(e.target.value),
            placeholder: `Write a message…`,
            "aria-label": `Message`,
            maxLength: 600,
            className: `h-11 min-w-0 flex-1 border-white/10 bg-black/40 text-white placeholder:text-white/30`
          }), (0, u.jsxs)(s, {
            type: `submit`,
            disabled: !m.trim(),
            className: `h-11 shrink-0 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40`,
            children: [(0, u.jsx)(r, {
              className: `mr-2 h-4 w-4`
            }), ` Send`]
          })]
        })
      })]
    })]
  });
}
export { d as component };