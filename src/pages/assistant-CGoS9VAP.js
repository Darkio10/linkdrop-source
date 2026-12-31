import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./useServerFn-nnrT7yGE.js";
import { t as i } from "./esm-BtWBYmnK.js";
import { t as a } from "./bot-CUkxKXJT.js";
import { t as o } from "./createLucideIcon-Du4ldW8w.js";
import { t as s } from "./sparkles-8e7rDXD_.js";
import { t as c } from "./message-circle-BBqgXx8k.js";
import { I as l, rt as u } from "./index-1Vwntnli.js";
import { t as d } from "./textarea-IdlF4PqI.js";
var f = o(`ArrowUp`, [[`path`, {
  d: `m5 12 7-7 7 7`,
  key: `hav0vg`
}], [`path`, {
  d: `M12 19V5`,
  key: `x0mq9r`
}]]);
var p = n(e());
var m = t();
var h = [`Explique-moi comment fonctionne LinkDrop Files.`, `Aide-moi à organiser mes fichiers et mes transferts.`, `Donne-moi des idées pour améliorer mon site.`];
function g() {
  let e = r(l);
  let [t, n] = (0, p.useState)(``);
  let {
    messages: o,
    isLoading: g,
    sendMessage: _
  } = i({
    threadId: `linkdrop-general-assistant`,
    fetcher: ({
      threadId: t,
      messages: n
    }, {
      signal: r
    }) => e({
      data: {
        threadId: t,
        messages: n.slice(-40)
      },
      signal: r
    })
  });
  let v = async (e = t) => {
    let r = e.trim();
    if (r && !g) {
      n(``);
      try {
        await _(r);
      } catch {
        n(r);
      }
    }
  };
  return (0, m.jsxs)(`div`, {
    className: `mx-auto flex min-h-[calc(100dvh-9rem)] w-full max-w-4xl flex-col`,
    children: [(0, m.jsxs)(`div`, {
      className: `mb-5 flex items-center gap-3`,
      children: [(0, m.jsx)(`div`, {
        className: `grid h-12 w-12 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-lg shadow-primary/10`,
        children: (0, m.jsx)(a, {
          className: `h-6 w-6`
        })
      }), (0, m.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [(0, m.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
          children: `LinkDrop Assistant`
        }), (0, m.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: `Ton assistant IA pour tes questions et tes idées.`
        })]
      }), (0, m.jsxs)(`span`, {
        className: `hidden items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300 sm:inline-flex`,
        children: [(0, m.jsx)(`span`, {
          className: `h-1.5 w-1.5 rounded-full bg-emerald-400`
        }), ` Disponible`]
      })]
    }), (0, m.jsxs)(`section`, {
      className: `relative flex min-h-[480px] flex-1 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#101014] shadow-2xl shadow-black/30`,
      children: [(0, m.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-primary/[0.10] to-transparent`
      }), (0, m.jsxs)(`div`, {
        className: `relative flex items-center justify-between border-b border-white/[0.07] px-4 py-3 sm:px-5`,
        children: [(0, m.jsxs)(`div`, {
          className: `flex items-center gap-2 text-sm font-semibold text-white`,
          children: [(0, m.jsx)(s, {
            className: `h-4 w-4 text-primary`
          }), ` Conversation`]
        }), (0, m.jsx)(`span`, {
          className: `text-[11px] text-white/35`,
          children: `Assistant IA`
        })]
      }), (0, m.jsxs)(`div`, {
        className: `relative flex-1 space-y-4 overflow-y-auto p-4 sm:p-6`,
        children: [o.length === 0 ? (0, m.jsxs)(`div`, {
          className: `mx-auto flex max-w-lg flex-col items-center py-12 text-center`,
          children: [(0, m.jsx)(`div`, {
            className: `grid h-16 w-16 place-items-center rounded-3xl border border-primary/20 bg-primary/10 text-primary`,
            children: (0, m.jsx)(c, {
              className: `h-8 w-8`
            })
          }), (0, m.jsx)(`h2`, {
            className: `mt-5 font-heading text-xl font-bold text-white`,
            children: `Comment puis-je t'aider ?`
          }), (0, m.jsx)(`p`, {
            className: `mt-2 max-w-sm text-sm leading-6 text-white/45`,
            children: `Pose une question, demande une explication ou réfléchis à une nouvelle idée. Tu peux continuer la conversation naturellement.`
          }), (0, m.jsx)(`div`, {
            className: `mt-6 grid w-full gap-2 text-left`,
            children: h.map(e => (0, m.jsx)(`button`, {
              type: `button`,
              onClick: () => v(e),
              className: `rounded-2xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-left text-sm text-white/70 transition hover:border-primary/40 hover:bg-primary/[0.06] hover:text-white`,
              children: e
            }, e))
          })]
        }) : o.map((e, t) => (0, m.jsx)(`div`, {
          className: e.role === `user` ? `ml-8 sm:ml-16` : `mr-4 sm:mr-12`,
          children: (0, m.jsxs)(`div`, {
            className: e.role === `user` ? `rounded-2xl rounded-br-md border border-primary/20 bg-primary/15 px-4 py-3 text-sm leading-6 text-white` : `rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm leading-6 text-white/85`,
            children: [(0, m.jsx)(`p`, {
              className: `mb-1.5 text-[10px] font-bold uppercase tracking-wider text-white/35`,
              children: e.role === `user` ? `Toi` : `LinkDrop Assistant`
            }), (e.parts || []).filter(e => e.type === `text`).map((e, t) => (0, m.jsx)(`p`, {
              className: `whitespace-pre-wrap break-words`,
              children: e.content
            }, t))]
          })
        }, e.id || t)), g && (0, m.jsx)(`div`, {
          className: `mr-12 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-primary`,
          children: `L'assistant prépare une réponse…`
        })]
      }), (0, m.jsxs)(`div`, {
        className: `relative border-t border-white/[0.07] bg-black/20 p-3 sm:p-4`,
        children: [(0, m.jsxs)(`div`, {
          className: `flex items-end gap-2 rounded-2xl border border-white/10 bg-[#09090c] p-2 shadow-inner shadow-black/30 focus-within:border-primary/50`,
          children: [(0, m.jsx)(d, {
            value: t,
            onChange: e => n(e.target.value),
            onKeyDown: e => {
              if (e.key === `Enter` && !e.shiftKey) {
                e.preventDefault();
                v();
              }
            },
            placeholder: `Écris ton message…`,
            rows: 1,
            className: `max-h-36 min-h-11 flex-1 resize-y border-0 bg-transparent px-2 py-3 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
          }), (0, m.jsx)(u, {
            onClick: () => v(),
            disabled: !t.trim() || g,
            size: `icon`,
            className: `h-10 w-10 shrink-0 rounded-xl bg-gradient-to-br from-primary to-accent text-white hover:opacity-90`,
            children: (0, m.jsx)(f, {
              className: `h-4 w-4`
            })
          })]
        }), (0, m.jsx)(`p`, {
          className: `mt-2 text-center text-[10px] text-white/30`,
          children: `Évite de partager des mots de passe ou des informations confidentielles.`
        })]
      })]
    }), (0, m.jsx)(`p`, {
      className: `mt-3 text-center text-[11px] text-white/30`,
      children: `Le chatbot ne déduit pas les crédits virtuels LeakDrop. Son utilisation reste soumise aux quotas IA de Base44.`
    })]
  });
}
export { g as component };