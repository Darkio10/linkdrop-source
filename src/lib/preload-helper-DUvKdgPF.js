import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { r } from "./redirect-DmtLUW0N.js";
import { a as i, d as a, t as o, u as s, w as c } from "./link-Dh-RcC56.js";
import { t as l } from "./invariant-DEEwAagU.js";
import { i as u, t as d } from "./useMatch-C6ISgIPL.js";
import { t as f } from "./useNavigate-a2QQZlaj.js";
var p = class {
  get to() {
    return this._to;
  }
  get id() {
    return this._id;
  }
  get path() {
    return this._path;
  }
  get fullPath() {
    return this._fullPath;
  }
  constructor(e) {
    this.init = e => {
      this.originalIndex = e;
      this._branch = undefined;
      let t = this.options;
      let n = !t?.path && !t?.id;
      this.parentRoute = this.options.getParentRoute?.();
      if (n) {
        this._path = u;
      } else if (!this.parentRoute) {
        l();
      }
      let r = n ? u : t?.path;
      if (r && r !== `/`) {
        r = s(r);
      }
      let o = t?.id || r;
      let c = n ? u : i(`${this.parentRoute.id === `__root__` ? `` : this.parentRoute.id}/${o ?? ``}`);
      if (r === `__root__`) {
        r = `/`;
      }
      let d = c === `__root__` ? `/` : r === undefined ? this.parentRoute.fullPath : i(`${this.parentRoute.fullPath}/${r}`);
      this._path = r;
      this._id = c;
      this._fullPath = d;
      this._to = a(d);
    };
    this.addChildren = e => this._addFileChildren(e);
    this._addFileChildren = e => {
      if (Array.isArray(e)) {
        this.children = e;
      }
      if (typeof e == `object` && e) {
        this.children = Object.values(e);
      }
      return this;
    };
    this._addFileTypes = () => this;
    this.updateLoader = e => {
      Object.assign(this.options, e);
      return this;
    };
    this.update = e => {
      Object.assign(this.options, e);
      return this;
    };
    this.lazy = e => {
      this.lazyFn = e;
      return this;
    };
    this.redirect = e => r({
      from: this.fullPath,
      ...e
    });
    this.options = e || {};
    this.isRoot = !e?.getParentRoute;
    if (e?.id && e?.path) {
      throw Error(`Route cannot have both an 'id' and a 'path' option.`);
    }
  }
};
var m = class extends p {
  constructor(e) {
    super(e);
  }
};
var h = n(e(), 1);
var g = h.use;
var _ = h.useLayoutEffect;
function v(e) {
  return d({
    from: e.from,
    strict: e.strict,
    structuralSharing: e.structuralSharing,
    select: t => e.select ? e.select(t.loaderData) : t.loaderData
  });
}
function y(e) {
  let {
    select: t,
    ...n
  } = e;
  return d({
    ...n,
    select: e => t ? t(e.loaderDeps) : e.loaderDeps
  });
}
function b(e) {
  return d({
    from: e.from,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    strict: e.strict,
    select: t => {
      let n = e.strict === false ? t.params : t._strictParams;
      if (e.select) {
        return e.select(n);
      } else {
        return n;
      }
    }
  });
}
function x(e) {
  return d({
    from: e.from,
    strict: e.strict,
    shouldThrow: e.shouldThrow,
    structuralSharing: e.structuralSharing,
    select: t => e.select ? e.select(t.search) : t.search
  });
}
function S(e) {
  return d({
    ...e,
    select: t => e.select ? e.select(t.context) : t.context
  });
}
var C = t();
var w = class extends p {
  constructor(e) {
    super(e);
    this.useMatch = e => d({
      ...e,
      from: this.id
    });
    this.useRouteContext = e => S({
      ...e,
      from: this.id
    });
    this.useSearch = e => x({
      ...e,
      from: this.id
    });
    this.useParams = e => b({
      ...e,
      from: this.id
    });
    this.useLoaderDeps = e => y({
      ...e,
      from: this.id
    });
    this.useLoaderData = e => v({
      ...e,
      from: this.id
    });
    this.useNavigate = () => f({
      from: this.fullPath
    });
    this.Link = h.forwardRef((e, t) => (0, C.jsx)(o, {
      ref: t,
      from: this.fullPath,
      ...e
    }));
  }
};
function T(e) {
  return new w(e);
}
var E = class extends m {
  constructor(e) {
    super(e);
    this.useMatch = e => d({
      ...e,
      from: this.id
    });
    this.useRouteContext = e => S({
      ...e,
      from: this.id
    });
    this.useSearch = e => x({
      ...e,
      from: this.id
    });
    this.useParams = e => b({
      ...e,
      from: this.id
    });
    this.useLoaderDeps = e => y({
      ...e,
      from: this.id
    });
    this.useLoaderData = e => v({
      ...e,
      from: this.id
    });
    this.useNavigate = () => f({
      from: this.fullPath
    });
    this.Link = h.forwardRef((e, t) => (0, C.jsx)(o, {
      ref: t,
      from: this.fullPath,
      ...e
    }));
  }
};
function D(e) {
  return new E(e);
}
function O(e) {
  return e => {
    let t = T(e);
    t.isRoot = false;
    return t;
  };
}
function k(e, t) {
  let n;
  let r;
  let i;
  let a = () => {
    n ||= (i = undefined, e().then(e => {
      n = undefined;
      o.preload = undefined;
      r = e[t ?? `default`];
    }).catch(e => {
      n = undefined;
      i = e;
    }));
    return n;
  };
  let o = function (e) {
    if (i) {
      if (c(i) && typeof sessionStorage < `u`) {
        let e = `tanstack_router_reload:${i.message}`;
        if (!sessionStorage.getItem(e)) {
          sessionStorage.setItem(e, `1`);
          window.location.reload();
          throw new Promise(() => {});
        }
      }
      throw i;
    }
    if (!r) {
      if (g) {
        g(a());
      } else {
        throw a();
      }
    }
    return h.createElement(r, e);
  };
  o.preload = a;
  return o;
}
var A = `modulepreload`;
function j(e) {
  return `/${e}`;
}
var M = {};
function N(e, t, n) {
  let r = Promise.resolve();
  if (t && t.length > 0) {
    let e = document.getElementsByTagName(`link`);
    let i = document.querySelector(`meta[property=csp-nonce]`);
    let a = i?.nonce || i?.getAttribute(`nonce`);
    function o(e) {
      return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
        status: `fulfilled`,
        value: e
      }), e => ({
        status: `rejected`,
        reason: e
      }))));
    }
    function s(e) {
      if (import.meta.resolve) {
        return import.meta.resolve(e);
      } else {
        return new URL(e, import.meta.url).href;
      }
    }
    r = o(t.map(t => {
      t = j(t, n);
      t = s(t);
      if (t in M) {
        return;
      }
      M[t] = true;
      let r = t.endsWith(`.css`);
      for (let n = e.length - 1; n >= 0; n--) {
        let i = e[n];
        if (i.href === t && (!r || i.rel === `stylesheet`)) {
          return;
        }
      }
      let i = document.createElement(`link`);
      i.rel = r ? `stylesheet` : A;
      if (!r) {
        i.as = `script`;
      }
      i.crossOrigin = ``;
      i.href = t;
      if (a) {
        i.setAttribute(`nonce`, a);
      }
      document.head.appendChild(i);
      if (r) {
        return new Promise((e, n) => {
          i.addEventListener(`load`, e);
          i.addEventListener(`error`, () => n(Error(`Unable to preload CSS for ${t}`)));
        });
      }
    }));
  }
  function i(e) {
    let t = new Event(`vite:preloadError`, {
      cancelable: true
    });
    t.payload = e;
    window.dispatchEvent(t);
    if (!t.defaultPrevented) {
      throw e;
    }
  }
  return r.then(t => {
    for (let e of t || []) {
      if (e.status === `rejected`) {
        i(e.reason);
      }
    }
    return e().catch(i);
  });
}
export { g as a, D as i, k as n, _ as o, O as r, N as t };