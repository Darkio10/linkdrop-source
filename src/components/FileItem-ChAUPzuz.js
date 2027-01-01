import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i } from "./FileTypeIcon-BnkcKkX5.js";
import { n as a } from "./dist-T4uQSJVa.js";
import { t as o } from "./download-XHs4cliy.js";
import { t as s } from "./external-link-DIfdVDaA.js";
import { t as c } from "./loader-circle-Cpagwrfj.js";
import { nt as l } from "./index-K8mVq2Lp.js";
import { o as u, t as d } from "./file-utils-0_dYq5H5.js";
var f = n(e(), 1);
function p(e, t, n) {
  let r = new URLSearchParams({
    code: e,
    file: t
  });
  if (n) {
    r.set(`p`, n);
  }
  return `/api/download?${r.toString()}`;
}
function m(e) {
  let t = document.createElement(`iframe`);
  t.style.display = `none`;
  t.src = e;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 120000);
}
function h(e, t) {
  let [n, r] = (0, f.useState)(null);
  return {
    download: async n => {
      r(n?.id || `all`);
      m(p(e, n.id, t));
      setTimeout(() => r(null), 1500);
      return {
        status: `ok`
      };
    },
    downloadAll: async n => {
      r(`all`);
      for (let r of n) {
        m(p(e, r.id, t));
        await new Promise(e => setTimeout(e, 800));
      }
      r(null);
      if (n.length) {
        l.success(`${n.length} téléchargement${n.length === 1 ? `` : `s`} lancé${n.length === 1 ? `` : `s`}`);
      }
      return n.length;
    },
    busyId: n
  };
}
var g = t();
var _ = e => d[e] || d.other;
function v({
  file: e,
  onDownload: t,
  busy: n,
  selected: r,
  onToggle: s,
  transferCode: l
}) {
  let d = _(e.category);
  return (0, g.jsxs)(`div`, {
    className: `flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.07] bg-[#151515] px-3 py-2.5`,
    children: [s && (0, g.jsx)(`button`, {
      type: `button`,
      onClick: () => s(e),
      "aria-label": r ? `Deselect ${e.name}` : `Select ${e.name}`,
      className: `grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${r ? `border-primary bg-primary text-white` : `border-white/20 text-transparent`}`,
      children: (0, g.jsx)(a, {
        className: `h-3 w-3`
      })
    }), (0, g.jsx)(`div`, {
      className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg ${d.bg} ${d.color}`,
      children: (0, g.jsx)(i, {
        category: e.category,
        className: `h-4 w-4`
      })
    }), (0, g.jsxs)(`div`, {
      className: `min-w-0 flex-1`,
      children: [(0, g.jsx)(`p`, {
        className: `truncate text-sm font-medium text-white`,
        children: e.name
      }), (0, g.jsxs)(`p`, {
        className: `truncate text-[11px] text-white/45`,
        children: [e.ext ? `${e.ext.toUpperCase()} · ` : ``, u(e.size || 0), e.storage === `external` ? ` · external link` : ``, l ? ` · /t/${l}` : ``]
      })]
    }), (0, g.jsx)(`button`, {
      type: `button`,
      onClick: () => t?.(e),
      disabled: n,
      "aria-label": `Download ${e.name}`,
      className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 text-white/70 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50`,
      children: n ? (0, g.jsx)(c, {
        className: `h-4 w-4 animate-spin`
      }) : (0, g.jsx)(o, {
        className: `h-4 w-4`
      })
    })]
  });
}
function y({
  file: e,
  onDownload: t,
  busy: n,
  transferCode: a
}) {
  let l = _(e.category);
  return (0, g.jsxs)(`div`, {
    className: `flex min-w-0 flex-col rounded-2xl border border-white/[0.08] bg-[#151515] p-3`,
    children: [(0, g.jsx)(`div`, {
      className: `grid h-20 w-full place-items-center rounded-xl ${l.bg} ${l.color}`,
      children: (0, g.jsx)(i, {
        category: e.category,
        className: `h-7 w-7`
      })
    }), (0, g.jsx)(`p`, {
      className: `mt-2.5 truncate text-sm font-medium text-white`,
      children: e.name
    }), (0, g.jsxs)(`p`, {
      className: `truncate text-[11px] text-white/45`,
      children: [u(e.size || 0), a ? ` · /t/${a}` : ``]
    }), (0, g.jsxs)(`div`, {
      className: `mt-2.5 flex items-center gap-1.5`,
      children: [(0, g.jsxs)(`button`, {
        type: `button`,
        onClick: () => t?.(e),
        disabled: n,
        className: `flex h-8 flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/10 text-xs font-medium text-white transition-colors hover:bg-white/15 disabled:opacity-50`,
        children: [n ? (0, g.jsx)(c, {
          className: `h-3.5 w-3.5 animate-spin`
        }) : (0, g.jsx)(o, {
          className: `h-3.5 w-3.5`
        }), `Download`]
      }), a && (0, g.jsx)(r, {
        to: `/t/$code`,
        params: {
          code: a
        },
        className: `grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-white/60 hover:text-white`,
        "aria-label": `Open transfer`,
        children: (0, g.jsx)(s, {
          className: `h-3.5 w-3.5`
        })
      })]
    })]
  });
}
export { h as a, m as i, y as n, p as r, v as t };