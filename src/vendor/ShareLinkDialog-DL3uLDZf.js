import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./copy-CpxiOgOA.js";
import { n as i } from "./dist-T4uQSJVa.js";
import { t as a } from "./createLucideIcon-Du4ldW8w.js";
import { t as o } from "./external-link-DIfdVDaA.js";
import { nt as s, rt as c } from "./index-1Vwntnli.js";
import { a as l, i as u, n as d, r as f, t as p } from "./dialog-ps1kMREp.js";
import { t as m } from "./input-D2N9OaT6.js";
import { t as h } from "./utils-BYDY7HDO.js";
import { c as g, l as _, r as v } from "./file-utils-0_dYq5H5.js";
var y = a(`Share2`, [[`circle`, {
  cx: `18`,
  cy: `5`,
  r: `3`,
  key: `gq8acd`
}], [`circle`, {
  cx: `6`,
  cy: `12`,
  r: `3`,
  key: `w7nqdw`
}], [`circle`, {
  cx: `18`,
  cy: `19`,
  r: `3`,
  key: `1xt0gg`
}], [`line`, {
  x1: `8.59`,
  x2: `15.42`,
  y1: `13.51`,
  y2: `17.49`,
  key: `47mynk`
}], [`line`, {
  x1: `15.41`,
  x2: `8.59`,
  y1: `6.51`,
  y2: `10.49`,
  key: `1n3mei`
}]]);
var b = n(e(), 1);
var x = {
  "media.base44.com": `/images/public/`,
  "static.wixstatic.com": `/media/`,
  "media.base44.com": `/images/public/`
};
var S = {
  OPTIMIZED: `optimized`,
  ORIGINAL: `original`,
  FALLBACK: `fallback`
};
var C = [1, 2, 3];
var w = 6000;
function T(e) {
  let t = {};
  let n = {};
  for (let [r, i] of Object.entries(e)) {
    if (r.startsWith(`data-`)) {
      t[r] = i;
    } else {
      n[r] = i;
    }
  }
  return {
    wrapperProps: t,
    imageProps: n
  };
}
function E(e, t, n) {
  let r = new Set((e || ``).split(/\s+/));
  let i = new Set(n.split(/\s+/));
  return t.split(/\s+/).filter(e => ![`inline-block`, `relative`].includes(e) || !i.has(e) || r.has(e)).join(` `);
}
function D(e) {
  try {
    let t = new URL(e);
    if (t.protocol !== `https:` || t.username || t.password || t.port && t.port !== `443`) {
      return null;
    }
    let n = x[t.hostname];
    if (!n) {
      return null;
    }
    let r = t.pathname.match(/^(.*)\/v1\/(?:fill|fit)\/[^/]+\/[^/]+$/i);
    let i = r ? r[1] : t.pathname;
    let a = i.split(`/`).pop();
    if (!i.startsWith(n) || !a || !/\.[a-z0-9]+$/i.test(a) || /\.svg$/i.test(a)) {
      return null;
    } else {
      return {
        baseUrl: `${t.origin}${i}`,
        filename: a
      };
    }
  } catch {
    return null;
  }
}
var O = e => Math.min(Math.max(Math.round(e), 1), w);
var k = e => Math.min(1, Math.max(0, e));
function A({
  baseUrl: e,
  filename: t
}, {
  width: n,
  height: r,
  crop: i,
  focalPoint: a,
  quality: o
}) {
  let s = [`w_${O(n)}`, `h_${O(r || n)}`];
  if (i) {
    s.push(a ? `fp_${k(a.x).toFixed(2)}_${k(a.y).toFixed(2)}` : `al_c`);
  }
  let c = /\.gif$/i.test(t) ? `enc_webp` : `enc_auto`;
  s.push(`q_${o}`, `usm_0.66_1.00_0.01`, c, `quality_auto`);
  return `${e}/v1/${i ? `fill` : `fit`}/${s.join(`,`)}/${t}`;
}
function j(e, t) {
  return C.map(n => `${A(e, {
    ...t,
    width: t.width * n,
    height: t.height ? t.height * n : undefined
  })} ${n}x`).join(`, `);
}
function M(e, t) {
  return t?.baseUrl || e;
}
function N(e) {
  if (e === S.OPTIMIZED) {
    return S.ORIGINAL;
  } else {
    return S.FALLBACK;
  }
}
function P(e) {
  let [t, n] = b.useState(null);
  b.useLayoutEffect(() => {
    let t = e.current;
    if (!t) {
      return;
    }
    let r = t.getBoundingClientRect();
    n({
      width: r.width,
      height: r.height
    });
    let i = new ResizeObserver(([e]) => {
      let {
        width: t,
        height: r
      } = e.contentRect;
      n({
        width: t,
        height: r
      });
    });
    i.observe(t);
    return () => i.disconnect();
  }, [e]);
  return t;
}
function F({
  parsed: e,
  fittingType: t,
  focalPoint: n,
  quality: r,
  className: i,
  onLoad: a,
  onSourceChange: o
}, s) {
  let c = b.useRef(null);
  let l = b.useRef(null);
  let u = P(c);
  let [d, f] = b.useState(false);
  b.useImperativeHandle(s, () => l.current);
  b.useEffect(() => f(false), [e.baseUrl]);
  b.useEffect(() => {
    let e = c.current;
    let t = t => o(t.detail.src, E(i, e.className, h(`inline-block relative`, i)));
    e.addEventListener(`base44:image-replace`, t);
    return () => e.removeEventListener(`base44:image-replace`, t);
  }, [i, o]);
  let p = t !== `fit`;
  return {
    wrapperRef: c,
    imgRef: l,
    loaded: d,
    options: u && {
      width: u.width || 1024,
      height: u.height || undefined,
      crop: p,
      focalPoint: p ? n : undefined,
      quality: r
    },
    handleLoad: e => {
      f(true);
      a?.(e);
    }
  };
}
var I = t();
var L = b.forwardRef(({
  src: e,
  parsed: t,
  fittingType: n,
  focalPoint: r,
  quality: i,
  className: a,
  style: o,
  aspectRatio: s,
  onLoad: c,
  onSourceChange: l,
  ...u
}, d) => {
  let {
    wrapperRef: f,
    imgRef: p,
    loaded: m,
    options: g,
    handleLoad: _
  } = F({
    parsed: t,
    fittingType: n,
    focalPoint: r,
    quality: i,
    className: a,
    onLoad: c,
    onSourceChange: l
  }, d);
  let {
    wrapperProps: v,
    imageProps: y
  } = T(u);
  return (0, I.jsx)(`span`, {
    ref: f,
    className: h(`inline-block relative`, a),
    style: {
      aspectRatio: s,
      ...o
    },
    ...v,
    "data-base44-image": ``,
    "data-base44-image-src": e,
    children: (0, I.jsxs)(`span`, {
      "data-source-location": undefined,
      className: `block relative w-full h-full overflow-hidden`,
      children: [g && !m && (0, I.jsx)(`img`, {
        "data-source-location": undefined,
        src: A(t, {
          ...g,
          width: 20,
          height: g.height ? Math.max(1, Math.round(g.height * 20 / g.width)) : undefined,
          quality: 20
        }),
        alt: ``,
        "aria-hidden": `true`,
        className: `w-full h-full inset-0 absolute`,
        style: {
          objectFit: n === `fit` ? `contain` : `cover`,
          filter: `blur(10px)`,
          transform: `scale(1.1)`
        }
      }), g && (0, I.jsx)(`img`, {
        "data-source-location": undefined,
        ref: p,
        src: A(t, g),
        srcSet: j(t, g),
        loading: `lazy`,
        className: h(`w-full h-full inset-0 absolute`, n === `fit` ? `object-contain` : `object-cover`),
        onLoad: _,
        ...y
      })]
    })
  });
});
L.displayName = `ResponsiveImage`;
var R = `https://static.wixstatic.com/media/12d367_4f26ccd17f8f4e3a8958306ea08c2332~mv2.png`;
var z = b.forwardRef(({
  src: e,
  fittingType: t = `fill`,
  originWidth: n,
  originHeight: r,
  focalPointX: i,
  focalPointY: a,
  quality: o = 90,
  onError: s,
  ...c
}, l) => {
  let [u, d] = b.useState(null);
  let f = u?.source === e ? u : null;
  let p = f ? f.value : e;
  let m = (t, n) => d({
    source: e,
    value: t,
    className: n,
    sourceClassName: c.className
  });
  b.useEffect(() => d(null), [e]);
  let h = p && p !== R ? D(p) : null;
  let g = h ? S.OPTIMIZED : S.ORIGINAL;
  let [_, v] = b.useState({
    src: p,
    mode: g
  });
  let y = _.src === p ? _.mode : g;
  b.useEffect(() => {
    v({
      src: p,
      mode: g
    });
  }, [p, g]);
  let x = e => {
    if (y === S.FALLBACK) {
      return;
    }
    let t = N(y);
    v({
      src: p,
      mode: t
    });
    if (t === S.FALLBACK) {
      s?.(e);
    }
  };
  let C = {
    ...c,
    className: f && f.sourceClassName === c.className ? f.className : c.className,
    onError: x
  };
  if (!p) {
    return (0, I.jsx)(`img`, {
      ref: l,
      src: R,
      ...C,
      "data-empty-image": true
    });
  }
  let w = y === S.OPTIMIZED ? h : null;
  if (!w) {
    let e = y === S.FALLBACK;
    let t = e ? R : M(p, h);
    return (0, I.jsx)(`img`, {
      ref: l,
      src: t,
      ...C,
      "data-error-image": e || undefined
    });
  }
  let T = typeof i == `number` && typeof a == `number` ? {
    x: i,
    y: a
  } : undefined;
  let E = n && r ? `${n} / ${r}` : undefined;
  return (0, I.jsx)(L, {
    ref: l,
    src: p,
    parsed: w,
    onSourceChange: m,
    fittingType: t,
    focalPoint: T,
    quality: o,
    aspectRatio: E,
    ...C
  });
});
z.displayName = `Image`;
function B({
  open: e,
  onOpenChange: t,
  code: n,
  title: a
}) {
  let [h, x] = (0, b.useState)(false);
  let S = n ? _(n) : ``;
  let C = async () => {
    let e = await v(S);
    x(e);
    s[e ? `success` : `error`](e ? `Link copied` : `Could not copy the link`);
    setTimeout(() => x(false), 1800);
  };
  return (0, I.jsx)(p, {
    open: e,
    onOpenChange: t,
    children: (0, I.jsxs)(d, {
      className: `max-w-md border-white/10 bg-[#151515] text-white`,
      children: [(0, I.jsxs)(u, {
        children: [(0, I.jsx)(l, {
          className: `font-heading`,
          children: `Share this transfer`
        }), (0, I.jsx)(f, {
          className: `text-muted-foreground`,
          children: `Anyone with the link can open the download page.`
        })]
      }), (0, I.jsxs)(`div`, {
        className: `mt-2 flex gap-2`,
        children: [(0, I.jsx)(m, {
          readOnly: true,
          value: S,
          className: `h-11 border-white/10 bg-black/40 text-sm text-white`
        }), (0, I.jsx)(c, {
          onClick: C,
          className: `h-11 shrink-0 rounded-xl bg-white text-[#080808] hover:bg-white/90`,
          children: h ? (0, I.jsx)(i, {
            className: `h-4 w-4`
          }) : (0, I.jsx)(r, {
            className: `h-4 w-4`
          })
        })]
      }), (0, I.jsx)(`div`, {
        className: `mt-4 grid place-items-center rounded-2xl border border-white/10 bg-white p-3`,
        children: S && (0, I.jsx)(z, {
          src: g(S, 220),
          alt: `QR code for this transfer`,
          className: `h-44 w-44`,
          fittingType: `fit`
        })
      }), (0, I.jsxs)(`div`, {
        className: `mt-4 grid gap-2 sm:grid-cols-2`,
        children: [(0, I.jsxs)(c, {
          onClick: async () => {
            if (!navigator.share) {
              C();
            } else {
              try {
                await navigator.share({
                  title: a || `LinkDrop Files transfer`,
                  url: S
                });
              } catch {}
            }
          },
          variant: `outline`,
          className: `h-11 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: [(0, I.jsx)(y, {
            className: `mr-2 h-4 w-4`
          }), ` Share`]
        }), (0, I.jsx)(c, {
          asChild: true,
          variant: `outline`,
          className: `h-11 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
          children: (0, I.jsxs)(`a`, {
            href: S,
            target: `_blank`,
            rel: `noreferrer`,
            children: [(0, I.jsx)(o, {
              className: `mr-2 h-4 w-4`
            }), ` Open page`]
          })
        })]
      })]
    })
  });
}
export { z as n, y as r, B as t };