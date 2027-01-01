import { t as e } from "./link-Dh-RcC56.js";
import { t, y as n } from "./useQuery-CA6Tgy6l.js";
import { Z as r, et as i, nt as a, rt as o } from "./index-1Vwntnli.js";
import { t as s } from "./star-BRi19DHW.js";
import { t as c } from "./trash-2-DBFrvok8.js";
import { t as l } from "./external-link-DIfdVDaA.js";
import { r as u } from "./dist-fQ_55YE0.js";
var d = u();
function f() {
  let {
    user: u
  } = r();
  let f = n();
  let p = t({
    queryKey: [`Favorite`, `mine`, u?.id],
    queryFn: () => i.entities.Favorite.filter({
      created_by_id: u?.id
    }, {
      sort: `-created_date`,
      limit: 100
    }),
    enabled: !!u?.id
  });
  let m = async e => {
    try {
      await i.entities.Favorite.delete(e.id);
      a.success(`Removed from favorites`);
      f.invalidateQueries({
        queryKey: [`Favorite`]
      });
    } catch (e) {
      a.error(e?.message || `Could not remove the favorite`);
    }
  };
  let h = p.data?.items ?? [];
  return (0, d.jsxs)(`div`, {
    className: `mx-auto w-full max-w-3xl`,
    children: [(0, d.jsx)(`h1`, {
      className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
      children: `Favorites`
    }), (0, d.jsx)(`p`, {
      className: `mt-1 text-sm text-muted-foreground`,
      children: `Transfers you saved from the download page.`
    }), (0, d.jsx)(`div`, {
      className: `mt-5 grid gap-2`,
      children: p.isLoading ? [0, 1].map(e => (0, d.jsx)(`div`, {
        className: `h-16 animate-pulse rounded-xl bg-white/[0.04]`
      }, e)) : p.isError ? (0, d.jsxs)(`p`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
        children: [`Favorites couldn't be loaded.`, ` `, (0, d.jsx)(`button`, {
          type: `button`,
          onClick: () => p.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : h.length === 0 ? (0, d.jsx)(`p`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
        children: `Nothing saved yet. Open a transfer and press the star to keep it here.`
      }) : h.map(t => (0, d.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.08] bg-[#151515] px-3 py-3`,
        children: [(0, d.jsx)(`div`, {
          className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber-500/15 text-amber-300`,
          children: (0, d.jsx)(s, {
            className: `h-4 w-4`
          })
        }), (0, d.jsxs)(`div`, {
          className: `min-w-0 flex-1`,
          children: [(0, d.jsx)(`p`, {
            className: `truncate text-sm font-medium text-white`,
            children: t.title || `Transfer`
          }), (0, d.jsxs)(`p`, {
            className: `truncate text-[11px] text-white/45`,
            children: [`/t/`, t.transfer_code]
          })]
        }), (0, d.jsx)(o, {
          asChild: true,
          variant: `outline`,
          className: `h-9 shrink-0 rounded-lg border-white/15 bg-transparent px-2.5 text-white hover:bg-white/10 hover:text-white`,
          children: (0, d.jsx)(e, {
            to: `/t/$code`,
            params: {
              code: t.transfer_code
            },
            children: (0, d.jsx)(l, {
              className: `h-3.5 w-3.5`
            })
          })
        }), (0, d.jsx)(`button`, {
          type: `button`,
          onClick: () => m(t),
          "aria-label": `Remove favorite`,
          className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-red-300`,
          children: (0, d.jsx)(c, {
            className: `h-4 w-4`
          })
        })]
      }, t.id))
    })]
  });
}
export { f as component };