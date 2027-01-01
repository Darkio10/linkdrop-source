import { a as e, i as t } from "./dist-C9x2Kq7m.js";
var n = e(e => {
  var n = t();
  function r(e) {
    var t = `https://react.dev/errors/${e}`;
    if (arguments.length > 1) {
      t += `?args[]=${encodeURIComponent(arguments[1])}`;
      for (var n = 2; n < arguments.length; n++) {
        t += `&args[]=${encodeURIComponent(arguments[n])}`;
      }
    }
    return `Minified React error #${e}; visit ${t} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function i() {}
  var a = {
    d: {
      f: i,
      r: function () {
        throw Error(r(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  };
  var o = Symbol.for(`react.portal`);
  function s(e, t, n, r = null) {
    return {
      $$typeof: o,
      key: r == null ? null : `${r}`,
      children: e,
      containerInfo: t,
      implementation: n
    };
  }
  var c = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function l(e, t) {
    if (e === `font`) {
      return ``;
    }
    if (typeof t == `string`) {
      if (t === `use-credentials`) {
        return t;
      } else {
        return ``;
      }
    }
  }
  e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a;
  e.createPortal = function (e, t, n = null) {
    if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) {
      throw Error(r(299));
    }
    return s(e, t, null, n);
  };
  e.flushSync = function (e) {
    var t = c.T;
    var n = a.p;
    try {
      c.T = null;
      a.p = 2;
      if (e) {
        return e();
      }
    } finally {
      c.T = t;
      a.p = n;
      a.d.f();
    }
  };
  e.preconnect = function (e, t) {
    if (typeof e == `string`) {
      if (t) {
        t = t.crossOrigin;
        t = typeof t == `string` ? t === `use-credentials` ? t : `` : undefined;
      } else {
        t = null;
      }
      a.d.C(e, t);
    }
  };
  e.prefetchDNS = function (e) {
    if (typeof e == `string`) {
      a.d.D(e);
    }
  };
  e.preinit = function (e, t) {
    if (typeof e == `string` && t && typeof t.as == `string`) {
      var n = t.as;
      var r = l(n, t.crossOrigin);
      var i = typeof t.integrity == `string` ? t.integrity : undefined;
      var o = typeof t.fetchPriority == `string` ? t.fetchPriority : undefined;
      if (n === `style`) {
        a.d.S(e, typeof t.precedence == `string` ? t.precedence : undefined, {
          crossOrigin: r,
          integrity: i,
          fetchPriority: o
        });
      } else if (n === `script`) {
        a.d.X(e, {
          crossOrigin: r,
          integrity: i,
          fetchPriority: o,
          nonce: typeof t.nonce == `string` ? t.nonce : undefined
        });
      }
    }
  };
  e.preinitModule = function (e, t) {
    if (typeof e == `string`) {
      if (typeof t == `object` && t) {
        if (t.as == null || t.as === `script`) {
          var n = l(t.as, t.crossOrigin);
          a.d.M(e, {
            crossOrigin: n,
            integrity: typeof t.integrity == `string` ? t.integrity : undefined,
            nonce: typeof t.nonce == `string` ? t.nonce : undefined
          });
        }
      } else {
        t ?? a.d.M(e);
      }
    }
  };
  e.preload = function (e, t) {
    if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
      var n = t.as;
      var r = l(n, t.crossOrigin);
      a.d.L(e, n, {
        crossOrigin: r,
        integrity: typeof t.integrity == `string` ? t.integrity : undefined,
        nonce: typeof t.nonce == `string` ? t.nonce : undefined,
        type: typeof t.type == `string` ? t.type : undefined,
        fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : undefined,
        referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : undefined,
        imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : undefined,
        imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : undefined,
        media: typeof t.media == `string` ? t.media : undefined
      });
    }
  };
  e.preloadModule = function (e, t) {
    if (typeof e == `string`) {
      if (t) {
        var n = l(t.as, t.crossOrigin);
        a.d.m(e, {
          as: typeof t.as == `string` && t.as !== `script` ? t.as : undefined,
          crossOrigin: n,
          integrity: typeof t.integrity == `string` ? t.integrity : undefined
        });
      } else {
        a.d.m(e);
      }
    }
  };
  e.requestFormReset = function (e) {
    a.d.r(e);
  };
  e.unstable_batchedUpdates = function (e, t) {
    return e(t);
  };
  e.useFormState = function (e, t, n) {
    return c.H.useFormState(e, t, n);
  };
  e.useFormStatus = function () {
    return c.H.useHostTransitionStatus();
  };
  e.version = `19.2.8`;
});
var r = e((e, t) => {
  function r() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) {
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (e) {
        console.error(e);
      }
    }
  }
  r();
  t.exports = n();
});
export { r as t };