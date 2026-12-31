import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r, y as i } from "./useQuery-CA6Tgy6l.js";
import { t as a } from "./useServerFn-nnrT7yGE.js";
import { Z as o, nt as s, rt as c } from "./index-1Vwntnli.js";
import { t as l } from "./createLucideIcon-Du4ldW8w.js";
import { t as u } from "./wand-sparkles-dE0n7Mfc.js";
import { t as d } from "./loader-circle-Cpagwrfj.js";
import { t as f } from "./download-XHs4cliy.js";
import { t as p } from "./film-Bp4iDqr4.js";
import { a as m, o as h, r as g } from "./auth-middleware-MjwV5btn.js";
import { t as _ } from "./textarea-IdlF4PqI.js";
var v = l(`ImagePlus`, [[`path`, {
  d: `M16 5h6`,
  key: `1vod17`
}], [`path`, {
  d: `M19 2v6`,
  key: `4bpg5p`
}], [`path`, {
  d: `M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5`,
  key: `1ue2ih`
}], [`path`, {
  d: `m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,
  key: `1xmnt7`
}], [`circle`, {
  cx: `9`,
  cy: `9`,
  r: `2`,
  key: `af1f0g`
}]]);
var y = l(`Video`, [[`path`, {
  d: `m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5`,
  key: `ftymec`
}], [`rect`, {
  x: `2`,
  y: `6`,
  width: `14`,
  height: `12`,
  rx: `2`,
  key: `158x01`
}]]);
var b = n(e());
var x = m({
  method: `GET`
}).middleware([g]).handler(h(`2384cd0a630bf9b05ffc1a20f06ba2834e1580c9476a152bee8669e29ce03477`));
var S = m({
  method: `POST`
}).middleware([g]).handler(h(`2606db49b679cde0f881c6f8914fee306cbe8850bd0e26853aeb2a34cc002e87`));
var C = t();
function w() {
  let {
    user: e
  } = o();
  let t = i();
  let n = a(S);
  let [l, m] = (0, b.useState)(`image`);
  let [h, g] = (0, b.useState)(``);
  let [w, T] = (0, b.useState)(`16:9`);
  let [E, D] = (0, b.useState)(4);
  let [O, k] = (0, b.useState)(false);
  let A = a(x);
  let j = r({
    queryKey: [`MediaGeneration`, e?.id],
    queryFn: () => A(),
    enabled: !!e?.id,
    refetchInterval: 5000
  });
  let M = async () => {
    if (h.trim().length < 8) {
      s.error(`Décris ton image ou ta vidéo avec au moins 8 caractères.`);
    } else {
      k(true);
      try {
        await n({
          data: {
            media_type: l,
            prompt: h.trim(),
            aspect_ratio: w,
            duration: E
          }
        });
        g(``);
        await t.invalidateQueries({
          queryKey: [`MediaGeneration`, e?.id]
        });
        s.success(l === `image` ? `Image générée.` : `Vidéo générée.`);
      } catch (e) {
        s.error(e?.message || `La génération a échoué.`);
      } finally {
        k(false);
      }
    }
  };
  let N = j.data || [];
  return (0, C.jsxs)(`div`, {
    className: `mx-auto w-full max-w-5xl`,
    children: [(0, C.jsxs)(`div`, {
      className: `flex items-center gap-3`,
      children: [(0, C.jsx)(`div`, {
        className: `grid h-12 w-12 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary`,
        children: (0, C.jsx)(u, {
          className: `h-6 w-6`
        })
      }), (0, C.jsxs)(`div`, {
        children: [(0, C.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold text-white sm:text-3xl`,
          children: `Media Studio`
        }), (0, C.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: `Crée des images et des vidéos avec l’IA.`
        })]
      })]
    }), (0, C.jsxs)(`div`, {
      className: `mt-5 rounded-2xl border border-white/10 bg-[#151515] p-4 sm:p-5`,
      children: [(0, C.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-2`,
        children: [(0, C.jsxs)(`button`, {
          type: `button`,
          onClick: () => m(`image`),
          className: `flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold ${l === `image` ? `border-primary/50 bg-primary/15 text-white` : `border-white/10 text-white/50`}`,
          children: [(0, C.jsx)(v, {
            className: `h-4 w-4`
          }), ` Image generator`]
        }), (0, C.jsxs)(`button`, {
          type: `button`,
          onClick: () => m(`video`),
          className: `flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold ${l === `video` ? `border-primary/50 bg-primary/15 text-white` : `border-white/10 text-white/50`}`,
          children: [(0, C.jsx)(y, {
            className: `h-4 w-4`
          }), ` Video generator`]
        })]
      }), (0, C.jsx)(`label`, {
        className: `mt-4 block text-xs font-semibold text-white/60`,
        children: `Prompt`
      }), (0, C.jsx)(_, {
        value: h,
        onChange: e => g(e.target.value),
        placeholder: l === `image` ? `Exemple : logo SaaS minimaliste violet et noir, rendu 3D propre, fond sombre…` : `Exemple : courte vidéo cinématique d'un paysage futuriste au coucher du soleil…`,
        className: `mt-2 min-h-[130px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
      }), (0, C.jsxs)(`div`, {
        className: `mt-3 grid gap-3 sm:grid-cols-2`,
        children: [(0, C.jsxs)(`label`, {
          className: `grid gap-1.5 text-xs text-white/55`,
          children: [`Format`, (0, C.jsxs)(`select`, {
            value: w,
            onChange: e => T(e.target.value),
            className: `h-11 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white`,
            children: [(0, C.jsx)(`option`, {
              value: `16:9`,
              children: `Paysage · 16:9`
            }), (0, C.jsx)(`option`, {
              value: `9:16`,
              children: `Portrait · 9:16`
            })]
          })]
        }), l === `video` && (0, C.jsxs)(`label`, {
          className: `grid gap-1.5 text-xs text-white/55`,
          children: [`Durée`, (0, C.jsxs)(`select`, {
            value: E,
            onChange: e => D(Number(e.target.value)),
            className: `h-11 rounded-xl border border-white/10 bg-black/40 px-3 text-sm text-white`,
            children: [(0, C.jsx)(`option`, {
              value: 4,
              children: `4 secondes`
            }), (0, C.jsx)(`option`, {
              value: 6,
              children: `6 secondes`
            }), (0, C.jsx)(`option`, {
              value: 8,
              children: `8 secondes`
            })]
          })]
        })]
      }), (0, C.jsxs)(c, {
        onClick: M,
        disabled: O || !h.trim(),
        className: `mt-4 h-11 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 sm:w-auto sm:px-6`,
        children: [O ? (0, C.jsx)(d, {
          className: `mr-2 h-4 w-4 animate-spin`
        }) : l === `image` ? (0, C.jsx)(v, {
          className: `mr-2 h-4 w-4`
        }) : (0, C.jsx)(p, {
          className: `mr-2 h-4 w-4`
        }), O ? `Génération en cours…` : l === `image` ? `Générer l’image` : `Générer la vidéo`]
      }), (0, C.jsx)(`p`, {
        className: `mt-3 text-xs text-white/35`,
        children: `Les générations utilisent les crédits d’intégration IA Base44. Limite : 5 créations par heure et par compte. Les vidéos de 4 secondes consomment moins de crédits que les durées supérieures.`
      })]
    }), (0, C.jsxs)(`div`, {
      className: `mt-6`,
      children: [(0, C.jsxs)(`div`, {
        className: `mb-3 flex items-center justify-between`,
        children: [(0, C.jsx)(`h2`, {
          className: `font-heading text-lg font-bold text-white`,
          children: `Mes créations`
        }), (0, C.jsxs)(`span`, {
          className: `text-xs text-white/40`,
          children: [N.length, ` résultat(s)`]
        })]
      }), j.isLoading ? (0, C.jsx)(`div`, {
        className: `grid place-items-center py-10`,
        children: (0, C.jsx)(d, {
          className: `h-5 w-5 animate-spin text-white/40`
        })
      }) : N.length === 0 ? (0, C.jsx)(`div`, {
        className: `rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-white/40`,
        children: `Tes images et vidéos apparaîtront ici.`
      }) : (0, C.jsx)(`div`, {
        className: `grid gap-4 sm:grid-cols-2`,
        children: N.map(e => (0, C.jsxs)(`article`, {
          className: `overflow-hidden rounded-2xl border border-white/10 bg-[#151515]`,
          children: [e.status === `ready` && e.result_url ? e.media_type === `image` ? (0, C.jsx)(`img`, {
            src: e.result_url,
            alt: e.prompt,
            className: `aspect-video w-full object-cover`,
            loading: `lazy`
          }) : (0, C.jsx)(`video`, {
            src: e.result_url,
            controls: true,
            playsInline: true,
            className: `aspect-video w-full bg-black object-contain`
          }) : (0, C.jsx)(`div`, {
            className: `grid aspect-video place-items-center bg-black/30 text-sm text-white/45`,
            children: e.status === `processing` ? `Génération en cours…` : `La génération a échoué`
          }), (0, C.jsxs)(`div`, {
            className: `p-3`,
            children: [(0, C.jsx)(`p`, {
              className: `line-clamp-3 text-sm text-white/75`,
              children: e.prompt
            }), (0, C.jsxs)(`div`, {
              className: `mt-3 flex items-center justify-between text-[11px] text-white/35`,
              children: [(0, C.jsxs)(`span`, {
                children: [e.media_type === `image` ? `Image` : `Vidéo · ${e.duration || 4}s`, ` · `, e.aspect_ratio || `16:9`]
              }), e.status === `ready` && e.result_url && (0, C.jsxs)(`a`, {
                href: e.result_url,
                target: `_blank`,
                rel: `noreferrer`,
                className: `inline-flex items-center gap-1 text-primary hover:underline`,
                children: [(0, C.jsx)(f, {
                  className: `h-3.5 w-3.5`
                }), ` Ouvrir`]
              })]
            })]
          })]
        }, e.id))
      })]
    })]
  });
}
export { w as component };