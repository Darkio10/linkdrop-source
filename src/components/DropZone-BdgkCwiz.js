import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./createLucideIcon-Du4ldW8w.js";
import { t as i } from "./x-DsqPlQnW.js";
import { t as a } from "./file-CDIuLWlr.js";
import { t as o } from "./loader-circle-Cpagwrfj.js";
import { rt as s } from "./index-1Vwntnli.js";
var c = r(`CloudUpload`, [[`path`, {
  d: `M12 13v8`,
  key: `1l5pq0`
}], [`path`, {
  d: `M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242`,
  key: `1pljnt`
}], [`path`, {
  d: `m8 17 4-4 4 4`,
  key: `1quai1`
}]]);
var l = n(e(), 1);
var u = t();
function d(e) {
  if (!e && e !== 0) {
    return `—`;
  }
  if (e === 0) {
    return `0 B`;
  }
  let t = [`B`, `KB`, `MB`, `GB`, `TB`];
  let n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1);
  let r = e / 1024 ** n;
  return `${r >= 10 || n === 0 ? Math.round(r) : r.toFixed(1)} ${t[n]}`;
}
function f({
  onFiles: e,
  busy: t = false,
  hint: n,
  compact: r = false,
  ctaLabel: f = `Browse files`,
  onCta: p
}) {
  let m = (0, l.useRef)(null);
  let [h, g] = (0, l.useState)(false);
  let [_, v] = (0, l.useState)([]);
  let y = t => {
    let n = Array.from(t || []);
    if (!n.length) {
      return;
    }
    let r = [..._, ...n];
    v(r);
    e?.(r);
  };
  let b = t => {
    let n = _.filter((e, n) => n !== t);
    v(n);
    e?.(n);
  };
  return (0, u.jsxs)(`div`, {
    className: `min-w-0`,
    children: [(0, u.jsxs)(`div`, {
      onDragOver: e => {
        e.preventDefault();
        g(true);
      },
      onDragLeave: () => g(false),
      onDrop: e => {
        e.preventDefault();
        g(false);
        y(e.dataTransfer.files);
      },
      className: `relative flex flex-col items-center justify-center rounded-2xl border border-dashed text-center transition-colors ${h ? `border-primary bg-primary/10` : `border-white/15 bg-white/[0.02]`} ${r ? `px-4 py-7` : `px-5 py-10 sm:py-14`}`,
      children: [(0, u.jsx)(`div`, {
        className: `mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25`,
        children: t ? (0, u.jsx)(o, {
          className: `h-6 w-6 animate-spin text-white`
        }) : (0, u.jsx)(c, {
          className: `h-6 w-6 text-white`
        })
      }), (0, u.jsx)(`p`, {
        className: `font-heading text-base font-semibold text-white sm:text-lg`,
        children: t ? `Uploading…` : `Drop files here`
      }), (0, u.jsx)(`p`, {
        className: `mt-1 max-w-sm text-sm text-muted-foreground`,
        children: n || `Any file type. Photos, video, archives, documents.`
      }), (0, u.jsx)(s, {
        type: `button`,
        onClick: () => p ? p() : m.current?.click(),
        disabled: t,
        className: `mt-5 h-11 rounded-xl bg-white px-5 font-heading font-semibold text-[#080808] hover:bg-white/90`,
        children: f
      }), (0, u.jsx)(`input`, {
        ref: m,
        type: `file`,
        multiple: true,
        className: `hidden`,
        onChange: e => {
          y(e.target.files);
          e.target.value = ``;
        }
      })]
    }), _.length > 0 && (0, u.jsx)(`ul`, {
      className: `mt-3 max-h-52 space-y-2 overflow-y-auto pr-1`,
      children: _.map((e, t) => (0, u.jsxs)(`li`, {
        className: `flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2`,
        children: [(0, u.jsx)(a, {
          className: `h-4 w-4 shrink-0 text-primary`
        }), (0, u.jsx)(`span`, {
          className: `min-w-0 flex-1 truncate text-sm text-white`,
          children: e.name
        }), (0, u.jsx)(`span`, {
          className: `shrink-0 text-xs text-muted-foreground`,
          children: d(e.size)
        }), (0, u.jsx)(`button`, {
          type: `button`,
          onClick: () => b(t),
          "aria-label": `Remove ${e.name}`,
          className: `shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-white/10 hover:text-white`,
          children: (0, u.jsx)(i, {
            className: `h-3.5 w-3.5`
          })
        })]
      }, `${e.name}-${t}`))
    })]
  });
}
export { d as n, c as r, f as t };