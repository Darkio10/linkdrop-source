import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i, y as a } from "./useQuery-CA6Tgy6l.js";
import { t as o } from "./useServerFn-nnrT7yGE.js";
import { G as s, Z as c, et as l, nt as u, rt as d } from "./index-1Vwntnli.js";
import { t as f } from "./globe-BRnTkDEV.js";
import { t as p } from "./external-link-DIfdVDaA.js";
import { t as m } from "./copy-CpxiOgOA.js";
import { t as h } from "./createLucideIcon-Du4ldW8w.js";
import { t as g } from "./loader-circle-Cpagwrfj.js";
var _ = h(`CirclePause`, [[`circle`, {
  cx: `12`,
  cy: `12`,
  r: `10`,
  key: `1mglay`
}], [`line`, {
  x1: `10`,
  x2: `10`,
  y1: `15`,
  y2: `9`,
  key: `c1nkhi`
}], [`line`, {
  x1: `14`,
  x2: `14`,
  y1: `15`,
  y2: `9`,
  key: `h65svq`
}]]);
var v = h(`CodeXml`, [[`path`, {
  d: `m18 16 4-4-4-4`,
  key: `1inbqp`
}], [`path`, {
  d: `m6 8-4 4 4 4`,
  key: `15zrgr`
}], [`path`, {
  d: `m14.5 4-5 16`,
  key: `e7oirm`
}]]);
var y = h(`Rocket`, [[`path`, {
  d: `M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z`,
  key: `m3kijz`
}], [`path`, {
  d: `m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z`,
  key: `1fmvmk`
}], [`path`, {
  d: `M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0`,
  key: `1f8sc4`
}], [`path`, {
  d: `M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5`,
  key: `qeys4`
}]]);
var b = n(e());
var x = t();
function S() {
  let {
    user: e
  } = c();
  let t = a();
  let n = o(s);
  let [h, S] = (0, b.useState)(null);
  let C = i({
    queryKey: [`AiSite`, `hosting`, e?.id],
    queryFn: () => l.entities.AiSite.filter({
      owner_id: e.id
    }, {
      sort: `-updated_date`,
      limit: 100
    }),
    enabled: !!e?.id
  });
  let w = (C.data?.items || []).filter(e => (e.project_type || `web`) === `web`);
  let T = w.filter(e => e.published).length;
  let E = async e => {
    S(e.id);
    try {
      await n({
        data: {
          site_id: e.id,
          published: !e.published
        }
      });
      await t.invalidateQueries({
        queryKey: [`AiSite`]
      });
      u.success(e.published ? `Site taken offline` : `Site published`);
    } catch (e) {
      u.error(e?.message || `Hosting settings could not be updated`);
    } finally {
      S(null);
    }
  };
  let D = e => `${window.location.origin}/s/${e.id}`;
  let O = async e => {
    try {
      await navigator.clipboard.writeText(D(e));
      u.success(`Public link copied`);
    } catch {
      u.error(`Could not copy the link`);
    }
  };
  return (0, x.jsxs)(`div`, {
    className: `mx-auto w-full max-w-5xl`,
    children: [(0, x.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, x.jsxs)(`div`, {
        children: [(0, x.jsxs)(`div`, {
          className: `flex items-center gap-2 text-primary`,
          children: [(0, x.jsx)(f, {
            className: `h-5 w-5`
          }), (0, x.jsx)(`span`, {
            className: `text-xs font-semibold uppercase tracking-widest`,
            children: `Web hosting`
          })]
        }), (0, x.jsx)(`h1`, {
          className: `mt-2 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
          children: `My hosted sites`
        }), (0, x.jsx)(`p`, {
          className: `mt-1 max-w-2xl text-sm text-muted-foreground`,
          children: `Publish your web projects and share a public link. You can take a site offline whenever you want.`
        })]
      }), (0, x.jsx)(d, {
        asChild: true,
        className: `h-10 rounded-xl bg-gradient-to-r from-primary to-accent text-white`,
        children: (0, x.jsxs)(r, {
          to: `/studio`,
          children: [(0, x.jsx)(v, {
            className: `mr-2 h-4 w-4`
          }), ` Create a website`]
        })
      })]
    }), (0, x.jsxs)(`div`, {
      className: `mt-5 grid grid-cols-2 gap-3`,
      children: [(0, x.jsxs)(`div`, {
        className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, x.jsx)(`p`, {
          className: `text-xs text-white/45`,
          children: `Web projects`
        }), (0, x.jsx)(`p`, {
          className: `mt-2 font-heading text-2xl font-bold text-white`,
          children: C.isLoading ? `—` : w.length
        })]
      }), (0, x.jsxs)(`div`, {
        className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, x.jsx)(`p`, {
          className: `text-xs text-white/45`,
          children: `Published online`
        }), (0, x.jsx)(`p`, {
          className: `mt-2 font-heading text-2xl font-bold text-white`,
          children: C.isLoading ? `—` : T
        })]
      })]
    }), (0, x.jsx)(`div`, {
      className: `mt-5 space-y-3`,
      children: C.isLoading ? (0, x.jsx)(`div`, {
        className: `h-28 animate-pulse rounded-2xl bg-white/[0.04]`
      }) : C.isError ? (0, x.jsxs)(`div`, {
        className: `rounded-2xl border border-red-500/20 bg-red-500/5 p-5 text-sm text-red-200`,
        children: [`Could not load your web projects. `, (0, x.jsx)(`button`, {
          onClick: () => C.refetch(),
          className: `underline`,
          children: `Retry`
        })]
      }) : w.length === 0 ? (0, x.jsxs)(`div`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111] p-10 text-center`,
        children: [(0, x.jsx)(f, {
          className: `mx-auto h-8 w-8 text-white/25`
        }), (0, x.jsx)(`h2`, {
          className: `mt-3 font-semibold text-white`,
          children: `No website to host yet`
        }), (0, x.jsx)(`p`, {
          className: `mt-1 text-sm text-white/45`,
          children: `Create a web project in AI Studio. It will appear here so you can publish it.`
        }), (0, x.jsx)(d, {
          asChild: true,
          className: `mt-4 rounded-xl`,
          children: (0, x.jsx)(r, {
            to: `/studio`,
            children: `Open AI Studio`
          })
        })]
      }) : w.map(e => (0, x.jsxs)(`article`, {
        className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex flex-wrap items-start justify-between gap-3`,
          children: [(0, x.jsxs)(`div`, {
            className: `flex min-w-0 items-start gap-3`,
            children: [(0, x.jsx)(`div`, {
              className: `grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary`,
              children: (0, x.jsx)(f, {
                className: `h-5 w-5`
              })
            }), (0, x.jsxs)(`div`, {
              className: `min-w-0`,
              children: [(0, x.jsx)(`h2`, {
                className: `truncate font-semibold text-white`,
                children: e.title
              }), (0, x.jsxs)(`p`, {
                className: `mt-1 text-xs text-white/45`,
                children: [`Updated `, e.updated_date ? new Date(e.updated_date).toLocaleDateString() : `recently`, ` · Version `, e.version || 1]
              }), (0, x.jsx)(`span`, {
                className: `mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${e.published ? `bg-emerald-500/10 text-emerald-300` : `bg-white/10 text-white/50`}`,
                children: e.published ? `ONLINE` : `OFFLINE`
              })]
            })]
          }), (0, x.jsxs)(d, {
            onClick: () => E(e),
            disabled: h === e.id || !e.published && !e.html,
            variant: `outline`,
            className: `h-9 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: [h === e.id ? (0, x.jsx)(g, {
              className: `mr-2 h-4 w-4 animate-spin`
            }) : e.published ? (0, x.jsx)(_, {
              className: `mr-2 h-4 w-4`
            }) : (0, x.jsx)(y, {
              className: `mr-2 h-4 w-4`
            }), e.published ? `Take offline` : `Publish`]
          })]
        }), e.published && (0, x.jsxs)(`div`, {
          className: `mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.04] p-3`,
          children: [(0, x.jsx)(`p`, {
            className: `min-w-0 flex-1 truncate font-mono text-xs text-emerald-200`,
            children: D(e)
          }), (0, x.jsx)(`button`, {
            type: `button`,
            onClick: () => O(e),
            "aria-label": `Copy public link`,
            className: `rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white`,
            children: (0, x.jsx)(m, {
              className: `h-4 w-4`
            })
          }), (0, x.jsx)(`a`, {
            href: D(e),
            target: `_blank`,
            rel: `noreferrer`,
            "aria-label": `Open hosted website`,
            className: `rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white`,
            children: (0, x.jsx)(p, {
              className: `h-4 w-4`
            })
          })]
        }), (0, x.jsxs)(`div`, {
          className: `mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3`,
          children: [(0, x.jsx)(`span`, {
            className: `text-[11px] text-white/35`,
            children: e.html ? `Ready to serve` : `Waiting for HTML output`
          }), (0, x.jsx)(r, {
            to: `/studio/$siteId`,
            params: {
              siteId: e.id
            },
            className: `text-xs font-medium text-primary hover:underline`,
            children: `Edit project`
          })]
        })]
      }, e.id))
    }), (0, x.jsx)(`p`, {
      className: `mt-5 text-xs leading-relaxed text-white/35`,
      children: `Public sites are served on your LinkDrop Files address. Only web projects can be published here; mobile and desktop builds remain downloadable as source ZIP files.`
    })]
  });
}
export { S as component };