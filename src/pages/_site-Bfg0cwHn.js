import { Z as e, ot as t, rt as n } from "./index-1Vwntnli.js";
import { t as r } from "./link-Dh-RcC56.js";
import { i, n as a, r as o, t as s } from "./log-out-CeMRq9QZ.js";
import { i as c, r as l, s as u } from "./dist-fQ_55YE0.js";
import { t as d } from "./createLucideIcon-Du4ldW8w.js";
import { t as f } from "./link-2-CI3jRslE.js";
import { t as p } from "./message-circle-BBqgXx8k.js";
import { t as m } from "./sparkles-8e7rDXD_.js";
import { t as h } from "./zap-BTS-6LKZ.js";
import { t as g } from "./x-DsqPlQnW.js";
import { t as _ } from "./BrandMark-ETlNPiAl.js";
var v = d(`Compass`, [[`path`, {
  d: `m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z`,
  key: `9ktpf1`
}], [`circle`, {
  cx: `12`,
  cy: `12`,
  r: `10`,
  key: `1mglay`
}]]);
var y = d(`Menu`, [[`line`, {
  x1: `4`,
  x2: `20`,
  y1: `12`,
  y2: `12`,
  key: `1e0a9i`
}], [`line`, {
  x1: `4`,
  x2: `20`,
  y1: `6`,
  y2: `6`,
  key: `1owob3`
}], [`line`, {
  x1: `4`,
  x2: `20`,
  y1: `18`,
  y2: `18`,
  key: `yk5zj1`
}]]);
var b = u(c(), 1);
var x = l();
var S = [{
  label: `Home`,
  to: `/`,
  icon: o
}, {
  label: `Browse`,
  to: `/browse`,
  icon: v
}, {
  label: `Import`,
  to: `/import`,
  icon: f
}, {
  label: `Public chat`,
  to: `/chat`,
  icon: p
}, {
  label: `AI Studio`,
  to: `/studio`,
  icon: m
}, {
  label: `Features`,
  to: `/#features`,
  icon: h
}];
function C({
  children: t
}) {
  let {
    isAuthenticated: o,
    isLoadingAuth: c,
    navigateToLogin: l,
    logout: u
  } = e();
  let [d, f] = (0, b.useState)(false);
  let p = i({
    select: e => e.location.pathname
  });
  (0, b.useEffect)(() => f(false), [p]);
  let m = e => e === `/` ? p === `/` : !e.startsWith(`/#`) && p.startsWith(e);
  let h = e => S.map(t => t.to.startsWith(`/#`) ? (0, x.jsxs)(`a`, {
    href: t.to,
    onClick: e,
    className: `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-white`,
    children: [(0, x.jsx)(t.icon, {
      className: `h-4 w-4`
    }), t.label]
  }, t.label) : (0, x.jsxs)(r, {
    to: t.to,
    onClick: e,
    className: `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${m(t.to) ? `bg-white/10 text-white` : `text-muted-foreground hover:bg-white/[0.05] hover:text-white`}`,
    children: [(0, x.jsx)(t.icon, {
      className: `h-4 w-4`
    }), t.label]
  }, t.label));
  let v = (0, x.jsx)(`div`, {
    className: `grid gap-2`,
    children: c ? (0, x.jsx)(`div`, {
      className: `h-10 animate-pulse rounded-xl bg-white/10`
    }) : o ? (0, x.jsxs)(x.Fragment, {
      children: [(0, x.jsx)(n, {
        asChild: true,
        variant: `outline`,
        className: `h-10 w-full rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
        children: (0, x.jsxs)(r, {
          to: `/dashboard`,
          children: [(0, x.jsx)(a, {
            className: `mr-2 h-4 w-4`
          }), ` Dashboard`]
        })
      }), (0, x.jsxs)(`button`, {
        type: `button`,
        onClick: () => u(),
        className: `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:text-white`,
        children: [(0, x.jsx)(s, {
          className: `h-4 w-4`
        }), ` Sign out`]
      })]
    }) : (0, x.jsxs)(x.Fragment, {
      children: [(0, x.jsx)(n, {
        onClick: () => l(),
        className: `h-10 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
        children: `Get started`
      }), (0, x.jsx)(n, {
        variant: `ghost`,
        onClick: () => l(),
        className: `h-10 w-full rounded-xl text-sm text-muted-foreground hover:bg-white/10 hover:text-white`,
        children: `Sign in`
      })]
    })
  });
  return (0, x.jsxs)(`div`, {
    className: `min-h-screen bg-[#080808]`,
    children: [(0, x.jsxs)(`aside`, {
      className: `fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-white/[0.06] bg-[#0b0b0b] px-3 py-5 md:flex`,
      children: [(0, x.jsxs)(r, {
        to: `/`,
        className: `flex items-center gap-2.5 px-2`,
        children: [(0, x.jsx)(_, {
          className: `h-8 w-8 shrink-0`
        }), (0, x.jsxs)(`span`, {
          className: `truncate font-heading text-[13px] font-extrabold tracking-tight text-white`,
          children: [`LINKDROP`, (0, x.jsx)(`span`, {
            className: `text-primary`,
            children: ` FILES`
          })]
        })]
      }), (0, x.jsx)(`nav`, {
        className: `mt-7 flex flex-1 flex-col gap-1 overflow-y-auto`,
        children: h()
      }), (0, x.jsx)(`div`, {
        className: `mt-4 border-t border-white/[0.06] pt-4`,
        children: v
      })]
    }), (0, x.jsxs)(`div`, {
      className: `md:pl-60`,
      children: [(0, x.jsxs)(`header`, {
        className: `sticky top-0 z-30 border-b border-white/[0.06] bg-[#080808]/85 backdrop-blur-xl md:hidden`,
        children: [(0, x.jsxs)(`div`, {
          className: `flex h-16 items-center justify-between gap-4 px-4`,
          children: [(0, x.jsxs)(r, {
            to: `/`,
            className: `flex min-w-0 items-center gap-2.5`,
            children: [(0, x.jsx)(_, {
              className: `h-8 w-8 shrink-0`
            }), (0, x.jsxs)(`span`, {
              className: `truncate font-heading text-[15px] font-extrabold tracking-tight text-white`,
              children: [`LINKDROP`, (0, x.jsx)(`span`, {
                className: `text-primary`,
                children: ` FILES`
              })]
            })]
          }), (0, x.jsx)(`button`, {
            type: `button`,
            onClick: () => f(e => !e),
            "aria-label": `Menu`,
            className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 text-white`,
            children: d ? (0, x.jsx)(g, {
              className: `h-5 w-5`
            }) : (0, x.jsx)(y, {
              className: `h-5 w-5`
            })
          })]
        }), d && (0, x.jsxs)(`div`, {
          className: `border-t border-white/[0.06] bg-[#0d0d0d] px-3 pb-5 pt-3`,
          children: [(0, x.jsx)(`nav`, {
            className: `flex flex-col gap-1`,
            children: h(() => f(false))
          }), (0, x.jsx)(`div`, {
            className: `mt-3`,
            children: v
          })]
        })]
      }), (0, x.jsx)(`main`, {
        className: `min-w-0`,
        children: t
      }), (0, x.jsxs)(`footer`, {
        className: `mt-20 border-t border-white/[0.06] bg-[#0b0b0b]`,
        children: [(0, x.jsxs)(`div`, {
          className: `mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]`,
          children: [(0, x.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, x.jsxs)(`div`, {
              className: `flex items-center gap-2.5`,
              children: [(0, x.jsx)(_, {
                className: `h-8 w-8`
              }), (0, x.jsxs)(`span`, {
                className: `font-heading text-sm font-extrabold tracking-tight text-white`,
                children: [`LINKDROP`, (0, x.jsx)(`span`, {
                  className: `text-primary`,
                  children: ` FILES`
                })]
              })]
            }), (0, x.jsx)(`p`, {
              className: `mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground`,
              children: `A file-transfer platform built for big files and short links. Upload, import, share, and control who downloads what.`
            })]
          }), (0, x.jsx)(w, {
            title: `Product`,
            links: [{
              label: `Send files`,
              to: `/`
            }, {
              label: `Public transfers`,
              to: `/browse`
            }, {
              label: `Import a link`,
              to: `/import`
            }]
          }), (0, x.jsx)(w, {
            title: `Community`,
            links: [{
              label: `Public chat`,
              to: `/chat`
            }, {
              label: `AI Studio`,
              to: `/studio`
            }, {
              label: `Dashboard`,
              to: `/dashboard`
            }]
          }), (0, x.jsxs)(`div`, {
            children: [(0, x.jsx)(`p`, {
              className: `font-heading text-xs font-semibold uppercase tracking-widest text-white/50`,
              children: `Supported sources`
            }), (0, x.jsxs)(`ul`, {
              className: `mt-3 space-y-2 text-sm text-muted-foreground`,
              children: [(0, x.jsx)(`li`, {
                children: `SwissTransfer`
              }), (0, x.jsx)(`li`, {
                children: `MediaFire`
              }), (0, x.jsx)(`li`, {
                children: `Pixeldrain`
              }), (0, x.jsx)(`li`, {
                children: `WeTransfer`
              }), (0, x.jsx)(`li`, {
                children: `TransferNow`
              }), (0, x.jsx)(`li`, {
                children: `Wormhole`
              }), (0, x.jsx)(`li`, {
                children: `BiteBlob`
              })]
            })]
          })]
        }), (0, x.jsx)(`div`, {
          className: `border-t border-white/[0.06]`,
          children: (0, x.jsxs)(`div`, {
            className: `mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-6`,
            children: [(0, x.jsxs)(`p`, {
              children: [`© `, new Date().getFullYear(), ` LinkDrop Files. All rights reserved.`]
            }), (0, x.jsx)(`p`, {
              children: `Files are stored privately and served through signed download links.`
            })]
          })
        })]
      })]
    })]
  });
}
function w({
  title: e,
  links: t
}) {
  return (0, x.jsxs)(`div`, {
    className: `min-w-0`,
    children: [(0, x.jsx)(`p`, {
      className: `font-heading text-xs font-semibold uppercase tracking-widest text-white/50`,
      children: e
    }), (0, x.jsx)(`ul`, {
      className: `mt-3 space-y-2`,
      children: t.map(e => (0, x.jsx)(`li`, {
        children: (0, x.jsx)(r, {
          to: e.to,
          className: `text-sm text-muted-foreground transition-colors hover:text-white`,
          children: e.label
        })
      }, e.label))
    })]
  });
}
var T = () => (0, x.jsx)(C, {
  children: (0, x.jsx)(t, {})
});
export { T as component };