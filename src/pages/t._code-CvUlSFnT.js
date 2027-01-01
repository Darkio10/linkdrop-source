import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i, y as ee } from "./useQuery-CA6Tgy6l.js";
import { t as a } from "./useServerFn-nnrT7yGE.js";
import { A as o, H as s, Z as te, a as ne, et as c, i as l, n as u, nt as d, o as f, r as p, rt as m, z as h } from "./index-K8mVq2Lp.js";
import { t as g } from "./arrow-right-Cd4ASWoY.js";
import { t as re } from "./copy-CpxiOgOA.js";
import { t as ie } from "./download-XHs4cliy.js";
import { n as _, t as ae } from "./timer-BNYCdanS.js";
import { t as v } from "./loader-circle-Cpagwrfj.js";
import { t as oe } from "./lock-DswfRq4G.js";
import { t as se } from "./search-D1qpWUTZ.js";
import { n as ce, r as le, t as ue } from "./ShareLinkDialog-DL3uLDZf.js";
import { t as de } from "./star-BRi19DHW.js";
import { t as fe } from "./x-DsqPlQnW.js";
import { i as y, l as pe, o as b, r as x } from "./file-utils-0_dYq5H5.js";
import { a as S, t as C } from "./FileItem-ChAUPzuz.js";
import { t as w } from "./BrandMark-ETlNPiAl.js";
import { t as T } from "./input-D2N9OaT6.js";
import { n as E, t as D } from "./dialog-ps1kMREp.js";
var O = n(e());
var k = t();
var A = [{
  value: `default`,
  label: `Default order`
}, {
  value: `name`,
  label: `Name A–Z`
}, {
  value: `size`,
  label: `Largest first`
}];
function j() {
  let {
    code: e
  } = o.useParams();
  let {
    user: t,
    isAuthenticated: n,
    navigateToLogin: j
  } = te();
  let P = ee();
  let F = a(s);
  let I = a(h);
  let [L, R] = (0, O.useState)(``);
  let [z, me] = (0, O.useState)(``);
  let [B, he] = (0, O.useState)(``);
  let [V, ge] = (0, O.useState)(`default`);
  let [_e, H] = (0, O.useState)(false);
  let [U, W] = (0, O.useState)(null);
  let [ve, G] = (0, O.useState)(false);
  let K = i({
    queryKey: [`share`, e, z],
    queryFn: () => F({
      data: {
        code: e,
        password: z || null
      }
    })
  });
  let q = i({
    queryKey: [`Favorite`, `share`, e, t?.id],
    queryFn: () => c.entities.Favorite.filter({
      created_by_id: t?.id,
      transfer_code: e
    }, {
      limit: 1
    }),
    enabled: !!t?.id
  });
  let {
    download: J,
    downloadAll: ye,
    busyId: Y
  } = S(e, z);
  let X = K.data;
  let Z = X?.transfer;
  let Q = (X?.files ?? []).filter(e => e.name.toLowerCase().includes(B.trim().toLowerCase())).sort((e, t) => V === `name` ? e.name.localeCompare(t.name) : V === `size` ? (t.size || 0) - (e.size || 0) : 0);
  let $ = (q.data?.items ?? []).length > 0;
  let be = async () => {
    if (!n) {
      j();
    } else {
      try {
        if ($) {
          await c.entities.Favorite.delete(q.data.items[0].id);
          d.success(`Removed from favorites`);
        } else {
          await c.entities.Favorite.create({
            transfer_code: e,
            title: Z?.title || `Transfer`
          });
          d.success(`Saved to favorites`);
        }
        P.invalidateQueries({
          queryKey: [`Favorite`]
        });
      } catch (e) {
        d.error(e?.message || `Could not update favorites`);
      }
    }
  };
  let xe = async t => {
    if (t.storage === `external`) {
      d(`This file lives on the source platform — use download to open it.`);
    } else {
      G(true);
      try {
        let n = await I({
          data: {
            code: e,
            file_id: t.id,
            password: z || null
          }
        });
        if (n.status !== `ok`) {
          d.error(`A preview isn't available for this file.`);
          return;
        }
        W(n);
      } catch {
        d.error(`A preview isn't available for this file.`);
      } finally {
        G(false);
      }
    }
  };
  let Se = async t => {
    let n = await x(`${pe(e)}?file=${t.id}`);
    d[n ? `success` : `error`](n ? `File link copied` : `Could not copy the link`);
  };
  return (0, k.jsxs)(`div`, {
    className: `min-h-screen bg-[#080808]`,
    children: [(0, k.jsx)(`header`, {
      className: `border-b border-white/[0.06]`,
      children: (0, k.jsxs)(`div`, {
        className: `mx-auto flex h-16 w-full max-w-4xl items-center justify-between gap-3 px-4 sm:px-6`,
        children: [(0, k.jsxs)(r, {
          to: `/`,
          className: `flex min-w-0 items-center gap-2.5`,
          children: [(0, k.jsx)(w, {
            className: `h-8 w-8 shrink-0`
          }), (0, k.jsxs)(`span`, {
            className: `truncate font-heading text-[13px] font-extrabold tracking-tight text-white`,
            children: [`LINKDROP`, (0, k.jsx)(`span`, {
              className: `text-primary`,
              children: ` FILES`
            })]
          })]
        }), n ? (0, k.jsx)(m, {
          asChild: true,
          className: `h-9 rounded-xl bg-white/10 px-3 font-heading text-xs font-semibold text-white hover:bg-white/15`,
          children: (0, k.jsxs)(r, {
            to: `/dashboard`,
            children: [`Dashboard `, (0, k.jsx)(g, {
              className: `ml-1.5 h-3.5 w-3.5`
            })]
          })
        }) : (0, k.jsx)(m, {
          onClick: () => j(),
          className: `h-9 rounded-xl bg-white/10 px-3 font-heading text-xs font-semibold text-white hover:bg-white/15`,
          children: `Create your own`
        })]
      })
    }), (0, k.jsx)(`main`, {
      className: `mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12`,
      children: K.isLoading ? (0, k.jsx)(`div`, {
        className: `grid place-items-center py-24`,
        children: (0, k.jsx)(v, {
          className: `h-6 w-6 animate-spin text-white/40`
        })
      }) : K.isError ? (0, k.jsxs)(`div`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-6 text-center`,
        children: [(0, k.jsx)(`p`, {
          className: `text-sm text-white/70`,
          children: `This transfer couldn't be loaded.`
        }), (0, k.jsx)(m, {
          onClick: () => K.refetch(),
          variant: `outline`,
          className: `mt-3 h-9 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: `Try again`
        })]
      }) : X.status === `not_found` ? (0, k.jsx)(N, {
        title: `This link doesn't exist`,
        body: `The transfer was deleted, or the link is wrong.`
      }) : X.status === `expired` ? (0, k.jsx)(N, {
        title: `This transfer has expired`,
        body: `“${Z?.title}” is no longer available for download.`
      }) : X.status === `locked` || X.status === `wrong_password` ? (0, k.jsxs)(`div`, {
        className: `mx-auto max-w-sm rounded-3xl border border-white/10 bg-[#151515] p-6 text-center`,
        children: [(0, k.jsx)(`div`, {
          className: `mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary`,
          children: (0, k.jsx)(oe, {
            className: `h-5 w-5`
          })
        }), (0, k.jsx)(`h1`, {
          className: `mt-3 font-heading text-lg font-bold text-white`,
          children: Z?.title
        }), (0, k.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: X.status === `wrong_password` ? `That password is incorrect. Try again.` : `This transfer is protected. Enter its password to continue.`
        }), (0, k.jsxs)(`form`, {
          onSubmit: e => {
            e.preventDefault();
            me(L);
          },
          className: `mt-4 flex flex-col gap-2`,
          children: [(0, k.jsx)(T, {
            type: `password`,
            value: L,
            onChange: e => R(e.target.value),
            placeholder: `Password`,
            className: `h-11 border-white/10 bg-black/40 text-center text-white placeholder:text-white/30`
          }), (0, k.jsx)(m, {
            type: `submit`,
            className: `h-11 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
            children: `Unlock transfer`
          })]
        })]
      }) : (0, k.jsxs)(k.Fragment, {
        children: [(0, k.jsxs)(`div`, {
          className: `rounded-3xl border border-white/10 bg-[#151515] p-5 sm:p-6`,
          children: [(0, k.jsxs)(`div`, {
            className: `flex flex-wrap items-start justify-between gap-3`,
            children: [(0, k.jsxs)(`div`, {
              className: `min-w-0`,
              children: [(0, k.jsx)(`h1`, {
                className: `font-heading text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl`,
                children: Z.title
              }), Z.description && (0, k.jsx)(`p`, {
                className: `mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground`,
                children: Z.description
              }), (0, k.jsxs)(`p`, {
                className: `mt-2 text-xs text-white/40`,
                children: [`Shared by `, Z.owner_name || `a LinkDrop user`, Z.source_platform ? ` · imported from ${Z.source_platform}` : ``]
              })]
            }), (0, k.jsxs)(`div`, {
              className: `flex shrink-0 gap-1.5`,
              children: [(0, k.jsx)(`button`, {
                type: `button`,
                onClick: be,
                "aria-label": `Save to favorites`,
                className: `grid h-10 w-10 place-items-center rounded-xl border transition-colors ${$ ? `border-amber-400/40 bg-amber-400/15 text-amber-300` : `border-white/10 text-white/60 hover:text-white`}`,
                children: (0, k.jsx)(de, {
                  className: `h-4 w-4`,
                  fill: $ ? `currentColor` : `none`
                })
              }), (0, k.jsx)(`button`, {
                type: `button`,
                onClick: () => H(true),
                "aria-label": `Share this transfer`,
                className: `grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white/60 hover:text-white`,
                children: (0, k.jsx)(le, {
                  className: `h-4 w-4`
                })
              })]
            })]
          }), (0, k.jsxs)(`div`, {
            className: `mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4`,
            children: [(0, k.jsx)(M, {
              label: `Files`,
              value: Z.file_count
            }), (0, k.jsx)(M, {
              label: `Total size`,
              value: b(Z.total_size)
            }), (0, k.jsx)(M, {
              label: `Downloads`,
              value: Z.download_count
            }), (0, k.jsx)(M, {
              label: Z.download_limit > 0 ? `Remaining` : `Expiry`,
              value: Z.download_limit > 0 ? Math.max(0, Z.download_limit - Z.download_count) : y(Z.expires_at).replace(`Expires in `, ``)
            })]
          }), X.limit_reached && (0, k.jsx)(`p`, {
            className: `mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-200`,
            children: `The download limit for this transfer has been reached.`
          })]
        }), (0, k.jsxs)(`div`, {
          className: `mt-5 flex flex-col gap-2 sm:flex-row sm:items-center`,
          children: [(0, k.jsxs)(`div`, {
            className: `flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-3`,
            children: [(0, k.jsx)(se, {
              className: `h-4 w-4 shrink-0 text-white/35`
            }), (0, k.jsx)(T, {
              value: B,
              onChange: e => he(e.target.value),
              placeholder: `Search files in this transfer`,
              className: `h-11 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
            })]
          }), (0, k.jsxs)(u, {
            value: V,
            onValueChange: ge,
            children: [(0, k.jsx)(ne, {
              className: `h-11 w-full border-white/10 bg-[#151515] text-sm text-white sm:w-[160px]`,
              children: (0, k.jsx)(f, {})
            }), (0, k.jsx)(p, {
              className: `border-white/10 bg-[#151515] text-white`,
              children: A.map(e => (0, k.jsx)(l, {
                value: e.value,
                children: e.label
              }, e.value))
            })]
          }), (0, k.jsxs)(m, {
            onClick: () => ye(Q),
            disabled: !Q.length || Y === `all` || X.limit_reached,
            className: `h-11 shrink-0 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40`,
            children: [Y === `all` ? (0, k.jsx)(v, {
              className: `mr-2 h-4 w-4 animate-spin`
            }) : (0, k.jsx)(ie, {
              className: `mr-2 h-4 w-4`
            }), `Download all`]
          })]
        }), (0, k.jsx)(`div`, {
          className: `mt-3 grid gap-2`,
          children: Q.length === 0 ? (0, k.jsx)(`p`, {
            className: `rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-muted-foreground`,
            children: B ? `No file matches that search.` : `This transfer has no files.`
          }) : Q.map(e => (0, k.jsxs)(`div`, {
            className: `flex min-w-0 items-center gap-1`,
            children: [(0, k.jsx)(`div`, {
              className: `min-w-0 flex-1`,
              children: (0, k.jsx)(C, {
                file: e,
                onDownload: J,
                busy: Y === e.id
              })
            }), (0, k.jsx)(`button`, {
              type: `button`,
              onClick: () => xe(e),
              disabled: ve,
              "aria-label": `Preview ${e.name}`,
              className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-white`,
              children: (0, k.jsx)(_, {
                className: `h-4 w-4`
              })
            }), (0, k.jsx)(`button`, {
              type: `button`,
              onClick: () => Se(e),
              "aria-label": `Copy link to ${e.name}`,
              className: `grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-white`,
              children: (0, k.jsx)(re, {
                className: `h-4 w-4`
              })
            })]
          }, e.id))
        }), (0, k.jsxs)(`div`, {
          className: `mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-white/30`,
          children: [(0, k.jsxs)(`span`, {
            className: `inline-flex items-center gap-1`,
            children: [(0, k.jsx)(ae, {
              className: `h-3 w-3`
            }), ` `, y(Z.expires_at)]
          }), (0, k.jsxs)(`span`, {
            children: [Z.visibility === `public` ? `Public transfer` : `Unlisted transfer`, Z.has_password ? ` · password protected` : ``]
          }), (0, k.jsxs)(`span`, {
            className: `inline-flex items-center gap-1`,
            children: [(0, k.jsx)(_, {
              className: `h-3 w-3`
            }), ` `, Z.view_count || 0, ` views`]
          })]
        })]
      })
    }), (0, k.jsx)(`footer`, {
      className: `mt-10 border-t border-white/[0.06] py-6`,
      children: (0, k.jsxs)(`div`, {
        className: `mx-auto flex w-full max-w-4xl flex-col items-center gap-2 px-4 text-center text-xs text-white/35 sm:flex-row sm:justify-between sm:px-6`,
        children: [(0, k.jsx)(`p`, {
          children: `Downloads are served through signed links that expire in minutes.`
        }), (0, k.jsx)(r, {
          to: `/`,
          className: `hover:text-white`,
          children: `LinkDrop Files`
        })]
      })
    }), (0, k.jsx)(ue, {
      open: _e,
      onOpenChange: H,
      code: e,
      title: Z?.title
    }), (0, k.jsx)(D, {
      open: !!U,
      onOpenChange: e => !e && W(null),
      children: (0, k.jsxs)(E, {
        className: `max-w-2xl border-white/10 bg-[#151515] p-3 text-white`,
        children: [(0, k.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2 px-1`,
          children: [(0, k.jsx)(`p`, {
            className: `truncate text-sm font-medium`,
            children: U?.name
          }), (0, k.jsx)(`button`, {
            type: `button`,
            onClick: () => W(null),
            "aria-label": `Close preview`,
            className: `rounded-lg p-1 text-white/50 hover:text-white`,
            children: (0, k.jsx)(fe, {
              className: `h-4 w-4`
            })
          })]
        }), (0, k.jsx)(`div`, {
          className: `mt-2 grid max-h-[70vh] place-items-center overflow-auto rounded-xl bg-black/50 p-2`,
          children: U?.category === `image` ? (0, k.jsx)(ce, {
            src: U.url,
            alt: U.name,
            className: `max-h-[65vh] w-full`,
            fittingType: `fit`
          }) : U?.mime?.includes(`pdf`) ? (0, k.jsx)(`iframe`, {
            src: U.url,
            title: U.name,
            className: `h-[65vh] w-full rounded-lg bg-white`
          }) : (0, k.jsx)(`p`, {
            className: `p-6 text-center text-sm text-muted-foreground`,
            children: `No inline preview for this file type. Download it to open it.`
          })
        })]
      })
    })]
  });
}
function M({
  label: e,
  value: t
}) {
  return (0, k.jsxs)(`div`, {
    className: `min-w-0 rounded-xl border border-white/[0.07] bg-black/30 px-3 py-2`,
    children: [(0, k.jsx)(`p`, {
      className: `truncate font-heading text-sm font-bold text-white`,
      children: t
    }), (0, k.jsx)(`p`, {
      className: `truncate text-[10px] uppercase tracking-wider text-white/35`,
      children: e
    })]
  });
}
function N({
  title: e,
  body: t
}) {
  return (0, k.jsxs)(`div`, {
    className: `mx-auto max-w-sm rounded-3xl border border-white/10 bg-[#151515] p-6 text-center`,
    children: [(0, k.jsx)(`h1`, {
      className: `font-heading text-lg font-bold text-white`,
      children: e
    }), (0, k.jsx)(`p`, {
      className: `mt-1 text-sm text-muted-foreground`,
      children: t
    }), (0, k.jsx)(m, {
      asChild: true,
      className: `mt-4 h-10 rounded-xl bg-white text-[#080808] hover:bg-white/90`,
      children: (0, k.jsx)(r, {
        to: `/`,
        children: `Go to LinkDrop Files`
      })
    })]
  });
}
export { j as component };