import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./useNavigate-a2QQZlaj.js";
import { t as i } from "./useQuery-CA6Tgy6l.js";
import { t as a } from "./useServerFn-nnrT7yGE.js";
import { P as o, a as s, et as c, i as l, n as u, nt as d, o as f, r as p, rt as m } from "./index-1Vwntnli.js";
import { t as h } from "./arrow-right-Cd4ASWoY.js";
import { t as g } from "./loader-circle-Cpagwrfj.js";
import { n as _, t as v } from "./DropZone-BdgkCwiz.js";
import { t as y } from "./input-D2N9OaT6.js";
import { t as b } from "./label-BZVjigPr.js";
import { t as x } from "./textarea-IdlF4PqI.js";
import { t as S } from "./switch-cCnBsJIY.js";
import { a as C, n as w } from "./file-utils-0_dYq5H5.js";
var T = n(e(), 1);
var E = t();
var D = [{
  value: `0`,
  label: `Never`
}, {
  value: `1`,
  label: `1 day`
}, {
  value: `7`,
  label: `7 days`
}, {
  value: `30`,
  label: `30 days`
}];
function O({
  onCreated: e
}) {
  let t = r();
  let n = a(o);
  let [O, k] = (0, T.useState)([]);
  let [A, j] = (0, T.useState)(``);
  let [M, N] = (0, T.useState)(``);
  let [P, F] = (0, T.useState)(false);
  let [I, L] = (0, T.useState)(``);
  let [R, z] = (0, T.useState)(`7`);
  let [B, V] = (0, T.useState)(`0`);
  let [H, U] = (0, T.useState)(false);
  let [W, G] = (0, T.useState)(``);
  let K = i({
    queryKey: [`PlatformConfig`, `limits`],
    queryFn: async () => (await c.entities.PlatformConfig.list({
      limit: 1
    }))?.items?.[0] ?? {}
  }).data?.max_file_size_mb || 102400;
  let q = O.reduce((e, t) => e + t.size, 0);
  return (0, E.jsxs)(`div`, {
    className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5`,
    children: [(0, E.jsxs)(`div`, {
      className: `flex flex-wrap items-center justify-between gap-2`,
      children: [(0, E.jsx)(`h2`, {
        className: `font-heading text-base font-semibold text-white`,
        children: `New transfer`
      }), (0, E.jsxs)(`span`, {
        className: `text-xs text-muted-foreground`,
        children: [`Up to `, K >= 1024 ? `${Math.round(K / 1024)} GB` : `${K} MB`, ` per file`]
      })]
    }), (0, E.jsx)(`div`, {
      className: `mt-4`,
      children: (0, E.jsx)(v, {
        onFiles: k,
        busy: H,
        compact: true
      })
    }), (0, E.jsxs)(`div`, {
      className: `mt-4 grid gap-3 sm:grid-cols-2`,
      children: [(0, E.jsxs)(`div`, {
        className: `min-w-0 sm:col-span-2`,
        children: [(0, E.jsx)(b, {
          htmlFor: `transfer-title`,
          className: `text-xs text-white/60`,
          children: `Title`
        }), (0, E.jsx)(y, {
          id: `transfer-title`,
          value: A,
          onChange: e => j(e.target.value),
          placeholder: `Project files for Alex`,
          className: `mt-1 h-11 border-white/10 bg-black/40 text-white placeholder:text-white/30`
        })]
      }), (0, E.jsxs)(`div`, {
        className: `min-w-0 sm:col-span-2`,
        children: [(0, E.jsx)(b, {
          htmlFor: `transfer-description`,
          className: `text-xs text-white/60`,
          children: `Description (optional)`
        }), (0, E.jsx)(x, {
          id: `transfer-description`,
          value: M,
          onChange: e => N(e.target.value),
          placeholder: `What's inside, who it's for, anything the receiver should know.`,
          className: `mt-1 min-h-[70px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
        })]
      }), (0, E.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, E.jsx)(b, {
          className: `text-xs text-white/60`,
          children: `Link expires`
        }), (0, E.jsxs)(u, {
          value: R,
          onValueChange: z,
          children: [(0, E.jsx)(s, {
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`,
            children: (0, E.jsx)(f, {})
          }), (0, E.jsx)(p, {
            className: `border-white/10 bg-[#151515] text-white`,
            children: D.map(e => (0, E.jsx)(l, {
              value: e.value,
              children: e.label
            }, e.value))
          })]
        })]
      }), (0, E.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, E.jsx)(b, {
          htmlFor: `transfer-limit`,
          className: `text-xs text-white/60`,
          children: `Download limit (0 = unlimited)`
        }), (0, E.jsx)(y, {
          id: `transfer-limit`,
          type: `number`,
          min: `0`,
          value: B,
          onChange: e => V(e.target.value),
          className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
        })]
      }), (0, E.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, E.jsx)(b, {
          htmlFor: `transfer-password`,
          className: `text-xs text-white/60`,
          children: `Password (optional)`
        }), (0, E.jsx)(y, {
          id: `transfer-password`,
          value: I,
          onChange: e => L(e.target.value),
          placeholder: `Leave empty for no password`,
          className: `mt-1 h-11 border-white/10 bg-black/40 text-white placeholder:text-white/30`
        })]
      }), (0, E.jsxs)(`div`, {
        className: `flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2`,
        children: [(0, E.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, E.jsx)(`p`, {
            className: `text-sm font-medium text-white`,
            children: `List publicly`
          }), (0, E.jsx)(`p`, {
            className: `text-[11px] text-white/45`,
            children: `Shows on the public transfers page`
          })]
        }), (0, E.jsx)(S, {
          checked: P,
          onCheckedChange: F
        })]
      })]
    }), (0, E.jsxs)(`div`, {
      className: `mt-4 flex flex-wrap items-center gap-3`,
      children: [(0, E.jsxs)(m, {
        onClick: async () => {
          if (!O.length) {
            d.error(`Add at least one file`);
            return;
          }
          let r = O.find(e => e.size > K * 1024 * 1024);
          if (r) {
            d.error(`${r.name} is over the per-file limit`);
          } else {
            U(true);
            try {
              let r = [];
              for (let e = 0; e < O.length; e += 1) {
                G(`Uploading ${e + 1} of ${O.length} — ${O[e].name}`);
                let {
                  file_uri: t
                } = await c.integrations.Core.UploadPrivateFile({
                  file: O[e]
                });
                r.push({
                  name: O[e].name,
                  size: O[e].size,
                  mime: O[e].type || ``,
                  file_uri: t,
                  category: w(O[e].type, O[e].name),
                  ext: C(O[e].name)
                });
              }
              G(`Creating the transfer link…`);
              let i = await n({
                data: {
                  title: A.trim() || O[0].name,
                  description: M,
                  visibility: P ? `public` : `private`,
                  password: I || null,
                  expires_at: R === `0` ? null : new Date(Date.now() + Number(R) * 86400000).toISOString(),
                  download_limit: Number(B) || 0,
                  files: r
                }
              });
              d.success(`Transfer created`);
              k([]);
              j(``);
              N(``);
              L(``);
              if (e) {
                e(i);
              } else {
                t({
                  to: `/t/$code`,
                  params: {
                    code: i.code
                  }
                });
              }
            } catch (e) {
              d.error(e?.message || `The transfer could not be created`);
            } finally {
              U(false);
              G(``);
            }
          }
        },
        disabled: H || !O.length,
        className: `h-11 flex-1 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40 sm:flex-none sm:px-6`,
        children: [H ? (0, E.jsx)(g, {
          className: `mr-2 h-4 w-4 animate-spin`
        }) : (0, E.jsx)(h, {
          className: `mr-2 h-4 w-4`
        }), H ? `Working…` : `Create transfer`]
      }), (0, E.jsx)(`span`, {
        className: `min-w-0 truncate text-xs text-muted-foreground`,
        children: W || (O.length ? `${O.length} file${O.length === 1 ? `` : `s`} · ${_(q)}` : ``)
      })]
    })]
  });
}
export { O as t };