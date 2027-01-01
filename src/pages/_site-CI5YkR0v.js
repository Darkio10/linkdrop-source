import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i } from "./useNavigate-a2QQZlaj.js";
import { t as a } from "./useQuery-CA6Tgy6l.js";
import { t as o } from "./useServerFn-nnrT7yGE.js";
import { P as s, V as c, Z as l, et as u, nt as d, rt as f } from "./index-K8mVq2Lp.js";
import { t as p } from "./arrow-right-Cd4ASWoY.js";
import { t as m } from "./createLucideIcon-Du4ldW8w.js";
import { r as h, t as g } from "./DropZone-BdgkCwiz.js";
import { t as _ } from "./link-2-CI3jRslE.js";
import { t as v } from "./loader-circle-Cpagwrfj.js";
import { t as y } from "./message-circle-BBqgXx8k.js";
import { t as b } from "./shield-check-DaPOyKvh.js";
import { t as x } from "./sparkles-8e7rDXD_.js";
import { t as S } from "./timer-BNYCdanS.js";
import { t as C } from "./zap-BTS-6LKZ.js";
import { a as w, n as T, o as E } from "./file-utils-0_dYq5H5.js";
import { t as D } from "./TransferCard-Bv54rKdF.js";
import { n as O, r as k, t as A } from "./PlatformBadge-ei52cXk3.js";
import { t as j } from "./input-D2N9OaT6.js";
var M = m(`ChartColumn`, [[`path`, {
  d: `M3 3v16a2 2 0 0 0 2 2h16`,
  key: `c24i48`
}], [`path`, {
  d: `M18 17V9`,
  key: `2bz60n`
}], [`path`, {
  d: `M13 17V5`,
  key: `1frdt8`
}], [`path`, {
  d: `M8 17v-3`,
  key: `17ska0`
}]]);
var N = m(`Import`, [[`path`, {
  d: `M12 3v12`,
  key: `1x0j5s`
}], [`path`, {
  d: `m8 11 4 4 4-4`,
  key: `1dohi6`
}], [`path`, {
  d: `M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4`,
  key: `1ywtjm`
}]]);
var P = m(`QrCode`, [[`rect`, {
  width: `5`,
  height: `5`,
  x: `3`,
  y: `3`,
  rx: `1`,
  key: `1tu5fj`
}], [`rect`, {
  width: `5`,
  height: `5`,
  x: `16`,
  y: `3`,
  rx: `1`,
  key: `1v8r4q`
}], [`rect`, {
  width: `5`,
  height: `5`,
  x: `3`,
  y: `16`,
  rx: `1`,
  key: `1x03jg`
}], [`path`, {
  d: `M21 16h-3a2 2 0 0 0-2 2v3`,
  key: `177gqh`
}], [`path`, {
  d: `M21 21v.01`,
  key: `ents32`
}], [`path`, {
  d: `M12 7v3a2 2 0 0 1-2 2H7`,
  key: `8crl2c`
}], [`path`, {
  d: `M3 12h.01`,
  key: `nlz23k`
}], [`path`, {
  d: `M12 3h.01`,
  key: `n36tog`
}], [`path`, {
  d: `M12 16v.01`,
  key: `133mhm`
}], [`path`, {
  d: `M16 12h1`,
  key: `1slzba`
}], [`path`, {
  d: `M21 12v.01`,
  key: `1lwtk9`
}], [`path`, {
  d: `M12 21v-1`,
  key: `1880an`
}]]);
var F = n(e());
var I = t();
var L = [{
  icon: h,
  title: `Big files, one link`,
  body: `Upload up to 100 GB per file, any file type. Files are stored privately and every download is served by LinkDrop itself.`
}, {
  icon: N,
  title: `Import from seven services`,
  body: `SwissTransfer, MediaFire, Pixeldrain, WeTransfer, TransferNow, Wormhole and BiteBlob. Real retrieval where the platform allows it, a saved link where it doesn't.`
}, {
  icon: b,
  title: `Password and expiry`,
  body: `Lock a transfer with a password, set an expiry date and cap how many times it can be downloaded.`
}, {
  icon: P,
  title: `QR code and share sheet`,
  body: `Every transfer has a QR code and a native share button, so a link can leave a phone in one tap.`
}, {
  icon: M,
  title: `Honest analytics`,
  body: `Views, downloads and per-file counts recorded from real requests, never simulated numbers.`
}, {
  icon: S,
  title: `Admin controls`,
  body: `Moderation, takedowns, storage totals and platform limits, all enforced when a transfer is created.`
}];
var R = [{
  n: `01`,
  title: `Add files`,
  body: `Upload from your phone or computer, or paste a link from another transfer service.`
}, {
  n: `02`,
  title: `Set the rules`,
  body: `Public or private, optional password, an expiry date, a download limit.`
}, {
  n: `03`,
  title: `Share the link`,
  body: `Copy it, show the QR code, or send it with the share sheet. No account needed to download.`
}];
function z() {
  let {
    isAuthenticated: e,
    navigateToLogin: t
  } = l();
  let n = i();
  let m = o(s);
  let h = o(c);
  let [M, N] = (0, F.useState)(`upload`);
  let [P, z] = (0, F.useState)(``);
  let [B, V] = (0, F.useState)([]);
  let [H, U] = (0, F.useState)(false);
  let [W, G] = (0, F.useState)(``);
  let K = k(P);
  let q = a({
    queryKey: [`Transfer`, `public`, `home`],
    queryFn: () => u.entities.Transfer.filter({
      visibility: `public`,
      status: `active`
    }, {
      sort: `-created_date`,
      limit: 6
    })
  });
  let J = a({
    queryKey: [`public`, `stats`],
    queryFn: () => h()
  });
  let Y = async () => {
    if (!e) {
      t();
    } else if (B.length) {
      U(true);
      try {
        let e = [];
        for (let t = 0; t < B.length; t += 1) {
          G(`Uploading ${t + 1} of ${B.length} — ${B[t].name}`);
          let {
            file_uri: n
          } = await u.integrations.Core.UploadPrivateFile({
            file: B[t]
          });
          e.push({
            name: B[t].name,
            size: B[t].size,
            mime: B[t].type || ``,
            file_uri: n,
            category: T(B[t].type, B[t].name),
            ext: w(B[t].name)
          });
        }
        G(`Creating the link…`);
        let t = await m({
          data: {
            title: B.length === 1 ? B[0].name : `${B[0].name} and ${B.length - 1} more`,
            visibility: `private`,
            expires_at: new Date(Date.now() + 604800000).toISOString(),
            download_limit: 0,
            files: e
          }
        });
        d.success(`Transfer created`);
        n({
          to: `/t/$code`,
          params: {
            code: t.code
          }
        });
      } catch (e) {
        d.error(e?.message || `The transfer could not be created`);
      } finally {
        U(false);
        G(``);
      }
    }
  };
  let X = [{
    label: `Transfers`,
    value: J.data?.transfers ?? 0
  }, {
    label: `Files stored`,
    value: J.data?.files ?? 0
  }, {
    label: `Downloads served`,
    value: J.data?.downloads ?? 0
  }, {
    label: `Bytes stored`,
    value: E(J.data?.total_size || 0)
  }];
  return (0, I.jsxs)(I.Fragment, {
    children: [(0, I.jsxs)(`section`, {
      className: `relative overflow-hidden border-b border-white/[0.06]`,
      children: [(0, I.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 linkdrop-glow`
      }), (0, I.jsx)(`div`, {
        className: `pointer-events-none absolute inset-0 linkdrop-grid opacity-60`
      }), (0, I.jsxs)(`div`, {
        className: `relative mx-auto grid w-full max-w-6xl gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-20`,
        children: [(0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, I.jsxs)(`span`, {
            className: `inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70`,
            children: [(0, I.jsx)(x, {
              className: `h-3.5 w-3.5 text-accent`
            }), `Up to 100 GB per file, free`]
          }), (0, I.jsxs)(`h1`, {
            className: `mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl`,
            children: [`Send files.`, (0, I.jsx)(`br`, {}), (0, I.jsx)(`span`, {
              className: `linkdrop-brand-text`,
              children: `Share one link.`
            })]
          }), (0, I.jsx)(`p`, {
            className: `mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base`,
            children: `Upload anything, or pull in a transfer you already sent through SwissTransfer, MediaFire, Pixeldrain, WeTransfer, TransferNow, Wormhole or BiteBlob. Then hand out a single link with a password, an expiry date and a download limit.`
          }), (0, I.jsxs)(`div`, {
            className: `mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/70`,
            children: [(0, I.jsxs)(`span`, {
              className: `inline-flex items-center gap-2`,
              children: [(0, I.jsx)(b, {
                className: `h-4 w-4 text-primary`
              }), ` Private storage`]
            }), (0, I.jsxs)(`span`, {
              className: `inline-flex items-center gap-2`,
              children: [(0, I.jsx)(S, {
                className: `h-4 w-4 text-accent`
              }), ` Auto-expiring links`]
            }), (0, I.jsxs)(`span`, {
              className: `inline-flex items-center gap-2`,
              children: [(0, I.jsx)(C, {
                className: `h-4 w-4 text-white/70`
              }), ` No account to download`]
            })]
          }), (0, I.jsx)(`div`, {
            className: `mt-7 flex flex-wrap gap-2`,
            children: Object.values(A).map(e => (0, I.jsxs)(`span`, {
              className: `rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1.5`,
              children: [(0, I.jsx)(O, {
                platform: e,
                size: `sm`,
                showName: false
              }), (0, I.jsx)(`span`, {
                className: `ml-1.5 align-middle text-[11px] font-medium text-white/60`,
                children: e.name
              })]
            }, e.id))
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0 rounded-3xl border border-white/10 bg-[#151515] p-3 shadow-2xl shadow-black/60 sm:p-4`,
          children: [(0, I.jsxs)(`div`, {
            className: `flex gap-1 rounded-xl bg-black/40 p-1`,
            children: [(0, I.jsx)(`button`, {
              type: `button`,
              onClick: () => N(`upload`),
              className: `flex-1 rounded-lg px-3 py-2 font-heading text-sm font-semibold transition-colors ${M === `upload` ? `bg-white text-[#080808]` : `text-white/60 hover:text-white`}`,
              children: `Upload files`
            }), (0, I.jsx)(`button`, {
              type: `button`,
              onClick: () => N(`import`),
              className: `flex-1 rounded-lg px-3 py-2 font-heading text-sm font-semibold transition-colors ${M === `import` ? `bg-white text-[#080808]` : `text-white/60 hover:text-white`}`,
              children: `Import from URL`
            })]
          }), M === `upload` ? (0, I.jsxs)(`div`, {
            className: `mt-3`,
            children: [(0, I.jsx)(g, {
              compact: true,
              busy: H,
              onFiles: V,
              ctaLabel: e ? `Browse files` : `Sign in to upload`,
              onCta: e ? undefined : () => t(),
              hint: `Any file type. Photos, video, archives, documents.`
            }), (0, I.jsxs)(f, {
              onClick: Y,
              disabled: H || !B.length,
              className: `mt-3 h-12 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40`,
              children: [H ? (0, I.jsx)(v, {
                className: `mr-2 h-4 w-4 animate-spin`
              }) : (0, I.jsx)(p, {
                className: `mr-2 h-4 w-4`
              }), W || `Create transfer`]
            }), (0, I.jsx)(`p`, {
              className: `mt-2 text-center text-[11px] text-white/35`,
              children: `Links expire in 7 days by default. Change that in the dashboard.`
            })]
          }) : (0, I.jsxs)(`div`, {
            className: `mt-3`,
            children: [(0, I.jsx)(`label`, {
              className: `text-xs font-medium uppercase tracking-widest text-white/40`,
              children: `External transfer link`
            }), (0, I.jsxs)(`div`, {
              className: `mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3`,
              children: [(0, I.jsx)(_, {
                className: `h-4 w-4 shrink-0 text-white/40`
              }), (0, I.jsx)(j, {
                value: P,
                onChange: e => z(e.target.value),
                placeholder: `https://pixeldrain.com/u/…`,
                className: `h-12 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
              })]
            }), (0, I.jsx)(`div`, {
              className: `mt-3 flex min-h-[44px] items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2`,
              children: K ? (0, I.jsxs)(I.Fragment, {
                children: [(0, I.jsx)(O, {
                  platform: K,
                  size: `sm`
                }), (0, I.jsx)(`span`, {
                  className: `ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300`,
                  children: `Detected`
                })]
              }) : (0, I.jsx)(`span`, {
                className: `text-xs text-white/40`,
                children: `Paste a link and the platform is detected automatically.`
              })
            }), (0, I.jsxs)(f, {
              onClick: () => n({
                to: `/import`,
                search: P ? {
                  url: P
                } : {}
              }),
              disabled: !K,
              className: `mt-3 h-12 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40`,
              children: [`Analyze link`, (0, I.jsx)(p, {
                className: `ml-2 h-4 w-4`
              })]
            })]
          })]
        })]
      })]
    }), (0, I.jsx)(`section`, {
      id: `transfers`,
      className: `border-b border-white/[0.06]`,
      children: (0, I.jsxs)(`div`, {
        className: `mx-auto w-full max-w-6xl px-4 py-14 sm:px-6`,
        children: [(0, I.jsxs)(`div`, {
          className: `flex flex-wrap items-end justify-between gap-3`,
          children: [(0, I.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, I.jsx)(`h2`, {
              className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
              children: `Recent public transfers`
            }), (0, I.jsx)(`p`, {
              className: `mt-1 text-sm text-muted-foreground`,
              children: `Links their owners chose to list publicly.`
            })]
          }), (0, I.jsx)(r, {
            to: `/browse`,
            className: `text-sm font-medium text-primary hover:underline`,
            children: `Browse all`
          })]
        }), (0, I.jsx)(`div`, {
          className: `mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3`,
          children: q.isLoading ? [0, 1, 2].map(e => (0, I.jsx)(`div`, {
            className: `h-28 animate-pulse rounded-2xl bg-white/[0.04]`
          }, e)) : q.isError ? (0, I.jsxs)(`p`, {
            className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300 sm:col-span-2 lg:col-span-3`,
            children: [`Public transfers couldn't be loaded.`, ` `, (0, I.jsx)(`button`, {
              type: `button`,
              onClick: () => q.refetch(),
              className: `underline`,
              children: `Try again`
            })]
          }) : (q.data?.items ?? []).length === 0 ? (0, I.jsx)(`div`, {
            className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center sm:col-span-2 lg:col-span-3`,
            children: (0, I.jsx)(`p`, {
              className: `text-sm text-muted-foreground`,
              children: `No public transfers yet. Mark a transfer as public and it stands here with its title, size and download count.`
            })
          }) : (q.data?.items ?? []).map(e => (0, I.jsx)(D, {
            transfer: e,
            showOwner: true
          }, e.id))
        })]
      })
    }), (0, I.jsx)(`section`, {
      id: `features`,
      className: `border-b border-white/[0.06]`,
      children: (0, I.jsxs)(`div`, {
        className: `mx-auto w-full max-w-6xl px-4 py-14 sm:px-6`,
        children: [(0, I.jsx)(`h2`, {
          className: `max-w-2xl font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
          children: `Built for files that are too big for an inbox`
        }), (0, I.jsx)(`div`, {
          className: `mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3`,
          children: L.map(e => (0, I.jsxs)(`div`, {
            className: `min-w-0 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
            children: [(0, I.jsx)(`div`, {
              className: `grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-primary`,
              children: (0, I.jsx)(e.icon, {
                className: `h-5 w-5`
              })
            }), (0, I.jsx)(`p`, {
              className: `mt-3 font-heading text-sm font-semibold text-white`,
              children: e.title
            }), (0, I.jsx)(`p`, {
              className: `mt-1 text-[13px] leading-relaxed text-muted-foreground`,
              children: e.body
            })]
          }, e.title))
        })]
      })
    }), (0, I.jsx)(`section`, {
      className: `border-b border-white/[0.06]`,
      children: (0, I.jsxs)(`div`, {
        className: `mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center`,
        children: [(0, I.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, I.jsx)(`h2`, {
            className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
            children: `Three steps, one link`
          }), (0, I.jsx)(`div`, {
            className: `mt-5 grid gap-3`,
            children: R.map(e => (0, I.jsxs)(`div`, {
              className: `flex min-w-0 gap-3 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
              children: [(0, I.jsx)(`span`, {
                className: `font-mono text-xs font-bold text-primary`,
                children: e.n
              }), (0, I.jsxs)(`div`, {
                className: `min-w-0`,
                children: [(0, I.jsx)(`p`, {
                  className: `font-heading text-sm font-semibold text-white`,
                  children: e.title
                }), (0, I.jsx)(`p`, {
                  className: `mt-0.5 text-[13px] leading-relaxed text-muted-foreground`,
                  children: e.body
                })]
              })]
            }, e.n))
          })]
        }), (0, I.jsxs)(`div`, {
          className: `min-w-0 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#1a1024] to-[#151515] p-5 sm:p-6`,
          children: [(0, I.jsx)(`p`, {
            className: `font-heading text-xs font-semibold uppercase tracking-widest text-white/40`,
            children: `Platform statistics`
          }), (0, I.jsx)(`div`, {
            className: `mt-4 grid grid-cols-2 gap-3`,
            children: X.map(e => (0, I.jsxs)(`div`, {
              className: `min-w-0 rounded-2xl border border-white/[0.07] bg-black/30 p-3`,
              children: [(0, I.jsx)(`p`, {
                className: `truncate font-heading text-2xl font-extrabold text-white`,
                children: J.isLoading ? `—` : e.value
              }), (0, I.jsx)(`p`, {
                className: `truncate text-[11px] uppercase tracking-wider text-white/35`,
                children: e.label
              })]
            }, e.label))
          }), (0, I.jsx)(`p`, {
            className: `mt-3 text-[11px] leading-relaxed text-white/35`,
            children: `Counted from real records on this platform. Nothing here is simulated.`
          })]
        })]
      })
    }), (0, I.jsx)(`section`, {
      children: (0, I.jsx)(`div`, {
        className: `mx-auto w-full max-w-6xl px-4 py-14 sm:px-6`,
        children: (0, I.jsxs)(`div`, {
          className: `rounded-3xl border border-white/10 bg-gradient-to-r from-primary/20 via-[#151515] to-accent/15 p-6 sm:p-10`,
          children: [(0, I.jsx)(`h2`, {
            className: `max-w-lg font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
            children: `Your next transfer is one link away`
          }), (0, I.jsx)(`p`, {
            className: `mt-2 max-w-md text-sm text-muted-foreground`,
            children: `Create an account to upload, import, track downloads and manage every link you hand out.`
          }), (0, I.jsxs)(`div`, {
            className: `mt-5 flex flex-wrap gap-2`,
            children: [(0, I.jsxs)(f, {
              onClick: () => e ? n({
                to: `/dashboard`
              }) : t(),
              className: `h-11 rounded-xl bg-white px-5 font-heading text-sm font-semibold text-[#080808] hover:bg-white/90`,
              children: [e ? `Open dashboard` : `Create a free account`, (0, I.jsx)(p, {
                className: `ml-2 h-4 w-4`
              })]
            }), (0, I.jsx)(f, {
              asChild: true,
              variant: `outline`,
              className: `h-11 rounded-xl border-white/20 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white`,
              children: (0, I.jsx)(r, {
                to: `/import`,
                children: `Import a transfer`
              })
            }), (0, I.jsx)(f, {
              asChild: true,
              variant: `outline`,
              className: `h-11 rounded-xl border-white/20 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white`,
              children: (0, I.jsxs)(r, {
                to: `/studio`,
                children: [(0, I.jsx)(x, {
                  className: `mr-2 h-4 w-4`
                }), ` AI Studio`]
              })
            }), (0, I.jsx)(f, {
              asChild: true,
              variant: `outline`,
              className: `h-11 rounded-xl border-white/20 bg-transparent px-5 text-sm font-semibold text-white hover:bg-white/10 hover:text-white`,
              children: (0, I.jsxs)(r, {
                to: `/chat`,
                children: [(0, I.jsx)(y, {
                  className: `mr-2 h-4 w-4`
                }), ` Public chat`]
              })
            })]
          })]
        })
      })
    })]
  });
}
export { z as component };