import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./useQuery-CA6Tgy6l.js";
import { Z as i, a, et as o, i as s, n as c, nt as l, o as u, r as d, rt as f } from "./index-1Vwntnli.js";
import { t as p } from "./download-XHs4cliy.js";
import { t as m } from "./createLucideIcon-Du4ldW8w.js";
import { t as h } from "./loader-circle-Cpagwrfj.js";
import { t as g } from "./search-D1qpWUTZ.js";
import { o as _ } from "./file-utils-0_dYq5H5.js";
import { i as v, n as y, r as b, t as x } from "./FileItem-ChAUPzuz.js";
import { t as S } from "./input-D2N9OaT6.js";
var C = m(`Grid2x2`, [[`path`, {
  d: `M12 3v18`,
  key: `108xh3`
}], [`path`, {
  d: `M3 12h18`,
  key: `1i2n21`
}], [`rect`, {
  x: `3`,
  y: `3`,
  width: `18`,
  height: `18`,
  rx: `2`,
  key: `h1oib`
}]]);
var w = m(`List`, [[`path`, {
  d: `M3 12h.01`,
  key: `nlz23k`
}], [`path`, {
  d: `M3 18h.01`,
  key: `1tta3j`
}], [`path`, {
  d: `M3 6h.01`,
  key: `1rqtza`
}], [`path`, {
  d: `M8 12h13`,
  key: `1za7za`
}], [`path`, {
  d: `M8 18h13`,
  key: `1lx6n3`
}], [`path`, {
  d: `M8 6h13`,
  key: `ik3vkj`
}]]);
var T = n(e());
var E = t();
var D = [{
  value: `new`,
  label: `Newest first`,
  sort: `-created_date`
}, {
  value: `name`,
  label: `Name A–Z`,
  sort: `name`
}, {
  value: `size`,
  label: `Largest first`,
  sort: `-size`
}, {
  value: `downloads`,
  label: `Most downloaded`,
  sort: `-downloads`
}];
function O() {
  let {
    user: e
  } = i();
  let [t, n] = (0, T.useState)(``);
  let [m, O] = (0, T.useState)(`new`);
  let [k, A] = (0, T.useState)(`list`);
  let [j, M] = (0, T.useState)([]);
  let [N, P] = (0, T.useState)(null);
  let F = D.find(e => e.value === m) || D[0];
  let I = r({
    queryKey: [`SharedFile`, `mine`, e?.id, t, m],
    queryFn: () => o.entities.SharedFile.filter({
      owner_id: e?.id,
      ...(t.trim() ? {
        name: {
          $regex: t.trim(),
          $options: `i`
        }
      } : {})
    }, {
      sort: F.sort,
      limit: 100
    }),
    enabled: !!e?.id
  });
  let L = I.data?.items ?? [];
  let R = L.reduce((e, t) => e + (t.size || 0), 0);
  let z = async e => {
    P(e.id);
    v(b(e.transfer_code, e.id));
    setTimeout(() => P(null), 1200);
  };
  let B = async e => {
    P(`many`);
    for (let t of e) {
      v(b(t.transfer_code, t.id));
      await new Promise(e => setTimeout(e, 700));
    }
    P(null);
    if (e.length) {
      l.success(`${e.length} download${e.length === 1 ? `` : `s`} started`);
    }
  };
  let V = e => M(t => t.includes(e.id) ? t.filter(t => t !== e.id) : [...t, e.id]);
  let H = L.filter(e => j.includes(e.id));
  return (0, E.jsxs)(`div`, {
    className: `mx-auto w-full max-w-5xl`,
    children: [(0, E.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, E.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, E.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
          children: `My files`
        }), (0, E.jsxs)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: [L.length, ` file`, L.length === 1 ? `` : `s`, ` · `, _(R)]
        })]
      }), (0, E.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [(0, E.jsxs)(f, {
          variant: `outline`,
          onClick: () => A(k === `list` ? `grid` : `list`),
          className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: [k === `list` ? (0, E.jsx)(C, {
            className: `mr-2 h-4 w-4`
          }) : (0, E.jsx)(w, {
            className: `mr-2 h-4 w-4`
          }), k === `list` ? `Grid` : `List`]
        }), (0, E.jsxs)(f, {
          onClick: () => B(H.length ? H : L),
          disabled: !L.length || N === `many`,
          className: `h-10 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40`,
          children: [N === `many` ? (0, E.jsx)(h, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, E.jsx)(p, {
            className: `mr-2 h-4 w-4`
          }), H.length ? `Download ${H.length}` : `Download all`]
        })]
      })]
    }), (0, E.jsxs)(`div`, {
      className: `mt-4 flex flex-col gap-2 sm:flex-row`,
      children: [(0, E.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-3`,
        children: [(0, E.jsx)(g, {
          className: `h-4 w-4 shrink-0 text-white/35`
        }), (0, E.jsx)(S, {
          value: t,
          onChange: e => n(e.target.value),
          placeholder: `Search files`,
          className: `h-11 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
        })]
      }), (0, E.jsxs)(c, {
        value: m,
        onValueChange: O,
        children: [(0, E.jsx)(a, {
          className: `h-11 w-full border-white/10 bg-[#151515] text-sm text-white sm:w-[175px]`,
          children: (0, E.jsx)(u, {})
        }), (0, E.jsx)(d, {
          className: `border-white/10 bg-[#151515] text-white`,
          children: D.map(e => (0, E.jsx)(s, {
            value: e.value,
            children: e.label
          }, e.value))
        })]
      })]
    }), I.isLoading ? (0, E.jsx)(`div`, {
      className: `mt-4 grid gap-2`,
      children: [0, 1, 2].map(e => (0, E.jsx)(`div`, {
        className: `h-16 animate-pulse rounded-xl bg-white/[0.04]`
      }, e))
    }) : I.isError ? (0, E.jsxs)(`p`, {
      className: `mt-4 rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
      children: [`Files couldn't be loaded.`, ` `, (0, E.jsx)(`button`, {
        type: `button`,
        onClick: () => I.refetch(),
        className: `underline`,
        children: `Try again`
      })]
    }) : L.length === 0 ? (0, E.jsx)(`p`, {
      className: `mt-4 rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
      children: t ? `No file matches that search.` : `No files yet. Files you upload or import appear here with their size and category.`
    }) : k === `list` ? (0, E.jsx)(`div`, {
      className: `mt-4 grid gap-2`,
      children: L.map(e => (0, E.jsx)(x, {
        file: e,
        transferCode: e.transfer_code,
        onDownload: z,
        busy: N === e.id,
        selected: j.includes(e.id),
        onToggle: V
      }, e.id))
    }) : (0, E.jsx)(`div`, {
      className: `mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4`,
      children: L.map(e => (0, E.jsx)(y, {
        file: e,
        transferCode: e.transfer_code,
        onDownload: z,
        busy: N === e.id
      }, e.id))
    })]
  });
}
export { O as component };