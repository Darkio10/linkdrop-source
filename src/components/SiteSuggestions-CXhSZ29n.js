import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r, y as i } from "./useQuery-CA6Tgy6l.js";
import { t as a } from "./useServerFn-nnrT7yGE.js";
import { B as o, K as s, L as c, W as l, Z as u, nt as d, rt as f } from "./index-1Vwntnli.js";
import { n as p } from "./dist-T4uQSJVa.js";
import { t as m } from "./createLucideIcon-Du4ldW8w.js";
import { t as h } from "./loader-circle-Cpagwrfj.js";
import { t as g } from "./send-O0QF6xUK.js";
import { t as _ } from "./x-DsqPlQnW.js";
import { t as v } from "./textarea-IdlF4PqI.js";
var y = m(`Lightbulb`, [[`path`, {
  d: `M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,
  key: `1gvzjb`
}], [`path`, {
  d: `M9 18h6`,
  key: `x1upvd`
}], [`path`, {
  d: `M10 22h4`,
  key: `ceow96`
}]]);
var b = n(e(), 1);
var x = t();
function S() {
  let e = a(s);
  let [t, n] = (0, b.useState)(``);
  let [r, i] = (0, b.useState)(``);
  let [o, c] = (0, b.useState)(false);
  return (0, x.jsxs)(`aside`, {
    className: `rounded-2xl border border-primary/20 bg-[#151515] p-4`,
    children: [(0, x.jsxs)(`div`, {
      className: `flex items-center gap-2 text-sm font-semibold text-white`,
      children: [(0, x.jsx)(y, {
        className: `h-4 w-4 text-primary`
      }), ` Suggest a feature`]
    }), (0, x.jsx)(`p`, {
      className: `mt-1 text-xs leading-5 text-white/45`,
      children: `Propose une fonctionnalité pour LinkDrop. Elle sera envoyée dans la file de validation.`
    }), (0, x.jsx)(`input`, {
      value: t,
      onChange: e => n(e.target.value),
      maxLength: 100,
      placeholder: `Ex. Hébergeur de bots Discord`,
      className: `mt-3 h-10 w-full rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-primary/50`
    }), (0, x.jsx)(v, {
      value: r,
      onChange: e => i(e.target.value),
      maxLength: 1200,
      placeholder: `Décris ce que la fonctionnalité doit faire…`,
      className: `mt-2 min-h-[90px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
    }), (0, x.jsxs)(f, {
      onClick: async () => {
        if (t.trim().length < 3 || r.trim().length < 8) {
          d.error(`Ajoute un titre et une description plus détaillée.`);
        } else {
          c(true);
          try {
            await e({
              data: {
                title: t.trim(),
                description: r.trim()
              }
            });
            n(``);
            i(``);
            d.success(`Suggestion envoyée à l'équipe.`);
          } catch (e) {
            d.error(e?.message || `Impossible d'envoyer la suggestion.`);
          } finally {
            c(false);
          }
        }
      },
      disabled: o || t.trim().length < 3 || r.trim().length < 8,
      className: `mt-3 h-10 w-full rounded-xl bg-primary text-white hover:bg-primary/90`,
      children: [o ? (0, x.jsx)(h, {
        className: `mr-2 h-4 w-4 animate-spin`
      }) : (0, x.jsx)(g, {
        className: `mr-2 h-4 w-4`
      }), o ? `Envoi…` : `Envoyer la suggestion`]
    })]
  });
}
function C() {
  let {
    user: e
  } = u();
  let t = i();
  let n = a(o);
  let s = a(l);
  let m = a(c);
  let [g, v] = (0, b.useState)(null);
  let y = r({
    queryKey: [`pending-site-suggestions`],
    queryFn: () => n(),
    enabled: e?.role === `admin`,
    refetchInterval: 10000
  });
  let S = async e => {
    v(e.id);
    try {
      await s({
        data: {
          id: e.id,
          status: `rejected`
        }
      });
      await t.invalidateQueries({
        queryKey: [`pending-site-suggestions`]
      });
      d.success(`Suggestion refusée.`);
    } catch (e) {
      d.error(e?.message || `Impossible de refuser cette suggestion.`);
    } finally {
      v(null);
    }
  };
  let C = async e => {
    v(e.id);
    try {
      let n = await m({
        data: {
          prompt: `Create a polished, secure, production-minded SaaS feature/project for LinkDrop Files based on this approved community suggestion. Suggestion title: ${e.title}. Details: ${e.description}. Build a complete working web application with responsive UI, realistic interactions, and setup notes. Do not implement credential theft, scraping private data, spam, malware, or unauthorized access.`,
          project_type: `web`,
          target_platform: `web`
        }
      });
      if (n.status !== `ok` || !n.site?.id) {
        throw Error(n.status === `no_credits` ? `Le compte admin n'a pas assez de crédits IA.` : `Le projet n'a pas pu être généré.`);
      }
      await s({
        data: {
          id: e.id,
          status: `approved`,
          approved_project_id: n.site.id
        }
      });
      await t.invalidateQueries({
        queryKey: [`pending-site-suggestions`]
      });
      d.success(`Suggestion approuvée et projet créé dans AI Studio.`);
    } catch (e) {
      d.error(e?.message || `La création du projet a échoué. La suggestion reste en attente.`);
    } finally {
      v(null);
    }
  };
  if (e?.role === `admin`) {
    return (0, x.jsxs)(`section`, {
      className: `mt-5 rounded-2xl border border-white/10 bg-[#151515] p-4`,
      children: [(0, x.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3`,
        children: [(0, x.jsxs)(`div`, {
          children: [(0, x.jsx)(`h2`, {
            className: `font-heading text-base font-semibold text-white`,
            children: `Community suggestions`
          }), (0, x.jsx)(`p`, {
            className: `mt-1 text-xs text-white/45`,
            children: `Approve creates a new web project in AI Studio. Reject removes it from this queue.`
          })]
        }), (0, x.jsxs)(`span`, {
          className: `rounded-full bg-primary/15 px-2.5 py-1 text-xs text-primary`,
          children: [y.data?.length || 0, ` pending`]
        })]
      }), y.isLoading ? (0, x.jsx)(`p`, {
        className: `mt-4 text-sm text-white/45`,
        children: `Loading suggestions…`
      }) : y.isError ? (0, x.jsx)(`p`, {
        className: `mt-4 text-sm text-red-300`,
        children: `Unable to load suggestions. Refresh the page and try again.`
      }) : y.data?.length ? (0, x.jsx)(`div`, {
        className: `mt-4 grid gap-3`,
        children: y.data.map(e => (0, x.jsxs)(`article`, {
          className: `rounded-xl border border-white/10 bg-black/25 p-3`,
          children: [(0, x.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-2`,
            children: [(0, x.jsxs)(`div`, {
              className: `min-w-0`,
              children: [(0, x.jsx)(`h3`, {
                className: `text-sm font-semibold text-white`,
                children: e.title
              }), (0, x.jsxs)(`p`, {
                className: `mt-1 text-xs text-white/40`,
                children: [`By `, e.owner_name || `User`]
              })]
            }), (0, x.jsx)(`span`, {
              className: `text-[10px] text-white/35`,
              children: e.created_date ? new Date(e.created_date).toLocaleString() : ``
            })]
          }), (0, x.jsx)(`p`, {
            className: `mt-3 whitespace-pre-wrap text-sm leading-6 text-white/65`,
            children: e.description
          }), (0, x.jsxs)(`div`, {
            className: `mt-3 flex flex-wrap gap-2`,
            children: [(0, x.jsxs)(f, {
              onClick: () => C(e),
              disabled: !!g,
              className: `h-9 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500`,
              children: [g === e.id ? (0, x.jsx)(h, {
                className: `mr-1.5 h-4 w-4 animate-spin`
              }) : (0, x.jsx)(p, {
                className: `mr-1.5 h-4 w-4`
              }), ` Approuver et créer`]
            }), (0, x.jsxs)(f, {
              onClick: () => S(e),
              disabled: !!g,
              variant: `outline`,
              className: `h-9 rounded-lg border-red-500/30 text-red-300 hover:bg-red-500/10 hover:text-red-200`,
              children: [(0, x.jsx)(_, {
                className: `mr-1.5 h-4 w-4`
              }), ` Refuser`]
            })]
          })]
        }, e.id))
      }) : (0, x.jsx)(`p`, {
        className: `mt-4 rounded-xl border border-dashed border-white/10 p-5 text-center text-sm text-white/40`,
        children: `No pending suggestions.`
      })]
    });
  } else {
    return null;
  }
}
export { S as n, C as t };