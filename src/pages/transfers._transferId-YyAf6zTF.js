import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i } from "./useNavigate-a2QQZlaj.js";
import { t as a, y as o } from "./useQuery-CA6Tgy6l.js";
import { t as s } from "./useServerFn-nnrT7yGE.js";
import { F as c, et as l, nt as u, q as d, rt as f, t as p } from "./index-K8mVq2Lp.js";
import { t as m } from "./arrow-left-DExVDGJM.js";
import { t as h } from "./copy-CpxiOgOA.js";
import { t as g } from "./external-link-DIfdVDaA.js";
import { t as _ } from "./loader-circle-Cpagwrfj.js";
import { t as ee } from "./save-CFN66IcD.js";
import { t as v } from "./trash-2-DBFrvok8.js";
import { l as y, o as b, r as x } from "./file-utils-0_dYq5H5.js";
import { a as S, t as te } from "./FileItem-ChAUPzuz.js";
import { t as C } from "./ShareLinkDialog-DL3uLDZf.js";
import { t as w } from "./input-D2N9OaT6.js";
import { t as T } from "./label-BZVjigPr.js";
import { t as ne } from "./textarea-IdlF4PqI.js";
import { t as E } from "./switch-cCnBsJIY.js";
import { a as D, c as O, i as k, n as A, o as j, r as M, s as N, t as P } from "./alert-dialog-C7w-zftz.js";
var F = n(e());
var I = t();
function L() {
  let {
    transferId: e
  } = p.useParams();
  let t = i();
  let n = o();
  let L = s(d);
  let R = s(c);
  let [z, B] = (0, F.useState)(null);
  let [V, H] = (0, F.useState)(``);
  let [U, W] = (0, F.useState)(false);
  let [G, K] = (0, F.useState)(false);
  let [q, J] = (0, F.useState)(false);
  let Y = a({
    queryKey: [`Transfer`, `detail`, e],
    queryFn: () => l.entities.Transfer.get(e)
  });
  let X = a({
    queryKey: [`SharedFile`, `transfer`, e],
    queryFn: () => l.entities.SharedFile.filter({
      transfer_id: e
    }, {
      sort: `position`,
      limit: 200
    })
  });
  (0, F.useEffect)(() => {
    if (Y.data && !z) {
      B({
        title: Y.data.title || ``,
        description: Y.data.description || ``,
        visibility: Y.data.visibility || `private`,
        expires_at: Y.data.expires_at ? Y.data.expires_at.slice(0, 10) : ``,
        download_limit: String(Y.data.download_limit || 0)
      });
    }
  }, [Y.data, z]);
  let Z = Y.data?.code;
  let {
    download: re,
    busyId: ie
  } = S(Z);
  let ae = async () => {
    W(true);
    try {
      await L({
        data: {
          id: e,
          title: z.title.trim() || `Untitled transfer`,
          description: z.description,
          visibility: z.visibility,
          expires_at: z.expires_at ? new Date(`${z.expires_at}T23:59:59`).toISOString() : null,
          download_limit: Number(z.download_limit) || 0,
          ...(V ? {
            password: V
          } : {})
        }
      });
      H(``);
      u.success(`Transfer updated`);
      n.invalidateQueries({
        queryKey: [`Transfer`]
      });
    } catch (e) {
      u.error(e?.message || `The transfer could not be updated`);
    } finally {
      W(false);
    }
  };
  let oe = async () => {
    W(true);
    try {
      await L({
        data: {
          id: e,
          password: ``
        }
      });
      u.success(`Password removed`);
      n.invalidateQueries({
        queryKey: [`Transfer`]
      });
    } catch (e) {
      u.error(e?.message || `The password could not be removed`);
    } finally {
      W(false);
    }
  };
  let se = async () => {
    try {
      await R({
        data: {
          id: e
        }
      });
      u.success(`Transfer deleted`);
      n.invalidateQueries({
        queryKey: [`Transfer`]
      });
      t({
        to: `/transfers`
      });
    } catch (e) {
      u.error(e?.message || `The transfer could not be deleted`);
    }
  };
  if (Y.isLoading) {
    return (0, I.jsx)(`div`, {
      className: `mx-auto grid w-full max-w-3xl place-items-center py-20`,
      children: (0, I.jsx)(_, {
        className: `h-6 w-6 animate-spin text-white/40`
      })
    });
  }
  if (Y.isError || !Y.data) {
    return (0, I.jsxs)(`div`, {
      className: `mx-auto w-full max-w-3xl rounded-2xl border border-white/10 bg-[#151515] p-6 text-sm text-muted-foreground`,
      children: [`This transfer couldn't be loaded.`, ` `, (0, I.jsx)(`button`, {
        type: `button`,
        onClick: () => Y.refetch(),
        className: `text-primary underline`,
        children: `Try again`
      })]
    });
  }
  let Q = Y.data;
  let $ = X.data?.items ?? [];
  return (0, I.jsxs)(`div`, {
    className: `mx-auto w-full max-w-3xl`,
    children: [(0, I.jsxs)(r, {
      to: `/transfers`,
      className: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white`,
      children: [(0, I.jsx)(m, {
        className: `h-4 w-4`
      }), ` All transfers`]
    }), (0, I.jsxs)(`div`, {
      className: `mt-3 flex flex-wrap items-start justify-between gap-3`,
      children: [(0, I.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, I.jsx)(`h1`, {
          className: `truncate font-heading text-2xl font-extrabold tracking-tight text-white`,
          children: Q.title
        }), (0, I.jsxs)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: [Q.file_count || 0, ` file`, Q.file_count === 1 ? `` : `s`, ` · `, b(Q.total_size || 0), ` ·`, ` `, Q.download_count || 0, ` download`, Q.download_count === 1 ? `` : `s`]
        })]
      }), (0, I.jsxs)(`div`, {
        className: `flex flex-wrap gap-2`,
        children: [(0, I.jsxs)(f, {
          variant: `outline`,
          onClick: async () => {
            let e = await x(y(Z));
            u[e ? `success` : `error`](e ? `Link copied` : `Could not copy`);
          },
          className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: [(0, I.jsx)(h, {
            className: `mr-2 h-4 w-4`
          }), ` Copy link`]
        }), (0, I.jsx)(f, {
          asChild: true,
          variant: `outline`,
          className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: (0, I.jsxs)(r, {
            to: `/t/$code`,
            params: {
              code: Z
            },
            target: `_blank`,
            children: [(0, I.jsx)(g, {
              className: `mr-2 h-4 w-4`
            }), ` Open page`]
          })
        })]
      })]
    }), z && (0, I.jsxs)(`div`, {
      className: `mt-5 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5`,
      children: [(0, I.jsx)(`h2`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Link settings`
      }), (0, I.jsxs)(`div`, {
        className: `mt-3 grid gap-3 sm:grid-cols-2`,
        children: [(0, I.jsxs)(`div`, {
          className: `min-w-0 sm:col-span-2`,
          children: [(0, I.jsx)(T, {
            htmlFor: `m-title`,
            className: `text-xs text-white/60`,
            children: `Title`
          }), (0, I.jsx)(w, {
            id: `m-title`,
            value: z.title,
            onChange: e => B({
              ...z,
              title: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0 sm:col-span-2`,
          children: [(0, I.jsx)(T, {
            htmlFor: `m-desc`,
            className: `text-xs text-white/60`,
            children: `Description`
          }), (0, I.jsx)(ne, {
            id: `m-desc`,
            value: z.description,
            onChange: e => B({
              ...z,
              description: e.target.value
            }),
            className: `mt-1 min-h-[70px] border-white/10 bg-black/40 text-white`
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, I.jsx)(T, {
            htmlFor: `m-expiry`,
            className: `text-xs text-white/60`,
            children: `Expiry date`
          }), (0, I.jsx)(w, {
            id: `m-expiry`,
            type: `date`,
            value: z.expires_at,
            onChange: e => B({
              ...z,
              expires_at: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, I.jsx)(T, {
            htmlFor: `m-limit`,
            className: `text-xs text-white/60`,
            children: `Download limit (0 = unlimited)`
          }), (0, I.jsx)(w, {
            id: `m-limit`,
            type: `number`,
            min: `0`,
            value: z.download_limit,
            onChange: e => B({
              ...z,
              download_limit: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, I.jsx)(T, {
            htmlFor: `m-password`,
            className: `text-xs text-white/60`,
            children: Q.has_password ? `Replace password` : `Add a password`
          }), (0, I.jsx)(w, {
            id: `m-password`,
            value: V,
            onChange: e => H(e.target.value),
            placeholder: Q.has_password ? `Protected` : `No password`,
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white placeholder:text-white/30`
          })]
        }), (0, I.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2`,
          children: [(0, I.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, I.jsx)(`p`, {
              className: `text-sm font-medium text-white`,
              children: `Public listing`
            }), (0, I.jsx)(`p`, {
              className: `text-[11px] text-white/45`,
              children: `Appears on the browse page`
            })]
          }), (0, I.jsx)(E, {
            checked: z.visibility === `public`,
            onCheckedChange: e => B({
              ...z,
              visibility: e ? `public` : `private`
            })
          })]
        })]
      }), (0, I.jsxs)(`div`, {
        className: `mt-4 flex flex-wrap gap-2`,
        children: [(0, I.jsxs)(f, {
          onClick: ae,
          disabled: U,
          className: `h-10 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
          children: [U ? (0, I.jsx)(_, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, I.jsx)(ee, {
            className: `mr-2 h-4 w-4`
          }), `Save changes`]
        }), Q.has_password && (0, I.jsx)(f, {
          onClick: oe,
          disabled: U,
          variant: `outline`,
          className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: `Remove password`
        }), (0, I.jsx)(f, {
          onClick: () => J(true),
          variant: `outline`,
          className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: `Share & QR`
        }), (0, I.jsxs)(f, {
          onClick: () => K(true),
          variant: `outline`,
          className: `ml-auto h-10 rounded-xl border-red-500/30 bg-transparent text-red-300 hover:bg-red-500/10 hover:text-red-200`,
          children: [(0, I.jsx)(v, {
            className: `mr-2 h-4 w-4`
          }), ` Delete`]
        })]
      })]
    }), (0, I.jsxs)(`div`, {
      className: `mt-5`,
      children: [(0, I.jsx)(`h2`, {
        className: `mb-2 font-heading text-sm font-semibold text-white`,
        children: `Files`
      }), X.isLoading ? (0, I.jsx)(`div`, {
        className: `h-20 animate-pulse rounded-xl bg-white/[0.04]`
      }) : $.length === 0 ? (0, I.jsx)(`p`, {
        className: `rounded-xl border border-dashed border-white/10 p-5 text-center text-sm text-muted-foreground`,
        children: `No files in this transfer.`
      }) : (0, I.jsx)(`div`, {
        className: `grid gap-2`,
        children: $.map(e => (0, I.jsx)(te, {
          file: e,
          onDownload: re,
          busy: ie === e.id
        }, e.id))
      })]
    }), (0, I.jsx)(C, {
      open: q,
      onOpenChange: J,
      code: Z,
      title: Q.title
    }), (0, I.jsx)(P, {
      open: G,
      onOpenChange: K,
      children: (0, I.jsxs)(k, {
        className: `border-white/10 bg-[#151515] text-white`,
        children: [(0, I.jsxs)(N, {
          children: [(0, I.jsx)(O, {
            className: `font-heading`,
            children: `Delete this transfer?`
          }), (0, I.jsx)(D, {
            className: `text-muted-foreground`,
            children: `The link and every file in it are removed permanently.`
          })]
        }), (0, I.jsxs)(j, {
          children: [(0, I.jsx)(M, {
            className: `border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: `Cancel`
          }), (0, I.jsx)(A, {
            onClick: se,
            className: `bg-red-500 text-white hover:bg-red-600`,
            children: `Delete transfer`
          })]
        })]
      })
    })]
  });
}
export { L as component };