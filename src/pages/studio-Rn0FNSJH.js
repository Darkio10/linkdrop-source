import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i } from "./useNavigate-a2QQZlaj.js";
import { t as a, y as o } from "./useQuery-CA6Tgy6l.js";
import { t as s } from "./useServerFn-nnrT7yGE.js";
import { L as c, R as l, Z as u, et as d, nt as f, rt as p } from "./index-1Vwntnli.js";
import { t as m } from "./loader-circle-Cpagwrfj.js";
import { t as h } from "./sparkles-8e7rDXD_.js";
import { t as g } from "./trash-2-DBFrvok8.js";
import { t as _ } from "./wand-sparkles-dE0n7Mfc.js";
import { t as v } from "./zap-BTS-6LKZ.js";
import { t as y } from "./textarea-IdlF4PqI.js";
import { t as b } from "./progress-B8dmWb8Z.js";
import { n as x } from "./SiteSuggestions-CXhSZ29n.js";
var S = n(e());
var C = t();
function w() {
  let {
    user: e
  } = u();
  let t = i();
  let n = o();
  let w = s(l);
  let T = s(c);
  let [E, D] = (0, S.useState)(``);
  let [O, k] = (0, S.useState)(`web`);
  let [A, j] = (0, S.useState)(`web`);
  let [M, N] = (0, S.useState)(false);
  let P = a({
    queryKey: [`AiCredits`, e?.id],
    queryFn: () => w(),
    enabled: !!e?.id
  });
  let F = a({
    queryKey: [`AiSite`, `mine`, e?.id],
    queryFn: () => d.entities.AiSite.filter({
      owner_id: e?.id
    }, {
      sort: `-updated_date`,
      limit: 50
    }),
    enabled: !!e?.id,
    refetchInterval: 2500
  });
  let I = P.data;
  let L = I ? Math.round(I.credits / I.max * 100) : 0;
  let R = F.data?.items ?? [];
  let z = async () => {
    if (E.trim().length < 3) {
      f.error(`Describe the site you want`);
    } else {
      N(true);
      try {
        let e = await T({
          data: {
            prompt: E.trim(),
            project_type: O,
            target_platform: A
          }
        });
        if (e.status === `no_credits`) {
          f.error(`Not enough credits. Your wallet refills by 1,000,000 every hour.`);
          return;
        }
        f.success(`Site created`);
        D(``);
        n.invalidateQueries({
          queryKey: [`AiCredits`]
        });
        n.invalidateQueries({
          queryKey: [`AiSite`]
        });
        t({
          to: `/studio/$siteId`,
          params: {
            siteId: e.site.id
          }
        });
      } catch (e) {
        f.error(e?.message || `The site could not be created`);
      } finally {
        N(false);
      }
    }
  };
  let B = async e => {
    try {
      await d.entities.AiSite.delete(e.id);
      n.invalidateQueries({
        queryKey: [`AiSite`]
      });
      f.success(`Project deleted`);
    } catch (e) {
      f.error(e?.message || `The project could not be deleted`);
    }
  };
  return (0, C.jsxs)(`div`, {
    className: `mx-auto grid w-full max-w-7xl gap-5 lg:grid-cols-[minmax(0,1fr)_300px]`,
    children: [(0, C.jsxs)(`div`, {
      className: `min-w-0 max-w-4xl`,
      children: [(0, C.jsx)(`h1`, {
        className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
        children: `AI Studio`
      }), (0, C.jsxs)(`p`, {
        className: `mt-1 text-sm text-muted-foreground`,
        children: [`Describe what you want to build. The AI creates web, mobile or desktop project files and a preview. Progress is saved and refreshes automatically. Each creation or improvement costs`, ` `, I ? I.cost.toLocaleString(`en-US`) : `10,000`, ` credits, and 1,000,000 credits refill every hour.`]
      }), (0, C.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, C.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3`,
          children: [(0, C.jsxs)(`p`, {
            className: `inline-flex items-center gap-2 font-heading text-sm font-semibold text-white`,
            children: [(0, C.jsx)(v, {
              className: `h-4 w-4 text-accent`
            }), ` Credits`]
          }), (0, C.jsx)(`span`, {
            className: `text-xs text-white/45`,
            children: `1,000,000 free every hour`
          })]
        }), (0, C.jsx)(`p`, {
          className: `mt-2 font-heading text-2xl font-bold text-white`,
          children: P.isLoading ? `—` : (I?.credits ?? 0).toLocaleString(`en-US`)
        }), (0, C.jsx)(b, {
          value: L,
          className: `mt-3 h-2 bg-white/10`
        }), (0, C.jsx)(`p`, {
          className: `mt-2 text-xs text-muted-foreground`,
          children: I ? `${Math.floor(I.credits / I.cost)} creation${Math.floor(I.credits / I.cost) === 1 ? `` : `s`} left this hour` : ``
        })]
      }), (0, C.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, C.jsxs)(`p`, {
          className: `inline-flex items-center gap-2 font-heading text-sm font-semibold text-white`,
          children: [(0, C.jsx)(_, {
            className: `h-4 w-4 text-primary`
          }), ` New project`]
        }), (0, C.jsxs)(`div`, {
          className: `mt-3 grid gap-3 sm:grid-cols-2`,
          children: [(0, C.jsxs)(`label`, {
            className: `grid gap-1.5 text-xs font-medium text-white/60`,
            children: [`Project type`, (0, C.jsxs)(`select`, {
              value: O,
              onChange: e => {
                k(e.target.value);
                j(e.target.value === `web` ? `web` : e.target.value === `mobile` ? `android` : `windows`);
              },
              className: `h-11 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-primary/50`,
              children: [(0, C.jsx)(`option`, {
                value: `web`,
                children: `Web app / SaaS`
              }), (0, C.jsx)(`option`, {
                value: `mobile`,
                children: `Mobile app`
              }), (0, C.jsx)(`option`, {
                value: `desktop`,
                children: `Desktop app`
              })]
            })]
          }), (0, C.jsxs)(`label`, {
            className: `grid gap-1.5 text-xs font-medium text-white/60`,
            children: [`Target platform`, (0, C.jsx)(`select`, {
              value: A,
              onChange: e => j(e.target.value),
              className: `h-11 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none focus:border-primary/50`,
              children: (O === `web` ? [[`web`, `Web browser`]] : O === `mobile` ? [[`android`, `Android`], [`ios`, `iOS`]] : [[`windows`, `Windows`], [`macos`, `macOS`], [`linux`, `Linux`]]).map(([e, t]) => (0, C.jsx)(`option`, {
                value: e,
                children: t
              }, e))
            })]
          })]
        }), (0, C.jsx)(y, {
          value: E,
          onChange: e => D(e.target.value),
          placeholder: O === `web` ? `A modern SaaS dashboard with login, analytics, projects and pricing…` : O === `mobile` ? `A mobile app for managing tasks, with tabs and notifications…` : `A desktop app for organizing files, with a sidebar and search…`,
          className: `mt-3 min-h-[110px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
        }), (0, C.jsxs)(p, {
          onClick: z,
          disabled: M || !E.trim(),
          className: `mt-3 h-11 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40 sm:w-auto sm:px-6`,
          children: [M ? (0, C.jsx)(m, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, C.jsx)(h, {
            className: `mr-2 h-4 w-4`
          }), M ? `Building…` : `Create project`]
        })]
      }), R.filter(e => e.build_status === `building`).map(e => (0, C.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-primary/25 bg-primary/[0.07] p-4`,
        children: [(0, C.jsxs)(`div`, {
          className: `flex items-center gap-2 text-sm font-semibold text-white`,
          children: [(0, C.jsx)(m, {
            className: `h-4 w-4 animate-spin text-primary`
          }), `L'IA construit ton site`]
        }), (0, C.jsx)(`p`, {
          className: `mt-2 text-sm text-white/65`,
          children: e.build_step || `Préparation…`
        }), (0, C.jsx)(`div`, {
          className: `mt-3 h-1.5 overflow-hidden rounded-full bg-white/10`,
          children: (0, C.jsx)(`div`, {
            className: `h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-primary to-accent`
          })
        }), (0, C.jsx)(`p`, {
          className: `mt-2 text-[11px] text-white/40`,
          children: `Cette étape est enregistrée sur le serveur. Tu peux naviguer dans LinkDrop et revenir ici pour suivre le statut.`
        })]
      }, e.id)), (0, C.jsxs)(`div`, {
        className: `mt-6`,
        children: [(0, C.jsx)(`h2`, {
          className: `font-heading text-base font-semibold text-white`,
          children: `Your sites`
        }), (0, C.jsx)(`div`, {
          className: `mt-3 grid gap-2`,
          children: F.isLoading ? [0, 1].map(e => (0, C.jsx)(`div`, {
            className: `h-20 animate-pulse rounded-2xl bg-white/[0.04]`
          }, e)) : F.isError ? (0, C.jsxs)(`p`, {
            className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
            children: [`Projects couldn't be loaded.`, ` `, (0, C.jsx)(`button`, {
              type: `button`,
              onClick: () => F.refetch(),
              className: `underline`,
              children: `Try again`
            })]
          }) : R.length === 0 ? (0, C.jsx)(`p`, {
            className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
            children: `No site yet. Describe one above and it appears here with a live preview you can improve.`
          }) : R.map(e => (0, C.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#151515] px-3 py-3`,
            children: [(0, C.jsx)(`div`, {
              className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-primary`,
              children: (0, C.jsx)(h, {
                className: `h-4 w-4`
              })
            }), (0, C.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [(0, C.jsx)(r, {
                to: `/studio/$siteId`,
                params: {
                  siteId: e.id
                },
                className: `truncate text-sm font-medium text-white hover:text-primary`,
                children: e.title
              }), (0, C.jsxs)(`p`, {
                className: `truncate text-[11px] text-white/45`,
                children: [e.project_type || `web`, ` · `, e.target_platform || `web`, ` · Version `, e.version || 1, ` · `, e.build_status === `building` ? e.build_step || `AI is working…` : e.build_status === `failed` ? `Build failed` : `Ready`]
              })]
            }), (0, C.jsx)(`button`, {
              type: `button`,
              onClick: () => B(e),
              "aria-label": `Delete ${e.title}`,
              className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-red-300`,
              children: (0, C.jsx)(g, {
                className: `h-4 w-4`
              })
            })]
          }, e.id))
        })]
      })]
    }), (0, C.jsx)(`aside`, {
      className: `lg:sticky lg:top-24 lg:self-start`,
      children: (0, C.jsx)(x, {})
    })]
  });
}
export { w as component };