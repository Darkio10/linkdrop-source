import { t as e } from "./link-Dh-RcC56.js";
import { t, y as n } from "./useQuery-CA6Tgy6l.js";
import { Z as r, et as i, nt as a, rt as o } from "./index-1Vwntnli.js";
import { t as s } from "./circle-check-DC_3gdJt.js";
import { t as c } from "./link-2-CI3jRslE.js";
import { t as l } from "./plus-Bf9lCMRY.js";
import { t as u } from "./createLucideIcon-Du4ldW8w.js";
import { t as d } from "./trash-2-DBFrvok8.js";
import { t as f } from "./external-link-DIfdVDaA.js";
import { t as p } from "./PlatformBadge-ei52cXk3.js";
import { o as m } from "./file-utils-0_dYq5H5.js";
import { r as h } from "./dist-fQ_55YE0.js";
var g = u(`CircleX`, [[`circle`, {
  cx: `12`,
  cy: `12`,
  r: `10`,
  key: `1mglay`
}], [`path`, {
  d: `m15 9-6 6`,
  key: `1uzhvr`
}], [`path`, {
  d: `m9 9 6 6`,
  key: `z0biqf`
}]]);
var _ = h();
var v = {
  success: {
    label: `Imported`,
    className: `bg-emerald-500/15 text-emerald-300`,
    Icon: s
  },
  saved_link: {
    label: `Saved as link`,
    className: `bg-sky-500/15 text-sky-300`,
    Icon: c
  },
  failed: {
    label: `Failed`,
    className: `bg-red-500/15 text-red-300`,
    Icon: g
  }
};
function y() {
  let {
    user: s
  } = r();
  let c = n();
  let u = t({
    queryKey: [`ImportHistory`, `mine`, s?.id],
    queryFn: () => i.entities.ImportHistory.filter({
      owner_id: s?.id
    }, {
      sort: `-created_date`,
      limit: 100
    }),
    enabled: !!s?.id
  });
  let h = async e => {
    try {
      await i.entities.ImportHistory.delete(e.id);
      c.invalidateQueries({
        queryKey: [`ImportHistory`]
      });
    } catch (e) {
      a.error(e?.message || `Could not delete this entry`);
    }
  };
  let g = u.data?.items ?? [];
  return (0, _.jsxs)(`div`, {
    className: `mx-auto w-full max-w-3xl`,
    children: [(0, _.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, _.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, _.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
          children: `Import history`
        }), (0, _.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: `Every external link you analyzed or imported.`
        })]
      }), (0, _.jsx)(o, {
        asChild: true,
        className: `h-10 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
        children: (0, _.jsxs)(e, {
          to: `/import`,
          children: [(0, _.jsx)(l, {
            className: `mr-2 h-4 w-4`
          }), ` New import`]
        })
      })]
    }), (0, _.jsx)(`div`, {
      className: `mt-5 grid gap-2`,
      children: u.isLoading ? [0, 1].map(e => (0, _.jsx)(`div`, {
        className: `h-20 animate-pulse rounded-xl bg-white/[0.04]`
      }, e)) : u.isError ? (0, _.jsxs)(`p`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
        children: [`Import history couldn't be loaded.`, ` `, (0, _.jsx)(`button`, {
          type: `button`,
          onClick: () => u.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : g.length === 0 ? (0, _.jsx)(`p`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
        children: `No imports yet. Each link you import or save from another transfer service is recorded here.`
      }) : g.map(t => {
        let n = v[t.status] || v.failed;
        let r = p[t.platform];
        return (0, _.jsx)(`div`, {
          className: `min-w-0 rounded-xl border border-white/[0.08] bg-[#151515] p-3`,
          children: (0, _.jsxs)(`div`, {
            className: `flex min-w-0 items-start gap-2`,
            children: [(0, _.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [(0, _.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-1.5`,
                children: [(0, _.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${n.className}`,
                  children: [(0, _.jsx)(n.Icon, {
                    className: `h-3 w-3`
                  }), ` `, n.label]
                }), (0, _.jsx)(`span`, {
                  className: `rounded-full bg-white/[0.06] px-2 py-0.5 text-[11px] text-white/60`,
                  children: r?.name || t.platform
                }), t.file_size ? (0, _.jsx)(`span`, {
                  className: `text-[11px] text-white/40`,
                  children: m(t.file_size)
                }) : null]
              }), (0, _.jsx)(`p`, {
                className: `mt-1.5 truncate text-sm text-white`,
                children: t.file_name || t.url
              }), t.message && (0, _.jsx)(`p`, {
                className: `mt-0.5 text-xs text-white/45`,
                children: t.message
              })]
            }), (0, _.jsxs)(`div`, {
              className: `flex shrink-0 items-center gap-1`,
              children: [t.transfer_code && (0, _.jsx)(o, {
                asChild: true,
                variant: `outline`,
                className: `h-8 rounded-lg border-white/15 bg-transparent px-2 text-white hover:bg-white/10 hover:text-white`,
                children: (0, _.jsx)(e, {
                  to: `/t/$code`,
                  params: {
                    code: t.transfer_code
                  },
                  children: (0, _.jsx)(f, {
                    className: `h-3.5 w-3.5`
                  })
                })
              }), (0, _.jsx)(`button`, {
                type: `button`,
                onClick: () => h(t),
                "aria-label": `Delete entry`,
                className: `grid h-8 w-8 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-red-300`,
                children: (0, _.jsx)(d, {
                  className: `h-3.5 w-3.5`
                })
              })]
            })]
          })
        }, t.id);
      })
    })]
  });
}
export { y as component };