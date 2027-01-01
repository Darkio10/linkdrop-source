import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./useQuery-CA6Tgy6l.js";
import { t as i } from "./search-D1qpWUTZ.js";
import { t as a } from "./loader-circle-Cpagwrfj.js";
import { a as o, et as s, i as c, n as l, o as u, r as d } from "./index-K8mVq2Lp.js";
import { t as f } from "./TransferCard-Bv54rKdF.js";
import { t as p } from "./input-D2N9OaT6.js";
var m = n(e());
var h = t();
var g = [{
  value: `new`,
  label: `Newest first`,
  sort: `-created_date`
}, {
  value: `downloads`,
  label: `Most downloaded`,
  sort: `-download_count`
}, {
  value: `size`,
  label: `Largest first`,
  sort: `-total_size`
}];
function _() {
  let [e, t] = (0, m.useState)(``);
  let [n, _] = (0, m.useState)(`new`);
  let v = g.find(e => e.value === n) || g[0];
  let y = r({
    queryKey: [`Transfer`, `public`, e, n],
    queryFn: () => s.entities.Transfer.filter({
      visibility: `public`,
      status: `active`,
      ...(e.trim() ? {
        title: {
          $regex: e.trim(),
          $options: `i`
        }
      } : {})
    }, {
      sort: v.sort,
      limit: 60
    })
  });
  let b = y.data?.items ?? [];
  return (0, h.jsxs)(`div`, {
    className: `mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14`,
    children: [(0, h.jsx)(`h1`, {
      className: `font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl`,
      children: `Public transfers`
    }), (0, h.jsx)(`p`, {
      className: `mt-2 max-w-xl text-sm text-muted-foreground`,
      children: `Links their owners chose to list publicly. Private transfers never appear here.`
    }), (0, h.jsxs)(`div`, {
      className: `mt-6 flex flex-col gap-2 sm:flex-row`,
      children: [(0, h.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-3`,
        children: [(0, h.jsx)(i, {
          className: `h-4 w-4 shrink-0 text-white/35`
        }), (0, h.jsx)(p, {
          value: e,
          onChange: e => t(e.target.value),
          placeholder: `Search public transfers`,
          className: `h-11 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
        })]
      }), (0, h.jsxs)(l, {
        value: n,
        onValueChange: _,
        children: [(0, h.jsx)(o, {
          className: `h-11 w-full border-white/10 bg-[#151515] text-sm text-white sm:w-[180px]`,
          children: (0, h.jsx)(u, {})
        }), (0, h.jsx)(d, {
          className: `border-white/10 bg-[#151515] text-white`,
          children: g.map(e => (0, h.jsx)(c, {
            value: e.value,
            children: e.label
          }, e.value))
        })]
      })]
    }), (0, h.jsx)(`div`, {
      className: `mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3`,
      children: y.isLoading ? [0, 1, 2, 3, 4, 5].map(e => (0, h.jsx)(`div`, {
        className: `h-28 animate-pulse rounded-2xl bg-white/[0.04]`
      }, e)) : y.isError ? (0, h.jsxs)(`p`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300 sm:col-span-2`,
        children: [`Public transfers couldn't be loaded.`, ` `, (0, h.jsx)(`button`, {
          type: `button`,
          onClick: () => y.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : b.length === 0 ? (0, h.jsxs)(`div`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center sm:col-span-2 lg:col-span-3`,
        children: [(0, h.jsx)(a, {
          className: `mx-auto mb-2 hidden h-4 w-4`
        }), (0, h.jsx)(`p`, {
          className: `text-sm text-muted-foreground`,
          children: e ? `No public transfer matches that search.` : `No public transfers yet. Transfers marked public appear here with their title, size and download count.`
        })]
      }) : b.map(e => (0, h.jsx)(f, {
        transfer: e,
        showOwner: true
      }, e.id))
    })]
  });
}
export { _ as component };