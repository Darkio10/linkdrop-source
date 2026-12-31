import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./useNavigate-a2QQZlaj.js";
import { t as i } from "./useServerFn-nnrT7yGE.js";
import { J as a, M as o, U as s, Z as ee, a as c, i as l, n as u, nt as d, o as f, r as p, rt as m } from "./index-1Vwntnli.js";
import { t as h } from "./createLucideIcon-Du4ldW8w.js";
import { t as g } from "./arrow-right-Cd4ASWoY.js";
import { t as _ } from "./circle-check-DC_3gdJt.js";
import { t as v } from "./link-2-CI3jRslE.js";
import { t as y } from "./loader-circle-Cpagwrfj.js";
import { t as b } from "./save-CFN66IcD.js";
import { o as x } from "./file-utils-0_dYq5H5.js";
import { n as S } from "./PlatformBadge-ei52cXk3.js";
import { t as C } from "./input-D2N9OaT6.js";
import { t as w } from "./label-BZVjigPr.js";
import { t as T } from "./switch-cCnBsJIY.js";
var E = h(`CircleAlert`, [[`circle`, {
  cx: `12`,
  cy: `12`,
  r: `10`,
  key: `1mglay`
}], [`line`, {
  x1: `12`,
  x2: `12`,
  y1: `8`,
  y2: `12`,
  key: `1pkeuh`
}], [`line`, {
  x1: `12`,
  x2: `12.01`,
  y1: `16`,
  y2: `16`,
  key: `4dfq90`
}]]);
var D = h(`CloudDownload`, [[`path`, {
  d: `M12 13v8l-4-4`,
  key: `1f5nwf`
}], [`path`, {
  d: `m12 21 4-4`,
  key: `1lfcce`
}], [`path`, {
  d: `M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284`,
  key: `ui1hmy`
}]]);
var O = n(e());
var k = t();
var A = [`SwissTransfer`, `MediaFire`, `Pixeldrain`, `WeTransfer`, `TransferNow`, `Wormhole`, `BiteBlob`];
function j() {
  let {
    url: e
  } = a.useSearch();
  let t = r();
  let {
    isAuthenticated: n,
    navigateToLogin: h
  } = ee();
  let j = i(o);
  let M = i(s);
  let [N, P] = (0, O.useState)(e || ``);
  let [F, I] = (0, O.useState)(null);
  let [L, R] = (0, O.useState)(false);
  let [z, B] = (0, O.useState)(false);
  let [V, H] = (0, O.useState)(null);
  let [U, W] = (0, O.useState)(``);
  let [G, K] = (0, O.useState)(false);
  let [q, J] = (0, O.useState)(``);
  let [Y, X] = (0, O.useState)(`7`);
  let Z = async e => {
    let t = (e || N).trim();
    if (!t) {
      d.error(`Paste a transfer link first`);
    } else {
      R(true);
      I(null);
      H(null);
      try {
        let e = await j({
          data: {
            url: t
          }
        });
        I(e);
        if (e?.name) {
          W(t => t || e.name);
        }
      } catch (e) {
        I({
          ok: false,
          message: e?.message || `The link could not be analyzed.`
        });
      } finally {
        R(false);
      }
    }
  };
  (0, O.useEffect)(() => {
    if (e) {
      Z(e);
    }
  }, []);
  let Q = async e => {
    if (!n) {
      h();
    } else {
      B(true);
      try {
        let n = await M({
          data: {
            url: N.trim(),
            title: U.trim() || undefined,
            visibility: G ? `public` : `private`,
            password: q || null,
            expires_at: Y === `0` ? null : new Date(Date.now() + Number(Y) * 86400000).toISOString(),
            save_as_link: !!e
          }
        });
        H(n);
        if (n.status === `imported`) {
          d.success(`File imported and stored`);
          t({
            to: `/t/$code`,
            params: {
              code: n.code
            }
          });
        } else if (n.status === `saved`) {
          d.success(`Link saved to your dashboard`);
          t({
            to: `/t/$code`,
            params: {
              code: n.code
            }
          });
        } else {
          d.error(n.message || `The import did not complete`);
        }
      } catch (e) {
        H({
          status: `failed`,
          message: e?.message || `The import did not complete.`
        });
        d.error(e?.message || `The import did not complete`);
      } finally {
        B(false);
      }
    }
  };
  let $ = F?.platform;
  return (0, k.jsxs)(`div`, {
    className: `mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14`,
    children: [(0, k.jsxs)(`span`, {
      className: `inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60`,
      children: [(0, k.jsx)(v, {
        className: `h-3.5 w-3.5 text-accent`
      }), ` Import from another transfer service`]
    }), (0, k.jsx)(`h1`, {
      className: `mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl`,
      children: `Bring an existing transfer in`
    }), (0, k.jsx)(`p`, {
      className: `mt-2 max-w-xl text-sm text-muted-foreground`,
      children: `Paste the link. LinkDrop detects the platform, reads what it can about the file, and either stores a real copy or saves the link when the platform doesn't allow server-side retrieval.`
    }), (0, k.jsxs)(`div`, {
      className: `mt-6 rounded-3xl border border-white/10 bg-[#151515] p-4 sm:p-5`,
      children: [(0, k.jsx)(w, {
        htmlFor: `import-url`,
        className: `text-xs uppercase tracking-widest text-white/40`,
        children: `External transfer link`
      }), (0, k.jsxs)(`div`, {
        className: `mt-2 flex flex-col gap-2 sm:flex-row`,
        children: [(0, k.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3`,
          children: [(0, k.jsx)(v, {
            className: `h-4 w-4 shrink-0 text-white/35`
          }), (0, k.jsx)(C, {
            id: `import-url`,
            value: N,
            onChange: e => {
              P(e.target.value);
              I(null);
              H(null);
            },
            onKeyDown: e => e.key === `Enter` && Z(),
            placeholder: `https://pixeldrain.com/u/…`,
            className: `h-12 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
          })]
        }), (0, k.jsxs)(m, {
          onClick: () => Z(),
          disabled: L,
          className: `h-12 shrink-0 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
          children: [L ? (0, k.jsx)(y, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, k.jsx)(g, {
            className: `mr-2 h-4 w-4`
          }), `Analyze`]
        })]
      }), (0, k.jsxs)(`p`, {
        className: `mt-2 text-[11px] text-white/35`,
        children: [`Supported: `, A.join(` · `)]
      }), L && (0, k.jsxs)(`div`, {
        className: `mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 px-3 py-3 text-sm text-white/60`,
        children: [(0, k.jsx)(y, {
          className: `h-4 w-4 animate-spin`
        }), ` Contacting the platform and reading the link…`]
      }), F && !L && (0, k.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-white/10 bg-black/30 p-4`,
        children: [(0, k.jsxs)(`div`, {
          className: `flex flex-wrap items-center gap-2`,
          children: [$ ? (0, k.jsx)(S, {
            platform: $,
            size: `sm`
          }) : (0, k.jsx)(`span`, {
            className: `text-sm font-medium text-white`,
            children: `Unknown service`
          }), F.ok ? (0, k.jsx)(`span`, {
            className: `rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300`,
            children: `Link read`
          }) : (0, k.jsx)(`span`, {
            className: `rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-300`,
            children: `Couldn't read`
          }), F.can_import && (0, k.jsx)(`span`, {
            className: `rounded-full bg-primary/20 px-2 py-0.5 text-[11px] font-medium text-violet-200`,
            children: `Direct download available`
          })]
        }), (0, k.jsxs)(`dl`, {
          className: `mt-3 grid grid-cols-2 gap-2 text-sm`,
          children: [(0, k.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, k.jsx)(`dt`, {
              className: `text-[11px] uppercase tracking-wider text-white/35`,
              children: `File`
            }), (0, k.jsx)(`dd`, {
              className: `truncate text-white`,
              children: F.name || `Not published by the service`
            })]
          }), (0, k.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, k.jsx)(`dt`, {
              className: `text-[11px] uppercase tracking-wider text-white/35`,
              children: `Size`
            }), (0, k.jsx)(`dd`, {
              className: `text-white`,
              children: F.size ? x(F.size) : `Not available`
            })]
          })]
        }), (0, k.jsxs)(`p`, {
          className: `mt-3 flex gap-2 text-xs leading-relaxed text-white/60`,
          children: [(0, k.jsx)(E, {
            className: `mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300`
          }), F.message]
        }), F.ok && (0, k.jsxs)(`div`, {
          className: `mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2`,
          children: [(0, k.jsxs)(`div`, {
            className: `min-w-0 sm:col-span-2`,
            children: [(0, k.jsx)(w, {
              htmlFor: `import-title`,
              className: `text-xs text-white/60`,
              children: `Title for your transfer`
            }), (0, k.jsx)(C, {
              id: `import-title`,
              value: U,
              onChange: e => W(e.target.value),
              className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
            })]
          }), (0, k.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, k.jsx)(w, {
              className: `text-xs text-white/60`,
              children: `Link expires`
            }), (0, k.jsxs)(u, {
              value: Y,
              onValueChange: X,
              children: [(0, k.jsx)(c, {
                className: `mt-1 h-11 border-white/10 bg-black/40 text-white`,
                children: (0, k.jsx)(f, {})
              }), (0, k.jsxs)(p, {
                className: `border-white/10 bg-[#151515] text-white`,
                children: [(0, k.jsx)(l, {
                  value: `0`,
                  children: `Never`
                }), (0, k.jsx)(l, {
                  value: `1`,
                  children: `1 day`
                }), (0, k.jsx)(l, {
                  value: `7`,
                  children: `7 days`
                }), (0, k.jsx)(l, {
                  value: `30`,
                  children: `30 days`
                })]
              })]
            })]
          }), (0, k.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, k.jsx)(w, {
              htmlFor: `import-password`,
              className: `text-xs text-white/60`,
              children: `Password (optional)`
            }), (0, k.jsx)(C, {
              id: `import-password`,
              value: q,
              onChange: e => J(e.target.value),
              placeholder: `No password`,
              className: `mt-1 h-11 border-white/10 bg-black/40 text-white placeholder:text-white/30`
            })]
          }), (0, k.jsxs)(`div`, {
            className: `flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2 sm:col-span-2`,
            children: [(0, k.jsxs)(`div`, {
              className: `min-w-0`,
              children: [(0, k.jsx)(`p`, {
                className: `text-sm font-medium text-white`,
                children: `List publicly`
              }), (0, k.jsx)(`p`, {
                className: `text-[11px] text-white/45`,
                children: `Shows on the public transfers page`
              })]
            }), (0, k.jsx)(T, {
              checked: G,
              onCheckedChange: K
            })]
          })]
        }), (0, k.jsxs)(`div`, {
          className: `mt-4 flex flex-col gap-2 sm:flex-row`,
          children: [F.can_import ? (0, k.jsxs)(m, {
            onClick: () => Q(false),
            disabled: z,
            className: `h-11 flex-1 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
            children: [z ? (0, k.jsx)(y, {
              className: `mr-2 h-4 w-4 animate-spin`
            }) : (0, k.jsx)(D, {
              className: `mr-2 h-4 w-4`
            }), z ? `Downloading and storing…` : n ? `Import file` : `Sign in to import`]
          }) : null, (0, k.jsxs)(m, {
            onClick: () => Q(true),
            disabled: z,
            variant: `outline`,
            className: `h-11 flex-1 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: [z ? (0, k.jsx)(y, {
              className: `mr-2 h-4 w-4 animate-spin`
            }) : (0, k.jsx)(b, {
              className: `mr-2 h-4 w-4`
            }), n ? `Save as external link` : `Sign in to save`]
          })]
        }), (0, k.jsx)(`p`, {
          className: `mt-2 text-[11px] text-white/35`,
          children: `LinkDrop never claims an import succeeded unless the file was actually retrieved and stored. Passwords, permissions and platform limits are respected.`
        })]
      }), V && V.status === `failed` && (0, k.jsxs)(`div`, {
        className: `mt-3 flex gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-3 text-sm text-red-200`,
        children: [(0, k.jsx)(E, {
          className: `mt-0.5 h-4 w-4 shrink-0`
        }), V.message]
      }), V && (V.status === `imported` || V.status === `saved`) && (0, k.jsxs)(`div`, {
        className: `mt-3 flex gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-3 text-sm text-emerald-200`,
        children: [(0, k.jsx)(_, {
          className: `mt-0.5 h-4 w-4 shrink-0`
        }), V.status === `imported` ? `File imported and stored.` : `Link saved to your dashboard.`]
      })]
    })]
  });
}
export { j as component };