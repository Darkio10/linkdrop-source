import { t as e } from "./link-Dh-RcC56.js";
import { t } from "./files-CcSxc_2F.js";
import { t as n } from "./download-XHs4cliy.js";
import { n as r, t as i } from "./timer-BNYCdanS.js";
import { t as a } from "./lock-DswfRq4G.js";
import { t as o } from "./globe-BRnTkDEV.js";
import { i as s, o as c, s as l } from "./file-utils-0_dYq5H5.js";
import { n as u, t as d } from "./PlatformBadge-ei52cXk3.js";
import { r as f } from "./dist-C9x2Kq7m.js";
var p = f();
function m({
  transfer: f,
  actions: m,
  showOwner: h = false
}) {
  let g = l(f.expires_at) || f.status === `blocked`;
  let _ = f.source_platform ? d[f.source_platform] : null;
  return (0, p.jsxs)(`div`, {
    className: `min-w-0 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 transition-colors hover:border-white/15`,
    children: [(0, p.jsxs)(`div`, {
      className: `flex min-w-0 items-start gap-3`,
      children: [(0, p.jsx)(`div`, {
        className: `grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-primary`,
        children: (0, p.jsx)(t, {
          className: `h-5 w-5`
        })
      }), (0, p.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [(0, p.jsxs)(`div`, {
          className: `flex min-w-0 items-start justify-between gap-2`,
          children: [(0, p.jsx)(e, {
            to: `/t/$code`,
            params: {
              code: f.code
            },
            className: `min-w-0 truncate font-heading text-[15px] font-semibold text-white hover:text-primary`,
            children: f.title
          }), m]
        }), (0, p.jsxs)(`p`, {
          className: `mt-0.5 truncate text-xs text-muted-foreground`,
          children: [f.file_count || 0, ` file`, f.file_count === 1 ? `` : `s`, ` ·`, ` `, c(f.total_size || 0), h && f.owner_name ? ` · ${f.owner_name}` : ``]
        })]
      })]
    }), (0, p.jsxs)(`div`, {
      className: `mt-3 flex flex-wrap items-center gap-1.5`,
      children: [(0, p.jsxs)(`span`, {
        className: `inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${f.visibility === `public` ? `bg-emerald-500/15 text-emerald-300` : `bg-white/10 text-white/60`}`,
        children: [f.visibility === `public` ? (0, p.jsx)(o, {
          className: `h-3 w-3`
        }) : (0, p.jsx)(a, {
          className: `h-3 w-3`
        }), f.visibility === `public` ? `Public` : `Private`]
      }), f.has_password && (0, p.jsxs)(`span`, {
        className: `inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-1 text-[11px] font-medium text-amber-300`,
        children: [(0, p.jsx)(a, {
          className: `h-3 w-3`
        }), ` Password`]
      }), (0, p.jsxs)(`span`, {
        className: `inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium ${g ? `bg-red-500/15 text-red-300` : `bg-white/[0.06] text-white/60`}`,
        children: [(0, p.jsx)(i, {
          className: `h-3 w-3`
        }), f.status === `blocked` ? `Taken down` : s(f.expires_at)]
      }), _ && (0, p.jsxs)(`span`, {
        className: `inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-1`,
        children: [(0, p.jsx)(u, {
          platform: _,
          size: `sm`,
          showName: false
        }), (0, p.jsx)(`span`, {
          className: `text-[11px] font-medium text-white/60`,
          children: _.name
        })]
      }), (0, p.jsxs)(`span`, {
        className: `ml-auto inline-flex items-center gap-3 text-[11px] text-white/50`,
        children: [(0, p.jsxs)(`span`, {
          className: `inline-flex items-center gap-1`,
          children: [(0, p.jsx)(n, {
            className: `h-3 w-3`
          }), ` `, f.download_count || 0]
        }), (0, p.jsxs)(`span`, {
          className: `inline-flex items-center gap-1`,
          children: [(0, p.jsx)(r, {
            className: `h-3 w-3`
          }), ` `, f.view_count || 0]
        })]
      })]
    })]
  });
}
export { m as t };