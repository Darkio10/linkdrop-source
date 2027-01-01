import { Z as e, ot as t } from "./index-1Vwntnli.js";
import { t as n } from "./link-Dh-RcC56.js";
import { i as r, n as i, r as a, t as o } from "./log-out-CeMRq9QZ.js";
import { t as s } from "./BrandMark-ETlNPiAl.js";
import { t as c } from "./files-CcSxc_2F.js";
import { t as l } from "./createLucideIcon-Du4ldW8w.js";
import { t as u } from "./star-BRi19DHW.js";
import { t as d } from "./link-2-CI3jRslE.js";
import { t as f } from "./shield-check-DaPOyKvh.js";
import { t as p } from "./sparkles-8e7rDXD_.js";
import { t as m } from "./bot-CUkxKXJT.js";
import { t as h } from "./globe-BRnTkDEV.js";
import { r as g } from "./dist-fQ_55YE0.js";
var _ = l(`Clapperboard`, [[`path`, {
  d: `M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z`,
  key: `1tn4o7`
}], [`path`, {
  d: `m6.2 5.3 3.1 3.9`,
  key: `iuk76l`
}], [`path`, {
  d: `m12.4 3.4 3.1 4`,
  key: `6hsd6n`
}], [`path`, {
  d: `M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z`,
  key: `ltgou9`
}]]);
var v = l(`FolderOpen`, [[`path`, {
  d: `m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`,
  key: `usdka0`
}]]);
var y = l(`Settings`, [[`path`, {
  d: `M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z`,
  key: `1qme2f`
}], [`circle`, {
  cx: `12`,
  cy: `12`,
  r: `3`,
  key: `1v7zrd`
}]]);
var b = g();
var x = [{
  to: `/dashboard`,
  label: `Overview`,
  icon: i
}, {
  to: `/transfers`,
  label: `My transfers`,
  icon: c
}, {
  to: `/files`,
  label: `My files`,
  icon: v
}, {
  to: `/favorites`,
  label: `Favorites`,
  icon: u
}, {
  to: `/imports`,
  label: `Import history`,
  icon: d
}, {
  to: `/studio`,
  label: `AI Studio`,
  icon: p
}, {
  to: `/hosting`,
  label: `Website hosting`,
  icon: h
}, {
  to: `/media`,
  label: `Media Studio`,
  icon: _
}, {
  to: `/assistant`,
  label: `AI Assistant`,
  icon: m
}, {
  to: `/settings`,
  label: `Settings`,
  icon: y
}];
var S = [{
  to: `/dashboard`,
  label: `Home`,
  icon: i
}, {
  to: `/transfers`,
  label: `Transfers`,
  icon: c
}, {
  to: `/files`,
  label: `Files`,
  icon: v
}, {
  to: `/imports`,
  label: `Imports`,
  icon: d
}, {
  to: `/studio`,
  label: `Creator`,
  icon: p
}, {
  to: `/hosting`,
  label: `Hosting`,
  icon: h
}, {
  to: `/media`,
  label: `Media`,
  icon: _
}, {
  to: `/assistant`,
  label: `Assistant`,
  icon: m
}, {
  to: `/settings`,
  label: `Settings`,
  icon: y
}];
function C({
  children: t
}) {
  let {
    user: i,
    logout: c
  } = e();
  let l = r({
    select: e => e.location.pathname
  });
  let d = i?.role === `admin`;
  return (0, b.jsxs)(`div`, {
    className: `relative min-h-screen overflow-hidden bg-[#08080b]`,
    children: [(0, b.jsx)(`div`, {
      className: `pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(124,58,237,0.14),transparent_34%),radial-gradient(ellipse_at_92%_20%,rgba(192,38,211,0.08),transparent_28%)]`
    }), (0, b.jsxs)(`div`, {
      className: `relative z-10 mx-auto flex w-full max-w-[1440px]`,
      children: [(0, b.jsxs)(`aside`, {
        className: `sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/[0.07] bg-black/15 px-4 py-6 backdrop-blur-2xl md:flex`,
        children: [(0, b.jsxs)(n, {
          to: `/`,
          className: `flex items-center gap-2.5 px-2`,
          children: [(0, b.jsx)(s, {
            className: `h-8 w-8`
          }), (0, b.jsxs)(`span`, {
            className: `font-heading text-[13px] font-extrabold tracking-tight text-white`,
            children: [`LINKDROP`, (0, b.jsx)(`span`, {
              className: `text-primary`,
              children: ` FILES`
            })]
          })]
        }), (0, b.jsx)(`div`, {
          className: `mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/25`,
          children: `Workspace`
        }), (0, b.jsxs)(`nav`, {
          className: `mt-3 flex flex-col gap-1.5`,
          children: [x.map(e => {
            let t = l === e.to || l.startsWith(`${e.to}/`);
            return (0, b.jsxs)(n, {
              to: e.to,
              className: `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${t ? `border border-primary/20 bg-primary/10 text-white shadow-lg shadow-primary/[0.06]` : `border border-transparent text-muted-foreground hover:bg-white/[0.045] hover:text-white`}`,
              children: [(0, b.jsx)(e.icon, {
                className: `h-4 w-4`
              }), e.label]
            }, e.to);
          }), d && (0, b.jsxs)(n, {
            to: `/admin`,
            className: `mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${l.startsWith(`/admin`) ? `bg-primary/15 text-primary` : `text-muted-foreground hover:bg-white/[0.04] hover:text-white`}`,
            children: [(0, b.jsx)(f, {
              className: `h-4 w-4`
            }), `Admin panel`]
          })]
        }), (0, b.jsxs)(`div`, {
          className: `mt-auto space-y-2 border-t border-white/[0.06] pt-4`,
          children: [(0, b.jsxs)(n, {
            to: `/`,
            className: `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-white`,
            children: [(0, b.jsx)(a, {
              className: `h-4 w-4`
            }), ` Public site`]
          }), (0, b.jsxs)(`div`, {
            className: `flex items-center gap-2 rounded-xl px-2 py-2`,
            children: [(0, b.jsx)(`div`, {
              className: `grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-white`,
              children: (i?.full_name || i?.email || `?`).slice(0, 1).toUpperCase()
            }), (0, b.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [(0, b.jsx)(`p`, {
                className: `truncate text-xs font-medium text-white`,
                children: i?.full_name || `Account`
              }), (0, b.jsx)(`p`, {
                className: `truncate text-[11px] text-white/40`,
                children: i?.email
              })]
            }), (0, b.jsx)(`button`, {
              type: `button`,
              onClick: () => c(),
              "aria-label": `Sign out`,
              className: `rounded-lg p-1.5 text-white/40 hover:bg-white/10 hover:text-white`,
              children: (0, b.jsx)(o, {
                className: `h-4 w-4`
              })
            })]
          })]
        })]
      }), (0, b.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [(0, b.jsxs)(`header`, {
          className: `sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-white/[0.06] bg-[#080808]/90 px-4 backdrop-blur-xl md:hidden`,
          children: [(0, b.jsxs)(n, {
            to: `/dashboard`,
            className: `flex items-center gap-2`,
            children: [(0, b.jsx)(s, {
              className: `h-7 w-7`
            }), (0, b.jsxs)(`span`, {
              className: `font-heading text-[12px] font-extrabold tracking-tight text-white`,
              children: [`LINKDROP`, (0, b.jsx)(`span`, {
                className: `text-primary`,
                children: ` FILES`
              })]
            })]
          }), (0, b.jsxs)(`div`, {
            className: `flex items-center gap-1`,
            children: [d && (0, b.jsx)(n, {
              to: `/admin`,
              className: `rounded-lg p-2 text-white/60`,
              "aria-label": `Admin panel`,
              children: (0, b.jsx)(f, {
                className: `h-5 w-5`
              })
            }), (0, b.jsx)(n, {
              to: `/favorites`,
              className: `rounded-lg p-2 text-white/60`,
              "aria-label": `Favorites`,
              children: (0, b.jsx)(u, {
                className: `h-5 w-5`
              })
            }), (0, b.jsx)(`button`, {
              type: `button`,
              onClick: () => c(),
              className: `rounded-lg p-2 text-white/60`,
              "aria-label": `Sign out`,
              children: (0, b.jsx)(o, {
                className: `h-5 w-5`
              })
            })]
          })]
        }), (0, b.jsx)(`main`, {
          className: `px-4 pb-28 pt-5 sm:px-6 md:px-8 md:pb-12 md:pt-8`,
          children: t
        })]
      })]
    }), (0, b.jsx)(`nav`, {
      className: `fixed inset-x-0 bottom-0 z-40 md:hidden`,
      children: (0, b.jsx)(`div`, {
        className: `mx-2 mb-2 grid grid-cols-9 gap-1 rounded-2xl border border-white/10 bg-[#111111]/95 px-1.5 py-1.5 shadow-2xl shadow-black/60 backdrop-blur-xl`,
        style: {
          paddingBottom: `max(6px, calc(env(safe-area-inset-bottom, 0px) + 4px))`
        },
        children: S.map(e => {
          let t = l === e.to || l.startsWith(`${e.to}/`);
          return (0, b.jsxs)(n, {
            to: e.to,
            className: `flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition-colors ${t ? `bg-white/10 text-white` : `text-white/45`}`,
            children: [(0, b.jsx)(e.icon, {
              className: `h-[18px] w-[18px]`
            }), e.label]
          }, e.to);
        })
      })
    })]
  });
}
var w = () => (0, b.jsx)(C, {
  children: (0, b.jsx)(t, {})
});
export { w as component };