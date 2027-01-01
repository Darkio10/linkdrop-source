import { t as e } from "./link-Dh-RcC56.js";
import { t } from "./useQuery-CA6Tgy6l.js";
import { a as n, i as r, o as i, r as a, s as o } from "./dist-fQ_55YE0.js";
import { n as s } from "./utils-BYDY7HDO.js";
import { t as c } from "./createLucideIcon-Du4ldW8w.js";
import { t as l } from "./download-XHs4cliy.js";
import { t as u } from "./files-CcSxc_2F.js";
import { t as d } from "./hard-drive-5kyfBz75.js";
import { t as f } from "./link-2-CI3jRslE.js";
import { t as p } from "./loader-circle-Cpagwrfj.js";
import { t as m } from "./star-BRi19DHW.js";
import { Z as h, et as g, rt as _ } from "./index-1Vwntnli.js";
import { o as v } from "./file-utils-0_dYq5H5.js";
import { t as y } from "./CreateTransferPanel-BH1mQz_S.js";
import { t as b } from "./TransferCard-Bv54rKdF.js";
import { t as x } from "./progress-B8dmWb8Z.js";
var S = c(`ArrowUpRight`, [[`path`, {
  d: `M7 7h10v10`,
  key: `1tivn9`
}], [`path`, {
  d: `M7 17 17 7`,
  key: `1vkiza`
}]]);
function C(e) {
  let t = Object.prototype.toString.call(e);
  if (e instanceof Date || typeof e == `object` && t === `[object Date]`) {
    return new e.constructor(+e);
  } else if (typeof e == `number` || t === `[object Number]` || typeof e == `string` || t === `[object String]`) {
    return new Date(e);
  } else {
    return new Date(NaN);
  }
}
function w(e, t) {
  if (e instanceof Date) {
    return new e.constructor(t);
  } else {
    return new Date(t);
  }
}
function T(e, t) {
  let n = C(e);
  if (isNaN(t)) {
    return w(e, NaN);
  } else {
    if (t) {
      n.setDate(n.getDate() + t);
    }
    return n;
  }
}
function E(e, t) {
  return T(e, -t);
}
var D = n((e, t) => {
  t.exports = Array.isArray;
});
var O = n((e, t) => {
  t.exports = typeof global == `object` && global && global.Object === Object && global;
});
var k = n((e, t) => {
  var n = O();
  var r = typeof self == `object` && self && self.Object === Object && self;
  t.exports = n || r || Function(`return this`)();
});
var A = n((e, t) => {
  t.exports = k().Symbol;
});
var j = n((e, t) => {
  var n = A();
  var r = Object.prototype;
  var i = r.hasOwnProperty;
  var a = r.toString;
  var o = n ? n.toStringTag : undefined;
  function s(e) {
    var t = i.call(e, o);
    var n = e[o];
    try {
      e[o] = undefined;
      var r = true;
    } catch {}
    var s = a.call(e);
    if (r) {
      if (t) {
        e[o] = n;
      } else {
        delete e[o];
      }
    }
    return s;
  }
  t.exports = s;
});
var ee = n((e, t) => {
  var n = Object.prototype.toString;
  function r(e) {
    return n.call(e);
  }
  t.exports = r;
});
var M = n((e, t) => {
  var n = A();
  var r = j();
  var i = ee();
  var a = `[object Null]`;
  var o = `[object Undefined]`;
  var s = n ? n.toStringTag : undefined;
  function c(e) {
    if (e == null) {
      if (e === undefined) {
        return o;
      } else {
        return a;
      }
    } else if (s && s in Object(e)) {
      return r(e);
    } else {
      return i(e);
    }
  }
  t.exports = c;
});
var N = n((e, t) => {
  function n(e) {
    return typeof e == `object` && !!e;
  }
  t.exports = n;
});
var te = n((e, t) => {
  var n = M();
  var r = N();
  var i = `[object Symbol]`;
  function a(e) {
    return typeof e == `symbol` || r(e) && n(e) == i;
  }
  t.exports = a;
});
var ne = n((e, t) => {
  var n = D();
  var r = te();
  var i = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
  var a = /^\w*$/;
  function o(e, t) {
    if (n(e)) {
      return false;
    }
    var o = typeof e;
    if (o == `number` || o == `symbol` || o == `boolean` || e == null || r(e)) {
      return true;
    } else {
      return a.test(e) || !i.test(e) || t != null && e in Object(t);
    }
  }
  t.exports = o;
});
var re = n((e, t) => {
  function n(e) {
    var t = typeof e;
    return e != null && (t == `object` || t == `function`);
  }
  t.exports = n;
});
var ie = n((e, t) => {
  var n = M();
  var r = re();
  var i = `[object AsyncFunction]`;
  var a = `[object Function]`;
  var o = `[object GeneratorFunction]`;
  var s = `[object Proxy]`;
  function c(e) {
    if (!r(e)) {
      return false;
    }
    var t = n(e);
    return t == a || t == o || t == i || t == s;
  }
  t.exports = c;
});
var ae = n((e, t) => {
  t.exports = k()[`__core-js_shared__`];
});
var oe = n((e, t) => {
  var n = ae();
  var r = function () {
    var e = /[^.]+$/.exec(n && n.keys && n.keys.IE_PROTO || ``);
    if (e) {
      return `Symbol(src)_1.${e}`;
    } else {
      return ``;
    }
  }();
  function i(e) {
    return !!r && r in e;
  }
  t.exports = i;
});
var se = n((e, t) => {
  var n = Function.prototype.toString;
  function r(e) {
    if (e != null) {
      try {
        return n.call(e);
      } catch {}
      try {
        return `${e}`;
      } catch {}
    }
    return ``;
  }
  t.exports = r;
});
var ce = n((e, t) => {
  var n = ie();
  var r = oe();
  var i = re();
  var a = se();
  var o = /[\\^$.*+?()[\]{}|]/g;
  var s = /^\[object .+?Constructor\]$/;
  var c = Function.prototype;
  var l = Object.prototype;
  var u = c.toString;
  var d = l.hasOwnProperty;
  var f = RegExp(`^${u.call(d).replace(o, `\\$&`).replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, `$1.*?`)}$`);
  function p(e) {
    if (!i(e) || r(e)) {
      return false;
    } else {
      return (n(e) ? f : s).test(a(e));
    }
  }
  t.exports = p;
});
var le = n((e, t) => {
  function n(e, t) {
    return e?.[t];
  }
  t.exports = n;
});
var ue = n((e, t) => {
  var n = ce();
  var r = le();
  function i(e, t) {
    var i = r(e, t);
    if (n(i)) {
      return i;
    } else {
      return undefined;
    }
  }
  t.exports = i;
});
var de = n((e, t) => {
  t.exports = ue()(Object, `create`);
});
var fe = n((e, t) => {
  var n = de();
  function r() {
    this.__data__ = n ? n(null) : {};
    this.size = 0;
  }
  t.exports = r;
});
var pe = n((e, t) => {
  function n(e) {
    var t = this.has(e) && delete this.__data__[e];
    this.size -= +!!t;
    return t;
  }
  t.exports = n;
});
var me = n((e, t) => {
  var n = de();
  var r = `__lodash_hash_undefined__`;
  var i = Object.prototype.hasOwnProperty;
  function a(e) {
    var t = this.__data__;
    if (n) {
      var a = t[e];
      if (a === r) {
        return undefined;
      } else {
        return a;
      }
    }
    if (i.call(t, e)) {
      return t[e];
    } else {
      return undefined;
    }
  }
  t.exports = a;
});
var he = n((e, t) => {
  var n = de();
  var r = Object.prototype.hasOwnProperty;
  function i(e) {
    var t = this.__data__;
    if (n) {
      return t[e] !== undefined;
    } else {
      return r.call(t, e);
    }
  }
  t.exports = i;
});
var ge = n((e, t) => {
  var n = de();
  var r = `__lodash_hash_undefined__`;
  function i(e, t) {
    var i = this.__data__;
    this.size += +!this.has(e);
    i[e] = n && t === undefined ? r : t;
    return this;
  }
  t.exports = i;
});
var _e = n((e, t) => {
  var n = fe();
  var r = pe();
  var i = me();
  var a = he();
  var o = ge();
  function s(e) {
    var t = -1;
    var n = e == null ? 0 : e.length;
    for (this.clear(); ++t < n;) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  s.prototype.clear = n;
  s.prototype.delete = r;
  s.prototype.get = i;
  s.prototype.has = a;
  s.prototype.set = o;
  t.exports = s;
});
var ve = n((e, t) => {
  function n() {
    this.__data__ = [];
    this.size = 0;
  }
  t.exports = n;
});
var ye = n((e, t) => {
  function n(e, t) {
    return e === t || e !== e && t !== t;
  }
  t.exports = n;
});
var be = n((e, t) => {
  var n = ye();
  function r(e, t) {
    for (var r = e.length; r--;) {
      if (n(e[r][0], t)) {
        return r;
      }
    }
    return -1;
  }
  t.exports = r;
});
var xe = n((e, t) => {
  var n = be();
  var r = Array.prototype.splice;
  function i(e) {
    var t = this.__data__;
    var i = n(t, e);
    if (i < 0) {
      return false;
    } else {
      if (i == t.length - 1) {
        t.pop();
      } else {
        r.call(t, i, 1);
      }
      --this.size;
      return true;
    }
  }
  t.exports = i;
});
var Se = n((e, t) => {
  var n = be();
  function r(e) {
    var t = this.__data__;
    var r = n(t, e);
    if (r < 0) {
      return undefined;
    } else {
      return t[r][1];
    }
  }
  t.exports = r;
});
var Ce = n((e, t) => {
  var n = be();
  function r(e) {
    return n(this.__data__, e) > -1;
  }
  t.exports = r;
});
var we = n((e, t) => {
  var n = be();
  function r(e, t) {
    var r = this.__data__;
    var i = n(r, e);
    if (i < 0) {
      ++this.size;
      r.push([e, t]);
    } else {
      r[i][1] = t;
    }
    return this;
  }
  t.exports = r;
});
var Te = n((e, t) => {
  var n = ve();
  var r = xe();
  var i = Se();
  var a = Ce();
  var o = we();
  function s(e) {
    var t = -1;
    var n = e == null ? 0 : e.length;
    for (this.clear(); ++t < n;) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  s.prototype.clear = n;
  s.prototype.delete = r;
  s.prototype.get = i;
  s.prototype.has = a;
  s.prototype.set = o;
  t.exports = s;
});
var Ee = n((e, t) => {
  t.exports = ue()(k(), `Map`);
});
var De = n((e, t) => {
  var n = _e();
  var r = Te();
  var i = Ee();
  function a() {
    this.size = 0;
    this.__data__ = {
      hash: new n(),
      map: new (i || r)(),
      string: new n()
    };
  }
  t.exports = a;
});
var Oe = n((e, t) => {
  function n(e) {
    var t = typeof e;
    if (t == `string` || t == `number` || t == `symbol` || t == `boolean`) {
      return e !== `__proto__`;
    } else {
      return e === null;
    }
  }
  t.exports = n;
});
var ke = n((e, t) => {
  var n = Oe();
  function r(e, t) {
    var r = e.__data__;
    if (n(t)) {
      return r[typeof t == `string` ? `string` : `hash`];
    } else {
      return r.map;
    }
  }
  t.exports = r;
});
var Ae = n((e, t) => {
  var n = ke();
  function r(e) {
    var t = n(this, e).delete(e);
    this.size -= +!!t;
    return t;
  }
  t.exports = r;
});
var je = n((e, t) => {
  var n = ke();
  function r(e) {
    return n(this, e).get(e);
  }
  t.exports = r;
});
var Me = n((e, t) => {
  var n = ke();
  function r(e) {
    return n(this, e).has(e);
  }
  t.exports = r;
});
var Ne = n((e, t) => {
  var n = ke();
  function r(e, t) {
    var r = n(this, e);
    var i = r.size;
    r.set(e, t);
    this.size += r.size == i ? 0 : 1;
    return this;
  }
  t.exports = r;
});
var Pe = n((e, t) => {
  var n = De();
  var r = Ae();
  var i = je();
  var a = Me();
  var o = Ne();
  function s(e) {
    var t = -1;
    var n = e == null ? 0 : e.length;
    for (this.clear(); ++t < n;) {
      var r = e[t];
      this.set(r[0], r[1]);
    }
  }
  s.prototype.clear = n;
  s.prototype.delete = r;
  s.prototype.get = i;
  s.prototype.has = a;
  s.prototype.set = o;
  t.exports = s;
});
var Fe = n((e, t) => {
  var n = Pe();
  var r = `Expected a function`;
  function i(e, t) {
    if (typeof e != `function` || t != null && typeof t != `function`) {
      throw TypeError(r);
    }
    function a() {
      var n = arguments;
      var r = t ? t.apply(this, n) : n[0];
      var i = a.cache;
      if (i.has(r)) {
        return i.get(r);
      }
      var o = e.apply(this, n);
      a.cache = i.set(r, o) || i;
      return o;
    }
    a.cache = new (i.Cache || n)();
    return a;
  }
  i.Cache = n;
  t.exports = i;
});
var Ie = n((e, t) => {
  var n = Fe();
  var r = 500;
  function i(e) {
    var t = n(e, function (e) {
      if (i.size === r) {
        i.clear();
      }
      return e;
    });
    var i = t.cache;
    return t;
  }
  t.exports = i;
});
var Le = n((e, t) => {
  var n = Ie();
  var r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
  var i = /\\(\\)?/g;
  t.exports = n(function (e) {
    var t = [];
    if (e.charCodeAt(0) === 46) {
      t.push(``);
    }
    e.replace(r, function (e, n, r, a) {
      t.push(r ? a.replace(i, `$1`) : n || e);
    });
    return t;
  });
});
var Re = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = e == null ? 0 : e.length, i = Array(r); ++n < r;) {
      i[n] = t(e[n], n, e);
    }
    return i;
  }
  t.exports = n;
});
var ze = n((e, t) => {
  var n = A();
  var r = Re();
  var i = D();
  var a = te();
  var o = Infinity;
  var s = n ? n.prototype : undefined;
  var c = s ? s.toString : undefined;
  function l(e) {
    if (typeof e == `string`) {
      return e;
    }
    if (i(e)) {
      return `${r(e, l)}`;
    }
    if (a(e)) {
      if (c) {
        return c.call(e);
      } else {
        return ``;
      }
    }
    var t = `${e}`;
    if (t == `0` && 1 / e == -o) {
      return `-0`;
    } else {
      return t;
    }
  }
  t.exports = l;
});
var Be = n((e, t) => {
  var n = ze();
  function r(e) {
    if (e == null) {
      return ``;
    } else {
      return n(e);
    }
  }
  t.exports = r;
});
var Ve = n((e, t) => {
  var n = D();
  var r = ne();
  var i = Le();
  var a = Be();
  function o(e, t) {
    if (n(e)) {
      return e;
    } else if (r(e, t)) {
      return [e];
    } else {
      return i(a(e));
    }
  }
  t.exports = o;
});
var He = n((e, t) => {
  var n = te();
  var r = Infinity;
  function i(e) {
    if (typeof e == `string` || n(e)) {
      return e;
    }
    var t = `${e}`;
    if (t == `0` && 1 / e == -r) {
      return `-0`;
    } else {
      return t;
    }
  }
  t.exports = i;
});
var Ue = n((e, t) => {
  var n = Ve();
  var r = He();
  function i(e, t) {
    t = n(t, e);
    for (var i = 0, a = t.length; e != null && i < a;) {
      e = e[r(t[i++])];
    }
    if (i && i == a) {
      return e;
    } else {
      return undefined;
    }
  }
  t.exports = i;
});
var We = n((e, t) => {
  var n = Ue();
  function r(e, t, r) {
    var i = e == null ? undefined : n(e, t);
    if (i === undefined) {
      return r;
    } else {
      return i;
    }
  }
  t.exports = r;
});
var Ge = n((e, t) => {
  function n(e) {
    return e == null;
  }
  t.exports = n;
});
var Ke = n((e, t) => {
  var n = M();
  var r = D();
  var i = N();
  var a = `[object String]`;
  function o(e) {
    return typeof e == `string` || !r(e) && i(e) && n(e) == a;
  }
  t.exports = o;
});
var qe = n(e => {
  var t = Symbol.for(`react.element`);
  var n = Symbol.for(`react.portal`);
  var r = Symbol.for(`react.fragment`);
  var i = Symbol.for(`react.strict_mode`);
  var a = Symbol.for(`react.profiler`);
  var o = Symbol.for(`react.provider`);
  var s = Symbol.for(`react.context`);
  var c = Symbol.for(`react.server_context`);
  var l = Symbol.for(`react.forward_ref`);
  var u = Symbol.for(`react.suspense`);
  var d = Symbol.for(`react.suspense_list`);
  var f = Symbol.for(`react.memo`);
  var p = Symbol.for(`react.lazy`);
  function m(e) {
    if (typeof e == `object` && e) {
      var m = e.$$typeof;
      switch (m) {
        case t:
          e = e.type;
          switch (e) {
            case r:
            case a:
            case i:
            case u:
            case d:
              return e;
            default:
              e &&= e.$$typeof;
              switch (e) {
                case c:
                case s:
                case l:
                case p:
                case f:
                case o:
                  return e;
                default:
                  return m;
              }
          }
        case n:
          return m;
      }
    }
  }
  e.isFragment = function (e) {
    return m(e) === r;
  };
});
var Je = n((e, t) => {
  t.exports = qe();
});
var Ye = n((e, t) => {
  var n = M();
  var r = N();
  var i = `[object Number]`;
  function a(e) {
    return typeof e == `number` || r(e) && n(e) == i;
  }
  t.exports = a;
});
var Xe = n((e, t) => {
  var n = Ye();
  function r(e) {
    return n(e) && e != +e;
  }
  t.exports = r;
});
var Ze = o(Ke());
var Qe = o(Xe());
var $e = o(We());
var et = o(Ye());
var P = o(Ge());
function tt(e) {
  if (e === 0) {
    return 0;
  } else if (e > 0) {
    return 1;
  } else {
    return -1;
  }
}
function nt(e) {
  return (0, Ze.default)(e) && e.indexOf(`%`) === e.length - 1;
}
function F(e) {
  return (0, et.default)(e) && !(0, Qe.default)(e);
}
function rt(e) {
  return (0, P.default)(e);
}
function I(e) {
  return F(e) || (0, Ze.default)(e);
}
var it = 0;
function at(e) {
  var t = ++it;
  return `${e || ``}${t}`;
}
function ot(e, t, n = 0, r = false) {
  if (!F(e) && !(0, Ze.default)(e)) {
    return n;
  }
  var i;
  if (nt(e)) {
    var a = e.indexOf(`%`);
    i = t * parseFloat(e.slice(0, a)) / 100;
  } else {
    i = +e;
  }
  if ((0, Qe.default)(i)) {
    i = n;
  }
  if (r && i > t) {
    i = t;
  }
  return i;
}
function st(e) {
  if (!e) {
    return null;
  }
  var t = Object.keys(e);
  if (t && t.length) {
    return e[t[0]];
  } else {
    return null;
  }
}
function ct(e) {
  if (!Array.isArray(e)) {
    return false;
  }
  for (var t = e.length, n = {}, r = 0; r < t; r++) {
    if (!n[e[r]]) {
      n[e[r]] = true;
    } else {
      return true;
    }
  }
  return false;
}
function lt(e, t) {
  if (F(e) && F(t)) {
    return function (n) {
      return e + n * (t - e);
    };
  } else {
    return function () {
      return t;
    };
  }
}
function ut(e, t, n) {
  if (!e || !e.length) {
    return null;
  } else {
    return e.find(function (e) {
      return e && (typeof t == `function` ? t(e) : (0, $e.default)(e, t)) === n;
    });
  }
}
function dt(e, t) {
  if (F(e) && F(t)) {
    return e - t;
  } else if ((0, Ze.default)(e) && (0, Ze.default)(t)) {
    return e.localeCompare(t);
  } else if (e instanceof Date && t instanceof Date) {
    return e.getTime() - t.getTime();
  } else {
    return String(e).localeCompare(String(t));
  }
}
function ft(e, t) {
  for (var n in e) {
    if ({}.hasOwnProperty.call(e, n) && (!{}.hasOwnProperty.call(t, n) || e[n] !== t[n])) {
      return false;
    }
  }
  for (var r in t) {
    if ({}.hasOwnProperty.call(t, r) && !{}.hasOwnProperty.call(e, r)) {
      return false;
    }
  }
  return true;
}
var L = o(r());
var pt = o(re());
function mt(e) {
  "@babel/helpers - typeof";

  mt = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return mt(e);
}
var ht = [`viewBox`, `children`];
var gt = `aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle`.split(`.`);
var _t = [`points`, `pathLength`];
var vt = {
  svg: ht,
  polygon: _t,
  polyline: _t
};
var yt = `dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture`.split(`.`);
function bt(e, t) {
  if (!e || typeof e == `function` || typeof e == `boolean`) {
    return null;
  }
  var n = e;
  if ((0, L.isValidElement)(e)) {
    n = e.props;
  }
  if (!(0, pt.default)(n)) {
    return null;
  }
  var r = {};
  Object.keys(n).forEach(function (e) {
    if (yt.includes(e)) {
      r[e] = t || function (t) {
        return n[e](n, t);
      };
    }
  });
  return r;
}
function xt(e, t, n) {
  return function (r) {
    e(t, n, r);
    return null;
  };
}
function St(e, t, n) {
  if (!(0, pt.default)(e) || mt(e) !== `object`) {
    return null;
  }
  var r = null;
  Object.keys(e).forEach(function (i) {
    var a = e[i];
    if (yt.includes(i) && typeof a == `function`) {
      r ||= {};
      r[i] = xt(a, t, n);
    }
  });
  return r;
}
var R = o(ie());
var Ct = Je();
var wt = [`children`];
var Tt = [`children`];
function Et(e, t) {
  if (e == null) {
    return {};
  }
  var n = Dt(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Dt(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
var Ot = {
  click: `onClick`,
  mousedown: `onMouseDown`,
  mouseup: `onMouseUp`,
  mouseover: `onMouseOver`,
  mousemove: `onMouseMove`,
  mouseout: `onMouseOut`,
  mouseenter: `onMouseEnter`,
  mouseleave: `onMouseLeave`,
  touchcancel: `onTouchCancel`,
  touchend: `onTouchEnd`,
  touchmove: `onTouchMove`,
  touchstart: `onTouchStart`,
  contextmenu: `onContextMenu`,
  dblclick: `onDoubleClick`
};
function kt(e) {
  if (typeof e == `string`) {
    return e;
  } else if (e) {
    return e.displayName || e.name || `Component`;
  } else {
    return ``;
  }
}
var At = null;
var jt = null;
var Mt = function e(t) {
  if (t === At && Array.isArray(jt)) {
    return jt;
  }
  var n = [];
  L.Children.forEach(t, function (t) {
    if (!(0, P.default)(t)) {
      if ((0, Ct.isFragment)(t)) {
        n = n.concat(e(t.props.children));
      } else {
        n.push(t);
      }
    }
  });
  jt = n;
  At = t;
  return n;
};
function Nt(e, t) {
  var n = [];
  var r = [];
  r = Array.isArray(t) ? t.map(function (e) {
    return kt(e);
  }) : [kt(t)];
  Mt(e).forEach(function (e) {
    var t = (0, $e.default)(e, `type.displayName`) || (0, $e.default)(e, `type.name`);
    if (r.indexOf(t) !== -1) {
      n.push(e);
    }
  });
  return n;
}
function Pt(e, t) {
  var n = Nt(e, t);
  return n && n[0];
}
function Ft(e) {
  if (!e || !e.props) {
    return false;
  }
  var t = e.props;
  var n = t.width;
  var r = t.height;
  return !!F(n) && !(n <= 0) && !!F(r) && !(r <= 0);
}
var It = `a.altGlyph.altGlyphDef.altGlyphItem.animate.animateColor.animateMotion.animateTransform.circle.clipPath.color-profile.cursor.defs.desc.ellipse.feBlend.feColormatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.font.font-face.font-face-format.font-face-name.font-face-url.foreignObject.g.glyph.glyphRef.hkern.image.line.lineGradient.marker.mask.metadata.missing-glyph.mpath.path.pattern.polygon.polyline.radialGradient.rect.script.set.stop.style.svg.switch.symbol.text.textPath.title.tref.tspan.use.view.vkern`.split(`.`);
function Lt(e) {
  return e && e.type && (0, Ze.default)(e.type) && It.indexOf(e.type) >= 0;
}
function Rt(e, t, n, r) {
  var i = vt?.[r] ?? [];
  return t.startsWith(`data-`) || !(0, R.default)(e) && (r && i.includes(t) || gt.includes(t)) || n && yt.includes(t);
}
function z(e, t, n) {
  if (!e || typeof e == `function` || typeof e == `boolean`) {
    return null;
  }
  var r = e;
  if ((0, L.isValidElement)(e)) {
    r = e.props;
  }
  if (!(0, pt.default)(r)) {
    return null;
  }
  var i = {};
  Object.keys(r).forEach(function (e) {
    if (Rt(r?.[e], e, t, n)) {
      i[e] = r[e];
    }
  });
  return i;
}
var zt = function e(t, n) {
  if (t === n) {
    return true;
  }
  var r = L.Children.count(t);
  if (r !== L.Children.count(n)) {
    return false;
  }
  if (r === 0) {
    return true;
  }
  if (r === 1) {
    return Bt(Array.isArray(t) ? t[0] : t, Array.isArray(n) ? n[0] : n);
  }
  for (var i = 0; i < r; i++) {
    var a = t[i];
    var o = n[i];
    if (Array.isArray(a) || Array.isArray(o)) {
      if (!e(a, o)) {
        return false;
      }
    } else if (!Bt(a, o)) {
      return false;
    }
  }
  return true;
};
function Bt(e, t) {
  if ((0, P.default)(e) && (0, P.default)(t)) {
    return true;
  }
  if (!(0, P.default)(e) && !(0, P.default)(t)) {
    var n = e.props || {};
    var r = n.children;
    var i = Et(n, wt);
    var a = t.props || {};
    var o = a.children;
    var s = Et(a, Tt);
    if (r && o) {
      return ft(i, s) && zt(r, o);
    } else {
      return !r && !o && ft(i, s);
    }
  }
  return false;
}
function Vt(e, t) {
  var n = [];
  var r = {};
  Mt(e).forEach(function (e, i) {
    if (Lt(e)) {
      n.push(e);
    } else if (e) {
      var a = kt(e.type);
      var o = t[a] || {};
      var s = o.handler;
      var c = o.once;
      if (s && (!c || !r[a])) {
        var l = s(e, a, i);
        n.push(l);
        r[a] = true;
      }
    }
  });
  return n;
}
function Ht(e) {
  var t = e && e.type;
  if (t && Ot[t]) {
    return Ot[t];
  } else {
    return null;
  }
}
function Ut(e, t) {
  return Mt(t).indexOf(e);
}
var Wt = [`children`, `width`, `height`, `viewBox`, `className`, `style`, `title`, `desc`];
function Gt() {
  Gt = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Gt.apply(this, arguments);
}
function Kt(e, t) {
  if (e == null) {
    return {};
  }
  var n = qt(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function qt(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function Jt(e) {
  var t = e.children;
  var n = e.width;
  var r = e.height;
  var i = e.viewBox;
  var a = e.className;
  var o = e.style;
  var c = e.title;
  var l = e.desc;
  var u = Kt(e, Wt);
  var d = i || {
    width: n,
    height: r,
    x: 0,
    y: 0
  };
  var f = s(`recharts-surface`, a);
  return L.createElement(`svg`, Gt({}, z(u, true, `svg`), {
    className: f,
    width: n,
    height: r,
    style: o,
    viewBox: `${d.x} ${d.y} ${d.width} ${d.height}`
  }), L.createElement(`title`, null, c), L.createElement(`desc`, null, l), t);
}
var Yt = [`children`, `className`];
function Xt() {
  Xt = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Xt.apply(this, arguments);
}
function Zt(e, t) {
  if (e == null) {
    return {};
  }
  var n = Qt(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Qt(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
var B = L.forwardRef(function (e, t) {
  var n = e.children;
  var r = e.className;
  var i = Zt(e, Yt);
  var a = s(`recharts-layer`, r);
  return L.createElement(`g`, Xt({
    className: a
  }, z(i, true), {
    ref: t
  }), n);
});
var $t = n((e, t) => {
  function n(e, t, n) {
    var r = -1;
    var i = e.length;
    if (t < 0) {
      t = -t > i ? 0 : i + t;
    }
    n = n > i ? i : n;
    if (n < 0) {
      n += i;
    }
    i = t > n ? 0 : n - t >>> 0;
    t >>>= 0;
    var a = Array(i);
    for (; ++r < i;) {
      a[r] = e[r + t];
    }
    return a;
  }
  t.exports = n;
});
var en = n((e, t) => {
  var n = $t();
  function r(e, t, r) {
    var i = e.length;
    r = r === undefined ? i : r;
    if (!t && r >= i) {
      return e;
    } else {
      return n(e, t, r);
    }
  }
  t.exports = r;
});
var tn = n((e, t) => {
  var n = RegExp(`[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]`);
  function r(e) {
    return n.test(e);
  }
  t.exports = r;
});
var nn = n((e, t) => {
  function n(e) {
    return e.split(``);
  }
  t.exports = n;
});
var rn = n((e, t) => {
  var n = `\\ud800-\\udfff`;
  var r = `\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`;
  var i = `\\ufe0e\\ufe0f`;
  var a = `[${n}]`;
  var o = `[${r}]`;
  var s = `\\ud83c[\\udffb-\\udfff]`;
  var c = `(?:${o}|${s})`;
  var l = `[^${n}]`;
  var u = `(?:\\ud83c[\\udde6-\\uddff]){2}`;
  var d = `[\\ud800-\\udbff][\\udc00-\\udfff]`;
  var f = `\\u200d`;
  var p = `${c}?`;
  var m = `[${i}]?`;
  var h = `(?:${f}(?:${[l, u, d].join(`|`)})${m}${p})*`;
  var g = m + p + h;
  var _ = `(?:${[`${l + o}?`, o, u, d, a].join(`|`)})`;
  var v = RegExp(`${s}(?=${s})|${_}${g}`, `g`);
  function y(e) {
    return e.match(v) || [];
  }
  t.exports = y;
});
var an = n((e, t) => {
  var n = nn();
  var r = tn();
  var i = rn();
  function a(e) {
    if (r(e)) {
      return i(e);
    } else {
      return n(e);
    }
  }
  t.exports = a;
});
var on = n((e, t) => {
  var n = en();
  var r = tn();
  var i = an();
  var a = Be();
  function o(e) {
    return function (t) {
      t = a(t);
      var o = r(t) ? i(t) : undefined;
      var s = o ? o[0] : t.charAt(0);
      var c = o ? n(o, 1).join(``) : t.slice(1);
      return s[e]() + c;
    };
  }
  t.exports = o;
});
var sn = n((e, t) => {
  t.exports = on()(`toUpperCase`);
});
function V(e) {
  return function () {
    return e;
  };
}
var cn = Math.cos;
var ln = Math.sin;
var un = Math.sqrt;
var dn = Math.PI;
dn / 2;
var fn = dn * 2;
var pn = Math.PI;
var mn = pn * 2;
var hn = 0.000001;
var gn = mn - hn;
function _n(e) {
  this._ += e[0];
  for (let t = 1, n = e.length; t < n; ++t) {
    this._ += arguments[t] + e[t];
  }
}
function vn(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) {
    throw Error(`invalid digits: ${e}`);
  }
  if (t > 15) {
    return _n;
  }
  let n = 10 ** t;
  return function (e) {
    this._ += e[0];
    for (let t = 1, r = e.length; t < r; ++t) {
      this._ += Math.round(arguments[t] * n) / n + e[t];
    }
  };
}
var yn = class {
  constructor(e) {
    this._x0 = this._y0 = this._x1 = this._y1 = null;
    this._ = ``;
    this._append = e == null ? _n : vn(e);
  }
  moveTo(e, t) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
  }
  closePath() {
    if (this._x1 !== null) {
      this._x1 = this._x0;
      this._y1 = this._y0;
      this._append`Z`;
    }
  }
  lineTo(e, t) {
    this._append`L${this._x1 = +e},${this._y1 = +t}`;
  }
  quadraticCurveTo(e, t, n, r) {
    this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
  }
  bezierCurveTo(e, t, n, r, i, a) {
    this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
  }
  arcTo(e, t, n, r, i) {
    e = +e;
    t = +t;
    n = +n;
    r = +r;
    i = +i;
    if (i < 0) {
      throw Error(`negative radius: ${i}`);
    }
    let a = this._x1;
    let o = this._y1;
    let s = n - e;
    let c = r - t;
    let l = a - e;
    let u = o - t;
    let d = l * l + u * u;
    if (this._x1 === null) {
      this._append`M${this._x1 = e},${this._y1 = t}`;
    } else if (d > hn) {
      if (!(Math.abs(u * s - c * l) > hn) || !i) {
        this._append`L${this._x1 = e},${this._y1 = t}`;
      } else {
        let f = n - a;
        let p = r - o;
        let m = s * s + c * c;
        let h = f * f + p * p;
        let g = Math.sqrt(m);
        let _ = Math.sqrt(d);
        let v = i * Math.tan((pn - Math.acos((m + d - h) / (g * 2 * _))) / 2);
        let y = v / _;
        let b = v / g;
        if (Math.abs(y - 1) > hn) {
          this._append`L${e + y * l},${t + y * u}`;
        }
        this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
      }
    }
  }
  arc(e, t, n, r, i, a) {
    e = +e;
    t = +t;
    n = +n;
    a = !!a;
    if (n < 0) {
      throw Error(`negative radius: ${n}`);
    }
    let o = n * Math.cos(r);
    let s = n * Math.sin(r);
    let c = e + o;
    let l = t + s;
    let u = a ^ 1;
    let d = a ? r - i : i - r;
    if (this._x1 === null) {
      this._append`M${c},${l}`;
    } else if (Math.abs(this._x1 - c) > hn || Math.abs(this._y1 - l) > hn) {
      this._append`L${c},${l}`;
    }
    if (n) {
      if (d < 0) {
        d = d % mn + mn;
      }
      if (d > gn) {
        this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}`;
      } else if (d > hn) {
        this._append`A${n},${n},0,${+(d >= pn)},${u},${this._x1 = e + n * Math.cos(i)},${this._y1 = t + n * Math.sin(i)}`;
      }
    }
  }
  rect(e, t, n, r) {
    this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
  }
  toString() {
    return this._;
  }
};
yn.prototype;
function bn(e) {
  let t = 3;
  e.digits = function (n) {
    if (!arguments.length) {
      return t;
    }
    if (n == null) {
      t = null;
    } else {
      let e = Math.floor(n);
      if (!(e >= 0)) {
        throw RangeError(`invalid digits: ${n}`);
      }
      t = e;
    }
    return e;
  };
  return () => new yn(t);
}
Array.prototype.slice;
function xn(e) {
  if (typeof e == `object` && `length` in e) {
    return e;
  } else {
    return Array.from(e);
  }
}
function Sn(e) {
  this._context = e;
}
Sn.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    if (this._line || this._line !== 0 && this._point === 1) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        if (this._line) {
          this._context.lineTo(e, t);
        } else {
          this._context.moveTo(e, t);
        }
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
    }
  }
};
function Cn(e) {
  return new Sn(e);
}
function wn(e) {
  return e[0];
}
function Tn(e) {
  return e[1];
}
function En(e, t) {
  var n = V(true);
  var r = null;
  var i = Cn;
  var a = null;
  var o = bn(s);
  e = typeof e == `function` ? e : e === undefined ? wn : V(e);
  t = typeof t == `function` ? t : t === undefined ? Tn : V(t);
  function s(s) {
    var c;
    var l = (s = xn(s)).length;
    var u;
    var d = false;
    var f;
    r ?? (a = i(f = o()));
    c = 0;
    for (; c <= l; ++c) {
      if ((!(c < l) || !n(u = s[c], c, s)) === d) {
        if (d = !d) {
          a.lineStart();
        } else {
          a.lineEnd();
        }
      }
      if (d) {
        a.point(+e(u, c, s), +t(u, c, s));
      }
    }
    if (f) {
      a = null;
      return `${f}` || null;
    }
  }
  s.x = function (t) {
    if (arguments.length) {
      e = typeof t == `function` ? t : V(+t);
      return s;
    } else {
      return e;
    }
  };
  s.y = function (e) {
    if (arguments.length) {
      t = typeof e == `function` ? e : V(+e);
      return s;
    } else {
      return t;
    }
  };
  s.defined = function (e) {
    if (arguments.length) {
      n = typeof e == `function` ? e : V(!!e);
      return s;
    } else {
      return n;
    }
  };
  s.curve = function (e) {
    if (arguments.length) {
      i = e;
      if (r != null) {
        a = i(r);
      }
      return s;
    } else {
      return i;
    }
  };
  s.context = function (e) {
    if (arguments.length) {
      if (e == null) {
        r = a = null;
      } else {
        a = i(r = e);
      }
      return s;
    } else {
      return r;
    }
  };
  return s;
}
function Dn(e, t, n) {
  var r = null;
  var i = V(true);
  var a = null;
  var o = Cn;
  var s = null;
  var c = bn(l);
  e = typeof e == `function` ? e : e === undefined ? wn : V(+e);
  t = typeof t == `function` ? t : V(t === undefined ? 0 : +t);
  n = typeof n == `function` ? n : n === undefined ? Tn : V(+n);
  function l(l) {
    var u;
    var d;
    var f;
    var p = (l = xn(l)).length;
    var m;
    var h = false;
    var g;
    var _ = Array(p);
    var v = Array(p);
    a ?? (s = o(g = c()));
    u = 0;
    for (; u <= p; ++u) {
      if ((!(u < p) || !i(m = l[u], u, l)) === h) {
        if (h = !h) {
          d = u;
          s.areaStart();
          s.lineStart();
        } else {
          s.lineEnd();
          s.lineStart();
          f = u - 1;
          for (; f >= d; --f) {
            s.point(_[f], v[f]);
          }
          s.lineEnd();
          s.areaEnd();
        }
      }
      if (h) {
        _[u] = +e(m, u, l);
        v[u] = +t(m, u, l);
        s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]);
      }
    }
    if (g) {
      s = null;
      return `${g}` || null;
    }
  }
  function u() {
    return En().defined(i).curve(o).context(a);
  }
  l.x = function (t) {
    if (arguments.length) {
      e = typeof t == `function` ? t : V(+t);
      r = null;
      return l;
    } else {
      return e;
    }
  };
  l.x0 = function (t) {
    if (arguments.length) {
      e = typeof t == `function` ? t : V(+t);
      return l;
    } else {
      return e;
    }
  };
  l.x1 = function (e) {
    if (arguments.length) {
      r = e == null ? null : typeof e == `function` ? e : V(+e);
      return l;
    } else {
      return r;
    }
  };
  l.y = function (e) {
    if (arguments.length) {
      t = typeof e == `function` ? e : V(+e);
      n = null;
      return l;
    } else {
      return t;
    }
  };
  l.y0 = function (e) {
    if (arguments.length) {
      t = typeof e == `function` ? e : V(+e);
      return l;
    } else {
      return t;
    }
  };
  l.y1 = function (e) {
    if (arguments.length) {
      n = e == null ? null : typeof e == `function` ? e : V(+e);
      return l;
    } else {
      return n;
    }
  };
  l.lineX0 = l.lineY0 = function () {
    return u().x(e).y(t);
  };
  l.lineY1 = function () {
    return u().x(e).y(n);
  };
  l.lineX1 = function () {
    return u().x(r).y(t);
  };
  l.defined = function (e) {
    if (arguments.length) {
      i = typeof e == `function` ? e : V(!!e);
      return l;
    } else {
      return i;
    }
  };
  l.curve = function (e) {
    if (arguments.length) {
      o = e;
      if (a != null) {
        s = o(a);
      }
      return l;
    } else {
      return o;
    }
  };
  l.context = function (e) {
    if (arguments.length) {
      if (e == null) {
        a = s = null;
      } else {
        s = o(a = e);
      }
      return l;
    } else {
      return a;
    }
  };
  return l;
}
var On = class {
  constructor(e, t) {
    this._context = e;
    this._x = t;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    if (this._line || this._line !== 0 && this._point === 1) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
  }
  point(e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        if (this._line) {
          this._context.lineTo(e, t);
        } else {
          this._context.moveTo(e, t);
        }
        break;
      case 1:
        this._point = 2;
      default:
        if (this._x) {
          this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t);
        } else {
          this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
        }
    }
    this._x0 = e;
    this._y0 = t;
  }
};
function kn(e) {
  return new On(e, true);
}
function An(e) {
  return new On(e, false);
}
var jn = {
  draw(e, t) {
    let n = un(t / dn);
    e.moveTo(n, 0);
    e.arc(0, 0, n, 0, fn);
  }
};
var Mn = {
  draw(e, t) {
    let n = un(t / 5) / 2;
    e.moveTo(n * -3, -n);
    e.lineTo(-n, -n);
    e.lineTo(-n, n * -3);
    e.lineTo(n, n * -3);
    e.lineTo(n, -n);
    e.lineTo(n * 3, -n);
    e.lineTo(n * 3, n);
    e.lineTo(n, n);
    e.lineTo(n, n * 3);
    e.lineTo(-n, n * 3);
    e.lineTo(-n, n);
    e.lineTo(n * -3, n);
    e.closePath();
  }
};
var Nn = un(1 / 3);
var Pn = Nn * 2;
var Fn = {
  draw(e, t) {
    let n = un(t / Pn);
    let r = n * Nn;
    e.moveTo(0, -n);
    e.lineTo(r, 0);
    e.lineTo(0, n);
    e.lineTo(-r, 0);
    e.closePath();
  }
};
var In = {
  draw(e, t) {
    let n = un(t);
    let r = -n / 2;
    e.rect(r, r, n, n);
  }
};
var Ln = 0.8908130915292852;
var Rn = ln(dn / 10) / ln(dn * 7 / 10);
var zn = ln(fn / 10) * Rn;
var Bn = -cn(fn / 10) * Rn;
var Vn = {
  draw(e, t) {
    let n = un(t * Ln);
    let r = zn * n;
    let i = Bn * n;
    e.moveTo(0, -n);
    e.lineTo(r, i);
    for (let t = 1; t < 5; ++t) {
      let a = fn * t / 5;
      let o = cn(a);
      let s = ln(a);
      e.lineTo(s * n, -o * n);
      e.lineTo(o * r - s * i, s * r + o * i);
    }
    e.closePath();
  }
};
var Hn = un(3);
var Un = {
  draw(e, t) {
    let n = -un(t / (Hn * 3));
    e.moveTo(0, n * 2);
    e.lineTo(-Hn * n, -n);
    e.lineTo(Hn * n, -n);
    e.closePath();
  }
};
var Wn = -0.5;
var Gn = un(3) / 2;
var Kn = 1 / un(12);
var qn = (Kn / 2 + 1) * 3;
var Jn = {
  draw(e, t) {
    let n = un(t / qn);
    let r = n / 2;
    let i = n * Kn;
    let a = r;
    let o = n * Kn + n;
    let s = -a;
    let c = o;
    e.moveTo(r, i);
    e.lineTo(a, o);
    e.lineTo(s, c);
    e.lineTo(Wn * r - Gn * i, Gn * r + Wn * i);
    e.lineTo(Wn * a - Gn * o, Gn * a + Wn * o);
    e.lineTo(Wn * s - Gn * c, Gn * s + Wn * c);
    e.lineTo(Wn * r + Gn * i, Wn * i - Gn * r);
    e.lineTo(Wn * a + Gn * o, Wn * o - Gn * a);
    e.lineTo(Wn * s + Gn * c, Wn * c - Gn * s);
    e.closePath();
  }
};
function Yn(e, t) {
  let n = null;
  let r = bn(i);
  e = typeof e == `function` ? e : V(e || jn);
  t = typeof t == `function` ? t : V(t === undefined ? 64 : +t);
  function i() {
    let i;
    n ||= i = r();
    e.apply(this, arguments).draw(n, +t.apply(this, arguments));
    if (i) {
      n = null;
      return `${i}` || null;
    }
  }
  i.type = function (t) {
    if (arguments.length) {
      e = typeof t == `function` ? t : V(t);
      return i;
    } else {
      return e;
    }
  };
  i.size = function (e) {
    if (arguments.length) {
      t = typeof e == `function` ? e : V(+e);
      return i;
    } else {
      return t;
    }
  };
  i.context = function (e) {
    if (arguments.length) {
      n = e ?? null;
      return i;
    } else {
      return n;
    }
  };
  return i;
}
function Xn() {}
function Zn(e, t, n) {
  e._context.bezierCurveTo((e._x0 * 2 + e._x1) / 3, (e._y0 * 2 + e._y1) / 3, (e._x0 + e._x1 * 2) / 3, (e._y0 + e._y1 * 2) / 3, (e._x0 + e._x1 * 4 + t) / 6, (e._y0 + e._y1 * 4 + n) / 6);
}
function Qn(e) {
  this._context = e;
}
Qn.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN;
    this._point = 0;
  },
  lineEnd: function () {
    switch (this._point) {
      case 3:
        Zn(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
    }
    if (this._line || this._line !== 0 && this._point === 1) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        if (this._line) {
          this._context.lineTo(e, t);
        } else {
          this._context.moveTo(e, t);
        }
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        this._context.lineTo((this._x0 * 5 + this._x1) / 6, (this._y0 * 5 + this._y1) / 6);
      default:
        Zn(this, e, t);
    }
    this._x0 = this._x1;
    this._x1 = e;
    this._y0 = this._y1;
    this._y1 = t;
  }
};
function $n(e) {
  return new Qn(e);
}
function er(e) {
  this._context = e;
}
er.prototype = {
  areaStart: Xn,
  areaEnd: Xn,
  lineStart: function () {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN;
    this._point = 0;
  },
  lineEnd: function () {
    switch (this._point) {
      case 1:
        this._context.moveTo(this._x2, this._y2);
        this._context.closePath();
        break;
      case 2:
        this._context.moveTo((this._x2 + this._x3 * 2) / 3, (this._y2 + this._y3 * 2) / 3);
        this._context.lineTo((this._x3 + this._x2 * 2) / 3, (this._y3 + this._y2 * 2) / 3);
        this._context.closePath();
        break;
      case 3:
        this.point(this._x2, this._y2);
        this.point(this._x3, this._y3);
        this.point(this._x4, this._y4);
    }
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._x2 = e;
        this._y2 = t;
        break;
      case 1:
        this._point = 2;
        this._x3 = e;
        this._y3 = t;
        break;
      case 2:
        this._point = 3;
        this._x4 = e;
        this._y4 = t;
        this._context.moveTo((this._x0 + this._x1 * 4 + e) / 6, (this._y0 + this._y1 * 4 + t) / 6);
        break;
      default:
        Zn(this, e, t);
    }
    this._x0 = this._x1;
    this._x1 = e;
    this._y0 = this._y1;
    this._y1 = t;
  }
};
function tr(e) {
  return new er(e);
}
function nr(e) {
  this._context = e;
}
nr.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN;
    this._point = 0;
  },
  lineEnd: function () {
    if (this._line || this._line !== 0 && this._point === 3) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var n = (this._x0 + this._x1 * 4 + e) / 6;
        var r = (this._y0 + this._y1 * 4 + t) / 6;
        if (this._line) {
          this._context.lineTo(n, r);
        } else {
          this._context.moveTo(n, r);
        }
        break;
      case 3:
        this._point = 4;
      default:
        Zn(this, e, t);
    }
    this._x0 = this._x1;
    this._x1 = e;
    this._y0 = this._y1;
    this._y1 = t;
  }
};
function rr(e) {
  return new nr(e);
}
function ir(e) {
  this._context = e;
}
ir.prototype = {
  areaStart: Xn,
  areaEnd: Xn,
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    if (this._point) {
      this._context.closePath();
    }
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    if (this._point) {
      this._context.lineTo(e, t);
    } else {
      this._point = 1;
      this._context.moveTo(e, t);
    }
  }
};
function ar(e) {
  return new ir(e);
}
function or(e) {
  if (e < 0) {
    return -1;
  } else {
    return 1;
  }
}
function sr(e, t, n) {
  var r = e._x1 - e._x0;
  var i = t - e._x1;
  var a = (e._y1 - e._y0) / (r || i < 0 && -0);
  var o = (n - e._y1) / (i || r < 0 && -0);
  var s = (a * i + o * r) / (r + i);
  return (or(a) + or(o)) * Math.min(Math.abs(a), Math.abs(o), Math.abs(s) * 0.5) || 0;
}
function cr(e, t) {
  var n = e._x1 - e._x0;
  if (n) {
    return ((e._y1 - e._y0) * 3 / n - t) / 2;
  } else {
    return t;
  }
}
function lr(e, t, n) {
  var r = e._x0;
  var i = e._y0;
  var a = e._x1;
  var o = e._y1;
  var s = (a - r) / 3;
  e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function ur(e) {
  this._context = e;
}
ur.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
    this._point = 0;
  },
  lineEnd: function () {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        lr(this, this._t0, cr(this, this._t0));
    }
    if (this._line || this._line !== 0 && this._point === 1) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
  },
  point: function (e, t) {
    var n = NaN;
    e = +e;
    t = +t;
    if (e !== this._x1 || t !== this._y1) {
      switch (this._point) {
        case 0:
          this._point = 1;
          if (this._line) {
            this._context.lineTo(e, t);
          } else {
            this._context.moveTo(e, t);
          }
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3;
          lr(this, cr(this, n = sr(this, e, t)), n);
          break;
        default:
          lr(this, this._t0, n = sr(this, e, t));
      }
      this._x0 = this._x1;
      this._x1 = e;
      this._y0 = this._y1;
      this._y1 = t;
      this._t0 = n;
    }
  }
};
function dr(e) {
  this._context = new fr(e);
}
(dr.prototype = Object.create(ur.prototype)).point = function (e, t) {
  ur.prototype.point.call(this, t, e);
};
function fr(e) {
  this._context = e;
}
fr.prototype = {
  moveTo: function (e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function () {
    this._context.closePath();
  },
  lineTo: function (e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function (e, t, n, r, i, a) {
    this._context.bezierCurveTo(t, e, r, n, a, i);
  }
};
function pr(e) {
  return new ur(e);
}
function mr(e) {
  return new dr(e);
}
function hr(e) {
  this._context = e;
}
hr.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._x = [];
    this._y = [];
  },
  lineEnd: function () {
    var e = this._x;
    var t = this._y;
    var n = e.length;
    if (n) {
      if (this._line) {
        this._context.lineTo(e[0], t[0]);
      } else {
        this._context.moveTo(e[0], t[0]);
      }
      if (n === 2) {
        this._context.lineTo(e[1], t[1]);
      } else {
        var r = gr(e);
        var i = gr(t);
        for (var a = 0, o = 1; o < n; ++a, ++o) {
          this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
        }
      }
    }
    if (this._line || this._line !== 0 && n === 1) {
      this._context.closePath();
    }
    this._line = 1 - this._line;
    this._x = this._y = null;
  },
  point: function (e, t) {
    this._x.push(+e);
    this._y.push(+t);
  }
};
function gr(e) {
  var t;
  var n = e.length - 1;
  var r;
  var i = Array(n);
  var a = Array(n);
  var o = Array(n);
  i[0] = 0;
  a[0] = 2;
  o[0] = e[0] + e[1] * 2;
  t = 1;
  for (; t < n - 1; ++t) {
    i[t] = 1;
    a[t] = 4;
    o[t] = e[t] * 4 + e[t + 1] * 2;
  }
  i[n - 1] = 2;
  a[n - 1] = 7;
  o[n - 1] = e[n - 1] * 8 + e[n];
  t = 1;
  for (; t < n; ++t) {
    r = i[t] / a[t - 1];
    a[t] -= r;
    o[t] -= r * o[t - 1];
  }
  i[n - 1] = o[n - 1] / a[n - 1];
  t = n - 2;
  for (; t >= 0; --t) {
    i[t] = (o[t] - i[t + 1]) / a[t];
  }
  a[n - 1] = (e[n] + i[n - 1]) / 2;
  t = 0;
  for (; t < n - 1; ++t) {
    a[t] = e[t + 1] * 2 - i[t + 1];
  }
  return [i, a];
}
function _r(e) {
  return new hr(e);
}
function vr(e, t) {
  this._context = e;
  this._t = t;
}
vr.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._x = this._y = NaN;
    this._point = 0;
  },
  lineEnd: function () {
    if (this._t > 0 && this._t < 1 && this._point === 2) {
      this._context.lineTo(this._x, this._y);
    }
    if (this._line || this._line !== 0 && this._point === 1) {
      this._context.closePath();
    }
    if (this._line >= 0) {
      this._t = 1 - this._t;
      this._line = 1 - this._line;
    }
  },
  point: function (e, t) {
    e = +e;
    t = +t;
    switch (this._point) {
      case 0:
        this._point = 1;
        if (this._line) {
          this._context.lineTo(e, t);
        } else {
          this._context.moveTo(e, t);
        }
        break;
      case 1:
        this._point = 2;
      default:
        if (this._t <= 0) {
          this._context.lineTo(this._x, t);
          this._context.lineTo(e, t);
        } else {
          var n = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(n, this._y);
          this._context.lineTo(n, t);
        }
    }
    this._x = e;
    this._y = t;
  }
};
function yr(e) {
  return new vr(e, 0.5);
}
function br(e) {
  return new vr(e, 0);
}
function xr(e) {
  return new vr(e, 1);
}
function Sr(e, t) {
  if ((o = e.length) > 1) {
    for (var n = 1, r, i, a = e[t[0]], o, s = a.length; n < o; ++n) {
      i = a;
      a = e[t[n]];
      r = 0;
      for (; r < s; ++r) {
        a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
      }
    }
  }
}
function Cr(e) {
  for (var t = e.length, n = Array(t); --t >= 0;) {
    n[t] = t;
  }
  return n;
}
function wr(e, t) {
  return e[t];
}
function Tr(e) {
  let t = [];
  t.key = e;
  return t;
}
function Er() {
  var e = V([]);
  var t = Cr;
  var n = Sr;
  var r = wr;
  function i(i) {
    var a = Array.from(e.apply(this, arguments), Tr);
    var o;
    var s = a.length;
    var c = -1;
    var l;
    for (let e of i) {
      o = 0;
      ++c;
      for (; o < s; ++o) {
        (a[o][c] = [0, +r(e, a[o].key, c, i)]).data = e;
      }
    }
    o = 0;
    l = xn(t(a));
    for (; o < s; ++o) {
      a[l[o]].index = o;
    }
    n(a, l);
    return a;
  }
  i.keys = function (t) {
    if (arguments.length) {
      e = typeof t == `function` ? t : V(Array.from(t));
      return i;
    } else {
      return e;
    }
  };
  i.value = function (e) {
    if (arguments.length) {
      r = typeof e == `function` ? e : V(+e);
      return i;
    } else {
      return r;
    }
  };
  i.order = function (e) {
    if (arguments.length) {
      t = e == null ? Cr : typeof e == `function` ? e : V(Array.from(e));
      return i;
    } else {
      return t;
    }
  };
  i.offset = function (e) {
    if (arguments.length) {
      n = e ?? Sr;
      return i;
    } else {
      return n;
    }
  };
  return i;
}
function Dr(e, t) {
  if ((r = e.length) > 0) {
    var n;
    var r;
    for (var i = 0, a = e[0].length, o; i < a; ++i) {
      for (o = n = 0; n < r; ++n) {
        o += e[n][i][1] || 0;
      }
      if (o) {
        for (n = 0; n < r; ++n) {
          e[n][i][1] /= o;
        }
      }
    }
    Sr(e, t);
  }
}
function Or(e, t) {
  if ((i = e.length) > 0) {
    for (var n = 0, r = e[t[0]], i, a = r.length; n < a; ++n) {
      for (var o = 0, s = 0; o < i; ++o) {
        s += e[o][n][1] || 0;
      }
      r[n][1] += r[n][0] = -s / 2;
    }
    Sr(e, t);
  }
}
function kr(e, t) {
  if ((o = e.length) > 0 && (a = (i = e[t[0]]).length) > 0) {
    var n = 0;
    for (var r = 1, i, a, o; r < a; ++r) {
      for (var s = 0, c = 0, l = 0; s < o; ++s) {
        var u = e[t[s]];
        var d = u[r][1] || 0;
        var f = (d - (u[r - 1][1] || 0)) / 2;
        for (var p = 0; p < s; ++p) {
          var m = e[t[p]];
          var h = m[r][1] || 0;
          var g = m[r - 1][1] || 0;
          f += h - g;
        }
        c += d;
        l += f * d;
      }
      i[r - 1][1] += i[r - 1][0] = n;
      if (c) {
        n -= l / c;
      }
    }
    i[r - 1][1] += i[r - 1][0] = n;
    Sr(e, t);
  }
}
var Ar = o(sn());
function jr(e) {
  "@babel/helpers - typeof";

  jr = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return jr(e);
}
var Mr = [`type`, `size`, `sizeType`];
function Nr() {
  Nr = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Nr.apply(this, arguments);
}
function Pr(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Fr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Pr(Object(n), true).forEach(function (t) {
        Ir(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Pr(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Ir(e, t, n) {
  t = Lr(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Lr(e) {
  var t = Rr(e, `string`);
  if (jr(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Rr(e, t) {
  if (jr(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (jr(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function zr(e, t) {
  if (e == null) {
    return {};
  }
  var n = Br(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Br(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
var Vr = {
  symbolCircle: jn,
  symbolCross: Mn,
  symbolDiamond: Fn,
  symbolSquare: In,
  symbolStar: Vn,
  symbolTriangle: Un,
  symbolWye: Jn
};
var Hr = Math.PI / 180;
function Ur(e) {
  return Vr[`symbol${(0, Ar.default)(e)}`] || jn;
}
function Wr(e, t, n) {
  if (t === `area`) {
    return e;
  }
  switch (n) {
    case `cross`:
      return e * 5 * e / 9;
    case `diamond`:
      return e * 0.5 * e / Math.sqrt(3);
    case `square`:
      return e * e;
    case `star`:
      var r = Hr * 18;
      return e * 1.25 * e * (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2);
    case `triangle`:
      return Math.sqrt(3) * e * e / 4;
    case `wye`:
      return (21 - Math.sqrt(3) * 10) * e * e / 8;
    default:
      return Math.PI * e * e / 4;
  }
}
function Gr(e, t) {
  Vr[`symbol${(0, Ar.default)(e)}`] = t;
}
function Kr(e) {
  var t = e.type;
  var n = t === undefined ? `circle` : t;
  var r = e.size;
  var i = r === undefined ? 64 : r;
  var a = e.sizeType;
  var o = a === undefined ? `area` : a;
  var c = Fr(Fr({}, zr(e, Mr)), {}, {
    type: n,
    size: i,
    sizeType: o
  });
  function l() {
    var e = Ur(n);
    return Yn().type(e).size(Wr(i, o, n))();
  }
  var u = c.className;
  var d = c.cx;
  var f = c.cy;
  var p = z(c, true);
  if (d === +d && f === +f && i === +i) {
    return L.createElement(`path`, Nr({}, p, {
      className: s(`recharts-symbols`, u),
      transform: `translate(${d}, ${f})`,
      d: l()
    }));
  } else {
    return null;
  }
}
Kr.registerSymbol = Gr;
function qr(e) {
  "@babel/helpers - typeof";

  qr = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return qr(e);
}
function Jr() {
  Jr = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Jr.apply(this, arguments);
}
function Yr(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Xr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Yr(Object(n), true).forEach(function (t) {
        si(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Yr(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Zr(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function Qr(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, ci(r.key), r);
  }
}
function $r(e, t, n) {
  if (t) {
    Qr(e.prototype, t);
  }
  if (n) {
    Qr(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function ei(e, t, n) {
  t = ii(t);
  return ti(e, ri() ? Reflect.construct(t, n || [], ii(e).constructor) : t.apply(e, n));
}
function ti(e, t) {
  if (t && (qr(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return ni(e);
}
function ni(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function ri() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (ri = function () {
    return !!e;
  })();
}
function ii(e) {
  ii = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return ii(e);
}
function ai(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    oi(e, t);
  }
}
function oi(e, t) {
  oi = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return oi(e, t);
}
function si(e, t, n) {
  t = ci(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function ci(e) {
  var t = li(e, `string`);
  if (qr(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function li(e, t) {
  if (qr(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (qr(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ui = 32;
var di = function (e) {
  function t() {
    Zr(this, t);
    return ei(this, t, arguments);
  }
  ai(t, e);
  return $r(t, [{
    key: `renderIcon`,
    value: function (e) {
      var t = this.props.inactiveColor;
      var n = ui / 2;
      var r = ui / 6;
      var i = ui / 3;
      var a = e.inactive ? t : e.color;
      if (e.type === `plainline`) {
        return L.createElement(`line`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: a,
          strokeDasharray: e.payload.strokeDasharray,
          x1: 0,
          y1: n,
          x2: ui,
          y2: n,
          className: `recharts-legend-icon`
        });
      }
      if (e.type === `line`) {
        return L.createElement(`path`, {
          strokeWidth: 4,
          fill: `none`,
          stroke: a,
          d: `M0,${n}h${i}
            A${r},${r},0,1,1,${i * 2},${n}
            H${ui}M${i * 2},${n}
            A${r},${r},0,1,1,${i},${n}`,
          className: `recharts-legend-icon`
        });
      }
      if (e.type === `rect`) {
        return L.createElement(`path`, {
          stroke: `none`,
          fill: a,
          d: `M0,${ui / 8}h${ui}v${ui * 3 / 4}h${-ui}z`,
          className: `recharts-legend-icon`
        });
      }
      if (L.isValidElement(e.legendIcon)) {
        var o = Xr({}, e);
        delete o.legendIcon;
        return L.cloneElement(e.legendIcon, o);
      }
      return L.createElement(Kr, {
        fill: a,
        cx: n,
        cy: n,
        size: ui,
        sizeType: `diameter`,
        type: e.type
      });
    }
  }, {
    key: `renderItems`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.payload;
      var r = t.iconSize;
      var i = t.layout;
      var a = t.formatter;
      var o = t.inactiveColor;
      var c = {
        x: 0,
        y: 0,
        width: ui,
        height: ui
      };
      var l = {
        display: i === `horizontal` ? `inline-block` : `block`,
        marginRight: 10
      };
      var u = {
        display: `inline-block`,
        verticalAlign: `middle`,
        marginRight: 4
      };
      return n.map(function (t, n) {
        var i = t.formatter || a;
        var d = s(si(si({
          "recharts-legend-item": true
        }, `legend-item-${n}`, true), `inactive`, t.inactive));
        if (t.type === `none`) {
          return null;
        }
        var f = (0, R.default)(t.value) ? null : t.value;
        (0, R.default)(t.value);
        var p = t.inactive ? o : t.color;
        return L.createElement(`li`, Jr({
          className: d,
          style: l,
          key: `legend-item-${n}`
        }, St(e.props, t, n)), L.createElement(Jt, {
          width: r,
          height: r,
          viewBox: c,
          style: u
        }, e.renderIcon(t)), L.createElement(`span`, {
          className: `recharts-legend-item-text`,
          style: {
            color: p
          }
        }, i ? i(f, t, n) : f));
      });
    }
  }, {
    key: `render`,
    value: function () {
      var e = this.props;
      var t = e.payload;
      var n = e.layout;
      var r = e.align;
      if (!t || !t.length) {
        return null;
      }
      var i = {
        padding: 0,
        margin: 0,
        textAlign: n === `horizontal` ? r : `left`
      };
      return L.createElement(`ul`, {
        className: `recharts-default-legend`,
        style: i
      }, this.renderItems());
    }
  }]);
}(L.PureComponent);
si(di, `displayName`, `Legend`);
si(di, `defaultProps`, {
  iconSize: 14,
  layout: `horizontal`,
  align: `center`,
  verticalAlign: `middle`,
  inactiveColor: `#ccc`
});
var fi = n((e, t) => {
  var n = Te();
  function r() {
    this.__data__ = new n();
    this.size = 0;
  }
  t.exports = r;
});
var pi = n((e, t) => {
  function n(e) {
    var t = this.__data__;
    var n = t.delete(e);
    this.size = t.size;
    return n;
  }
  t.exports = n;
});
var mi = n((e, t) => {
  function n(e) {
    return this.__data__.get(e);
  }
  t.exports = n;
});
var hi = n((e, t) => {
  function n(e) {
    return this.__data__.has(e);
  }
  t.exports = n;
});
var gi = n((e, t) => {
  var n = Te();
  var r = Ee();
  var i = Pe();
  var a = 200;
  function o(e, t) {
    var o = this.__data__;
    if (o instanceof n) {
      var s = o.__data__;
      if (!r || s.length < a - 1) {
        s.push([e, t]);
        this.size = ++o.size;
        return this;
      }
      o = this.__data__ = new i(s);
    }
    o.set(e, t);
    this.size = o.size;
    return this;
  }
  t.exports = o;
});
var _i = n((e, t) => {
  var n = Te();
  var r = fi();
  var i = pi();
  var a = mi();
  var o = hi();
  var s = gi();
  function c(e) {
    var t = this.__data__ = new n(e);
    this.size = t.size;
  }
  c.prototype.clear = r;
  c.prototype.delete = i;
  c.prototype.get = a;
  c.prototype.has = o;
  c.prototype.set = s;
  t.exports = c;
});
var vi = n((e, t) => {
  function n(e) {
    this.__data__.set(e, `__lodash_hash_undefined__`);
    return this;
  }
  t.exports = n;
});
var yi = n((e, t) => {
  function n(e) {
    return this.__data__.has(e);
  }
  t.exports = n;
});
var bi = n((e, t) => {
  var n = Pe();
  var r = vi();
  var i = yi();
  function a(e) {
    var t = -1;
    var r = e == null ? 0 : e.length;
    for (this.__data__ = new n(); ++t < r;) {
      this.add(e[t]);
    }
  }
  a.prototype.add = a.prototype.push = r;
  a.prototype.has = i;
  t.exports = a;
});
var xi = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) {
      if (t(e[n], n, e)) {
        return true;
      }
    }
    return false;
  }
  t.exports = n;
});
var Si = n((e, t) => {
  function n(e, t) {
    return e.has(t);
  }
  t.exports = n;
});
var Ci = n((e, t) => {
  var n = bi();
  var r = xi();
  var i = Si();
  var a = 1;
  var o = 2;
  function s(e, t, s, c, l, u) {
    var d = s & a;
    var f = e.length;
    var p = t.length;
    if (f != p && (!d || !(p > f))) {
      return false;
    }
    var m = u.get(e);
    var h = u.get(t);
    if (m && h) {
      return m == t && h == e;
    }
    var g = -1;
    var _ = true;
    var v = s & o ? new n() : undefined;
    u.set(e, t);
    u.set(t, e);
    while (++g < f) {
      var y = e[g];
      var b = t[g];
      if (c) {
        var x = d ? c(b, y, g, t, e, u) : c(y, b, g, e, t, u);
      }
      if (x !== undefined) {
        if (x) {
          continue;
        }
        _ = false;
        break;
      }
      if (v) {
        if (!r(t, function (e, t) {
          if (!i(v, t) && (y === e || l(y, e, s, c, u))) {
            return v.push(t);
          }
        })) {
          _ = false;
          break;
        }
      } else if (y !== b && !l(y, b, s, c, u)) {
        _ = false;
        break;
      }
    }
    u.delete(e);
    u.delete(t);
    return _;
  }
  t.exports = s;
});
var wi = n((e, t) => {
  t.exports = k().Uint8Array;
});
var Ti = n((e, t) => {
  function n(e) {
    var t = -1;
    var n = Array(e.size);
    e.forEach(function (e, r) {
      n[++t] = [r, e];
    });
    return n;
  }
  t.exports = n;
});
var Ei = n((e, t) => {
  function n(e) {
    var t = -1;
    var n = Array(e.size);
    e.forEach(function (e) {
      n[++t] = e;
    });
    return n;
  }
  t.exports = n;
});
var Di = n((e, t) => {
  var n = A();
  var r = wi();
  var i = ye();
  var a = Ci();
  var o = Ti();
  var s = Ei();
  var c = 1;
  var l = 2;
  var u = `[object Boolean]`;
  var d = `[object Date]`;
  var f = `[object Error]`;
  var p = `[object Map]`;
  var m = `[object Number]`;
  var h = `[object RegExp]`;
  var g = `[object Set]`;
  var _ = `[object String]`;
  var v = `[object Symbol]`;
  var y = `[object ArrayBuffer]`;
  var b = `[object DataView]`;
  var x = n ? n.prototype : undefined;
  var S = x ? x.valueOf : undefined;
  function C(e, t, n, x, C, w, T) {
    switch (n) {
      case b:
        if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) {
          return false;
        }
        e = e.buffer;
        t = t.buffer;
      case y:
        return e.byteLength == t.byteLength && !!w(new r(e), new r(t));
      case u:
      case d:
      case m:
        return i(+e, +t);
      case f:
        return e.name == t.name && e.message == t.message;
      case h:
      case _:
        return e == `${t}`;
      case p:
        var E = o;
      case g:
        var D = x & c;
        E ||= s;
        if (e.size != t.size && !D) {
          return false;
        }
        var O = T.get(e);
        if (O) {
          return O == t;
        }
        x |= l;
        T.set(e, t);
        var k = a(E(e), E(t), x, C, w, T);
        T.delete(e);
        return k;
      case v:
        if (S) {
          return S.call(e) == S.call(t);
        }
    }
    return false;
  }
  t.exports = C;
});
var Oi = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = t.length, i = e.length; ++n < r;) {
      e[i + n] = t[n];
    }
    return e;
  }
  t.exports = n;
});
var ki = n((e, t) => {
  var n = Oi();
  var r = D();
  function i(e, t, i) {
    var a = t(e);
    if (r(e)) {
      return a;
    } else {
      return n(a, i(e));
    }
  }
  t.exports = i;
});
var Ai = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = e == null ? 0 : e.length, i = 0, a = []; ++n < r;) {
      var o = e[n];
      if (t(o, n, e)) {
        a[i++] = o;
      }
    }
    return a;
  }
  t.exports = n;
});
var ji = n((e, t) => {
  function n() {
    return [];
  }
  t.exports = n;
});
var Mi = n((e, t) => {
  var n = Ai();
  var r = ji();
  var i = Object.prototype.propertyIsEnumerable;
  var a = Object.getOwnPropertySymbols;
  t.exports = a ? function (e) {
    if (e == null) {
      return [];
    } else {
      e = Object(e);
      return n(a(e), function (t) {
        return i.call(e, t);
      });
    }
  } : r;
});
var Ni = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = Array(e); ++n < e;) {
      r[n] = t(n);
    }
    return r;
  }
  t.exports = n;
});
var Pi = n((e, t) => {
  var n = M();
  var r = N();
  var i = `[object Arguments]`;
  function a(e) {
    return r(e) && n(e) == i;
  }
  t.exports = a;
});
var Fi = n((e, t) => {
  var n = Pi();
  var r = N();
  var i = Object.prototype;
  var a = i.hasOwnProperty;
  var o = i.propertyIsEnumerable;
  t.exports = n(function () {
    return arguments;
  }()) ? n : function (e) {
    return r(e) && a.call(e, `callee`) && !o.call(e, `callee`);
  };
});
var Ii = n((e, t) => {
  function n() {
    return false;
  }
  t.exports = n;
});
var Li = n((e, t) => {
  var n = k();
  var r = Ii();
  var i = typeof e == `object` && e && !e.nodeType && e;
  var a = i && typeof t == `object` && t && !t.nodeType && t;
  var o = a && a.exports === i ? n.Buffer : undefined;
  t.exports = (o ? o.isBuffer : undefined) || r;
});
var Ri = n((e, t) => {
  var n = /^(?:0|[1-9]\d*)$/;
  function r(e, t) {
    var r = typeof e;
    t ??= 9007199254740991;
    return !!t && (r == `number` || r != `symbol` && n.test(e)) && e > -1 && e % 1 == 0 && e < t;
  }
  t.exports = r;
});
var zi = n((e, t) => {
  function n(e) {
    return typeof e == `number` && e > -1 && e % 1 == 0 && e <= 9007199254740991;
  }
  t.exports = n;
});
var Bi = n((e, t) => {
  var n = M();
  var r = zi();
  var i = N();
  var a = `[object Arguments]`;
  var o = `[object Array]`;
  var s = `[object Boolean]`;
  var c = `[object Date]`;
  var l = `[object Error]`;
  var u = `[object Function]`;
  var d = `[object Map]`;
  var f = `[object Number]`;
  var p = `[object Object]`;
  var m = `[object RegExp]`;
  var h = `[object Set]`;
  var g = `[object String]`;
  var _ = `[object WeakMap]`;
  var v = `[object ArrayBuffer]`;
  var y = `[object DataView]`;
  var b = `[object Float32Array]`;
  var x = `[object Float64Array]`;
  var S = `[object Int8Array]`;
  var C = `[object Int16Array]`;
  var w = `[object Int32Array]`;
  var T = `[object Uint8Array]`;
  var E = `[object Uint8ClampedArray]`;
  var D = `[object Uint16Array]`;
  var O = `[object Uint32Array]`;
  var k = {};
  k[b] = k[x] = k[S] = k[C] = k[w] = k[T] = k[E] = k[D] = k[O] = true;
  k[a] = k[o] = k[v] = k[s] = k[y] = k[c] = k[l] = k[u] = k[d] = k[f] = k[p] = k[m] = k[h] = k[g] = k[_] = false;
  function A(e) {
    return i(e) && r(e.length) && !!k[n(e)];
  }
  t.exports = A;
});
var Vi = n((e, t) => {
  function n(e) {
    return function (t) {
      return e(t);
    };
  }
  t.exports = n;
});
var Hi = n((e, t) => {
  var n = O();
  var r = typeof e == `object` && e && !e.nodeType && e;
  var i = r && typeof t == `object` && t && !t.nodeType && t;
  var a = i && i.exports === r && n.process;
  t.exports = function () {
    try {
      return i && i.require && i.require(`util`).types || a && a.binding && a.binding(`util`);
    } catch {}
  }();
});
var Ui = n((e, t) => {
  var n = Bi();
  var r = Vi();
  var i = Hi();
  var a = i && i.isTypedArray;
  t.exports = a ? r(a) : n;
});
var Wi = n((e, t) => {
  var n = Ni();
  var r = Fi();
  var i = D();
  var a = Li();
  var o = Ri();
  var s = Ui();
  var c = Object.prototype.hasOwnProperty;
  function l(e, t) {
    var l = i(e);
    var u = !l && r(e);
    var d = !l && !u && a(e);
    var f = !l && !u && !d && s(e);
    var p = l || u || d || f;
    var m = p ? n(e.length, String) : [];
    var h = m.length;
    for (var g in e) {
      if ((t || c.call(e, g)) && (!p || g != `length` && (!d || g != `offset` && g != `parent`) && (!f || g != `buffer` && g != `byteLength` && g != `byteOffset`) && !o(g, h))) {
        m.push(g);
      }
    }
    return m;
  }
  t.exports = l;
});
var Gi = n((e, t) => {
  var n = Object.prototype;
  function r(e) {
    var t = e && e.constructor;
    return e === (typeof t == `function` && t.prototype || n);
  }
  t.exports = r;
});
var Ki = n((e, t) => {
  function n(e, t) {
    return function (n) {
      return e(t(n));
    };
  }
  t.exports = n;
});
var qi = n((e, t) => {
  t.exports = Ki()(Object.keys, Object);
});
var Ji = n((e, t) => {
  var n = Gi();
  var r = qi();
  var i = Object.prototype.hasOwnProperty;
  function a(e) {
    if (!n(e)) {
      return r(e);
    }
    var t = [];
    for (var a in Object(e)) {
      if (i.call(e, a) && a != `constructor`) {
        t.push(a);
      }
    }
    return t;
  }
  t.exports = a;
});
var Yi = n((e, t) => {
  var n = ie();
  var r = zi();
  function i(e) {
    return e != null && r(e.length) && !n(e);
  }
  t.exports = i;
});
var Xi = n((e, t) => {
  var n = Wi();
  var r = Ji();
  var i = Yi();
  function a(e) {
    if (i(e)) {
      return n(e);
    } else {
      return r(e);
    }
  }
  t.exports = a;
});
var Zi = n((e, t) => {
  var n = ki();
  var r = Mi();
  var i = Xi();
  function a(e) {
    return n(e, i, r);
  }
  t.exports = a;
});
var Qi = n((e, t) => {
  var n = Zi();
  var r = 1;
  var i = Object.prototype.hasOwnProperty;
  function a(e, t, a, o, s, c) {
    var l = a & r;
    var u = n(e);
    var d = u.length;
    if (d != n(t).length && !l) {
      return false;
    }
    for (var f = d; f--;) {
      var p = u[f];
      if (!(l ? p in t : i.call(t, p))) {
        return false;
      }
    }
    var m = c.get(e);
    var h = c.get(t);
    if (m && h) {
      return m == t && h == e;
    }
    var g = true;
    c.set(e, t);
    c.set(t, e);
    var _ = l;
    for (; ++f < d;) {
      p = u[f];
      var v = e[p];
      var y = t[p];
      if (o) {
        var b = l ? o(y, v, p, t, e, c) : o(v, y, p, e, t, c);
      }
      if (!(b === undefined ? v === y || s(v, y, a, o, c) : b)) {
        g = false;
        break;
      }
      _ ||= p == `constructor`;
    }
    if (g && !_) {
      var x = e.constructor;
      var S = t.constructor;
      if (x != S && `constructor` in e && `constructor` in t && (typeof x != `function` || !(x instanceof x) || typeof S != `function` || !(S instanceof S))) {
        g = false;
      }
    }
    c.delete(e);
    c.delete(t);
    return g;
  }
  t.exports = a;
});
var $i = n((e, t) => {
  t.exports = ue()(k(), `DataView`);
});
var ea = n((e, t) => {
  t.exports = ue()(k(), `Promise`);
});
var ta = n((e, t) => {
  t.exports = ue()(k(), `Set`);
});
var na = n((e, t) => {
  t.exports = ue()(k(), `WeakMap`);
});
var ra = n((e, t) => {
  var n = $i();
  var r = Ee();
  var i = ea();
  var a = ta();
  var o = na();
  var s = M();
  var c = se();
  var l = `[object Map]`;
  var u = `[object Object]`;
  var d = `[object Promise]`;
  var f = `[object Set]`;
  var p = `[object WeakMap]`;
  var m = `[object DataView]`;
  var h = c(n);
  var g = c(r);
  var _ = c(i);
  var v = c(a);
  var y = c(o);
  var b = s;
  if (n && b(new n(new ArrayBuffer(1))) != m || r && b(new r()) != l || i && b(i.resolve()) != d || a && b(new a()) != f || o && b(new o()) != p) {
    b = function (e) {
      var t = s(e);
      var n = t == u ? e.constructor : undefined;
      var r = n ? c(n) : ``;
      if (r) {
        switch (r) {
          case h:
            return m;
          case g:
            return l;
          case _:
            return d;
          case v:
            return f;
          case y:
            return p;
        }
      }
      return t;
    };
  }
  t.exports = b;
});
var ia = n((e, t) => {
  var n = _i();
  var r = Ci();
  var i = Di();
  var a = Qi();
  var o = ra();
  var s = D();
  var c = Li();
  var l = Ui();
  var u = 1;
  var d = `[object Arguments]`;
  var f = `[object Array]`;
  var p = `[object Object]`;
  var m = Object.prototype.hasOwnProperty;
  function h(e, t, h, g, _, v) {
    var y = s(e);
    var b = s(t);
    var x = y ? f : o(e);
    var S = b ? f : o(t);
    x = x == d ? p : x;
    S = S == d ? p : S;
    var C = x == p;
    var w = S == p;
    var T = x == S;
    if (T && c(e)) {
      if (!c(t)) {
        return false;
      }
      y = true;
      C = false;
    }
    if (T && !C) {
      v ||= new n();
      if (y || l(e)) {
        return r(e, t, h, g, _, v);
      } else {
        return i(e, t, x, h, g, _, v);
      }
    }
    if (!(h & u)) {
      var E = C && m.call(e, `__wrapped__`);
      var D = w && m.call(t, `__wrapped__`);
      if (E || D) {
        var O = E ? e.value() : e;
        var k = D ? t.value() : t;
        v ||= new n();
        return _(O, k, h, g, v);
      }
    }
    if (T) {
      v ||= new n();
      return a(e, t, h, g, _, v);
    } else {
      return false;
    }
  }
  t.exports = h;
});
var aa = n((e, t) => {
  var n = ia();
  var r = N();
  function i(e, t, a, o, s) {
    if (e === t) {
      return true;
    } else if (e == null || t == null || !r(e) && !r(t)) {
      return e !== e && t !== t;
    } else {
      return n(e, t, a, o, i, s);
    }
  }
  t.exports = i;
});
var oa = n((e, t) => {
  var n = _i();
  var r = aa();
  var i = 1;
  var a = 2;
  function o(e, t, o, s) {
    var c = o.length;
    var l = c;
    var u = !s;
    if (e == null) {
      return !l;
    }
    for (e = Object(e); c--;) {
      var d = o[c];
      if (u && d[2] ? d[1] !== e[d[0]] : !(d[0] in e)) {
        return false;
      }
    }
    while (++c < l) {
      d = o[c];
      var f = d[0];
      var p = e[f];
      var m = d[1];
      if (u && d[2]) {
        if (p === undefined && !(f in e)) {
          return false;
        }
      } else {
        var h = new n();
        if (s) {
          var g = s(p, m, f, e, t, h);
        }
        if (!(g === undefined ? r(m, p, i | a, s, h) : g)) {
          return false;
        }
      }
    }
    return true;
  }
  t.exports = o;
});
var sa = n((e, t) => {
  var n = re();
  function r(e) {
    return e === e && !n(e);
  }
  t.exports = r;
});
var ca = n((e, t) => {
  var n = sa();
  var r = Xi();
  function i(e) {
    var t = r(e);
    for (var i = t.length; i--;) {
      var a = t[i];
      var o = e[a];
      t[i] = [a, o, n(o)];
    }
    return t;
  }
  t.exports = i;
});
var la = n((e, t) => {
  function n(e, t) {
    return function (n) {
      return n != null && n[e] === t && (t !== undefined || e in Object(n));
    };
  }
  t.exports = n;
});
var ua = n((e, t) => {
  var n = oa();
  var r = ca();
  var i = la();
  function a(e) {
    var t = r(e);
    if (t.length == 1 && t[0][2]) {
      return i(t[0][0], t[0][1]);
    } else {
      return function (r) {
        return r === e || n(r, e, t);
      };
    }
  }
  t.exports = a;
});
var da = n((e, t) => {
  function n(e, t) {
    return e != null && t in Object(e);
  }
  t.exports = n;
});
var fa = n((e, t) => {
  var n = Ve();
  var r = Fi();
  var i = D();
  var a = Ri();
  var o = zi();
  var s = He();
  function c(e, t, c) {
    t = n(t, e);
    for (var l = -1, u = t.length, d = false; ++l < u;) {
      var f = s(t[l]);
      if (!(d = e != null && c(e, f))) {
        break;
      }
      e = e[f];
    }
    if (d || ++l != u) {
      return d;
    } else {
      u = e == null ? 0 : e.length;
      return !!u && o(u) && a(f, u) && (i(e) || r(e));
    }
  }
  t.exports = c;
});
var pa = n((e, t) => {
  var n = da();
  var r = fa();
  function i(e, t) {
    return e != null && r(e, t, n);
  }
  t.exports = i;
});
var ma = n((e, t) => {
  var n = aa();
  var r = We();
  var i = pa();
  var a = ne();
  var o = sa();
  var s = la();
  var c = He();
  var l = 1;
  var u = 2;
  function d(e, t) {
    if (a(e) && o(t)) {
      return s(c(e), t);
    } else {
      return function (a) {
        var o = r(a, e);
        if (o === undefined && o === t) {
          return i(a, e);
        } else {
          return n(t, o, l | u);
        }
      };
    }
  }
  t.exports = d;
});
var ha = n((e, t) => {
  function n(e) {
    return e;
  }
  t.exports = n;
});
var ga = n((e, t) => {
  function n(e) {
    return function (t) {
      return t?.[e];
    };
  }
  t.exports = n;
});
var _a = n((e, t) => {
  var n = Ue();
  function r(e) {
    return function (t) {
      return n(t, e);
    };
  }
  t.exports = r;
});
var va = n((e, t) => {
  var n = ga();
  var r = _a();
  var i = ne();
  var a = He();
  function o(e) {
    if (i(e)) {
      return n(a(e));
    } else {
      return r(e);
    }
  }
  t.exports = o;
});
var ya = n((e, t) => {
  var n = ua();
  var r = ma();
  var i = ha();
  var a = D();
  var o = va();
  function s(e) {
    if (typeof e == `function`) {
      return e;
    } else if (e == null) {
      return i;
    } else if (typeof e == `object`) {
      if (a(e)) {
        return r(e[0], e[1]);
      } else {
        return n(e);
      }
    } else {
      return o(e);
    }
  }
  t.exports = s;
});
var ba = n((e, t) => {
  function n(e, t, n, r) {
    for (var i = e.length, a = n + (r ? 1 : -1); r ? a-- : ++a < i;) {
      if (t(e[a], a, e)) {
        return a;
      }
    }
    return -1;
  }
  t.exports = n;
});
var xa = n((e, t) => {
  function n(e) {
    return e !== e;
  }
  t.exports = n;
});
var Sa = n((e, t) => {
  function n(e, t, n) {
    for (var r = n - 1, i = e.length; ++r < i;) {
      if (e[r] === t) {
        return r;
      }
    }
    return -1;
  }
  t.exports = n;
});
var Ca = n((e, t) => {
  var n = ba();
  var r = xa();
  var i = Sa();
  function a(e, t, a) {
    if (t === t) {
      return i(e, t, a);
    } else {
      return n(e, r, a);
    }
  }
  t.exports = a;
});
var wa = n((e, t) => {
  var n = Ca();
  function r(e, t) {
    return e != null && !!e.length && n(e, t, 0) > -1;
  }
  t.exports = r;
});
var Ta = n((e, t) => {
  function n(e, t, n) {
    for (var r = -1, i = e == null ? 0 : e.length; ++r < i;) {
      if (n(t, e[r])) {
        return true;
      }
    }
    return false;
  }
  t.exports = n;
});
var Ea = n((e, t) => {
  function n() {}
  t.exports = n;
});
var Da = n((e, t) => {
  var n = ta();
  var r = Ea();
  var i = Ei();
  t.exports = n && 1 / i(new n([, -0]))[1] == Infinity ? function (e) {
    return new n(e);
  } : r;
});
var Oa = n((e, t) => {
  var n = bi();
  var r = wa();
  var i = Ta();
  var a = Si();
  var o = Da();
  var s = Ei();
  var c = 200;
  function l(e, t, l) {
    var u = -1;
    var d = r;
    var f = e.length;
    var p = true;
    var m = [];
    var h = m;
    if (l) {
      p = false;
      d = i;
    } else if (f >= c) {
      var g = t ? null : o(e);
      if (g) {
        return s(g);
      }
      p = false;
      d = a;
      h = new n();
    } else {
      h = t ? [] : m;
    }
    outer: while (++u < f) {
      var _ = e[u];
      var v = t ? t(_) : _;
      _ = l || _ !== 0 ? _ : 0;
      if (p && v === v) {
        for (var y = h.length; y--;) {
          if (h[y] === v) {
            continue outer;
          }
        }
        if (t) {
          h.push(v);
        }
        m.push(_);
      } else if (!d(h, v, l)) {
        if (h !== m) {
          h.push(v);
        }
        m.push(_);
      }
    }
    return m;
  }
  t.exports = l;
});
var ka = o(n((e, t) => {
  var n = ya();
  var r = Oa();
  function i(e, t) {
    if (e && e.length) {
      return r(e, n(t, 2));
    } else {
      return [];
    }
  }
  t.exports = i;
})());
function Aa(e, t, n) {
  if (t === true) {
    return (0, ka.default)(e, n);
  } else if ((0, R.default)(t)) {
    return (0, ka.default)(e, t);
  } else {
    return e;
  }
}
function ja(e) {
  "@babel/helpers - typeof";

  ja = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return ja(e);
}
var Ma = [`ref`];
function Na(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Pa(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Na(Object(n), true).forEach(function (t) {
        Ga(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Na(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Fa(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function Ia(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, Ka(r.key), r);
  }
}
function La(e, t, n) {
  if (t) {
    Ia(e.prototype, t);
  }
  if (n) {
    Ia(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function Ra(e, t, n) {
  t = Ha(t);
  return za(e, Va() ? Reflect.construct(t, n || [], Ha(e).constructor) : t.apply(e, n));
}
function za(e, t) {
  if (t && (ja(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return Ba(e);
}
function Ba(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function Va() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (Va = function () {
    return !!e;
  })();
}
function Ha(e) {
  Ha = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return Ha(e);
}
function Ua(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    Wa(e, t);
  }
}
function Wa(e, t) {
  Wa = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return Wa(e, t);
}
function Ga(e, t, n) {
  t = Ka(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Ka(e) {
  var t = qa(e, `string`);
  if (ja(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function qa(e, t) {
  if (ja(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (ja(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ja(e, t) {
  if (e == null) {
    return {};
  }
  var n = Ya(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Ya(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function Xa(e) {
  return e.value;
}
function Za(e, t) {
  if (L.isValidElement(e)) {
    return L.cloneElement(e, t);
  }
  if (typeof e == `function`) {
    return L.createElement(e, t);
  }
  t.ref;
  var n = Ja(t, Ma);
  return L.createElement(di, n);
}
var Qa = 1;
var $a = function (e) {
  function t() {
    var e;
    Fa(this, t);
    var n = [...arguments];
    e = Ra(this, t, [].concat(n));
    Ga(e, `lastBoundingBox`, {
      width: -1,
      height: -1
    });
    return e;
  }
  Ua(t, e);
  return La(t, [{
    key: `componentDidMount`,
    value: function () {
      this.updateBBox();
    }
  }, {
    key: `componentDidUpdate`,
    value: function () {
      this.updateBBox();
    }
  }, {
    key: `getBBox`,
    value: function () {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var e = this.wrapperNode.getBoundingClientRect();
        e.height = this.wrapperNode.offsetHeight;
        e.width = this.wrapperNode.offsetWidth;
        return e;
      }
      return null;
    }
  }, {
    key: `updateBBox`,
    value: function () {
      var e = this.props.onBBoxUpdate;
      var t = this.getBBox();
      if (t) {
        if (Math.abs(t.width - this.lastBoundingBox.width) > Qa || Math.abs(t.height - this.lastBoundingBox.height) > Qa) {
          this.lastBoundingBox.width = t.width;
          this.lastBoundingBox.height = t.height;
          if (e) {
            e(t);
          }
        }
      } else if (this.lastBoundingBox.width !== -1 || this.lastBoundingBox.height !== -1) {
        this.lastBoundingBox.width = -1;
        this.lastBoundingBox.height = -1;
        if (e) {
          e(null);
        }
      }
    }
  }, {
    key: `getBBoxSnapshot`,
    value: function () {
      if (this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0) {
        return Pa({}, this.lastBoundingBox);
      } else {
        return {
          width: 0,
          height: 0
        };
      }
    }
  }, {
    key: `getDefaultPosition`,
    value: function (e) {
      var t = this.props;
      var n = t.layout;
      var r = t.align;
      var i = t.verticalAlign;
      var a = t.margin;
      var o = t.chartWidth;
      var s = t.chartHeight;
      var c;
      var l;
      if (!e || (e.left === undefined || e.left === null) && (e.right === undefined || e.right === null)) {
        if (r === `center` && n === `vertical`) {
          var u = this.getBBoxSnapshot();
          c = {
            left: ((o || 0) - u.width) / 2
          };
        } else {
          c = r === `right` ? {
            right: a && a.right || 0
          } : {
            left: a && a.left || 0
          };
        }
      }
      if (!e || (e.top === undefined || e.top === null) && (e.bottom === undefined || e.bottom === null)) {
        if (i === `middle`) {
          var d = this.getBBoxSnapshot();
          l = {
            top: ((s || 0) - d.height) / 2
          };
        } else {
          l = i === `bottom` ? {
            bottom: a && a.bottom || 0
          } : {
            top: a && a.top || 0
          };
        }
      }
      return Pa(Pa({}, c), l);
    }
  }, {
    key: `render`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.content;
      var r = t.width;
      var i = t.height;
      var a = t.wrapperStyle;
      var o = t.payloadUniqBy;
      var s = t.payload;
      var c = Pa(Pa({
        position: `absolute`,
        width: r || `auto`,
        height: i || `auto`
      }, this.getDefaultPosition(a)), a);
      return L.createElement(`div`, {
        className: `recharts-legend-wrapper`,
        style: c,
        ref: function (t) {
          e.wrapperNode = t;
        }
      }, Za(n, Pa(Pa({}, this.props), {}, {
        payload: Aa(s, o, Xa)
      })));
    }
  }], [{
    key: `getWithHeight`,
    value: function (e, t) {
      var n = Pa(Pa({}, this.defaultProps), e.props).layout;
      if (n === `vertical` && F(e.props.height)) {
        return {
          height: e.props.height
        };
      } else if (n === `horizontal`) {
        return {
          width: e.props.width || t
        };
      } else {
        return null;
      }
    }
  }]);
}(L.PureComponent);
Ga($a, `displayName`, `Legend`);
Ga($a, `defaultProps`, {
  iconSize: 14,
  layout: `horizontal`,
  align: `center`,
  verticalAlign: `bottom`
});
var eo = n((e, t) => {
  var n = A();
  var r = Fi();
  var i = D();
  var a = n ? n.isConcatSpreadable : undefined;
  function o(e) {
    return i(e) || r(e) || !!a && !!e && !!e[a];
  }
  t.exports = o;
});
var to = n((e, t) => {
  var n = Oi();
  var r = eo();
  function i(e, t, a, o, s) {
    var c = -1;
    var l = e.length;
    a ||= r;
    s ||= [];
    while (++c < l) {
      var u = e[c];
      if (t > 0 && a(u)) {
        if (t > 1) {
          i(u, t - 1, a, o, s);
        } else {
          n(s, u);
        }
      } else if (!o) {
        s[s.length] = u;
      }
    }
    return s;
  }
  t.exports = i;
});
var no = n((e, t) => {
  function n(e) {
    return function (t, n, r) {
      var i = -1;
      var a = Object(t);
      var o = r(t);
      for (var s = o.length; s--;) {
        var c = o[e ? s : ++i];
        if (n(a[c], c, a) === false) {
          break;
        }
      }
      return t;
    };
  }
  t.exports = n;
});
var ro = n((e, t) => {
  t.exports = no()();
});
var io = n((e, t) => {
  var n = ro();
  var r = Xi();
  function i(e, t) {
    return e && n(e, t, r);
  }
  t.exports = i;
});
var ao = n((e, t) => {
  var n = Yi();
  function r(e, t) {
    return function (r, i) {
      if (r == null) {
        return r;
      }
      if (!n(r)) {
        return e(r, i);
      }
      for (var a = r.length, o = t ? a : -1, s = Object(r); (t ? o-- : ++o < a) && i(s[o], o, s) !== false;);
      return r;
    };
  }
  t.exports = r;
});
var oo = n((e, t) => {
  var n = io();
  t.exports = ao()(n);
});
var so = n((e, t) => {
  var n = oo();
  var r = Yi();
  function i(e, t) {
    var i = -1;
    var a = r(e) ? Array(e.length) : [];
    n(e, function (e, n, r) {
      a[++i] = t(e, n, r);
    });
    return a;
  }
  t.exports = i;
});
var co = n((e, t) => {
  function n(e, t) {
    var n = e.length;
    for (e.sort(t); n--;) {
      e[n] = e[n].value;
    }
    return e;
  }
  t.exports = n;
});
var lo = n((e, t) => {
  var n = te();
  function r(e, t) {
    if (e !== t) {
      var r = e !== undefined;
      var i = e === null;
      var a = e === e;
      var o = n(e);
      var s = t !== undefined;
      var c = t === null;
      var l = t === t;
      var u = n(t);
      if (!c && !u && !o && e > t || o && s && l && !c && !u || i && s && l || !r && l || !a) {
        return 1;
      }
      if (!i && !o && !u && e < t || u && r && a && !i && !o || c && r && a || !s && a || !l) {
        return -1;
      }
    }
    return 0;
  }
  t.exports = r;
});
var uo = n((e, t) => {
  var n = lo();
  function r(e, t, r) {
    for (var i = -1, a = e.criteria, o = t.criteria, s = a.length, c = r.length; ++i < s;) {
      var l = n(a[i], o[i]);
      if (l) {
        if (i >= c) {
          return l;
        } else {
          return l * (r[i] == `desc` ? -1 : 1);
        }
      }
    }
    return e.index - t.index;
  }
  t.exports = r;
});
var fo = n((e, t) => {
  var n = Re();
  var r = Ue();
  var i = ya();
  var a = so();
  var o = co();
  var s = Vi();
  var c = uo();
  var l = ha();
  var u = D();
  function d(e, t, d) {
    t = t.length ? n(t, function (e) {
      if (u(e)) {
        return function (t) {
          return r(t, e.length === 1 ? e[0] : e);
        };
      } else {
        return e;
      }
    }) : [l];
    var f = -1;
    t = n(t, s(i));
    return o(a(e, function (e, r, i) {
      return {
        criteria: n(t, function (t) {
          return t(e);
        }),
        index: ++f,
        value: e
      };
    }), function (e, t) {
      return c(e, t, d);
    });
  }
  t.exports = d;
});
var po = n((e, t) => {
  function n(e, t, n) {
    switch (n.length) {
      case 0:
        return e.call(t);
      case 1:
        return e.call(t, n[0]);
      case 2:
        return e.call(t, n[0], n[1]);
      case 3:
        return e.call(t, n[0], n[1], n[2]);
    }
    return e.apply(t, n);
  }
  t.exports = n;
});
var mo = n((e, t) => {
  var n = po();
  var r = Math.max;
  function i(e, t, i) {
    t = r(t === undefined ? e.length - 1 : t, 0);
    return function () {
      var a = arguments;
      for (var o = -1, s = r(a.length - t, 0), c = Array(s); ++o < s;) {
        c[o] = a[t + o];
      }
      o = -1;
      var l = Array(t + 1);
      for (; ++o < t;) {
        l[o] = a[o];
      }
      l[t] = i(c);
      return n(e, this, l);
    };
  }
  t.exports = i;
});
var ho = n((e, t) => {
  function n(e) {
    return function () {
      return e;
    };
  }
  t.exports = n;
});
var go = n((e, t) => {
  var n = ue();
  t.exports = function () {
    try {
      var e = n(Object, `defineProperty`);
      e({}, ``, {});
      return e;
    } catch {}
  }();
});
var _o = n((e, t) => {
  var n = ho();
  var r = go();
  var i = ha();
  t.exports = r ? function (e, t) {
    return r(e, `toString`, {
      configurable: true,
      enumerable: false,
      value: n(t),
      writable: true
    });
  } : i;
});
var vo = n((e, t) => {
  var n = Date.now;
  function r(e) {
    var t = 0;
    var r = 0;
    return function () {
      var i = n();
      var a = 16 - (i - r);
      r = i;
      if (a > 0) {
        if (++t >= 800) {
          return arguments[0];
        }
      } else {
        t = 0;
      }
      return e.apply(undefined, arguments);
    };
  }
  t.exports = r;
});
var yo = n((e, t) => {
  var n = _o();
  t.exports = vo()(n);
});
var bo = n((e, t) => {
  var n = ha();
  var r = mo();
  var i = yo();
  function a(e, t) {
    return i(r(e, t, n), `${e}`);
  }
  t.exports = a;
});
var xo = n((e, t) => {
  var n = ye();
  var r = Yi();
  var i = Ri();
  var a = re();
  function o(e, t, o) {
    if (!a(o)) {
      return false;
    }
    var s = typeof t;
    if (s == `number` ? r(o) && i(t, o.length) : s == `string` && t in o) {
      return n(o[t], e);
    } else {
      return false;
    }
  }
  t.exports = o;
});
var So = o(n((e, t) => {
  var n = to();
  var r = fo();
  var i = bo();
  var a = xo();
  t.exports = i(function (e, t) {
    if (e == null) {
      return [];
    }
    var i = t.length;
    if (i > 1 && a(e, t[0], t[1])) {
      t = [];
    } else if (i > 2 && a(t[0], t[1], t[2])) {
      t = [t[0]];
    }
    return r(e, n(t, 1), []);
  });
})());
function Co(e) {
  "@babel/helpers - typeof";

  Co = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Co(e);
}
function wo() {
  wo = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return wo.apply(this, arguments);
}
function To(e, t) {
  return Ao(e) || ko(e, t) || Do(e, t) || Eo();
}
function Eo() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Do(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Oo(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Oo(e, t);
    }
  }
}
function Oo(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function ko(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Ao(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function jo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Mo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      jo(Object(n), true).forEach(function (t) {
        No(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      jo(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function No(e, t, n) {
  t = Po(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Po(e) {
  var t = Fo(e, `string`);
  if (Co(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Fo(e, t) {
  if (Co(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Co(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Io(e) {
  if (Array.isArray(e) && I(e[0]) && I(e[1])) {
    return e.join(` ~ `);
  } else {
    return e;
  }
}
function Lo(e) {
  var t = e.separator;
  var n = t === undefined ? ` : ` : t;
  var r = e.contentStyle;
  var i = r === undefined ? {} : r;
  var a = e.itemStyle;
  var o = a === undefined ? {} : a;
  var c = e.labelStyle;
  var l = c === undefined ? {} : c;
  var u = e.payload;
  var d = e.formatter;
  var f = e.itemSorter;
  var p = e.wrapperClassName;
  var m = e.labelClassName;
  var h = e.label;
  var g = e.labelFormatter;
  var _ = e.accessibilityLayer;
  var v = _ !== undefined && _;
  function y() {
    if (u && u.length) {
      var e = {
        padding: 0,
        margin: 0
      };
      var t = (f ? (0, So.default)(u, f) : u).map(function (e, t) {
        if (e.type === `none`) {
          return null;
        }
        var r = Mo({
          display: `block`,
          paddingTop: 4,
          paddingBottom: 4,
          color: e.color || `#000`
        }, o);
        var i = e.formatter || d || Io;
        var a = e.value;
        var s = e.name;
        var c = a;
        var l = s;
        if (i && c != null && l != null) {
          var f = i(a, s, e, t, u);
          if (Array.isArray(f)) {
            var p = To(f, 2);
            c = p[0];
            l = p[1];
          } else {
            c = f;
          }
        }
        return L.createElement(`li`, {
          className: `recharts-tooltip-item`,
          key: `tooltip-item-${t}`,
          style: r
        }, I(l) ? L.createElement(`span`, {
          className: `recharts-tooltip-item-name`
        }, l) : null, I(l) ? L.createElement(`span`, {
          className: `recharts-tooltip-item-separator`
        }, n) : null, L.createElement(`span`, {
          className: `recharts-tooltip-item-value`
        }, c), L.createElement(`span`, {
          className: `recharts-tooltip-item-unit`
        }, e.unit || ``));
      });
      return L.createElement(`ul`, {
        className: `recharts-tooltip-item-list`,
        style: e
      }, t);
    }
    return null;
  }
  var b = Mo({
    margin: 0,
    padding: 10,
    backgroundColor: `#fff`,
    border: `1px solid #ccc`,
    whiteSpace: `nowrap`
  }, i);
  var x = Mo({
    margin: 0
  }, l);
  var S = !(0, P.default)(h);
  var C = S ? h : ``;
  var w = s(`recharts-default-tooltip`, p);
  var T = s(`recharts-tooltip-label`, m);
  if (S && g && u != null) {
    C = g(h, u);
  }
  var E = v ? {
    role: `status`,
    "aria-live": `assertive`
  } : {};
  return L.createElement(`div`, wo({
    className: w,
    style: b
  }, E), L.createElement(`p`, {
    className: T,
    style: x
  }, L.isValidElement(C) ? C : `${C}`), y());
}
function Ro(e) {
  "@babel/helpers - typeof";

  Ro = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Ro(e);
}
function zo(e, t, n) {
  t = Bo(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Bo(e) {
  var t = Vo(e, `string`);
  if (Ro(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Vo(e, t) {
  if (Ro(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Ro(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Ho = `recharts-tooltip-wrapper`;
var Uo = {
  visibility: `hidden`
};
function Wo(e) {
  var t = e.coordinate;
  var n = e.translateX;
  var r = e.translateY;
  return s(Ho, zo(zo(zo(zo({}, `${Ho}-right`, F(n) && t && F(t.x) && n >= t.x), `${Ho}-left`, F(n) && t && F(t.x) && n < t.x), `${Ho}-bottom`, F(r) && t && F(t.y) && r >= t.y), `${Ho}-top`, F(r) && t && F(t.y) && r < t.y));
}
function Go(e) {
  var t = e.allowEscapeViewBox;
  var n = e.coordinate;
  var r = e.key;
  var i = e.offsetTopLeft;
  var a = e.position;
  var o = e.reverseDirection;
  var s = e.tooltipDimension;
  var c = e.viewBox;
  var l = e.viewBoxDimension;
  if (a && F(a[r])) {
    return a[r];
  }
  var u = n[r] - s - i;
  var d = n[r] + i;
  if (t[r]) {
    if (o[r]) {
      return u;
    } else {
      return d;
    }
  } else if (o[r]) {
    if (u < c[r]) {
      return Math.max(d, c[r]);
    } else {
      return Math.max(u, c[r]);
    }
  } else if (d + s > c[r] + l) {
    return Math.max(u, c[r]);
  } else {
    return Math.max(d, c[r]);
  }
}
function Ko(e) {
  var t = e.translateX;
  var n = e.translateY;
  return {
    transform: e.useTranslate3d ? `translate3d(${t}px, ${n}px, 0)` : `translate(${t}px, ${n}px)`
  };
}
function qo(e) {
  var t = e.allowEscapeViewBox;
  var n = e.coordinate;
  var r = e.offsetTopLeft;
  var i = e.position;
  var a = e.reverseDirection;
  var o = e.tooltipBox;
  var s = e.useTranslate3d;
  var c = e.viewBox;
  var l;
  var u;
  var d;
  if (o.height > 0 && o.width > 0 && n) {
    u = Go({
      allowEscapeViewBox: t,
      coordinate: n,
      key: `x`,
      offsetTopLeft: r,
      position: i,
      reverseDirection: a,
      tooltipDimension: o.width,
      viewBox: c,
      viewBoxDimension: c.width
    });
    d = Go({
      allowEscapeViewBox: t,
      coordinate: n,
      key: `y`,
      offsetTopLeft: r,
      position: i,
      reverseDirection: a,
      tooltipDimension: o.height,
      viewBox: c,
      viewBoxDimension: c.height
    });
    l = Ko({
      translateX: u,
      translateY: d,
      useTranslate3d: s
    });
  } else {
    l = Uo;
  }
  return {
    cssProperties: l,
    cssClasses: Wo({
      translateX: u,
      translateY: d,
      coordinate: n
    })
  };
}
function Jo(e) {
  "@babel/helpers - typeof";

  Jo = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Jo(e);
}
function Yo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Xo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Yo(Object(n), true).forEach(function (t) {
        ss(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Yo(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Zo(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function Qo(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, cs(r.key), r);
  }
}
function $o(e, t, n) {
  if (t) {
    Qo(e.prototype, t);
  }
  if (n) {
    Qo(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function es(e, t, n) {
  t = is(t);
  return ts(e, rs() ? Reflect.construct(t, n || [], is(e).constructor) : t.apply(e, n));
}
function ts(e, t) {
  if (t && (Jo(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return ns(e);
}
function ns(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function rs() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (rs = function () {
    return !!e;
  })();
}
function is(e) {
  is = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return is(e);
}
function as(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    os(e, t);
  }
}
function os(e, t) {
  os = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return os(e, t);
}
function ss(e, t, n) {
  t = cs(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function cs(e) {
  var t = ls(e, `string`);
  if (Jo(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function ls(e, t) {
  if (Jo(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Jo(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var us = 1;
var ds = function (e) {
  function t() {
    var e;
    Zo(this, t);
    var n = [...arguments];
    e = es(this, t, [].concat(n));
    ss(e, `state`, {
      dismissed: false,
      dismissedAtCoordinate: {
        x: 0,
        y: 0
      },
      lastBoundingBox: {
        width: -1,
        height: -1
      }
    });
    ss(e, `handleKeyDown`, function (t) {
      if (t.key === `Escape`) {
        e.setState({
          dismissed: true,
          dismissedAtCoordinate: {
            x: e.props.coordinate?.x ?? 0,
            y: e.props.coordinate?.y ?? 0
          }
        });
      }
    });
    return e;
  }
  as(t, e);
  return $o(t, [{
    key: `updateBBox`,
    value: function () {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var e = this.wrapperNode.getBoundingClientRect();
        if (Math.abs(e.width - this.state.lastBoundingBox.width) > us || Math.abs(e.height - this.state.lastBoundingBox.height) > us) {
          this.setState({
            lastBoundingBox: {
              width: e.width,
              height: e.height
            }
          });
        }
      } else if (this.state.lastBoundingBox.width !== -1 || this.state.lastBoundingBox.height !== -1) {
        this.setState({
          lastBoundingBox: {
            width: -1,
            height: -1
          }
        });
      }
    }
  }, {
    key: `componentDidMount`,
    value: function () {
      document.addEventListener(`keydown`, this.handleKeyDown);
      this.updateBBox();
    }
  }, {
    key: `componentWillUnmount`,
    value: function () {
      document.removeEventListener(`keydown`, this.handleKeyDown);
    }
  }, {
    key: `componentDidUpdate`,
    value: function () {
      if (this.props.active) {
        this.updateBBox();
      }
      if (this.state.dismissed && (this.props.coordinate?.x !== this.state.dismissedAtCoordinate.x || this.props.coordinate?.y !== this.state.dismissedAtCoordinate.y)) {
        this.state.dismissed = false;
      }
    }
  }, {
    key: `render`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.active;
      var r = t.allowEscapeViewBox;
      var i = t.animationDuration;
      var a = t.animationEasing;
      var o = t.children;
      var s = t.coordinate;
      var c = t.hasPayload;
      var l = t.isAnimationActive;
      var u = t.offset;
      var d = t.position;
      var f = t.reverseDirection;
      var p = t.useTranslate3d;
      var m = t.viewBox;
      var h = t.wrapperStyle;
      var g = qo({
        allowEscapeViewBox: r,
        coordinate: s,
        offsetTopLeft: u,
        position: d,
        reverseDirection: f,
        tooltipBox: this.state.lastBoundingBox,
        useTranslate3d: p,
        viewBox: m
      });
      var _ = g.cssClasses;
      var v = g.cssProperties;
      var y = Xo(Xo({
        transition: l && n ? `transform ${i}ms ${a}` : undefined
      }, v), {}, {
        pointerEvents: `none`,
        visibility: !this.state.dismissed && n && c ? `visible` : `hidden`,
        position: `absolute`,
        top: 0,
        left: 0
      }, h);
      return L.createElement(`div`, {
        tabIndex: -1,
        className: _,
        style: y,
        ref: function (t) {
          e.wrapperNode = t;
        }
      }, o);
    }
  }]);
}(L.PureComponent);
var fs = {
  isSsr: function () {
    return !(typeof window < `u`) || !window.document || !window.document.createElement || !window.setTimeout;
  }(),
  get: function (e) {
    return fs[e];
  },
  set: function (e, t) {
    if (typeof e == `string`) {
      fs[e] = t;
    } else {
      var n = Object.keys(e);
      if (n && n.length) {
        n.forEach(function (t) {
          fs[t] = e[t];
        });
      }
    }
  }
};
function ps(e) {
  "@babel/helpers - typeof";

  ps = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return ps(e);
}
function ms(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function hs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      ms(Object(n), true).forEach(function (t) {
        Es(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      ms(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function gs(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function _s(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, Ds(r.key), r);
  }
}
function vs(e, t, n) {
  if (t) {
    _s(e.prototype, t);
  }
  if (n) {
    _s(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function ys(e, t, n) {
  t = Cs(t);
  return bs(e, Ss() ? Reflect.construct(t, n || [], Cs(e).constructor) : t.apply(e, n));
}
function bs(e, t) {
  if (t && (ps(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return xs(e);
}
function xs(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function Ss() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (Ss = function () {
    return !!e;
  })();
}
function Cs(e) {
  Cs = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return Cs(e);
}
function ws(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    Ts(e, t);
  }
}
function Ts(e, t) {
  Ts = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return Ts(e, t);
}
function Es(e, t, n) {
  t = Ds(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Ds(e) {
  var t = Os(e, `string`);
  if (ps(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Os(e, t) {
  if (ps(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (ps(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ks(e) {
  return e.dataKey;
}
function As(e, t) {
  if (L.isValidElement(e)) {
    return L.cloneElement(e, t);
  } else if (typeof e == `function`) {
    return L.createElement(e, t);
  } else {
    return L.createElement(Lo, t);
  }
}
var js = function (e) {
  function t() {
    gs(this, t);
    return ys(this, t, arguments);
  }
  ws(t, e);
  return vs(t, [{
    key: `render`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.active;
      var r = t.allowEscapeViewBox;
      var i = t.animationDuration;
      var a = t.animationEasing;
      var o = t.content;
      var s = t.coordinate;
      var c = t.filterNull;
      var l = t.isAnimationActive;
      var u = t.offset;
      var d = t.payload;
      var f = t.payloadUniqBy;
      var p = t.position;
      var m = t.reverseDirection;
      var h = t.useTranslate3d;
      var g = t.viewBox;
      var _ = t.wrapperStyle;
      var v = d ?? [];
      if (c && v.length) {
        v = Aa(d.filter(function (t) {
          return t.value != null && (t.hide !== true || e.props.includeHidden);
        }), f, ks);
      }
      var y = v.length > 0;
      return L.createElement(ds, {
        allowEscapeViewBox: r,
        animationDuration: i,
        animationEasing: a,
        isAnimationActive: l,
        active: n,
        coordinate: s,
        hasPayload: y,
        offset: u,
        position: p,
        reverseDirection: m,
        useTranslate3d: h,
        viewBox: g,
        wrapperStyle: _
      }, As(o, hs(hs({}, this.props), {}, {
        payload: v
      })));
    }
  }]);
}(L.PureComponent);
Es(js, `displayName`, `Tooltip`);
Es(js, `defaultProps`, {
  accessibilityLayer: false,
  allowEscapeViewBox: {
    x: false,
    y: false
  },
  animationDuration: 400,
  animationEasing: `ease`,
  contentStyle: {},
  coordinate: {
    x: 0,
    y: 0
  },
  cursor: true,
  cursorStyle: {},
  filterNull: true,
  isAnimationActive: !fs.isSsr,
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: false,
    y: false
  },
  separator: ` : `,
  trigger: `hover`,
  useTranslate3d: false,
  viewBox: {
    x: 0,
    y: 0,
    height: 0,
    width: 0
  },
  wrapperStyle: {}
});
var Ms = n((e, t) => {
  var n = k();
  t.exports = function () {
    return n.Date.now();
  };
});
var Ns = n((e, t) => {
  var n = /\s/;
  function r(e) {
    for (var t = e.length; t-- && n.test(e.charAt(t)););
    return t;
  }
  t.exports = r;
});
var Ps = n((e, t) => {
  var n = Ns();
  var r = /^\s+/;
  function i(e) {
    return e && e.slice(0, n(e) + 1).replace(r, ``);
  }
  t.exports = i;
});
var Fs = n((e, t) => {
  var n = Ps();
  var r = re();
  var i = te();
  var a = NaN;
  var o = /^[-+]0x[0-9a-f]+$/i;
  var s = /^0b[01]+$/i;
  var c = /^0o[0-7]+$/i;
  var l = parseInt;
  function u(e) {
    if (typeof e == `number`) {
      return e;
    }
    if (i(e)) {
      return a;
    }
    if (r(e)) {
      var t = typeof e.valueOf == `function` ? e.valueOf() : e;
      e = r(t) ? `${t}` : t;
    }
    if (typeof e != `string`) {
      if (e === 0) {
        return e;
      } else {
        return +e;
      }
    }
    e = n(e);
    var u = s.test(e);
    if (u || c.test(e)) {
      return l(e.slice(2), u ? 2 : 8);
    } else if (o.test(e)) {
      return a;
    } else {
      return +e;
    }
  }
  t.exports = u;
});
var Is = n((e, t) => {
  var n = re();
  var r = Ms();
  var i = Fs();
  var a = `Expected a function`;
  var o = Math.max;
  var s = Math.min;
  function c(e, t, c) {
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    var h = 0;
    var g = false;
    var _ = false;
    var v = true;
    if (typeof e != `function`) {
      throw TypeError(a);
    }
    t = i(t) || 0;
    if (n(c)) {
      g = !!c.leading;
      _ = `maxWait` in c;
      d = _ ? o(i(c.maxWait) || 0, t) : d;
      v = `trailing` in c ? !!c.trailing : v;
    }
    function y(t) {
      var n = l;
      var r = u;
      l = u = undefined;
      h = t;
      f = e.apply(r, n);
      return f;
    }
    function b(e) {
      h = e;
      p = setTimeout(C, t);
      if (g) {
        return y(e);
      } else {
        return f;
      }
    }
    function x(e) {
      var n = e - m;
      var r = e - h;
      var i = t - n;
      if (_) {
        return s(i, d - r);
      } else {
        return i;
      }
    }
    function S(e) {
      var n = e - m;
      var r = e - h;
      return m === undefined || n >= t || n < 0 || _ && r >= d;
    }
    function C() {
      var e = r();
      if (S(e)) {
        return w(e);
      }
      p = setTimeout(C, x(e));
    }
    function w(e) {
      p = undefined;
      if (v && l) {
        return y(e);
      } else {
        l = u = undefined;
        return f;
      }
    }
    function T() {
      if (p !== undefined) {
        clearTimeout(p);
      }
      h = 0;
      l = m = u = p = undefined;
    }
    function E() {
      if (p === undefined) {
        return f;
      } else {
        return w(r());
      }
    }
    function D() {
      var e = r();
      var n = S(e);
      l = arguments;
      u = this;
      m = e;
      if (n) {
        if (p === undefined) {
          return b(m);
        }
        if (_) {
          clearTimeout(p);
          p = setTimeout(C, t);
          return y(m);
        }
      }
      if (p === undefined) {
        p = setTimeout(C, t);
      }
      return f;
    }
    D.cancel = T;
    D.flush = E;
    return D;
  }
  t.exports = c;
});
var Ls = o(n((e, t) => {
  var n = Is();
  var r = re();
  var i = `Expected a function`;
  function a(e, t, a) {
    var o = true;
    var s = true;
    if (typeof e != `function`) {
      throw TypeError(i);
    }
    if (r(a)) {
      o = `leading` in a ? !!a.leading : o;
      s = `trailing` in a ? !!a.trailing : s;
    }
    return n(e, t, {
      leading: o,
      maxWait: t,
      trailing: s
    });
  }
  t.exports = a;
})());
function Rs(e) {
  "@babel/helpers - typeof";

  Rs = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Rs(e);
}
function zs(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Bs(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      zs(Object(n), true).forEach(function (t) {
        Vs(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      zs(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Vs(e, t, n) {
  t = Hs(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Hs(e) {
  var t = Us(e, `string`);
  if (Rs(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Us(e, t) {
  if (Rs(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Rs(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ws(e, t) {
  return Ys(e) || Js(e, t) || Ks(e, t) || Gs();
}
function Gs() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ks(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return qs(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return qs(e, t);
    }
  }
}
function qs(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Js(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Ys(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
var Xs = (0, L.forwardRef)(function (e, t) {
  var n = e.aspect;
  var r = e.initialDimension;
  var i = r === undefined ? {
    width: -1,
    height: -1
  } : r;
  var a = e.width;
  var o = a === undefined ? `100%` : a;
  var c = e.height;
  var l = c === undefined ? `100%` : c;
  var u = e.minWidth;
  var d = u === undefined ? 0 : u;
  var f = e.minHeight;
  var p = e.maxHeight;
  var m = e.children;
  var h = e.debounce;
  var g = h === undefined ? 0 : h;
  var _ = e.id;
  var v = e.className;
  var y = e.onResize;
  var b = e.style;
  var x = b === undefined ? {} : b;
  var S = (0, L.useRef)(null);
  var C = (0, L.useRef)();
  C.current = y;
  (0, L.useImperativeHandle)(t, function () {
    return Object.defineProperty(S.current, "current", {
      get: function () {
        console.warn(`The usage of ref.current.current is deprecated and will no longer be supported.`);
        return S.current;
      },
      configurable: true
    });
  });
  var w = Ws((0, L.useState)({
    containerWidth: i.width,
    containerHeight: i.height
  }), 2);
  var T = w[0];
  var E = w[1];
  var D = (0, L.useCallback)(function (e, t) {
    E(function (n) {
      var r = Math.round(e);
      var i = Math.round(t);
      if (n.containerWidth === r && n.containerHeight === i) {
        return n;
      } else {
        return {
          containerWidth: r,
          containerHeight: i
        };
      }
    });
  }, []);
  (0, L.useEffect)(function () {
    function e(e) {
      var t;
      var n = e[0].contentRect;
      var r = n.width;
      var i = n.height;
      D(r, i);
      if ((t = C.current) != null) {
        t.call(C, r, i);
      }
    }
    if (g > 0) {
      e = (0, Ls.default)(e, g, {
        trailing: true,
        leading: false
      });
    }
    var t = new ResizeObserver(e);
    var n = S.current.getBoundingClientRect();
    var r = n.width;
    var i = n.height;
    D(r, i);
    t.observe(S.current);
    return function () {
      t.disconnect();
    };
  }, [D, g]);
  var O = (0, L.useMemo)(function () {
    var e = T.containerWidth;
    var t = T.containerHeight;
    if (e < 0 || t < 0) {
      return null;
    }
    if (!nt(o)) {
      nt(l);
    }
    var r = nt(o) ? e : o;
    var i = nt(l) ? t : l;
    if (n && n > 0) {
      if (r) {
        i = r / n;
      } else if (i) {
        r = i * n;
      }
      if (p && i > p) {
        i = p;
      }
    }
    var a = !Array.isArray(m) && kt(m.type).endsWith(`Chart`);
    return L.Children.map(m, function (e) {
      if (L.isValidElement(e)) {
        return (0, L.cloneElement)(e, Bs({
          width: r,
          height: i
        }, a ? {
          style: Bs({
            height: `100%`,
            width: `100%`,
            maxHeight: i,
            maxWidth: r
          }, e.props.style)
        } : {}));
      } else {
        return e;
      }
    });
  }, [n, m, l, p, f, d, T, o]);
  return L.createElement(`div`, {
    id: _ ? `${_}` : undefined,
    className: s(`recharts-responsive-container`, v),
    style: Bs(Bs({}, x), {}, {
      width: o,
      height: l,
      minWidth: d,
      minHeight: f,
      maxHeight: p
    }),
    ref: S
  }, O);
});
function Zs(e) {
  return null;
}
Zs.displayName = `Cell`;
function Qs(e) {
  "@babel/helpers - typeof";

  Qs = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Qs(e);
}
function $s(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function ec(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      $s(Object(n), true).forEach(function (t) {
        tc(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      $s(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function tc(e, t, n) {
  t = nc(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function nc(e) {
  var t = rc(e, `string`);
  if (Qs(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function rc(e, t) {
  if (Qs(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Qs(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ic = {
  widthCache: {},
  cacheCount: 0
};
var ac = 2000;
var oc = {
  position: `absolute`,
  top: `-20000px`,
  left: 0,
  padding: 0,
  margin: 0,
  border: `none`,
  whiteSpace: `pre`
};
var sc = `recharts_measurement_span`;
function cc(e) {
  var t = ec({}, e);
  Object.keys(t).forEach(function (e) {
    if (!t[e]) {
      delete t[e];
    }
  });
  return t;
}
function lc(e, t = {}) {
  if (e == null || fs.isSsr) {
    return {
      width: 0,
      height: 0
    };
  }
  var n = cc(t);
  var r = JSON.stringify({
    text: e,
    copyStyle: n
  });
  if (ic.widthCache[r]) {
    return ic.widthCache[r];
  }
  try {
    var i = document.getElementById(sc);
    if (!i) {
      i = document.createElement(`span`);
      i.setAttribute(`id`, sc);
      i.setAttribute(`aria-hidden`, `true`);
      document.body.appendChild(i);
    }
    var a = ec(ec({}, oc), n);
    Object.assign(i.style, a);
    i.textContent = `${e}`;
    var o = i.getBoundingClientRect();
    var s = {
      width: o.width,
      height: o.height
    };
    ic.widthCache[r] = s;
    if (++ic.cacheCount > ac) {
      ic.cacheCount = 0;
      ic.widthCache = {};
    }
    return s;
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}
function uc(e) {
  return {
    top: e.top + window.scrollY - document.documentElement.clientTop,
    left: e.left + window.scrollX - document.documentElement.clientLeft
  };
}
function dc(e) {
  "@babel/helpers - typeof";

  dc = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return dc(e);
}
function fc(e, t) {
  return _c(e) || gc(e, t) || mc(e, t) || pc();
}
function pc() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mc(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return hc(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return hc(e, t);
    }
  }
}
function hc(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function gc(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function _c(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function vc(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function yc(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, xc(r.key), r);
  }
}
function bc(e, t, n) {
  if (t) {
    yc(e.prototype, t);
  }
  if (n) {
    yc(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function xc(e) {
  var t = Sc(e, `string`);
  if (dc(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Sc(e, t) {
  if (dc(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (dc(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Cc = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
var wc = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/;
var Tc = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/;
var Ec = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/;
var Dc = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 16,
  in: 96,
  Q: 96 / 101.6,
  px: 1
};
var Oc = Object.keys(Dc);
var kc = `NaN`;
function Ac(e, t) {
  return e * Dc[t];
}
var jc = function () {
  function e(t, n) {
    vc(this, e);
    this.num = t;
    this.unit = n;
    this.num = t;
    this.unit = n;
    if (Number.isNaN(t)) {
      this.unit = ``;
    }
    if (n !== `` && !Tc.test(n)) {
      this.num = NaN;
      this.unit = ``;
    }
    if (Oc.includes(n)) {
      this.num = Ac(t, n);
      this.unit = `px`;
    }
  }
  return bc(e, [{
    key: `add`,
    value: function (t) {
      if (this.unit === t.unit) {
        return new e(this.num + t.num, this.unit);
      } else {
        return new e(NaN, ``);
      }
    }
  }, {
    key: `subtract`,
    value: function (t) {
      if (this.unit === t.unit) {
        return new e(this.num - t.num, this.unit);
      } else {
        return new e(NaN, ``);
      }
    }
  }, {
    key: `multiply`,
    value: function (t) {
      if (this.unit !== `` && t.unit !== `` && this.unit !== t.unit) {
        return new e(NaN, ``);
      } else {
        return new e(this.num * t.num, this.unit || t.unit);
      }
    }
  }, {
    key: `divide`,
    value: function (t) {
      if (this.unit !== `` && t.unit !== `` && this.unit !== t.unit) {
        return new e(NaN, ``);
      } else {
        return new e(this.num / t.num, this.unit || t.unit);
      }
    }
  }, {
    key: `toString`,
    value: function () {
      return `${this.num}${this.unit}`;
    }
  }, {
    key: `isNaN`,
    value: function () {
      return Number.isNaN(this.num);
    }
  }], [{
    key: `parse`,
    value: function (t) {
      var n = fc(Ec.exec(t) ?? [], 3);
      var r = n[1];
      var i = n[2];
      return new e(parseFloat(r), i ?? ``);
    }
  }]);
}();
function Mc(e) {
  if (e.includes(kc)) {
    return kc;
  }
  for (var t = e; t.includes(`*`) || t.includes(`/`);) {
    var n = fc(Cc.exec(t) ?? [], 4);
    var r = n[1];
    var i = n[2];
    var a = n[3];
    var o = jc.parse(r ?? ``);
    var s = jc.parse(a ?? ``);
    var c = i === `*` ? o.multiply(s) : o.divide(s);
    if (c.isNaN()) {
      return kc;
    }
    t = t.replace(Cc, c.toString());
  }
  while (t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t)) {
    var l = fc(wc.exec(t) ?? [], 4);
    var u = l[1];
    var d = l[2];
    var f = l[3];
    var p = jc.parse(u ?? ``);
    var m = jc.parse(f ?? ``);
    var h = d === `+` ? p.add(m) : p.subtract(m);
    if (h.isNaN()) {
      return kc;
    }
    t = t.replace(wc, h.toString());
  }
  return t;
}
var Nc = /\(([^()]*)\)/;
function Pc(e) {
  for (var t = e; t.includes(`(`);) {
    var n = fc(Nc.exec(t), 2)[1];
    t = t.replace(Nc, Mc(n));
  }
  return t;
}
function Fc(e) {
  var t = e.replace(/\s+/g, ``);
  t = Pc(t);
  t = Mc(t);
  return t;
}
function Ic(e) {
  try {
    return Fc(e);
  } catch {
    return kc;
  }
}
function Lc(e) {
  var t = Ic(e.slice(5, -1));
  if (t === kc) {
    return ``;
  } else {
    return t;
  }
}
var Rc = [`x`, `y`, `lineHeight`, `capHeight`, `scaleToFit`, `textAnchor`, `verticalAnchor`, `fill`];
var zc = [`dx`, `dy`, `angle`, `className`, `breakAll`];
function Bc() {
  Bc = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Bc.apply(this, arguments);
}
function Vc(e, t) {
  if (e == null) {
    return {};
  }
  var n = Hc(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Hc(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function Uc(e, t) {
  return Jc(e) || qc(e, t) || Gc(e, t) || Wc();
}
function Wc() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gc(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Kc(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Kc(e, t);
    }
  }
}
function Kc(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function qc(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Jc(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
var Yc = /[ \f\n\r\t\v\u2028\u2029]+/;
function Xc(e) {
  var t = e.children;
  var n = e.breakAll;
  var r = e.style;
  try {
    var i = [];
    if (!(0, P.default)(t)) {
      i = n ? t.toString().split(``) : t.toString().split(Yc);
    }
    return {
      wordsWithComputedWidth: i.map(function (e) {
        return {
          word: e,
          width: lc(e, r).width
        };
      }),
      spaceWidth: n ? 0 : lc(`\xA0`, r).width
    };
  } catch {
    return null;
  }
}
function Zc(e, t, n, r, i) {
  var a = e.maxLines;
  var o = e.children;
  var s = e.style;
  var c = e.breakAll;
  var l = F(a);
  var u = o;
  function d() {
    return (arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : []).reduce(function (e, t) {
      var a = t.word;
      var o = t.width;
      var s = e[e.length - 1];
      if (s && (r == null || i || s.width + o + n < Number(r))) {
        s.words.push(a);
        s.width += o + n;
      } else {
        var c = {
          words: [a],
          width: o
        };
        e.push(c);
      }
      return e;
    }, []);
  }
  var f = d(t);
  function p(e) {
    return e.reduce(function (e, t) {
      if (e.width > t.width) {
        return e;
      } else {
        return t;
      }
    });
  }
  if (!l) {
    return f;
  }
  var m = `…`;
  var h = function (e) {
    var t = Xc({
      breakAll: c,
      style: s,
      children: u.slice(0, e) + m
    }).wordsWithComputedWidth;
    var n = d(t);
    return [n.length > a || p(n).width > Number(r), n];
  };
  for (var g = 0, _ = u.length - 1, v = 0, y; g <= _ && v <= u.length - 1;) {
    var b = Math.floor((g + _) / 2);
    var x = Uc(h(b - 1), 2);
    var S = x[0];
    var C = x[1];
    var w = Uc(h(b), 1)[0];
    if (!S && !w) {
      g = b + 1;
    }
    if (S && w) {
      _ = b - 1;
    }
    if (!S && w) {
      y = C;
      break;
    }
    v++;
  }
  return y || f;
}
function Qc(e) {
  return [{
    words: (0, P.default)(e) ? [] : e.toString().split(Yc)
  }];
}
function $c(e) {
  var t = e.width;
  var n = e.scaleToFit;
  var r = e.children;
  var i = e.style;
  var a = e.breakAll;
  var o = e.maxLines;
  if ((t || n) && !fs.isSsr) {
    var s;
    var c;
    var l = Xc({
      breakAll: a,
      children: r,
      style: i
    });
    if (l) {
      var u = l.wordsWithComputedWidth;
      var d = l.spaceWidth;
      s = u;
      c = d;
    } else {
      return Qc(r);
    }
    return Zc({
      breakAll: a,
      children: r,
      maxLines: o,
      style: i
    }, s, c, t, n);
  }
  return Qc(r);
}
var el = `#808080`;
function tl(e) {
  var t = e.x;
  var n = t === undefined ? 0 : t;
  var r = e.y;
  var i = r === undefined ? 0 : r;
  var a = e.lineHeight;
  var o = a === undefined ? `1em` : a;
  var c = e.capHeight;
  var l = c === undefined ? `0.71em` : c;
  var u = e.scaleToFit;
  var d = u !== undefined && u;
  var f = e.textAnchor;
  var p = f === undefined ? `start` : f;
  var m = e.verticalAnchor;
  var h = m === undefined ? `end` : m;
  var g = e.fill;
  var _ = g === undefined ? el : g;
  var v = Vc(e, Rc);
  var y = (0, L.useMemo)(function () {
    return $c({
      breakAll: v.breakAll,
      children: v.children,
      maxLines: v.maxLines,
      scaleToFit: d,
      style: v.style,
      width: v.width
    });
  }, [v.breakAll, v.children, v.maxLines, d, v.style, v.width]);
  var b = v.dx;
  var x = v.dy;
  var S = v.angle;
  var C = v.className;
  var w = v.breakAll;
  var T = Vc(v, zc);
  if (!I(n) || !I(i)) {
    return null;
  }
  var E = n + (F(b) ? b : 0);
  var D = i + (F(x) ? x : 0);
  var O;
  switch (h) {
    case `start`:
      O = Lc(`calc(${l})`);
      break;
    case `middle`:
      O = Lc(`calc(${(y.length - 1) / 2} * -${o} + (${l} / 2))`);
      break;
    default:
      O = Lc(`calc(${y.length - 1} * -${o})`);
  }
  var k = [];
  if (d) {
    var A = y[0].width;
    var j = v.width;
    k.push(`scale(${(F(j) ? j / A : 1) / A})`);
  }
  if (S) {
    k.push(`rotate(${S}, ${E}, ${D})`);
  }
  if (k.length) {
    T.transform = k.join(` `);
  }
  return L.createElement(`text`, Bc({}, z(T, true), {
    x: E,
    y: D,
    className: s(`recharts-text`, C),
    textAnchor: p,
    fill: _.includes(`url`) ? el : _
  }), y.map(function (e, t) {
    var n = e.words.join(w ? `` : ` `);
    return L.createElement(`tspan`, {
      x: E,
      dy: t === 0 ? O : o,
      key: `${n}-${t}`
    }, n);
  }));
}
function nl(e, t) {
  if (e == null || t == null) {
    return NaN;
  } else if (e < t) {
    return -1;
  } else if (e > t) {
    return 1;
  } else if (e >= t) {
    return 0;
  } else {
    return NaN;
  }
}
function rl(e, t) {
  if (e == null || t == null) {
    return NaN;
  } else if (t < e) {
    return -1;
  } else if (t > e) {
    return 1;
  } else if (t >= e) {
    return 0;
  } else {
    return NaN;
  }
}
function il(e) {
  let t;
  let n;
  let r;
  if (e.length === 2) {
    t = e === nl || e === rl ? e : al;
    n = e;
    r = e;
  } else {
    t = nl;
    n = (t, n) => nl(e(t), n);
    r = (t, n) => e(t) - n;
  }
  function i(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) {
        return a;
      }
      do {
        let t = i + a >>> 1;
        if (n(e[t], r) < 0) {
          i = t + 1;
        } else {
          a = t;
        }
      } while (i < a);
    }
    return i;
  }
  function a(e, r, i = 0, a = e.length) {
    if (i < a) {
      if (t(r, r) !== 0) {
        return a;
      }
      do {
        let t = i + a >>> 1;
        if (n(e[t], r) <= 0) {
          i = t + 1;
        } else {
          a = t;
        }
      } while (i < a);
    }
    return i;
  }
  function o(e, t, n = 0, a = e.length) {
    let o = i(e, t, n, a - 1);
    if (o > n && r(e[o - 1], t) > -r(e[o], t)) {
      return o - 1;
    } else {
      return o;
    }
  }
  return {
    left: i,
    center: o,
    right: a
  };
}
function al() {
  return 0;
}
function ol(e) {
  if (e === null) {
    return NaN;
  } else {
    return +e;
  }
}
function* sl(e, t) {
  if (t === undefined) {
    for (let t of e) {
      if (t != null && (t = +t) >= t) {
        yield t;
      }
    }
  } else {
    let n = -1;
    for (let r of e) {
      if ((r = t(r, ++n, e)) != null && (r = +r) >= r) {
        yield r;
      }
    }
  }
}
var cl = il(nl);
var ll = cl.right;
cl.left;
il(ol).center;
var ul = class extends Map {
  constructor(e, t = ml) {
    super();
    Object.defineProperties(this, {
      _intern: {
        value: new Map()
      },
      _key: {
        value: t
      }
    });
    if (e != null) {
      for (let [t, n] of e) {
        this.set(t, n);
      }
    }
  }
  get(e) {
    return super.get(dl(this, e));
  }
  has(e) {
    return super.has(dl(this, e));
  }
  set(e, t) {
    return super.set(fl(this, e), t);
  }
  delete(e) {
    return super.delete(pl(this, e));
  }
};
function dl({
  _intern: e,
  _key: t
}, n) {
  let r = t(n);
  if (e.has(r)) {
    return e.get(r);
  } else {
    return n;
  }
}
function fl({
  _intern: e,
  _key: t
}, n) {
  let r = t(n);
  if (e.has(r)) {
    return e.get(r);
  } else {
    e.set(r, n);
    return n;
  }
}
function pl({
  _intern: e,
  _key: t
}, n) {
  let r = t(n);
  if (e.has(r)) {
    n = e.get(r);
    e.delete(r);
  }
  return n;
}
function ml(e) {
  if (typeof e == `object` && e) {
    return e.valueOf();
  } else {
    return e;
  }
}
function hl(e = nl) {
  if (e === nl) {
    return gl;
  }
  if (typeof e != `function`) {
    throw TypeError(`compare is not a function`);
  }
  return (t, n) => {
    let r = e(t, n);
    if (r || r === 0) {
      return r;
    } else {
      return (e(n, n) === 0) - (e(t, t) === 0);
    }
  };
}
function gl(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : +(e > t));
}
var _l = Math.sqrt(50);
var vl = Math.sqrt(10);
var yl = Math.sqrt(2);
function bl(e, t, n) {
  let r = (t - e) / Math.max(0, n);
  let i = Math.floor(Math.log10(r));
  let a = r / 10 ** i;
  let o = a >= _l ? 10 : a >= vl ? 5 : a >= yl ? 2 : 1;
  let s;
  let c;
  let l;
  if (i < 0) {
    l = 10 ** -i / o;
    s = Math.round(e * l);
    c = Math.round(t * l);
    if (s / l < e) {
      ++s;
    }
    if (c / l > t) {
      --c;
    }
    l = -l;
  } else {
    l = 10 ** i * o;
    s = Math.round(e / l);
    c = Math.round(t / l);
    if (s * l < e) {
      ++s;
    }
    if (c * l > t) {
      --c;
    }
  }
  if (c < s && n >= 0.5 && n < 2) {
    return bl(e, t, n * 2);
  } else {
    return [s, c, l];
  }
}
function xl(e, t, n) {
  t = +t;
  e = +e;
  n = +n;
  if (!(n > 0)) {
    return [];
  }
  if (e === t) {
    return [e];
  }
  let r = t < e;
  let [i, a, o] = r ? bl(t, e, n) : bl(e, t, n);
  if (!(a >= i)) {
    return [];
  }
  let s = a - i + 1;
  let c = Array(s);
  if (r) {
    if (o < 0) {
      for (let e = 0; e < s; ++e) {
        c[e] = (a - e) / -o;
      }
    } else {
      for (let e = 0; e < s; ++e) {
        c[e] = (a - e) * o;
      }
    }
  } else if (o < 0) {
    for (let e = 0; e < s; ++e) {
      c[e] = (i + e) / -o;
    }
  } else {
    for (let e = 0; e < s; ++e) {
      c[e] = (i + e) * o;
    }
  }
  return c;
}
function Sl(e, t, n) {
  t = +t;
  e = +e;
  n = +n;
  return bl(e, t, n)[2];
}
function Cl(e, t, n) {
  t = +t;
  e = +e;
  n = +n;
  let r = t < e;
  let i = r ? Sl(t, e, n) : Sl(e, t, n);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function wl(e, t) {
  let n;
  if (t === undefined) {
    for (let t of e) {
      if (t != null && (n < t || n === undefined && t >= t)) {
        n = t;
      }
    }
  } else {
    let r = -1;
    for (let i of e) {
      if ((i = t(i, ++r, e)) != null && (n < i || n === undefined && i >= i)) {
        n = i;
      }
    }
  }
  return n;
}
function Tl(e, t) {
  let n;
  if (t === undefined) {
    for (let t of e) {
      if (t != null && (n > t || n === undefined && t >= t)) {
        n = t;
      }
    }
  } else {
    let r = -1;
    for (let i of e) {
      if ((i = t(i, ++r, e)) != null && (n > i || n === undefined && i >= i)) {
        n = i;
      }
    }
  }
  return n;
}
function El(e, t, n = 0, r = Infinity, i) {
  t = Math.floor(t);
  n = Math.floor(Math.max(0, n));
  r = Math.floor(Math.min(e.length - 1, r));
  if (!(n <= t) || !(t <= r)) {
    return e;
  }
  for (i = i === undefined ? gl : hl(i); r > n;) {
    if (r - n > 600) {
      let a = r - n + 1;
      let o = t - n + 1;
      let s = Math.log(a);
      let c = Math.exp(s * 2 / 3) * 0.5;
      let l = Math.sqrt(s * c * (a - c) / a) * 0.5 * (o - a / 2 < 0 ? -1 : 1);
      let u = Math.max(n, Math.floor(t - o * c / a + l));
      let d = Math.min(r, Math.floor(t + (a - o) * c / a + l));
      El(e, t, u, d, i);
    }
    let a = e[t];
    let o = n;
    let s = r;
    Dl(e, n, t);
    if (i(e[r], a) > 0) {
      Dl(e, n, r);
    }
    while (o < s) {
      Dl(e, o, s);
      ++o;
      --s;
      while (i(e[o], a) < 0) {
        ++o;
      }
      while (i(e[s], a) > 0) {
        --s;
      }
    }
    if (i(e[n], a) === 0) {
      Dl(e, n, s);
    } else {
      ++s;
      Dl(e, s, r);
    }
    if (s <= t) {
      n = s + 1;
    }
    if (t <= s) {
      r = s - 1;
    }
  }
  return e;
}
function Dl(e, t, n) {
  let r = e[t];
  e[t] = e[n];
  e[n] = r;
}
function Ol(e, t, n) {
  e = Float64Array.from(sl(e, n));
  if ((r = e.length) && !isNaN(t = +t)) {
    if (t <= 0 || r < 2) {
      return Tl(e);
    }
    if (t >= 1) {
      return wl(e);
    }
    var r;
    var i = (r - 1) * t;
    var a = Math.floor(i);
    var o = wl(El(e, a).subarray(0, a + 1));
    return o + (Tl(e.subarray(a + 1)) - o) * (i - a);
  }
}
function kl(e, t, n = ol) {
  if ((r = e.length) && !isNaN(t = +t)) {
    if (t <= 0 || r < 2) {
      return +n(e[0], 0, e);
    }
    if (t >= 1) {
      return +n(e[r - 1], r - 1, e);
    }
    var r;
    var i = (r - 1) * t;
    var a = Math.floor(i);
    var o = +n(e[a], a, e);
    return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
  }
}
function Al(e, t, n) {
  e = +e;
  t = +t;
  n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
  for (var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i); ++r < i;) {
    a[r] = e + r * n;
  }
  return a;
}
function jl(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
  }
  return this;
}
function Ml(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      if (typeof e == `function`) {
        this.interpolator(e);
      } else {
        this.range(e);
      }
      break;
    default:
      this.domain(e);
      if (typeof t == `function`) {
        this.interpolator(t);
      } else {
        this.range(t);
      }
  }
  return this;
}
var Nl = Symbol(`implicit`);
function Pl() {
  var e = new ul();
  var t = [];
  var n = [];
  var r = Nl;
  function i(i) {
    let a = e.get(i);
    if (a === undefined) {
      if (r !== Nl) {
        return r;
      }
      e.set(i, a = t.push(i) - 1);
    }
    return n[a % n.length];
  }
  i.domain = function (n) {
    if (!arguments.length) {
      return t.slice();
    }
    t = [];
    e = new ul();
    for (let r of n) {
      if (!e.has(r)) {
        e.set(r, t.push(r) - 1);
      }
    }
    return i;
  };
  i.range = function (e) {
    if (arguments.length) {
      n = Array.from(e);
      return i;
    } else {
      return n.slice();
    }
  };
  i.unknown = function (e) {
    if (arguments.length) {
      r = e;
      return i;
    } else {
      return r;
    }
  };
  i.copy = function () {
    return Pl(t, n).unknown(r);
  };
  jl.apply(i, arguments);
  return i;
}
function Fl() {
  var e = Pl().unknown(undefined);
  var t = e.domain;
  var n = e.range;
  var r = 0;
  var i = 1;
  var a;
  var o;
  var s = false;
  var c = 0;
  var l = 0;
  var u = 0.5;
  delete e.unknown;
  function d() {
    var e = t().length;
    var d = i < r;
    var f = d ? i : r;
    var p = d ? r : i;
    a = (p - f) / Math.max(1, e - c + l * 2);
    if (s) {
      a = Math.floor(a);
    }
    f += (p - f - a * (e - c)) * u;
    o = a * (1 - c);
    if (s) {
      f = Math.round(f);
      o = Math.round(o);
    }
    var m = Al(e).map(function (e) {
      return f + a * e;
    });
    return n(d ? m.reverse() : m);
  }
  e.domain = function (e) {
    if (arguments.length) {
      t(e);
      return d();
    } else {
      return t();
    }
  };
  e.range = function (e) {
    if (arguments.length) {
      [r, i] = e;
      r = +r;
      i = +i;
      return d();
    } else {
      return [r, i];
    }
  };
  e.rangeRound = function (e) {
    [r, i] = e;
    r = +r;
    i = +i;
    s = true;
    return d();
  };
  e.bandwidth = function () {
    return o;
  };
  e.step = function () {
    return a;
  };
  e.round = function (e) {
    if (arguments.length) {
      s = !!e;
      return d();
    } else {
      return s;
    }
  };
  e.padding = function (e) {
    if (arguments.length) {
      c = Math.min(1, l = +e);
      return d();
    } else {
      return c;
    }
  };
  e.paddingInner = function (e) {
    if (arguments.length) {
      c = Math.min(1, e);
      return d();
    } else {
      return c;
    }
  };
  e.paddingOuter = function (e) {
    if (arguments.length) {
      l = +e;
      return d();
    } else {
      return l;
    }
  };
  e.align = function (e) {
    if (arguments.length) {
      u = Math.max(0, Math.min(1, e));
      return d();
    } else {
      return u;
    }
  };
  e.copy = function () {
    return Fl(t(), [r, i]).round(s).paddingInner(c).paddingOuter(l).align(u);
  };
  return jl.apply(d(), arguments);
}
function Il(e) {
  var t = e.copy;
  e.padding = e.paddingOuter;
  delete e.paddingInner;
  delete e.paddingOuter;
  e.copy = function () {
    return Il(t());
  };
  return e;
}
function Ll() {
  return Il(Fl.apply(null, arguments).paddingInner(1));
}
function Rl(e, t, n) {
  e.prototype = t.prototype = n;
  n.constructor = e;
}
function zl(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) {
    n[r] = t[r];
  }
  return n;
}
function Bl() {}
var Vl = 0.7;
var Hl = 1 / Vl;
var Ul = `\\s*([+-]?\\d+)\\s*`;
var Wl = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`;
var Gl = `\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`;
var Kl = /^#([0-9a-f]{3,8})$/;
var ql = RegExp(`^rgb\\(${Ul},${Ul},${Ul}\\)$`);
var Jl = RegExp(`^rgb\\(${Gl},${Gl},${Gl}\\)$`);
var Yl = RegExp(`^rgba\\(${Ul},${Ul},${Ul},${Wl}\\)$`);
var Xl = RegExp(`^rgba\\(${Gl},${Gl},${Gl},${Wl}\\)$`);
var Zl = RegExp(`^hsl\\(${Wl},${Gl},${Gl}\\)$`);
var Ql = RegExp(`^hsla\\(${Wl},${Gl},${Gl},${Wl}\\)$`);
var $l = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Rl(Bl, iu, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: eu,
  formatHex: eu,
  formatHex8: tu,
  formatHsl: nu,
  formatRgb: ru,
  toString: ru
});
function eu() {
  return this.rgb().formatHex();
}
function tu() {
  return this.rgb().formatHex8();
}
function nu() {
  return _u(this).formatHsl();
}
function ru() {
  return this.rgb().formatRgb();
}
function iu(e) {
  var t;
  var n;
  e = `${e}`.trim().toLowerCase();
  if (t = Kl.exec(e)) {
    n = t[1].length;
    t = parseInt(t[1], 16);
    if (n === 6) {
      return au(t);
    } else if (n === 3) {
      return new lu(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1);
    } else if (n === 8) {
      return ou(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255);
    } else if (n === 4) {
      return ou(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255);
    } else {
      return null;
    }
  } else if (t = ql.exec(e)) {
    return new lu(t[1], t[2], t[3], 1);
  } else if (t = Jl.exec(e)) {
    return new lu(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1);
  } else if (t = Yl.exec(e)) {
    return ou(t[1], t[2], t[3], t[4]);
  } else if (t = Xl.exec(e)) {
    return ou(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]);
  } else if (t = Zl.exec(e)) {
    return gu(t[1], t[2] / 100, t[3] / 100, 1);
  } else if (t = Ql.exec(e)) {
    return gu(t[1], t[2] / 100, t[3] / 100, t[4]);
  } else if ($l.hasOwnProperty(e)) {
    return au($l[e]);
  } else if (e === `transparent`) {
    return new lu(NaN, NaN, NaN, 0);
  } else {
    return null;
  }
}
function au(e) {
  return new lu(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function ou(e, t, n, r) {
  if (r <= 0) {
    e = t = n = NaN;
  }
  return new lu(e, t, n, r);
}
function su(e) {
  if (!(e instanceof Bl)) {
    e = iu(e);
  }
  if (e) {
    e = e.rgb();
    return new lu(e.r, e.g, e.b, e.opacity);
  } else {
    return new lu();
  }
}
function cu(e, t, n, r) {
  if (arguments.length === 1) {
    return su(e);
  } else {
    return new lu(e, t, n, r ?? 1);
  }
}
function lu(e, t, n, r) {
  this.r = +e;
  this.g = +t;
  this.b = +n;
  this.opacity = +r;
}
Rl(lu, cu, zl(Bl, {
  brighter(e) {
    e = e == null ? Hl : Hl ** +e;
    return new lu(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    e = e == null ? Vl : Vl ** +e;
    return new lu(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new lu(mu(this.r), mu(this.g), mu(this.b), pu(this.opacity));
  },
  displayable() {
    return this.r >= -0.5 && this.r < 255.5 && this.g >= -0.5 && this.g < 255.5 && this.b >= -0.5 && this.b < 255.5 && this.opacity >= 0 && this.opacity <= 1;
  },
  hex: uu,
  formatHex: uu,
  formatHex8: du,
  formatRgb: fu,
  toString: fu
}));
function uu() {
  return `#${hu(this.r)}${hu(this.g)}${hu(this.b)}`;
}
function du() {
  return `#${hu(this.r)}${hu(this.g)}${hu(this.b)}${hu((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function fu() {
  let e = pu(this.opacity);
  return `${e === 1 ? `rgb(` : `rgba(`}${mu(this.r)}, ${mu(this.g)}, ${mu(this.b)}${e === 1 ? `)` : `, ${e})`}`;
}
function pu(e) {
  if (isNaN(e)) {
    return 1;
  } else {
    return Math.max(0, Math.min(1, e));
  }
}
function mu(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function hu(e) {
  e = mu(e);
  return (e < 16 ? `0` : ``) + e.toString(16);
}
function gu(e, t, n, r) {
  if (r <= 0) {
    e = t = n = NaN;
  } else if (n <= 0 || n >= 1) {
    e = t = NaN;
  } else if (t <= 0) {
    e = NaN;
  }
  return new yu(e, t, n, r);
}
function _u(e) {
  if (e instanceof yu) {
    return new yu(e.h, e.s, e.l, e.opacity);
  }
  if (!(e instanceof Bl)) {
    e = iu(e);
  }
  if (!e) {
    return new yu();
  }
  if (e instanceof yu) {
    return e;
  }
  e = e.rgb();
  var t = e.r / 255;
  var n = e.g / 255;
  var r = e.b / 255;
  var i = Math.min(t, n, r);
  var a = Math.max(t, n, r);
  var o = NaN;
  var s = a - i;
  var c = (a + i) / 2;
  if (s) {
    o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4;
    s /= c < 0.5 ? a + i : 2 - a - i;
    o *= 60;
  } else {
    s = c > 0 && c < 1 ? 0 : o;
  }
  return new yu(o, s, c, e.opacity);
}
function vu(e, t, n, r) {
  if (arguments.length === 1) {
    return _u(e);
  } else {
    return new yu(e, t, n, r ?? 1);
  }
}
function yu(e, t, n, r) {
  this.h = +e;
  this.s = +t;
  this.l = +n;
  this.opacity = +r;
}
Rl(yu, vu, zl(Bl, {
  brighter(e) {
    e = e == null ? Hl : Hl ** +e;
    return new yu(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    e = e == null ? Vl : Vl ** +e;
    return new yu(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360;
    var t = isNaN(e) || isNaN(this.s) ? 0 : this.s;
    var n = this.l;
    var r = n + (n < 0.5 ? n : 1 - n) * t;
    var i = n * 2 - r;
    return new lu(Su(e >= 240 ? e - 240 : e + 120, i, r), Su(e, i, r), Su(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
  },
  clamp() {
    return new yu(bu(this.h), xu(this.s), xu(this.l), pu(this.opacity));
  },
  displayable() {
    return (this.s >= 0 && this.s <= 1 || isNaN(this.s)) && this.l >= 0 && this.l <= 1 && this.opacity >= 0 && this.opacity <= 1;
  },
  formatHsl() {
    let e = pu(this.opacity);
    return `${e === 1 ? `hsl(` : `hsla(`}${bu(this.h)}, ${xu(this.s) * 100}%, ${xu(this.l) * 100}%${e === 1 ? `)` : `, ${e})`}`;
  }
}));
function bu(e) {
  e = (e || 0) % 360;
  if (e < 0) {
    return e + 360;
  } else {
    return e;
  }
}
function xu(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Su(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var Cu = e => () => e;
function wu(e, t) {
  return function (n) {
    return e + n * t;
  };
}
function Tu(e, t, n) {
  e **= +n;
  t = t ** +n - e;
  n = 1 / n;
  return function (r) {
    return (e + r * t) ** +n;
  };
}
function Eu(e) {
  if ((e = +e) == 1) {
    return Du;
  } else {
    return function (t, n) {
      if (n - t) {
        return Tu(t, n, e);
      } else {
        return Cu(isNaN(t) ? n : t);
      }
    };
  }
}
function Du(e, t) {
  var n = t - e;
  if (n) {
    return wu(e, n);
  } else {
    return Cu(isNaN(e) ? t : e);
  }
}
var Ou = function e(t) {
  var n = Eu(t);
  function r(e, t) {
    var r = n((e = cu(e)).r, (t = cu(t)).r);
    var i = n(e.g, t.g);
    var a = n(e.b, t.b);
    var o = Du(e.opacity, t.opacity);
    return function (t) {
      e.r = r(t);
      e.g = i(t);
      e.b = a(t);
      e.opacity = o(t);
      return `${e}`;
    };
  }
  r.gamma = e;
  return r;
}(1);
function ku(e, t) {
  t ||= [];
  var n = e ? Math.min(t.length, e.length) : 0;
  var r = t.slice();
  var i;
  return function (a) {
    for (i = 0; i < n; ++i) {
      r[i] = e[i] * (1 - a) + t[i] * a;
    }
    return r;
  };
}
function Au(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function ju(e, t) {
  var n = t ? t.length : 0;
  for (var r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) {
    i[o] = Bu(e[o], t[o]);
  }
  for (; o < n; ++o) {
    a[o] = t[o];
  }
  return function (e) {
    for (o = 0; o < r; ++o) {
      a[o] = i[o](e);
    }
    return a;
  };
}
function Mu(e, t) {
  var n = new Date();
  e = +e;
  t = +t;
  return function (r) {
    n.setTime(e * (1 - r) + t * r);
    return n;
  };
}
function Nu(e, t) {
  e = +e;
  t = +t;
  return function (n) {
    return e * (1 - n) + t * n;
  };
}
function Pu(e, t) {
  var n = {};
  var r = {};
  var i;
  if (typeof e != `object` || !e) {
    e = {};
  }
  if (typeof t != `object` || !t) {
    t = {};
  }
  for (i in t) {
    if (i in e) {
      n[i] = Bu(e[i], t[i]);
    } else {
      r[i] = t[i];
    }
  }
  return function (e) {
    for (i in n) {
      r[i] = n[i](e);
    }
    return r;
  };
}
var Fu = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
var Iu = new RegExp(Fu.source, `g`);
function Lu(e) {
  return function () {
    return e;
  };
}
function Ru(e) {
  return function (t) {
    return `${e(t)}`;
  };
}
function zu(e, t) {
  var n = Fu.lastIndex = Iu.lastIndex = 0;
  var r;
  var i;
  var a;
  var o = -1;
  var s = [];
  var c = [];
  e += ``;
  t += ``;
  while ((r = Fu.exec(e)) && (i = Iu.exec(t))) {
    if ((a = i.index) > n) {
      a = t.slice(n, a);
      if (s[o]) {
        s[o] += a;
      } else {
        s[++o] = a;
      }
    }
    if ((r = r[0]) === (i = i[0])) {
      if (s[o]) {
        s[o] += i;
      } else {
        s[++o] = i;
      }
    } else {
      s[++o] = null;
      c.push({
        i: o,
        x: Nu(r, i)
      });
    }
    n = Iu.lastIndex;
  }
  if (n < t.length) {
    a = t.slice(n);
    if (s[o]) {
      s[o] += a;
    } else {
      s[++o] = a;
    }
  }
  if (s.length < 2) {
    if (c[0]) {
      return Ru(c[0].x);
    } else {
      return Lu(t);
    }
  } else {
    t = c.length;
    return function (e) {
      for (var n = 0, r; n < t; ++n) {
        s[(r = c[n]).i] = r.x(e);
      }
      return s.join(``);
    };
  }
}
function Bu(e, t) {
  var n = typeof t;
  var r;
  if (t == null || n === `boolean`) {
    return Cu(t);
  } else {
    return (n === `number` ? Nu : n === `string` ? (r = iu(t)) ? (t = r, Ou) : zu : t instanceof iu ? Ou : t instanceof Date ? Mu : Au(t) ? ku : Array.isArray(t) ? ju : typeof t.valueOf != `function` && typeof t.toString != `function` || isNaN(t) ? Pu : Nu)(e, t);
  }
}
function Vu(e, t) {
  e = +e;
  t = +t;
  return function (n) {
    return Math.round(e * (1 - n) + t * n);
  };
}
function Hu(e, t) {
  if (t === undefined) {
    t = e;
    e = Bu;
  }
  for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;) {
    a[n] = e(i, i = t[++n]);
  }
  return function (e) {
    var t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
    return a[t](e - t);
  };
}
function Uu(e) {
  return function () {
    return e;
  };
}
function Wu(e) {
  return +e;
}
var Gu = [0, 1];
function Ku(e) {
  return e;
}
function qu(e, t) {
  if (t -= e = +e) {
    return function (n) {
      return (n - e) / t;
    };
  } else {
    return Uu(isNaN(t) ? NaN : 0.5);
  }
}
function Ju(e, t) {
  var n;
  if (e > t) {
    n = e;
    e = t;
    t = n;
  }
  return function (n) {
    return Math.max(e, Math.min(t, n));
  };
}
function Yu(e, t, n) {
  var r = e[0];
  var i = e[1];
  var a = t[0];
  var o = t[1];
  if (i < r) {
    r = qu(i, r);
    a = n(o, a);
  } else {
    r = qu(r, i);
    a = n(a, o);
  }
  return function (e) {
    return a(r(e));
  };
}
function Xu(e, t, n) {
  var r = Math.min(e.length, t.length) - 1;
  var i = Array(r);
  var a = Array(r);
  var o = -1;
  for (e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;) {
    i[o] = qu(e[o], e[o + 1]);
    a[o] = n(t[o], t[o + 1]);
  }
  return function (t) {
    var n = ll(e, t, 1, r) - 1;
    return a[n](i[n](t));
  };
}
function Zu(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Qu() {
  var e = Gu;
  var t = Gu;
  var n = Bu;
  var r;
  var i;
  var a;
  var o = Ku;
  var s;
  var c;
  var l;
  function u() {
    var n = Math.min(e.length, t.length);
    if (o !== Ku) {
      o = Ju(e[0], e[n - 1]);
    }
    s = n > 2 ? Xu : Yu;
    c = l = null;
    return d;
  }
  function d(i) {
    if (i == null || isNaN(i = +i)) {
      return a;
    } else {
      return (c ||= s(e.map(r), t, n))(r(o(i)));
    }
  }
  d.invert = function (n) {
    return o(i((l ||= s(t, e.map(r), Nu))(n)));
  };
  d.domain = function (t) {
    if (arguments.length) {
      e = Array.from(t, Wu);
      return u();
    } else {
      return e.slice();
    }
  };
  d.range = function (e) {
    if (arguments.length) {
      t = Array.from(e);
      return u();
    } else {
      return t.slice();
    }
  };
  d.rangeRound = function (e) {
    t = Array.from(e);
    n = Vu;
    return u();
  };
  d.clamp = function (e) {
    if (arguments.length) {
      o = e ? true : Ku;
      return u();
    } else {
      return o !== Ku;
    }
  };
  d.interpolate = function (e) {
    if (arguments.length) {
      n = e;
      return u();
    } else {
      return n;
    }
  };
  d.unknown = function (e) {
    if (arguments.length) {
      a = e;
      return d;
    } else {
      return a;
    }
  };
  return function (e, t) {
    r = e;
    i = t;
    return u();
  };
}
function $u() {
  return Qu()(Ku, Ku);
}
function ed(e) {
  if (Math.abs(e = Math.round(e)) >= 1e+21) {
    return e.toLocaleString(`en`).replace(/,/g, ``);
  } else {
    return e.toString(10);
  }
}
function td(e, t) {
  if (!isFinite(e) || e === 0) {
    return null;
  }
  var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf(`e`);
  var r = e.slice(0, n);
  return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
function nd(e) {
  e = td(Math.abs(e));
  if (e) {
    return e[1];
  } else {
    return NaN;
  }
}
function rd(e, t) {
  return function (n, r) {
    for (var i = n.length, a = [], o = 0, s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));) {
      s = e[o = (o + 1) % e.length];
    }
    return a.reverse().join(t);
  };
}
function id(e) {
  return function (t) {
    return t.replace(/[0-9]/g, function (t) {
      return e[+t];
    });
  };
}
var ad = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function od(e) {
  if (!(t = ad.exec(e))) {
    throw Error(`invalid format: ${e}`);
  }
  var t;
  return new sd({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
od.prototype = sd.prototype;
function sd(e) {
  this.fill = e.fill === undefined ? ` ` : `${e.fill}`;
  this.align = e.align === undefined ? `>` : `${e.align}`;
  this.sign = e.sign === undefined ? `-` : `${e.sign}`;
  this.symbol = e.symbol === undefined ? `` : `${e.symbol}`;
  this.zero = !!e.zero;
  this.width = e.width === undefined ? undefined : +e.width;
  this.comma = !!e.comma;
  this.precision = e.precision === undefined ? undefined : +e.precision;
  this.trim = !!e.trim;
  this.type = e.type === undefined ? `` : `${e.type}`;
}
sd.prototype.toString = function () {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? `0` : ``) + (this.width === undefined ? `` : Math.max(1, this.width | 0)) + (this.comma ? `,` : ``) + (this.precision === undefined ? `` : `.${Math.max(0, this.precision | 0)}`) + (this.trim ? `~` : ``) + this.type;
};
function cd(e) {
  out: for (var t = e.length, n = 1, r = -1, i; n < t; ++n) {
    switch (e[n]) {
      case `.`:
        r = i = n;
        break;
      case `0`:
        if (r === 0) {
          r = n;
        }
        i = n;
        break;
      default:
        if (!+e[n]) {
          break out;
        }
        if (r > 0) {
          r = 0;
        }
    }
  }
  if (r > 0) {
    return e.slice(0, r) + e.slice(i + 1);
  } else {
    return e;
  }
}
var ld;
function ud(e, t) {
  var n = td(e, t);
  if (!n) {
    ld = undefined;
    return e.toPrecision(t);
  }
  var r = n[0];
  var i = n[1];
  var a = i - (ld = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1;
  var o = r.length;
  if (a === o) {
    return r;
  } else if (a > o) {
    return r + Array(a - o + 1).join(`0`);
  } else if (a > 0) {
    return `${r.slice(0, a)}.${r.slice(a)}`;
  } else {
    return `0.${Array(1 - a).join(`0`)}${td(e, Math.max(0, t + a - 1))[0]}`;
  }
}
function dd(e, t) {
  var n = td(e, t);
  if (!n) {
    return `${e}`;
  }
  var r = n[0];
  var i = n[1];
  if (i < 0) {
    return `0.${Array(-i).join(`0`)}${r}`;
  } else if (r.length > i + 1) {
    return `${r.slice(0, i + 1)}.${r.slice(i + 1)}`;
  } else {
    return r + Array(i - r.length + 2).join(`0`);
  }
}
var fd = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: e => Math.round(e).toString(2),
  c: e => `${e}`,
  d: ed,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: e => Math.round(e).toString(8),
  p: (e, t) => dd(e * 100, t),
  r: dd,
  s: ud,
  X: e => Math.round(e).toString(16).toUpperCase(),
  x: e => Math.round(e).toString(16)
};
function pd(e) {
  return e;
}
var md = Array.prototype.map;
var hd = [`y`, `z`, `a`, `f`, `p`, `n`, `µ`, `m`, ``, `k`, `M`, `G`, `T`, `P`, `E`, `Z`, `Y`];
function gd(e) {
  var t = e.grouping === undefined || e.thousands === undefined ? pd : rd(md.call(e.grouping, Number), `${e.thousands}`);
  var n = e.currency === undefined ? `` : `${e.currency[0]}`;
  var r = e.currency === undefined ? `` : `${e.currency[1]}`;
  var i = e.decimal === undefined ? `.` : `${e.decimal}`;
  var a = e.numerals === undefined ? pd : id(md.call(e.numerals, String));
  var o = e.percent === undefined ? `%` : `${e.percent}`;
  var s = e.minus === undefined ? `−` : `${e.minus}`;
  var c = e.nan === undefined ? `NaN` : `${e.nan}`;
  function l(e, l) {
    e = od(e);
    var u = e.fill;
    var d = e.align;
    var f = e.sign;
    var p = e.symbol;
    var m = e.zero;
    var h = e.width;
    var g = e.comma;
    var _ = e.precision;
    var v = e.trim;
    var y = e.type;
    if (y === `n`) {
      g = true;
      y = `g`;
    } else if (!fd[y]) {
      if (_ === undefined) {
        _ = 12;
      }
      v = true;
      y = `g`;
    }
    if (m || u === `0` && d === `=`) {
      m = true;
      u = `0`;
      d = `=`;
    }
    var b = (l && l.prefix !== undefined ? l.prefix : ``) + (p === `$` ? n : p === `#` && /[boxX]/.test(y) ? `0${y.toLowerCase()}` : ``);
    var x = (p === `$` ? r : /[%p]/.test(y) ? o : ``) + (l && l.suffix !== undefined ? l.suffix : ``);
    var S = fd[y];
    var C = /[defgprs%]/.test(y);
    _ = _ === undefined ? 6 : /[gprs]/.test(y) ? Math.max(1, Math.min(21, _)) : Math.max(0, Math.min(20, _));
    function w(e) {
      var n = b;
      var r = x;
      var o;
      var l;
      var p;
      if (y === `c`) {
        r = S(e) + r;
        e = ``;
      } else {
        e = +e;
        var w = e < 0 || 1 / e < 0;
        e = isNaN(e) ? c : S(Math.abs(e), _);
        if (v) {
          e = cd(e);
        }
        if (w && +e == 0 && f !== `+`) {
          w = false;
        }
        n = (w ? f === `(` ? f : s : f === `-` || f === `(` ? `` : f) + n;
        r = (y === `s` && !isNaN(e) && ld !== undefined ? hd[8 + ld / 3] : ``) + r + (w && f === `(` ? `)` : ``);
        if (C) {
          o = -1;
          l = e.length;
          while (++o < l) {
            p = e.charCodeAt(o);
            if (p < 48 || p > 57) {
              r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r;
              e = e.slice(0, o);
              break;
            }
          }
        }
      }
      if (g && !m) {
        e = t(e, Infinity);
      }
      var T = n.length + e.length + r.length;
      var E = T < h ? Array(h - T + 1).join(u) : ``;
      if (g && m) {
        e = t(E + e, E.length ? h - r.length : Infinity);
        E = ``;
      }
      switch (d) {
        case `<`:
          e = n + e + r + E;
          break;
        case `=`:
          e = n + E + e + r;
          break;
        case `^`:
          e = E.slice(0, T = E.length >> 1) + n + e + r + E.slice(T);
          break;
        default:
          e = E + n + e + r;
      }
      return a(e);
    }
    w.toString = function () {
      return `${e}`;
    };
    return w;
  }
  function u(e, t) {
    var n = Math.max(-8, Math.min(8, Math.floor(nd(t) / 3))) * 3;
    var r = 10 ** -n;
    var i = l((e = od(e), e.type = `f`, e), {
      suffix: hd[8 + n / 3]
    });
    return function (e) {
      return i(r * e);
    };
  }
  return {
    format: l,
    formatPrefix: u
  };
}
var _d;
var vd;
var yd;
bd({
  thousands: `,`,
  grouping: [3],
  currency: [`$`, ``]
});
function bd(e) {
  _d = gd(e);
  vd = _d.format;
  yd = _d.formatPrefix;
  return _d;
}
function xd(e) {
  return Math.max(0, -nd(Math.abs(e)));
}
function Sd(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(nd(t) / 3))) * 3 - nd(Math.abs(e)));
}
function Cd(e, t) {
  e = Math.abs(e);
  t = Math.abs(t) - e;
  return Math.max(0, nd(t) - nd(e)) + 1;
}
function wd(e, t, n, r) {
  var i = Cl(e, t, n);
  var a;
  r = od(r ?? `,f`);
  switch (r.type) {
    case `s`:
      var o = Math.max(Math.abs(e), Math.abs(t));
      if (r.precision == null && !isNaN(a = Sd(i, o))) {
        r.precision = a;
      }
      return yd(r, o);
    case ``:
    case `e`:
    case `g`:
    case `p`:
    case `r`:
      if (r.precision == null && !isNaN(a = Cd(i, Math.max(Math.abs(e), Math.abs(t))))) {
        r.precision = a - (r.type === `e`);
      }
      break;
    case `f`:
    case `%`:
      if (r.precision == null && !isNaN(a = xd(i))) {
        r.precision = a - (r.type === `%`) * 2;
      }
  }
  return vd(r);
}
function Td(e) {
  var t = e.domain;
  e.ticks = function (e) {
    var n = t();
    return xl(n[0], n[n.length - 1], e ?? 10);
  };
  e.tickFormat = function (e, n) {
    var r = t();
    return wd(r[0], r[r.length - 1], e ?? 10, n);
  };
  e.nice = function (n) {
    n ??= 10;
    var r = t();
    var i = 0;
    var a = r.length - 1;
    var o = r[i];
    var s = r[a];
    var c;
    var l;
    var u = 10;
    for (s < o && (l = o, o = s, s = l, l = i, i = a, a = l); u-- > 0;) {
      l = Sl(o, s, n);
      if (l === c) {
        r[i] = o;
        r[a] = s;
        return t(r);
      }
      if (l > 0) {
        o = Math.floor(o / l) * l;
        s = Math.ceil(s / l) * l;
      } else if (l < 0) {
        o = Math.ceil(o * l) / l;
        s = Math.floor(s * l) / l;
      } else {
        break;
      }
      c = l;
    }
    return e;
  };
  return e;
}
function Ed() {
  var e = $u();
  e.copy = function () {
    return Zu(e, Ed());
  };
  jl.apply(e, arguments);
  return Td(e);
}
function Dd(e) {
  var t;
  function n(e) {
    if (e == null || isNaN(e = +e)) {
      return t;
    } else {
      return e;
    }
  }
  n.invert = n;
  n.domain = n.range = function (t) {
    if (arguments.length) {
      e = Array.from(t, Wu);
      return n;
    } else {
      return e.slice();
    }
  };
  n.unknown = function (e) {
    if (arguments.length) {
      t = e;
      return n;
    } else {
      return t;
    }
  };
  n.copy = function () {
    return Dd(e).unknown(t);
  };
  e = arguments.length ? Array.from(e, Wu) : [0, 1];
  return Td(n);
}
function Od(e, t) {
  e = e.slice();
  var n = 0;
  var r = e.length - 1;
  var i = e[n];
  var a = e[r];
  var o;
  if (a < i) {
    o = n;
    n = r;
    r = o;
    o = i;
    i = a;
    a = o;
  }
  e[n] = t.floor(i);
  e[r] = t.ceil(a);
  return e;
}
function kd(e) {
  return Math.log(e);
}
function Ad(e) {
  return Math.exp(e);
}
function jd(e) {
  return -Math.log(-e);
}
function Md(e) {
  return -Math.exp(-e);
}
function Nd(e) {
  if (isFinite(e)) {
    return +`1e${e}`;
  } else if (e < 0) {
    return 0;
  } else {
    return e;
  }
}
function Pd(e) {
  if (e === 10) {
    return Nd;
  } else if (e === Math.E) {
    return Math.exp;
  } else {
    return t => e ** +t;
  }
}
function Fd(e) {
  if (e === Math.E) {
    return Math.log;
  } else {
    return e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), t => Math.log(t) / e);
  }
}
function Id(e) {
  return (t, n) => -e(-t, n);
}
function Ld(e) {
  let t = e(kd, Ad);
  let n = t.domain;
  let r = 10;
  let i;
  let a;
  function o() {
    i = Fd(r);
    a = Pd(r);
    if (n()[0] < 0) {
      i = Id(i);
      a = Id(a);
      e(jd, Md);
    } else {
      e(kd, Ad);
    }
    return t;
  }
  t.base = function (e) {
    if (arguments.length) {
      r = +e;
      return o();
    } else {
      return r;
    }
  };
  t.domain = function (e) {
    if (arguments.length) {
      n(e);
      return o();
    } else {
      return n();
    }
  };
  t.ticks = e => {
    let t = n();
    let o = t[0];
    let s = t[t.length - 1];
    let c = s < o;
    if (c) {
      [o, s] = [s, o];
    }
    let l = i(o);
    let u = i(s);
    let d;
    let f;
    let p = e == null ? 10 : +e;
    let m = [];
    if (!(r % 1) && u - l < p) {
      l = Math.floor(l);
      u = Math.ceil(u);
      if (o > 0) {
        for (; l <= u; ++l) {
          for (d = 1; d < r; ++d) {
            f = l < 0 ? d / a(-l) : d * a(l);
            if (!(f < o)) {
              if (f > s) {
                break;
              }
              m.push(f);
            }
          }
        }
      } else {
        for (; l <= u; ++l) {
          for (d = r - 1; d >= 1; --d) {
            f = l > 0 ? d / a(-l) : d * a(l);
            if (!(f < o)) {
              if (f > s) {
                break;
              }
              m.push(f);
            }
          }
        }
      }
      if (m.length * 2 < p) {
        m = xl(o, s, p);
      }
    } else {
      m = xl(l, u, Math.min(u - l, p)).map(a);
    }
    if (c) {
      return m.reverse();
    } else {
      return m;
    }
  };
  t.tickFormat = (e, n) => {
    e ??= 10;
    n ??= r === 10 ? `s` : `,`;
    if (typeof n != `function`) {
      if (!(r % 1) && (n = od(n)).precision == null) {
        n.trim = true;
      }
      n = vd(n);
    }
    if (e === Infinity) {
      return n;
    }
    let o = Math.max(1, r * e / t.ticks().length);
    return e => {
      let t = e / a(Math.round(i(e)));
      if (t * r < r - 0.5) {
        t *= r;
      }
      if (t <= o) {
        return n(e);
      } else {
        return ``;
      }
    };
  };
  t.nice = () => n(Od(n(), {
    floor: e => a(Math.floor(i(e))),
    ceil: e => a(Math.ceil(i(e)))
  }));
  return t;
}
function Rd() {
  let e = Ld(Qu()).domain([1, 10]);
  e.copy = () => Zu(e, Rd()).base(e.base());
  jl.apply(e, arguments);
  return e;
}
function zd(e) {
  return function (t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function Bd(e) {
  return function (t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function Vd(e) {
  var t = 1;
  var n = e(zd(t), Bd(t));
  n.constant = function (n) {
    if (arguments.length) {
      return e(zd(t = +n), Bd(t));
    } else {
      return t;
    }
  };
  return Td(n);
}
function Hd() {
  var e = Vd(Qu());
  e.copy = function () {
    return Zu(e, Hd()).constant(e.constant());
  };
  return jl.apply(e, arguments);
}
function Ud(e) {
  return function (t) {
    if (t < 0) {
      return -((-t) ** +e);
    } else {
      return t ** +e;
    }
  };
}
function Wd(e) {
  if (e < 0) {
    return -Math.sqrt(-e);
  } else {
    return Math.sqrt(e);
  }
}
function Gd(e) {
  if (e < 0) {
    return -e * e;
  } else {
    return e * e;
  }
}
function Kd(e) {
  var t = e(Ku, Ku);
  var n = 1;
  function r() {
    if (n === 1) {
      return e(Ku, Ku);
    } else if (n === 0.5) {
      return e(Wd, Gd);
    } else {
      return e(Ud(n), Ud(1 / n));
    }
  }
  t.exponent = function (e) {
    if (arguments.length) {
      n = +e;
      return r();
    } else {
      return n;
    }
  };
  return Td(t);
}
function qd() {
  var e = Kd(Qu());
  e.copy = function () {
    return Zu(e, qd()).exponent(e.exponent());
  };
  jl.apply(e, arguments);
  return e;
}
function Jd() {
  return qd.apply(null, arguments).exponent(0.5);
}
function Yd(e) {
  return Math.sign(e) * e * e;
}
function Xd(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function Zd() {
  var e = $u();
  var t = [0, 1];
  var n = false;
  var r;
  function i(t) {
    var i = Xd(e(t));
    if (isNaN(i)) {
      return r;
    } else if (n) {
      return Math.round(i);
    } else {
      return i;
    }
  }
  i.invert = function (t) {
    return e.invert(Yd(t));
  };
  i.domain = function (t) {
    if (arguments.length) {
      e.domain(t);
      return i;
    } else {
      return e.domain();
    }
  };
  i.range = function (n) {
    if (arguments.length) {
      e.range((t = Array.from(n, Wu)).map(Yd));
      return i;
    } else {
      return t.slice();
    }
  };
  i.rangeRound = function (e) {
    return i.range(e).round(true);
  };
  i.round = function (e) {
    if (arguments.length) {
      n = !!e;
      return i;
    } else {
      return n;
    }
  };
  i.clamp = function (t) {
    if (arguments.length) {
      e.clamp(t);
      return i;
    } else {
      return e.clamp();
    }
  };
  i.unknown = function (e) {
    if (arguments.length) {
      r = e;
      return i;
    } else {
      return r;
    }
  };
  i.copy = function () {
    return Zd(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
  };
  jl.apply(i, arguments);
  return Td(i);
}
function Qd() {
  var e = [];
  var t = [];
  var n = [];
  var r;
  function i() {
    var r = 0;
    var i = Math.max(1, t.length);
    for (n = Array(i - 1); ++r < i;) {
      n[r - 1] = kl(e, r / i);
    }
    return a;
  }
  function a(e) {
    if (e == null || isNaN(e = +e)) {
      return r;
    } else {
      return t[ll(n, e)];
    }
  }
  a.invertExtent = function (r) {
    var i = t.indexOf(r);
    if (i < 0) {
      return [NaN, NaN];
    } else {
      return [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
    }
  };
  a.domain = function (t) {
    if (!arguments.length) {
      return e.slice();
    }
    e = [];
    for (let n of t) {
      if (n != null && !isNaN(n = +n)) {
        e.push(n);
      }
    }
    e.sort(nl);
    return i();
  };
  a.range = function (e) {
    if (arguments.length) {
      t = Array.from(e);
      return i();
    } else {
      return t.slice();
    }
  };
  a.unknown = function (e) {
    if (arguments.length) {
      r = e;
      return a;
    } else {
      return r;
    }
  };
  a.quantiles = function () {
    return n.slice();
  };
  a.copy = function () {
    return Qd().domain(e).range(t).unknown(r);
  };
  return jl.apply(a, arguments);
}
function $d() {
  var e = 0;
  var t = 1;
  var n = 1;
  var r = [0.5];
  var i = [0, 1];
  var a;
  function o(e) {
    if (e != null && e <= e) {
      return i[ll(r, e, 0, n)];
    } else {
      return a;
    }
  }
  function s() {
    var i = -1;
    for (r = Array(n); ++i < n;) {
      r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
    }
    return o;
  }
  o.domain = function (n) {
    if (arguments.length) {
      [e, t] = n;
      e = +e;
      t = +t;
      return s();
    } else {
      return [e, t];
    }
  };
  o.range = function (e) {
    if (arguments.length) {
      n = (i = Array.from(e)).length - 1;
      return s();
    } else {
      return i.slice();
    }
  };
  o.invertExtent = function (a) {
    var o = i.indexOf(a);
    if (o < 0) {
      return [NaN, NaN];
    } else if (o < 1) {
      return [e, r[0]];
    } else if (o >= n) {
      return [r[n - 1], t];
    } else {
      return [r[o - 1], r[o]];
    }
  };
  o.unknown = function (e) {
    if (arguments.length) {
      a = e;
    }
    return o;
  };
  o.thresholds = function () {
    return r.slice();
  };
  o.copy = function () {
    return $d().domain([e, t]).range(i).unknown(a);
  };
  return jl.apply(Td(o), arguments);
}
function ef() {
  var e = [0.5];
  var t = [0, 1];
  var n;
  var r = 1;
  function i(i) {
    if (i != null && i <= i) {
      return t[ll(e, i, 0, r)];
    } else {
      return n;
    }
  }
  i.domain = function (n) {
    if (arguments.length) {
      e = Array.from(n);
      r = Math.min(e.length, t.length - 1);
      return i;
    } else {
      return e.slice();
    }
  };
  i.range = function (n) {
    if (arguments.length) {
      t = Array.from(n);
      r = Math.min(e.length, t.length - 1);
      return i;
    } else {
      return t.slice();
    }
  };
  i.invertExtent = function (n) {
    var r = t.indexOf(n);
    return [e[r - 1], e[r]];
  };
  i.unknown = function (e) {
    if (arguments.length) {
      n = e;
      return i;
    } else {
      return n;
    }
  };
  i.copy = function () {
    return ef().domain(e).range(t).unknown(n);
  };
  return jl.apply(i, arguments);
}
var tf = new Date();
var nf = new Date();
function H(e, t, n, r) {
  function i(t) {
    e(t = arguments.length === 0 ? new Date() : new Date(+t));
    return t;
  }
  i.floor = t => {
    e(t = new Date(+t));
    return t;
  };
  i.ceil = n => {
    e(n = new Date(n - 1));
    t(n, 1);
    e(n);
    return n;
  };
  i.round = e => {
    let t = i(e);
    let n = i.ceil(e);
    if (e - t < n - e) {
      return t;
    } else {
      return n;
    }
  };
  i.offset = (e, n) => {
    t(e = new Date(+e), n == null ? 1 : Math.floor(n));
    return e;
  };
  i.range = (n, r, a) => {
    let o = [];
    n = i.ceil(n);
    a = a == null ? 1 : Math.floor(a);
    if (!(n < r) || !(a > 0)) {
      return o;
    }
    let s;
    do {
      o.push(s = new Date(+n));
      t(n, a);
      e(n);
    } while (s < n && n < r);
    return o;
  };
  i.filter = n => H(t => {
    if (t >= t) {
      while (e(t), !n(t)) {
        t.setTime(t - 1);
      }
    }
  }, (e, r) => {
    if (e >= e) {
      if (r < 0) {
        while (++r <= 0) {
          while (t(e, -1), !n(e));
        }
      } else {
        while (--r >= 0) {
          while (t(e, 1), !n(e));
        }
      }
    }
  });
  if (n) {
    i.count = (t, r) => {
      tf.setTime(+t);
      nf.setTime(+r);
      e(tf);
      e(nf);
      return Math.floor(n(tf, nf));
    };
    i.every = e => {
      e = Math.floor(e);
      if (!isFinite(e) || !(e > 0)) {
        return null;
      } else if (e > 1) {
        return i.filter(r ? t => r(t) % e === 0 : t => i.count(0, t) % e === 0);
      } else {
        return i;
      }
    };
  }
  return i;
}
var rf = H(() => {}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
rf.every = e => {
  e = Math.floor(e);
  if (!isFinite(e) || !(e > 0)) {
    return null;
  } else if (e > 1) {
    return H(t => {
      t.setTime(Math.floor(t / e) * e);
    }, (t, n) => {
      t.setTime(+t + n * e);
    }, (t, n) => (n - t) / e);
  } else {
    return rf;
  }
};
rf.range;
var af = 1000;
var of = af * 60;
var sf = of * 60;
var cf = sf * 24;
var lf = cf * 7;
var uf = cf * 30;
var df = cf * 365;
var ff = H(e => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * af);
}, (e, t) => (t - e) / af, e => e.getUTCSeconds());
ff.range;
var pf = H(e => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * af);
}, (e, t) => {
  e.setTime(+e + t * of);
}, (e, t) => (t - e) / of, e => e.getMinutes());
pf.range;
var mf = H(e => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * of);
}, (e, t) => (t - e) / of, e => e.getUTCMinutes());
mf.range;
var hf = H(e => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * af - e.getMinutes() * of);
}, (e, t) => {
  e.setTime(+e + t * sf);
}, (e, t) => (t - e) / sf, e => e.getHours());
hf.range;
var gf = H(e => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * sf);
}, (e, t) => (t - e) / sf, e => e.getUTCHours());
gf.range;
var _f = H(e => e.setHours(0, 0, 0, 0), (e, t) => e.setDate(e.getDate() + t), (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * of) / cf, e => e.getDate() - 1);
_f.range;
var vf = H(e => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / cf, e => e.getUTCDate() - 1);
vf.range;
var yf = H(e => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / cf, e => Math.floor(e / cf));
yf.range;
function bf(e) {
  return H(t => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7);
    t.setHours(0, 0, 0, 0);
  }, (e, t) => {
    e.setDate(e.getDate() + t * 7);
  }, (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * of) / lf);
}
var xf = bf(0);
var Sf = bf(1);
var Cf = bf(2);
var wf = bf(3);
var Tf = bf(4);
var Ef = bf(5);
var Df = bf(6);
xf.range;
Sf.range;
Cf.range;
wf.range;
Tf.range;
Ef.range;
Df.range;
function Of(e) {
  return H(t => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7);
    t.setUTCHours(0, 0, 0, 0);
  }, (e, t) => {
    e.setUTCDate(e.getUTCDate() + t * 7);
  }, (e, t) => (t - e) / lf);
}
var kf = Of(0);
var Af = Of(1);
var jf = Of(2);
var Mf = Of(3);
var Nf = Of(4);
var Pf = Of(5);
var Ff = Of(6);
kf.range;
Af.range;
jf.range;
Mf.range;
Nf.range;
Pf.range;
Ff.range;
var If = H(e => {
  e.setDate(1);
  e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, e => e.getMonth());
If.range;
var Lf = H(e => {
  e.setUTCDate(1);
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, e => e.getUTCMonth());
Lf.range;
var Rf = H(e => {
  e.setMonth(0, 1);
  e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), e => e.getFullYear());
Rf.every = e => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : H(t => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e);
  t.setMonth(0, 1);
  t.setHours(0, 0, 0, 0);
}, (t, n) => {
  t.setFullYear(t.getFullYear() + n * e);
});
Rf.range;
var zf = H(e => {
  e.setUTCMonth(0, 1);
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), e => e.getUTCFullYear());
zf.every = e => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : H(t => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e);
  t.setUTCMonth(0, 1);
  t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
  t.setUTCFullYear(t.getUTCFullYear() + n * e);
});
zf.range;
function Bf(e, t, n, r, i, a) {
  let o = [[ff, 1, af], [ff, 5, af * 5], [ff, 15, af * 15], [ff, 30, af * 30], [a, 1, of], [a, 5, of * 5], [a, 15, of * 15], [a, 30, of * 30], [i, 1, sf], [i, 3, sf * 3], [i, 6, sf * 6], [i, 12, sf * 12], [r, 1, cf], [r, 2, cf * 2], [n, 1, lf], [t, 1, uf], [t, 3, uf * 3], [e, 1, df]];
  function s(e, t, n) {
    let r = t < e;
    if (r) {
      [e, t] = [t, e];
    }
    let i = n && typeof n.range == `function` ? n : c(e, t, n);
    let a = i ? i.range(e, +t + 1) : [];
    if (r) {
      return a.reverse();
    } else {
      return a;
    }
  }
  function c(t, n, r) {
    let i = Math.abs(n - t) / r;
    let a = il(([,, e]) => e).right(o, i);
    if (a === o.length) {
      return e.every(Cl(t / df, n / df, r));
    }
    if (a === 0) {
      return rf.every(Math.max(Cl(t, n, r), 1));
    }
    let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
    return s.every(c);
  }
  return [s, c];
}
var [Vf, Hf] = Bf(zf, Lf, kf, yf, gf, mf);
var [Uf, Wf] = Bf(Rf, If, xf, _f, hf, pf);
function Gf(e) {
  if (e.y >= 0 && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    t.setFullYear(e.y);
    return t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Kf(e) {
  if (e.y >= 0 && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    t.setUTCFullYear(e.y);
    return t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function qf(e, t, n) {
  return {
    y: e,
    m: t,
    d: n,
    H: 0,
    M: 0,
    S: 0,
    L: 0
  };
}
function Jf(e) {
  var t = e.dateTime;
  var n = e.date;
  var r = e.time;
  var i = e.periods;
  var a = e.days;
  var o = e.shortDays;
  var s = e.months;
  var c = e.shortMonths;
  var l = $f(i);
  var u = ep(i);
  var d = $f(a);
  var f = ep(a);
  var p = $f(o);
  var m = ep(o);
  var h = $f(s);
  var g = ep(s);
  var _ = $f(c);
  var v = ep(c);
  var y = {
    a: M,
    A: N,
    b: te,
    B: ne,
    c: null,
    d: xp,
    e: xp,
    f: Ep,
    g: Lp,
    G: zp,
    H: Sp,
    I: Cp,
    j: wp,
    L: Tp,
    m: Dp,
    M: Op,
    p: re,
    q: ie,
    Q: cm,
    s: lm,
    S: kp,
    u: Ap,
    U: jp,
    V: Np,
    w: Pp,
    W: Fp,
    x: null,
    X: null,
    y: Ip,
    Y: Rp,
    Z: Bp,
    "%": sm
  };
  var b = {
    a: ae,
    A: oe,
    b: se,
    B: ce,
    c: null,
    d: Vp,
    e: Vp,
    f: Kp,
    g: rm,
    G: am,
    H: Hp,
    I: Up,
    j: Wp,
    L: Gp,
    m: qp,
    M: Jp,
    p: le,
    q: ue,
    Q: cm,
    s: lm,
    S: Yp,
    u: Xp,
    U: Zp,
    V: $p,
    w: em,
    W: tm,
    x: null,
    X: null,
    y: nm,
    Y: im,
    Z: om,
    "%": sm
  };
  var x = {
    a: E,
    A: D,
    b: O,
    B: k,
    c: A,
    d: dp,
    e: dp,
    f: _p,
    g: sp,
    G: op,
    H: pp,
    I: pp,
    j: fp,
    L: gp,
    m: up,
    M: mp,
    p: T,
    q: lp,
    Q: yp,
    s: bp,
    S: hp,
    u: np,
    U: rp,
    V: ip,
    w: tp,
    W: ap,
    x: j,
    X: ee,
    y: sp,
    Y: op,
    Z: cp,
    "%": vp
  };
  y.x = S(n, y);
  y.X = S(r, y);
  y.c = S(t, y);
  b.x = S(n, b);
  b.X = S(r, b);
  b.c = S(t, b);
  function S(e, t) {
    return function (n) {
      var r = [];
      var i = -1;
      var a = 0;
      var o = e.length;
      var s;
      var c;
      var l;
      for (n instanceof Date || (n = new Date(+n)); ++i < o;) {
        if (e.charCodeAt(i) === 37) {
          r.push(e.slice(a, i));
          if ((c = Yf[s = e.charAt(++i)]) == null) {
            c = s === `e` ? ` ` : `0`;
          } else {
            s = e.charAt(++i);
          }
          if (l = t[s]) {
            s = l(n, c);
          }
          r.push(s);
          a = i + 1;
        }
      }
      r.push(e.slice(a, i));
      return r.join(``);
    };
  }
  function C(e, t) {
    return function (n) {
      var r = qf(1900, undefined, 1);
      var i = w(r, e, n += ``, 0);
      var a;
      var o;
      if (i != n.length) {
        return null;
      }
      if (`Q` in r) {
        return new Date(r.Q);
      }
      if (`s` in r) {
        return new Date(r.s * 1000 + (`L` in r ? r.L : 0));
      }
      if (t && !(`Z` in r)) {
        r.Z = 0;
      }
      if (`p` in r) {
        r.H = r.H % 12 + r.p * 12;
      }
      if (r.m === undefined) {
        r.m = `q` in r ? r.q : 0;
      }
      if (`V` in r) {
        if (r.V < 1 || r.V > 53) {
          return null;
        }
        if (!(`w` in r)) {
          r.w = 1;
        }
        if (`Z` in r) {
          a = Kf(qf(r.y, 0, 1));
          o = a.getUTCDay();
          a = o > 4 || o === 0 ? Af.ceil(a) : Af(a);
          a = vf.offset(a, (r.V - 1) * 7);
          r.y = a.getUTCFullYear();
          r.m = a.getUTCMonth();
          r.d = a.getUTCDate() + (r.w + 6) % 7;
        } else {
          a = Gf(qf(r.y, 0, 1));
          o = a.getDay();
          a = o > 4 || o === 0 ? Sf.ceil(a) : Sf(a);
          a = _f.offset(a, (r.V - 1) * 7);
          r.y = a.getFullYear();
          r.m = a.getMonth();
          r.d = a.getDate() + (r.w + 6) % 7;
        }
      } else if (`W` in r || `U` in r) {
        if (!(`w` in r)) {
          r.w = `u` in r ? r.u % 7 : +(`W` in r);
        }
        o = `Z` in r ? Kf(qf(r.y, 0, 1)).getUTCDay() : Gf(qf(r.y, 0, 1)).getDay();
        r.m = 0;
        r.d = `W` in r ? (r.w + 6) % 7 + r.W * 7 - (o + 5) % 7 : r.w + r.U * 7 - (o + 6) % 7;
      }
      if (`Z` in r) {
        r.H += r.Z / 100 | 0;
        r.M += r.Z % 100;
        return Kf(r);
      } else {
        return Gf(r);
      }
    };
  }
  function w(e, t, n, r) {
    for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
      if (r >= o) {
        return -1;
      }
      s = t.charCodeAt(i++);
      if (s === 37) {
        s = t.charAt(i++);
        c = x[s in Yf ? t.charAt(i++) : s];
        if (!c || (r = c(e, n, r)) < 0) {
          return -1;
        }
      } else if (s != n.charCodeAt(r++)) {
        return -1;
      }
    }
    return r;
  }
  function T(e, t, n) {
    var r = l.exec(t.slice(n));
    if (r) {
      e.p = u.get(r[0].toLowerCase());
      return n + r[0].length;
    } else {
      return -1;
    }
  }
  function E(e, t, n) {
    var r = p.exec(t.slice(n));
    if (r) {
      e.w = m.get(r[0].toLowerCase());
      return n + r[0].length;
    } else {
      return -1;
    }
  }
  function D(e, t, n) {
    var r = d.exec(t.slice(n));
    if (r) {
      e.w = f.get(r[0].toLowerCase());
      return n + r[0].length;
    } else {
      return -1;
    }
  }
  function O(e, t, n) {
    var r = _.exec(t.slice(n));
    if (r) {
      e.m = v.get(r[0].toLowerCase());
      return n + r[0].length;
    } else {
      return -1;
    }
  }
  function k(e, t, n) {
    var r = h.exec(t.slice(n));
    if (r) {
      e.m = g.get(r[0].toLowerCase());
      return n + r[0].length;
    } else {
      return -1;
    }
  }
  function A(e, n, r) {
    return w(e, t, n, r);
  }
  function j(e, t, r) {
    return w(e, n, t, r);
  }
  function ee(e, t, n) {
    return w(e, r, t, n);
  }
  function M(e) {
    return o[e.getDay()];
  }
  function N(e) {
    return a[e.getDay()];
  }
  function te(e) {
    return c[e.getMonth()];
  }
  function ne(e) {
    return s[e.getMonth()];
  }
  function re(e) {
    return i[+(e.getHours() >= 12)];
  }
  function ie(e) {
    return 1 + ~~(e.getMonth() / 3);
  }
  function ae(e) {
    return o[e.getUTCDay()];
  }
  function oe(e) {
    return a[e.getUTCDay()];
  }
  function se(e) {
    return c[e.getUTCMonth()];
  }
  function ce(e) {
    return s[e.getUTCMonth()];
  }
  function le(e) {
    return i[+(e.getUTCHours() >= 12)];
  }
  function ue(e) {
    return 1 + ~~(e.getUTCMonth() / 3);
  }
  return {
    format: function (e) {
      var t = S(e += ``, y);
      t.toString = function () {
        return e;
      };
      return t;
    },
    parse: function (e) {
      var t = C(e += ``, false);
      t.toString = function () {
        return e;
      };
      return t;
    },
    utcFormat: function (e) {
      var t = S(e += ``, b);
      t.toString = function () {
        return e;
      };
      return t;
    },
    utcParse: function (e) {
      var t = C(e += ``, true);
      t.toString = function () {
        return e;
      };
      return t;
    }
  };
}
var Yf = {
  "-": ``,
  _: ` `,
  0: `0`
};
var U = /^\s*\d+/;
var Xf = /^%/;
var Zf = /[\\^$*+?|[\]().{}]/g;
function W(e, t, n) {
  var r = e < 0 ? `-` : ``;
  var i = `${r ? -e : e}`;
  var a = i.length;
  return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function Qf(e) {
  return e.replace(Zf, `\\$&`);
}
function $f(e) {
  return RegExp(`^(?:${e.map(Qf).join(`|`)})`, `i`);
}
function ep(e) {
  return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function tp(e, t, n) {
  var r = U.exec(t.slice(n, n + 1));
  if (r) {
    e.w = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function np(e, t, n) {
  var r = U.exec(t.slice(n, n + 1));
  if (r) {
    e.u = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function rp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.U = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function ip(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.V = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function ap(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.W = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function op(e, t, n) {
  var r = U.exec(t.slice(n, n + 4));
  if (r) {
    e.y = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function sp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.y = +r[0] + (+r[0] > 68 ? 1900 : 2000);
    return n + r[0].length;
  } else {
    return -1;
  }
}
function cp(e, t, n) {
  var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  if (r) {
    e.Z = r[1] ? 0 : -(r[2] + (r[3] || `00`));
    return n + r[0].length;
  } else {
    return -1;
  }
}
function lp(e, t, n) {
  var r = U.exec(t.slice(n, n + 1));
  if (r) {
    e.q = r[0] * 3 - 3;
    return n + r[0].length;
  } else {
    return -1;
  }
}
function up(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.m = r[0] - 1;
    return n + r[0].length;
  } else {
    return -1;
  }
}
function dp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.d = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function fp(e, t, n) {
  var r = U.exec(t.slice(n, n + 3));
  if (r) {
    e.m = 0;
    e.d = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function pp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.H = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function mp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.M = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function hp(e, t, n) {
  var r = U.exec(t.slice(n, n + 2));
  if (r) {
    e.S = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function gp(e, t, n) {
  var r = U.exec(t.slice(n, n + 3));
  if (r) {
    e.L = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function _p(e, t, n) {
  var r = U.exec(t.slice(n, n + 6));
  if (r) {
    e.L = Math.floor(r[0] / 1000);
    return n + r[0].length;
  } else {
    return -1;
  }
}
function vp(e, t, n) {
  var r = Xf.exec(t.slice(n, n + 1));
  if (r) {
    return n + r[0].length;
  } else {
    return -1;
  }
}
function yp(e, t, n) {
  var r = U.exec(t.slice(n));
  if (r) {
    e.Q = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function bp(e, t, n) {
  var r = U.exec(t.slice(n));
  if (r) {
    e.s = +r[0];
    return n + r[0].length;
  } else {
    return -1;
  }
}
function xp(e, t) {
  return W(e.getDate(), t, 2);
}
function Sp(e, t) {
  return W(e.getHours(), t, 2);
}
function Cp(e, t) {
  return W(e.getHours() % 12 || 12, t, 2);
}
function wp(e, t) {
  return W(1 + _f.count(Rf(e), e), t, 3);
}
function Tp(e, t) {
  return W(e.getMilliseconds(), t, 3);
}
function Ep(e, t) {
  return `${Tp(e, t)}000`;
}
function Dp(e, t) {
  return W(e.getMonth() + 1, t, 2);
}
function Op(e, t) {
  return W(e.getMinutes(), t, 2);
}
function kp(e, t) {
  return W(e.getSeconds(), t, 2);
}
function Ap(e) {
  var t = e.getDay();
  if (t === 0) {
    return 7;
  } else {
    return t;
  }
}
function jp(e, t) {
  return W(xf.count(Rf(e) - 1, e), t, 2);
}
function Mp(e) {
  var t = e.getDay();
  if (t >= 4 || t === 0) {
    return Tf(e);
  } else {
    return Tf.ceil(e);
  }
}
function Np(e, t) {
  e = Mp(e);
  return W(Tf.count(Rf(e), e) + (Rf(e).getDay() === 4), t, 2);
}
function Pp(e) {
  return e.getDay();
}
function Fp(e, t) {
  return W(Sf.count(Rf(e) - 1, e), t, 2);
}
function Ip(e, t) {
  return W(e.getFullYear() % 100, t, 2);
}
function Lp(e, t) {
  e = Mp(e);
  return W(e.getFullYear() % 100, t, 2);
}
function Rp(e, t) {
  return W(e.getFullYear() % 10000, t, 4);
}
function zp(e, t) {
  var n = e.getDay();
  e = n >= 4 || n === 0 ? Tf(e) : Tf.ceil(e);
  return W(e.getFullYear() % 10000, t, 4);
}
function Bp(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? `-` : (t *= -1, `+`)) + W(t / 60 | 0, `0`, 2) + W(t % 60, `0`, 2);
}
function Vp(e, t) {
  return W(e.getUTCDate(), t, 2);
}
function Hp(e, t) {
  return W(e.getUTCHours(), t, 2);
}
function Up(e, t) {
  return W(e.getUTCHours() % 12 || 12, t, 2);
}
function Wp(e, t) {
  return W(1 + vf.count(zf(e), e), t, 3);
}
function Gp(e, t) {
  return W(e.getUTCMilliseconds(), t, 3);
}
function Kp(e, t) {
  return `${Gp(e, t)}000`;
}
function qp(e, t) {
  return W(e.getUTCMonth() + 1, t, 2);
}
function Jp(e, t) {
  return W(e.getUTCMinutes(), t, 2);
}
function Yp(e, t) {
  return W(e.getUTCSeconds(), t, 2);
}
function Xp(e) {
  var t = e.getUTCDay();
  if (t === 0) {
    return 7;
  } else {
    return t;
  }
}
function Zp(e, t) {
  return W(kf.count(zf(e) - 1, e), t, 2);
}
function Qp(e) {
  var t = e.getUTCDay();
  if (t >= 4 || t === 0) {
    return Nf(e);
  } else {
    return Nf.ceil(e);
  }
}
function $p(e, t) {
  e = Qp(e);
  return W(Nf.count(zf(e), e) + (zf(e).getUTCDay() === 4), t, 2);
}
function em(e) {
  return e.getUTCDay();
}
function tm(e, t) {
  return W(Af.count(zf(e) - 1, e), t, 2);
}
function nm(e, t) {
  return W(e.getUTCFullYear() % 100, t, 2);
}
function rm(e, t) {
  e = Qp(e);
  return W(e.getUTCFullYear() % 100, t, 2);
}
function im(e, t) {
  return W(e.getUTCFullYear() % 10000, t, 4);
}
function am(e, t) {
  var n = e.getUTCDay();
  e = n >= 4 || n === 0 ? Nf(e) : Nf.ceil(e);
  return W(e.getUTCFullYear() % 10000, t, 4);
}
function om() {
  return `+0000`;
}
function sm() {
  return `%`;
}
function cm(e) {
  return +e;
}
function lm(e) {
  return Math.floor(e / 1000);
}
var um;
var dm;
var fm;
pm({
  dateTime: `%x, %X`,
  date: `%-m/%-d/%Y`,
  time: `%-I:%M:%S %p`,
  periods: [`AM`, `PM`],
  days: [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`],
  shortDays: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
  months: [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
  shortMonths: [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`]
});
function pm(e) {
  um = Jf(e);
  dm = um.format;
  um.parse;
  fm = um.utcFormat;
  um.utcParse;
  return um;
}
function mm(e) {
  return new Date(e);
}
function hm(e) {
  if (e instanceof Date) {
    return +e;
  } else {
    return +new Date(+e);
  }
}
function gm(e, t, n, r, i, a, o, s, c, l) {
  var u = $u();
  var d = u.invert;
  var f = u.domain;
  var p = l(`.%L`);
  var m = l(`:%S`);
  var h = l(`%I:%M`);
  var g = l(`%I %p`);
  var _ = l(`%a %d`);
  var v = l(`%b %d`);
  var y = l(`%B`);
  var b = l(`%Y`);
  function x(e) {
    return (c(e) < e ? p : s(e) < e ? m : o(e) < e ? h : a(e) < e ? g : r(e) < e ? i(e) < e ? _ : v : n(e) < e ? y : b)(e);
  }
  u.invert = function (e) {
    return new Date(d(e));
  };
  u.domain = function (e) {
    if (arguments.length) {
      return f(Array.from(e, hm));
    } else {
      return f().map(mm);
    }
  };
  u.ticks = function (t) {
    var n = f();
    return e(n[0], n[n.length - 1], t ?? 10);
  };
  u.tickFormat = function (e, t) {
    if (t == null) {
      return x;
    } else {
      return l(t);
    }
  };
  u.nice = function (e) {
    var n = f();
    if (!e || typeof e.range != `function`) {
      e = t(n[0], n[n.length - 1], e ?? 10);
    }
    if (e) {
      return f(Od(n, e));
    } else {
      return u;
    }
  };
  u.copy = function () {
    return Zu(u, gm(e, t, n, r, i, a, o, s, c, l));
  };
  return u;
}
function _m() {
  return jl.apply(gm(Uf, Wf, Rf, If, xf, _f, hf, pf, ff, dm).domain([new Date(2000, 0, 1), new Date(2000, 0, 2)]), arguments);
}
function vm() {
  return jl.apply(gm(Vf, Hf, zf, Lf, kf, vf, gf, mf, ff, fm).domain([Date.UTC(2000, 0, 1), Date.UTC(2000, 0, 2)]), arguments);
}
function ym() {
  var e = 0;
  var t = 1;
  var n;
  var r;
  var i;
  var a;
  var o = Ku;
  var s = false;
  var c;
  function l(e) {
    if (e == null || isNaN(e = +e)) {
      return c;
    } else {
      return o(i === 0 ? 0.5 : (e = (a(e) - n) * i, s ? Math.max(0, Math.min(1, e)) : e));
    }
  }
  l.domain = function (o) {
    if (arguments.length) {
      [e, t] = o;
      n = a(e = +e);
      r = a(t = +t);
      i = n === r ? 0 : 1 / (r - n);
      return l;
    } else {
      return [e, t];
    }
  };
  l.clamp = function (e) {
    if (arguments.length) {
      s = !!e;
      return l;
    } else {
      return s;
    }
  };
  l.interpolator = function (e) {
    if (arguments.length) {
      o = e;
      return l;
    } else {
      return o;
    }
  };
  function u(e) {
    return function (t) {
      var n;
      var r;
      if (arguments.length) {
        [n, r] = t;
        o = e(n, r);
        return l;
      } else {
        return [o(0), o(1)];
      }
    };
  }
  l.range = u(Bu);
  l.rangeRound = u(Vu);
  l.unknown = function (e) {
    if (arguments.length) {
      c = e;
      return l;
    } else {
      return c;
    }
  };
  return function (o) {
    a = o;
    n = o(e);
    r = o(t);
    i = n === r ? 0 : 1 / (r - n);
    return l;
  };
}
function bm(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function xm() {
  var e = Td(ym()(Ku));
  e.copy = function () {
    return bm(e, xm());
  };
  return Ml.apply(e, arguments);
}
function Sm() {
  var e = Ld(ym()).domain([1, 10]);
  e.copy = function () {
    return bm(e, Sm()).base(e.base());
  };
  return Ml.apply(e, arguments);
}
function Cm() {
  var e = Vd(ym());
  e.copy = function () {
    return bm(e, Cm()).constant(e.constant());
  };
  return Ml.apply(e, arguments);
}
function wm() {
  var e = Kd(ym());
  e.copy = function () {
    return bm(e, wm()).exponent(e.exponent());
  };
  return Ml.apply(e, arguments);
}
function Tm() {
  return wm.apply(null, arguments).exponent(0.5);
}
function Em() {
  var e = [];
  var t = Ku;
  function n(n) {
    if (n != null && !isNaN(n = +n)) {
      return t((ll(e, n, 1) - 1) / (e.length - 1));
    }
  }
  n.domain = function (t) {
    if (!arguments.length) {
      return e.slice();
    }
    e = [];
    for (let n of t) {
      if (n != null && !isNaN(n = +n)) {
        e.push(n);
      }
    }
    e.sort(nl);
    return n;
  };
  n.interpolator = function (e) {
    if (arguments.length) {
      t = e;
      return n;
    } else {
      return t;
    }
  };
  n.range = function () {
    return e.map((n, r) => t(r / (e.length - 1)));
  };
  n.quantiles = function (t) {
    return Array.from({
      length: t + 1
    }, (n, r) => Ol(e, r / t));
  };
  n.copy = function () {
    return Em(t).domain(e);
  };
  return Ml.apply(n, arguments);
}
function Dm() {
  var e = 0;
  var t = 0.5;
  var n = 1;
  var r = 1;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l = Ku;
  var u;
  var d = false;
  var f;
  function p(e) {
    if (isNaN(e = +e)) {
      return f;
    } else {
      e = 0.5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c);
      return l(d ? Math.max(0, Math.min(1, e)) : e);
    }
  }
  p.domain = function (l) {
    if (arguments.length) {
      [e, t, n] = l;
      i = u(e = +e);
      a = u(t = +t);
      o = u(n = +n);
      s = i === a ? 0 : 0.5 / (a - i);
      c = a === o ? 0 : 0.5 / (o - a);
      r = a < i ? -1 : 1;
      return p;
    } else {
      return [e, t, n];
    }
  };
  p.clamp = function (e) {
    if (arguments.length) {
      d = !!e;
      return p;
    } else {
      return d;
    }
  };
  p.interpolator = function (e) {
    if (arguments.length) {
      l = e;
      return p;
    } else {
      return l;
    }
  };
  function m(e) {
    return function (t) {
      var n;
      var r;
      var i;
      if (arguments.length) {
        [n, r, i] = t;
        l = Hu(e, [n, r, i]);
        return p;
      } else {
        return [l(0), l(0.5), l(1)];
      }
    };
  }
  p.range = m(Bu);
  p.rangeRound = m(Vu);
  p.unknown = function (e) {
    if (arguments.length) {
      f = e;
      return p;
    } else {
      return f;
    }
  };
  return function (l) {
    u = l;
    i = l(e);
    a = l(t);
    o = l(n);
    s = i === a ? 0 : 0.5 / (a - i);
    c = a === o ? 0 : 0.5 / (o - a);
    r = a < i ? -1 : 1;
    return p;
  };
}
function Om() {
  var e = Td(Dm()(Ku));
  e.copy = function () {
    return bm(e, Om());
  };
  return Ml.apply(e, arguments);
}
function km() {
  var e = Ld(Dm()).domain([0.1, 1, 10]);
  e.copy = function () {
    return bm(e, km()).base(e.base());
  };
  return Ml.apply(e, arguments);
}
function Am() {
  var e = Vd(Dm());
  e.copy = function () {
    return bm(e, Am()).constant(e.constant());
  };
  return Ml.apply(e, arguments);
}
function jm() {
  var e = Kd(Dm());
  e.copy = function () {
    return bm(e, jm()).exponent(e.exponent());
  };
  return Ml.apply(e, arguments);
}
function Mm() {
  return jm.apply(null, arguments).exponent(0.5);
}
var Nm = i({
  scaleBand: () => Fl,
  scaleDiverging: () => Om,
  scaleDivergingLog: () => km,
  scaleDivergingPow: () => jm,
  scaleDivergingSqrt: () => Mm,
  scaleDivergingSymlog: () => Am,
  scaleIdentity: () => Dd,
  scaleImplicit: () => Nl,
  scaleLinear: () => Ed,
  scaleLog: () => Rd,
  scaleOrdinal: () => Pl,
  scalePoint: () => Ll,
  scalePow: () => qd,
  scaleQuantile: () => Qd,
  scaleQuantize: () => $d,
  scaleRadial: () => Zd,
  scaleSequential: () => xm,
  scaleSequentialLog: () => Sm,
  scaleSequentialPow: () => wm,
  scaleSequentialQuantile: () => Em,
  scaleSequentialSqrt: () => Tm,
  scaleSequentialSymlog: () => Cm,
  scaleSqrt: () => Jd,
  scaleSymlog: () => Hd,
  scaleThreshold: () => ef,
  scaleTime: () => _m,
  scaleUtc: () => vm,
  tickFormat: () => wd
});
var Pm = n((e, t) => {
  var n = te();
  function r(e, t, r) {
    for (var i = -1, a = e.length; ++i < a;) {
      var o = e[i];
      var s = t(o);
      if (s != null && (c === undefined ? s === s && !n(s) : r(s, c))) {
        var c = s;
        var l = o;
      }
    }
    return l;
  }
  t.exports = r;
});
var Fm = n((e, t) => {
  function n(e, t) {
    return e > t;
  }
  t.exports = n;
});
var Im = n((e, t) => {
  var n = Pm();
  var r = Fm();
  var i = ha();
  function a(e) {
    if (e && e.length) {
      return n(e, i, r);
    } else {
      return undefined;
    }
  }
  t.exports = a;
});
var Lm = n((e, t) => {
  function n(e, t) {
    return e < t;
  }
  t.exports = n;
});
var Rm = n((e, t) => {
  var n = Pm();
  var r = Lm();
  var i = ha();
  function a(e) {
    if (e && e.length) {
      return n(e, i, r);
    } else {
      return undefined;
    }
  }
  t.exports = a;
});
var zm = n((e, t) => {
  var n = Re();
  var r = ya();
  var i = so();
  var a = D();
  function o(e, t) {
    return (a(e) ? n : i)(e, r(t, 3));
  }
  t.exports = o;
});
var Bm = n((e, t) => {
  var n = to();
  var r = zm();
  function i(e, t) {
    return n(r(e, t), 1);
  }
  t.exports = i;
});
var Vm = n((e, t) => {
  var n = aa();
  function r(e, t) {
    return n(e, t);
  }
  t.exports = r;
});
var Hm = n((e, t, n) => {
  (function (e) {
    var n = 1000000000;
    var r = {
      precision: 20,
      rounding: 4,
      toExpNeg: -7,
      toExpPos: 21,
      LN10: `2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286`
    };
    var i = true;
    var a = `[DecimalError] `;
    var o = `${a}Invalid argument: `;
    var s = `${a}Exponent out of range: `;
    var c = Math.floor;
    var l = Math.pow;
    var u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
    var d;
    var f = 10000000;
    var p = 7;
    var m = 9007199254740991;
    var h = c(m / p);
    var g = {};
    g.absoluteValue = g.abs = function () {
      var e = new this.constructor(this);
      e.s &&= 1;
      return e;
    };
    g.comparedTo = g.cmp = function (e) {
      var t;
      var n;
      var r;
      var i;
      var a = this;
      e = new a.constructor(e);
      if (a.s !== e.s) {
        return a.s || -e.s;
      }
      if (a.e !== e.e) {
        if (a.e > e.e ^ a.s < 0) {
          return 1;
        } else {
          return -1;
        }
      }
      r = a.d.length;
      i = e.d.length;
      t = 0;
      n = r < i ? r : i;
      for (; t < n; ++t) {
        if (a.d[t] !== e.d[t]) {
          if (a.d[t] > e.d[t] ^ a.s < 0) {
            return 1;
          } else {
            return -1;
          }
        }
      }
      if (r === i) {
        return 0;
      } else if (r > i ^ a.s < 0) {
        return 1;
      } else {
        return -1;
      }
    };
    g.decimalPlaces = g.dp = function () {
      var e = this;
      var t = e.d.length - 1;
      var n = (t - e.e) * p;
      t = e.d[t];
      if (t) {
        for (; t % 10 == 0; t /= 10) {
          n--;
        }
      }
      if (n < 0) {
        return 0;
      } else {
        return n;
      }
    };
    g.dividedBy = g.div = function (e) {
      return b(this, new this.constructor(e));
    };
    g.dividedToIntegerBy = g.idiv = function (e) {
      var t = this;
      var n = t.constructor;
      return D(b(t, new n(e), 0, 1), n.precision);
    };
    g.equals = g.eq = function (e) {
      return !this.cmp(e);
    };
    g.exponent = function () {
      return S(this);
    };
    g.greaterThan = g.gt = function (e) {
      return this.cmp(e) > 0;
    };
    g.greaterThanOrEqualTo = g.gte = function (e) {
      return this.cmp(e) >= 0;
    };
    g.isInteger = g.isint = function () {
      return this.e > this.d.length - 2;
    };
    g.isNegative = g.isneg = function () {
      return this.s < 0;
    };
    g.isPositive = g.ispos = function () {
      return this.s > 0;
    };
    g.isZero = function () {
      return this.s === 0;
    };
    g.lessThan = g.lt = function (e) {
      return this.cmp(e) < 0;
    };
    g.lessThanOrEqualTo = g.lte = function (e) {
      return this.cmp(e) < 1;
    };
    g.logarithm = g.log = function (e) {
      var t;
      var n = this;
      var r = n.constructor;
      var o = r.precision;
      var s = o + 5;
      if (e === undefined) {
        e = new r(10);
      } else {
        e = new r(e);
        if (e.s < 1 || e.eq(d)) {
          throw Error(`${a}NaN`);
        }
      }
      if (n.s < 1) {
        throw Error(a + (n.s ? `NaN` : `-Infinity`));
      }
      if (n.eq(d)) {
        return new r(0);
      } else {
        i = false;
        t = b(T(n, s), T(e, s), s);
        i = true;
        return D(t, o);
      }
    };
    g.minus = g.sub = function (e) {
      var t = this;
      e = new t.constructor(e);
      if (t.s == e.s) {
        return O(t, e);
      } else {
        return _(t, (e.s = -e.s, e));
      }
    };
    g.modulo = g.mod = function (e) {
      var t;
      var n = this;
      var r = n.constructor;
      var o = r.precision;
      e = new r(e);
      if (!e.s) {
        throw Error(`${a}NaN`);
      }
      if (n.s) {
        i = false;
        t = b(n, e, 0, 1).times(e);
        i = true;
        return n.minus(t);
      } else {
        return D(new r(n), o);
      }
    };
    g.naturalExponential = g.exp = function () {
      return x(this);
    };
    g.naturalLogarithm = g.ln = function () {
      return T(this);
    };
    g.negated = g.neg = function () {
      var e = new this.constructor(this);
      e.s = -e.s || 0;
      return e;
    };
    g.plus = g.add = function (e) {
      var t = this;
      e = new t.constructor(e);
      if (t.s == e.s) {
        return _(t, e);
      } else {
        return O(t, (e.s = -e.s, e));
      }
    };
    g.precision = g.sd = function (e) {
      var t;
      var n;
      var r;
      var i = this;
      if (e !== undefined && e !== !!e && e !== 1 && e !== 0) {
        throw Error(o + e);
      }
      t = S(i) + 1;
      r = i.d.length - 1;
      n = r * p + 1;
      r = i.d[r];
      if (r) {
        for (; r % 10 == 0; r /= 10) {
          n--;
        }
        for (r = i.d[0]; r >= 10; r /= 10) {
          n++;
        }
      }
      if (e && t > n) {
        return t;
      } else {
        return n;
      }
    };
    g.squareRoot = g.sqrt = function () {
      var e;
      var t;
      var n;
      var r;
      var o;
      var s;
      var l;
      var u = this;
      var d = u.constructor;
      if (u.s < 1) {
        if (!u.s) {
          return new d(0);
        }
        throw Error(`${a}NaN`);
      }
      e = S(u);
      i = false;
      o = Math.sqrt(+u);
      if (o == 0 || o == Infinity) {
        t = y(u.d);
        if ((t.length + e) % 2 == 0) {
          t += `0`;
        }
        o = Math.sqrt(t);
        e = c((e + 1) / 2) - (e < 0 || e % 2);
        if (o == Infinity) {
          t = `5e${e}`;
        } else {
          t = o.toExponential();
          t = t.slice(0, t.indexOf(`e`) + 1) + e;
        }
        r = new d(t);
      } else {
        r = new d(o.toString());
      }
      n = d.precision;
      o = l = n + 3;
      while (true) {
        s = r;
        r = s.plus(b(u, s, l + 2)).times(0.5);
        if (y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l)) {
          t = t.slice(l - 3, l + 1);
          if (o == l && t == `4999`) {
            D(s, n + 1, 0);
            if (s.times(s).eq(u)) {
              r = s;
              break;
            }
          } else if (t != `9999`) {
            break;
          }
          l += 4;
        }
      }
      i = true;
      return D(r, n);
    };
    g.times = g.mul = function (e) {
      var t;
      var n;
      var r;
      var a;
      var o;
      var s;
      var c;
      var l;
      var u;
      var d = this;
      var p = d.constructor;
      var m = d.d;
      var h = (e = new p(e)).d;
      if (!d.s || !e.s) {
        return new p(0);
      }
      e.s *= d.s;
      n = d.e + e.e;
      l = m.length;
      u = h.length;
      if (l < u) {
        o = m;
        m = h;
        h = o;
        s = l;
        l = u;
        u = s;
      }
      o = [];
      s = l + u;
      r = s;
      while (r--) {
        o.push(0);
      }
      for (r = u; --r >= 0;) {
        t = 0;
        a = l + r;
        while (a > r) {
          c = o[a] + h[r] * m[a - r - 1] + t;
          o[a--] = c % f | 0;
          t = c / f | 0;
        }
        o[a] = (o[a] + t) % f | 0;
      }
      while (!o[--s]) {
        o.pop();
      }
      if (t) {
        ++n;
      } else {
        o.shift();
      }
      e.d = o;
      e.e = n;
      if (i) {
        return D(e, p.precision);
      } else {
        return e;
      }
    };
    g.toDecimalPlaces = g.todp = function (e, t) {
      var r = this;
      var i = r.constructor;
      r = new i(r);
      if (e === undefined) {
        return r;
      } else {
        v(e, 0, n);
        if (t === undefined) {
          t = i.rounding;
        } else {
          v(t, 0, 8);
        }
        return D(r, e + S(r) + 1, t);
      }
    };
    g.toExponential = function (e, t) {
      var r;
      var i = this;
      var a = i.constructor;
      if (e === undefined) {
        r = k(i, true);
      } else {
        v(e, 0, n);
        if (t === undefined) {
          t = a.rounding;
        } else {
          v(t, 0, 8);
        }
        i = D(new a(i), e + 1, t);
        r = k(i, true, e + 1);
      }
      return r;
    };
    g.toFixed = function (e, t) {
      var r;
      var i;
      var a = this;
      var o = a.constructor;
      if (e === undefined) {
        return k(a);
      } else {
        v(e, 0, n);
        if (t === undefined) {
          t = o.rounding;
        } else {
          v(t, 0, 8);
        }
        i = D(new o(a), e + S(a) + 1, t);
        r = k(i.abs(), false, e + S(i) + 1);
        if (a.isneg() && !a.isZero()) {
          return `-${r}`;
        } else {
          return r;
        }
      }
    };
    g.toInteger = g.toint = function () {
      var e = this;
      var t = e.constructor;
      return D(new t(e), S(e) + 1, t.rounding);
    };
    g.toNumber = function () {
      return +this;
    };
    g.toPower = g.pow = function (e) {
      var t;
      var n;
      var r;
      var o;
      var s;
      var l;
      var u = this;
      var f = u.constructor;
      var h = 12;
      var g = +(e = new f(e));
      if (!e.s) {
        return new f(d);
      }
      u = new f(u);
      if (!u.s) {
        if (e.s < 1) {
          throw Error(`${a}Infinity`);
        }
        return u;
      }
      if (u.eq(d)) {
        return u;
      }
      r = f.precision;
      if (e.eq(d)) {
        return D(u, r);
      }
      t = e.e;
      n = e.d.length - 1;
      l = t >= n;
      s = u.s;
      if (!l) {
        if (s < 0) {
          throw Error(`${a}NaN`);
        }
      } else if ((n = g < 0 ? -g : g) <= m) {
        o = new f(d);
        t = Math.ceil(r / p + 4);
        i = false;
        while (n % 2 && (o = o.times(u), A(o.d, t)), n = c(n / 2), n !== 0) {
          u = u.times(u);
          A(u.d, t);
        }
        i = true;
        if (e.s < 0) {
          return new f(d).div(o);
        } else {
          return D(o, r);
        }
      }
      s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1;
      u.s = 1;
      i = false;
      o = e.times(T(u, r + h));
      i = true;
      o = x(o);
      o.s = s;
      return o;
    };
    g.toPrecision = function (e, t) {
      var r;
      var i;
      var a = this;
      var o = a.constructor;
      if (e === undefined) {
        r = S(a);
        i = k(a, r <= o.toExpNeg || r >= o.toExpPos);
      } else {
        v(e, 1, n);
        if (t === undefined) {
          t = o.rounding;
        } else {
          v(t, 0, 8);
        }
        a = D(new o(a), e, t);
        r = S(a);
        i = k(a, e <= r || r <= o.toExpNeg, e);
      }
      return i;
    };
    g.toSignificantDigits = g.tosd = function (e, t) {
      var r = this;
      var i = r.constructor;
      if (e === undefined) {
        e = i.precision;
        t = i.rounding;
      } else {
        v(e, 1, n);
        if (t === undefined) {
          t = i.rounding;
        } else {
          v(t, 0, 8);
        }
      }
      return D(new i(r), e, t);
    };
    g.toString = g.valueOf = g.val = g.toJSON = function () {
      var e = this;
      var t = S(e);
      var n = e.constructor;
      return k(e, t <= n.toExpNeg || t >= n.toExpPos);
    };
    function _(e, t) {
      var n;
      var r;
      var a;
      var o;
      var s;
      var c;
      var l;
      var u;
      var d = e.constructor;
      var m = d.precision;
      if (!e.s || !t.s) {
        if (!t.s) {
          t = new d(e);
        }
        if (i) {
          return D(t, m);
        } else {
          return t;
        }
      }
      l = e.d;
      u = t.d;
      s = e.e;
      a = t.e;
      l = l.slice();
      o = s - a;
      if (o) {
        if (o < 0) {
          r = l;
          o = -o;
          c = u.length;
        } else {
          r = u;
          a = s;
          c = l.length;
        }
        s = Math.ceil(m / p);
        c = s > c ? s + 1 : c + 1;
        if (o > c) {
          o = c;
          r.length = 1;
        }
        r.reverse();
        while (o--) {
          r.push(0);
        }
        r.reverse();
      }
      c = l.length;
      o = u.length;
      if (c - o < 0) {
        o = c;
        r = u;
        u = l;
        l = r;
      }
      n = 0;
      while (o) {
        n = (l[--o] = l[o] + u[o] + n) / f | 0;
        l[o] %= f;
      }
      if (n) {
        l.unshift(n);
        ++a;
      }
      c = l.length;
      while (l[--c] == 0) {
        l.pop();
      }
      t.d = l;
      t.e = a;
      if (i) {
        return D(t, m);
      } else {
        return t;
      }
    }
    function v(e, t, n) {
      if (e !== ~~e || e < t || e > n) {
        throw Error(o + e);
      }
    }
    function y(e) {
      var t;
      var n;
      var r;
      var i = e.length - 1;
      var a = ``;
      var o = e[0];
      if (i > 0) {
        a += o;
        t = 1;
        for (; t < i; t++) {
          r = `${e[t]}`;
          n = p - r.length;
          if (n) {
            a += w(n);
          }
          a += r;
        }
        o = e[t];
        r = `${o}`;
        n = p - r.length;
        if (n) {
          a += w(n);
        }
      } else if (o === 0) {
        return `0`;
      }
      while (o % 10 == 0) {
        o /= 10;
      }
      return a + o;
    }
    var b = function () {
      function e(e, t) {
        var n;
        var r = 0;
        var i = e.length;
        for (e = e.slice(); i--;) {
          n = e[i] * t + r;
          e[i] = n % f | 0;
          r = n / f | 0;
        }
        if (r) {
          e.unshift(r);
        }
        return e;
      }
      function t(e, t, n, r) {
        var i;
        var a;
        if (n != r) {
          a = n > r ? 1 : -1;
        } else {
          for (i = a = 0; i < n; i++) {
            if (e[i] != t[i]) {
              a = e[i] > t[i] ? 1 : -1;
              break;
            }
          }
        }
        return a;
      }
      function n(e, t, n) {
        var r = 0;
        for (; n--;) {
          e[n] -= r;
          r = +(e[n] < t[n]);
          e[n] = r * f + e[n] - t[n];
        }
        while (!e[0] && e.length > 1) {
          e.shift();
        }
      }
      return function (r, i, o, s) {
        var c;
        var l;
        var u;
        var d;
        var m;
        var h;
        var g;
        var _;
        var v;
        var y;
        var b;
        var x;
        var C;
        var w;
        var T;
        var E;
        var O;
        var k;
        var A = r.constructor;
        var j = r.s == i.s ? 1 : -1;
        var ee = r.d;
        var M = i.d;
        if (!r.s) {
          return new A(r);
        }
        if (!i.s) {
          throw Error(`${a}Division by zero`);
        }
        l = r.e - i.e;
        O = M.length;
        T = ee.length;
        g = new A(j);
        _ = g.d = [];
        u = 0;
        while (M[u] == (ee[u] || 0)) {
          ++u;
        }
        if (M[u] > (ee[u] || 0)) {
          --l;
        }
        x = o == null ? o = A.precision : s ? o + (S(r) - S(i)) + 1 : o;
        if (x < 0) {
          return new A(0);
        }
        x = x / p + 2 | 0;
        u = 0;
        if (O == 1) {
          d = 0;
          M = M[0];
          x++;
          for (; (u < T || d) && x--; u++) {
            C = d * f + (ee[u] || 0);
            _[u] = C / M | 0;
            d = C % M | 0;
          }
        } else {
          d = f / (M[0] + 1) | 0;
          if (d > 1) {
            M = e(M, d);
            ee = e(ee, d);
            O = M.length;
            T = ee.length;
          }
          w = O;
          v = ee.slice(0, O);
          y = v.length;
          while (y < O) {
            v[y++] = 0;
          }
          k = M.slice();
          k.unshift(0);
          E = M[0];
          if (M[1] >= f / 2) {
            ++E;
          }
          do {
            d = 0;
            c = t(M, v, O, y);
            if (c < 0) {
              b = v[0];
              if (O != y) {
                b = b * f + (v[1] || 0);
              }
              d = b / E | 0;
              if (d > 1) {
                if (d >= f) {
                  d = f - 1;
                }
                m = e(M, d);
                h = m.length;
                y = v.length;
                c = t(m, v, h, y);
                if (c == 1) {
                  d--;
                  n(m, O < h ? k : M, h);
                }
              } else {
                if (d == 0) {
                  c = d = 1;
                }
                m = M.slice();
              }
              h = m.length;
              if (h < y) {
                m.unshift(0);
              }
              n(v, m, y);
              if (c == -1) {
                y = v.length;
                c = t(M, v, O, y);
                if (c < 1) {
                  d++;
                  n(v, O < y ? k : M, y);
                }
              }
              y = v.length;
            } else if (c === 0) {
              d++;
              v = [0];
            }
            _[u++] = d;
            if (c && v[0]) {
              v[y++] = ee[w] || 0;
            } else {
              v = [ee[w]];
              y = 1;
            }
          } while ((w++ < T || v[0] !== undefined) && x--);
        }
        if (!_[0]) {
          _.shift();
        }
        g.e = l;
        return D(g, s ? o + S(g) + 1 : o);
      };
    }();
    function x(e, t) {
      var n;
      var r;
      var a;
      var o;
      var c;
      var u;
      var f = 0;
      var p = 0;
      var m = e.constructor;
      var h = m.precision;
      if (S(e) > 16) {
        throw Error(s + S(e));
      }
      if (!e.s) {
        return new m(d);
      }
      if (t == null) {
        i = false;
        u = h;
      } else {
        u = t;
      }
      c = new m(0.03125);
      while (e.abs().gte(0.1)) {
        e = e.times(c);
        p += 5;
      }
      r = Math.log(l(2, p)) / Math.LN10 * 2 + 5 | 0;
      u += r;
      n = a = o = new m(d);
      m.precision = u;
      while (true) {
        a = D(a.times(e), u);
        n = n.times(++f);
        c = o.plus(b(a, n, u));
        if (y(c.d).slice(0, u) === y(o.d).slice(0, u)) {
          while (p--) {
            o = D(o.times(o), u);
          }
          m.precision = h;
          if (t == null) {
            i = true;
            return D(o, h);
          } else {
            return o;
          }
        }
        o = c;
      }
    }
    function S(e) {
      var t = e.e * p;
      for (var n = e.d[0]; n >= 10; n /= 10) {
        t++;
      }
      return t;
    }
    function C(e, t, n) {
      if (t > e.LN10.sd()) {
        i = true;
        if (n) {
          e.precision = n;
        }
        throw Error(`${a}LN10 precision limit exceeded`);
      }
      return D(new e(e.LN10), t);
    }
    function w(e) {
      var t = ``;
      for (; e--;) {
        t += `0`;
      }
      return t;
    }
    function T(e, t) {
      var n;
      var r;
      var o;
      var s;
      var c;
      var l;
      var u;
      var f;
      var p;
      var m = 1;
      var h = 10;
      var g = e;
      var _ = g.d;
      var v = g.constructor;
      var x = v.precision;
      if (g.s < 1) {
        throw Error(a + (g.s ? `NaN` : `-Infinity`));
      }
      if (g.eq(d)) {
        return new v(0);
      }
      if (t == null) {
        i = false;
        f = x;
      } else {
        f = t;
      }
      if (g.eq(10)) {
        t ?? (i = true);
        return C(v, f);
      }
      f += h;
      v.precision = f;
      n = y(_);
      r = n.charAt(0);
      s = S(g);
      if (Math.abs(s) < 1500000000000000) {
        while (r < 7 && r != 1 || r == 1 && n.charAt(1) > 3) {
          g = g.times(e);
          n = y(g.d);
          r = n.charAt(0);
          m++;
        }
        s = S(g);
        if (r > 1) {
          g = new v(`0.${n}`);
          s++;
        } else {
          g = new v(`${r}.${n.slice(1)}`);
        }
      } else {
        u = C(v, f + 2, x).times(`${s}`);
        g = T(new v(`${r}.${n.slice(1)}`), f - h).plus(u);
        v.precision = x;
        if (t == null) {
          i = true;
          return D(g, x);
        } else {
          return g;
        }
      }
      l = c = g = b(g.minus(d), g.plus(d), f);
      p = D(g.times(g), f);
      o = 3;
      while (true) {
        c = D(c.times(p), f);
        u = l.plus(b(c, new v(o), f));
        if (y(u.d).slice(0, f) === y(l.d).slice(0, f)) {
          l = l.times(2);
          if (s !== 0) {
            l = l.plus(C(v, f + 2, x).times(`${s}`));
          }
          l = b(l, new v(m), f);
          v.precision = x;
          if (t == null) {
            i = true;
            return D(l, x);
          } else {
            return l;
          }
        }
        l = u;
        o += 2;
      }
    }
    function E(e, t) {
      var n;
      var r;
      var a;
      if ((n = t.indexOf(`.`)) > -1) {
        t = t.replace(`.`, ``);
      }
      if ((r = t.search(/e/i)) > 0) {
        if (n < 0) {
          n = r;
        }
        n += +t.slice(r + 1);
        t = t.substring(0, r);
      } else if (n < 0) {
        n = t.length;
      }
      r = 0;
      while (t.charCodeAt(r) === 48) {
        ++r;
      }
      for (a = t.length; t.charCodeAt(a - 1) === 48;) {
        --a;
      }
      t = t.slice(r, a);
      if (t) {
        a -= r;
        n = n - r - 1;
        e.e = c(n / p);
        e.d = [];
        r = (n + 1) % p;
        if (n < 0) {
          r += p;
        }
        if (r < a) {
          if (r) {
            e.d.push(+t.slice(0, r));
          }
          a -= p;
          while (r < a) {
            e.d.push(+t.slice(r, r += p));
          }
          t = t.slice(r);
          r = p - t.length;
        } else {
          r -= a;
        }
        while (r--) {
          t += `0`;
        }
        e.d.push(+t);
        if (i && (e.e > h || e.e < -h)) {
          throw Error(s + n);
        }
      } else {
        e.s = 0;
        e.e = 0;
        e.d = [0];
      }
      return e;
    }
    function D(e, t, n) {
      var r;
      var a;
      var o;
      var u;
      var d;
      var m;
      var g;
      var _;
      var v = e.d;
      u = 1;
      o = v[0];
      for (; o >= 10; o /= 10) {
        u++;
      }
      r = t - u;
      if (r < 0) {
        r += p;
        a = t;
        g = v[_ = 0];
      } else {
        _ = Math.ceil((r + 1) / p);
        o = v.length;
        if (_ >= o) {
          return e;
        }
        g = o = v[_];
        u = 1;
        for (; o >= 10; o /= 10) {
          u++;
        }
        r %= p;
        a = r - p + u;
      }
      if (n !== undefined) {
        o = l(10, u - a - 1);
        d = g / o % 10 | 0;
        m = t < 0 || v[_ + 1] !== undefined || g % o;
        m = n < 4 ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : d > 5 || d == 5 && (n == 4 || m || n == 6 && (r > 0 ? a > 0 ? g / l(10, u - a) : 0 : v[_ - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7));
      }
      if (t < 1 || !v[0]) {
        if (m) {
          o = S(e);
          v.length = 1;
          t = t - o - 1;
          v[0] = l(10, (p - t % p) % p);
          e.e = c(-t / p) || 0;
        } else {
          v.length = 1;
          v[0] = e.e = e.s = 0;
        }
        return e;
      }
      if (r == 0) {
        v.length = _;
        o = 1;
        _--;
      } else {
        v.length = _ + 1;
        o = l(10, p - r);
        v[_] = a > 0 ? (g / l(10, u - a) % l(10, a) | 0) * o : 0;
      }
      if (m) {
        while (true) {
          if (_ == 0) {
            if ((v[0] += o) == f) {
              v[0] = 1;
              ++e.e;
            }
            break;
          } else {
            v[_] += o;
            if (v[_] != f) {
              break;
            }
            v[_--] = 0;
            o = 1;
          }
        }
      }
      for (r = v.length; v[--r] === 0;) {
        v.pop();
      }
      if (i && (e.e > h || e.e < -h)) {
        throw Error(s + S(e));
      }
      return e;
    }
    function O(e, t) {
      var n;
      var r;
      var a;
      var o;
      var s;
      var c;
      var l;
      var u;
      var d;
      var m;
      var h = e.constructor;
      var g = h.precision;
      if (!e.s || !t.s) {
        if (t.s) {
          t.s = -t.s;
        } else {
          t = new h(e);
        }
        if (i) {
          return D(t, g);
        } else {
          return t;
        }
      }
      l = e.d;
      m = t.d;
      r = t.e;
      u = e.e;
      l = l.slice();
      s = u - r;
      if (s) {
        d = s < 0;
        if (d) {
          n = l;
          s = -s;
          c = m.length;
        } else {
          n = m;
          r = u;
          c = l.length;
        }
        a = Math.max(Math.ceil(g / p), c) + 2;
        if (s > a) {
          s = a;
          n.length = 1;
        }
        n.reverse();
        a = s;
        while (a--) {
          n.push(0);
        }
        n.reverse();
      } else {
        a = l.length;
        c = m.length;
        d = a < c;
        if (d) {
          c = a;
        }
        a = 0;
        for (; a < c; a++) {
          if (l[a] != m[a]) {
            d = l[a] < m[a];
            break;
          }
        }
        s = 0;
      }
      if (d) {
        n = l;
        l = m;
        m = n;
        t.s = -t.s;
      }
      c = l.length;
      a = m.length - c;
      for (; a > 0; --a) {
        l[c++] = 0;
      }
      for (a = m.length; a > s;) {
        if (l[--a] < m[a]) {
          for (o = a; o && l[--o] === 0;) {
            l[o] = f - 1;
          }
          --l[o];
          l[a] += f;
        }
        l[a] -= m[a];
      }
      while (l[--c] === 0) {
        l.pop();
      }
      for (; l[0] === 0; l.shift()) {
        --r;
      }
      if (l[0]) {
        t.d = l;
        t.e = r;
        if (i) {
          return D(t, g);
        } else {
          return t;
        }
      } else {
        return new h(0);
      }
    }
    function k(e, t, n) {
      var r;
      var i = S(e);
      var a = y(e.d);
      var o = a.length;
      if (t) {
        if (n && (r = n - o) > 0) {
          a = `${a.charAt(0)}.${a.slice(1)}${w(r)}`;
        } else if (o > 1) {
          a = `${a.charAt(0)}.${a.slice(1)}`;
        }
        a = a + (i < 0 ? `e` : `e+`) + i;
      } else if (i < 0) {
        a = `0.${w(-i - 1)}${a}`;
        if (n && (r = n - o) > 0) {
          a += w(r);
        }
      } else if (i >= o) {
        a += w(i + 1 - o);
        if (n && (r = n - i - 1) > 0) {
          a = `${a}.${w(r)}`;
        }
      } else {
        if ((r = i + 1) < o) {
          a = `${a.slice(0, r)}.${a.slice(r)}`;
        }
        if (n && (r = n - o) > 0) {
          if (i + 1 === o) {
            a += `.`;
          }
          a += w(r);
        }
      }
      if (e.s < 0) {
        return `-${a}`;
      } else {
        return a;
      }
    }
    function A(e, t) {
      if (e.length > t) {
        e.length = t;
        return true;
      }
    }
    function j(e) {
      var t;
      var n;
      var r;
      function i(e) {
        var t = this;
        if (!(t instanceof i)) {
          return new i(e);
        }
        t.constructor = i;
        if (e instanceof i) {
          t.s = e.s;
          t.e = e.e;
          t.d = (e = e.d) ? e.slice() : e;
        } else {
          if (typeof e == `number`) {
            if (e * 0 != 0) {
              throw Error(o + e);
            }
            if (e > 0) {
              t.s = 1;
            } else if (e < 0) {
              e = -e;
              t.s = -1;
            } else {
              t.s = 0;
              t.e = 0;
              t.d = [0];
              return;
            }
            if (e === ~~e && e < 10000000) {
              t.e = 0;
              t.d = [e];
              return;
            }
            return E(t, e.toString());
          }
          if (typeof e != `string`) {
            throw Error(o + e);
          }
          if (e.charCodeAt(0) === 45) {
            e = e.slice(1);
            t.s = -1;
          } else {
            t.s = 1;
          }
          if (u.test(e)) {
            E(t, e);
          } else {
            throw Error(o + e);
          }
        }
      }
      i.prototype = g;
      i.ROUND_UP = 0;
      i.ROUND_DOWN = 1;
      i.ROUND_CEIL = 2;
      i.ROUND_FLOOR = 3;
      i.ROUND_HALF_UP = 4;
      i.ROUND_HALF_DOWN = 5;
      i.ROUND_HALF_EVEN = 6;
      i.ROUND_HALF_CEIL = 7;
      i.ROUND_HALF_FLOOR = 8;
      i.clone = j;
      i.config = i.set = ee;
      if (e === undefined) {
        e = {};
      }
      if (e) {
        r = [`precision`, `rounding`, `toExpNeg`, `toExpPos`, `LN10`];
        t = 0;
        while (t < r.length) {
          if (!e.hasOwnProperty(n = r[t++])) {
            e[n] = this[n];
          }
        }
      }
      i.config(e);
      return i;
    }
    function ee(e) {
      if (!e || typeof e != `object`) {
        throw Error(`${a}Object expected`);
      }
      var t;
      var r;
      var i;
      var s = [`precision`, 1, n, `rounding`, 0, 8, `toExpNeg`, -Infinity, 0, `toExpPos`, 0, Infinity];
      for (t = 0; t < s.length; t += 3) {
        if ((i = e[r = s[t]]) !== undefined) {
          if (c(i) === i && i >= s[t + 1] && i <= s[t + 2]) {
            this[r] = i;
          } else {
            throw Error(`${o + r}: ${i}`);
          }
        }
      }
      if ((i = e[r = `LN10`]) !== undefined) {
        if (i == Math.LN10) {
          this[r] = new this(i);
        } else {
          throw Error(`${o + r}: ${i}`);
        }
      }
      return this;
    }
    r = j(r);
    r.default = r.Decimal = r;
    d = new r(1);
    if (typeof define == `function` && define.amd) {
      define(function () {
        return r;
      });
    } else if (t !== undefined && t.exports) {
      t.exports = r;
    } else {
      e ||= typeof self < `u` && self && self.self == self ? self : Function(`return this`)();
      e.Decimal = r;
    }
  })(n);
});
function Um(e) {
  return qm(e) || Km(e) || Gm(e) || Wm();
}
function Wm() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gm(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Jm(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Jm(e, t);
    }
  }
}
function Km(e) {
  if (typeof Symbol < `u` && Symbol.iterator in Object(e)) {
    return Array.from(e);
  }
}
function qm(e) {
  if (Array.isArray(e)) {
    return Jm(e);
  }
}
function Jm(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Ym(e) {
  return e;
}
var Xm = {
  "@@functional/placeholder": true
};
function Zm(e) {
  return e === Xm;
}
function Qm(e) {
  return function t() {
    if (arguments.length === 0 || arguments.length === 1 && Zm(arguments.length <= 0 ? undefined : arguments[0])) {
      return t;
    } else {
      return e.apply(undefined, arguments);
    }
  };
}
var $m = function e(t, n) {
  if (t === 1) {
    return n;
  } else {
    return Qm(function () {
      var r = [...arguments];
      var i = r.filter(function (e) {
        return e !== Xm;
      }).length;
      if (i >= t) {
        return n.apply(undefined, r);
      } else {
        return e(t - i, Qm(function () {
          var e = [...arguments];
          var t = r.map(function (t) {
            if (Zm(t)) {
              return e.shift();
            } else {
              return t;
            }
          });
          return n.apply(undefined, Um(t).concat(e));
        }));
      }
    });
  }
};
function eh(e) {
  return $m(e.length, e);
}
function th(e, t) {
  var n = [];
  for (var r = e; r < t; ++r) {
    n[r - e] = r;
  }
  return n;
}
var nh = eh(function (e, t) {
  if (Array.isArray(t)) {
    return t.map(e);
  } else {
    return Object.keys(t).map(function (e) {
      return t[e];
    }).map(e);
  }
});
function rh() {
  var e = [...arguments];
  if (!e.length) {
    return Ym;
  }
  var t = e.reverse();
  var n = t[0];
  var r = t.slice(1);
  return function () {
    return r.reduce(function (e, t) {
      return t(e);
    }, n.apply(undefined, arguments));
  };
}
function ih(e) {
  if (Array.isArray(e)) {
    return e.reverse();
  } else {
    return e.split(``).reverse.join(``);
  }
}
function ah(e) {
  var t = null;
  var n = null;
  return function () {
    var r = [...arguments];
    if (!t || !r.every(function (e, n) {
      return e === t[n];
    })) {
      t = r;
      n = e.apply(undefined, r);
    }
    return n;
  };
}
var G = o(Hm());
function oh(e) {
  if (e === 0) {
    return 1;
  } else {
    return Math.floor(new G.default(e).abs().log(10).toNumber()) + 1;
  }
}
function sh(e, t, n) {
  for (var r = new G.default(e), i = 0, a = []; r.lt(t) && i < 100000;) {
    a.push(r.toNumber());
    r = r.add(n);
    i++;
  }
  return a;
}
var ch = {
  rangeStep: sh,
  getDigitCount: oh,
  interpolateNumber: eh(function (e, t, n) {
    var r = +e;
    return r + n * (+t - r);
  }),
  uninterpolateNumber: eh(function (e, t, n) {
    var r = t - +e;
    r ||= Infinity;
    return (n - e) / r;
  }),
  uninterpolateTruncation: eh(function (e, t, n) {
    var r = t - +e;
    r ||= Infinity;
    return Math.max(0, Math.min(1, (n - e) / r));
  })
};
function lh(e) {
  return fh(e) || dh(e) || hh(e) || uh();
}
function uh() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dh(e) {
  if (typeof Symbol < `u` && Symbol.iterator in Object(e)) {
    return Array.from(e);
  }
}
function fh(e) {
  if (Array.isArray(e)) {
    return gh(e);
  }
}
function ph(e, t) {
  return vh(e) || _h(e, t) || hh(e, t) || mh();
}
function mh() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hh(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return gh(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return gh(e, t);
    }
  }
}
function gh(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function _h(e, t) {
  if (typeof Symbol < `u` && Symbol.iterator in Object(e)) {
    var n = [];
    var r = true;
    var i = false;
    var a = undefined;
    try {
      for (var o = e[Symbol.iterator](), s; !(r = (s = o.next()).done) && (n.push(s.value), !t || n.length !== t); r = true);
    } catch (e) {
      i = true;
      a = e;
    } finally {
      try {
        if (!r && o.return != null) {
          o.return();
        }
      } finally {
        if (i) {
          throw a;
        }
      }
    }
    return n;
  }
}
function vh(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function yh(e) {
  var t = ph(e, 2);
  var n = t[0];
  var r = t[1];
  var i = n;
  var a = r;
  if (n > r) {
    i = r;
    a = n;
  }
  return [i, a];
}
function bh(e, t, n) {
  if (e.lte(0)) {
    return new G.default(0);
  }
  var r = ch.getDigitCount(e.toNumber());
  var i = new G.default(10).pow(r);
  var a = e.div(i);
  var o = r === 1 ? 0.1 : 0.05;
  var s = new G.default(Math.ceil(a.div(o).toNumber())).add(n).mul(o).mul(i);
  if (t) {
    return s;
  } else {
    return new G.default(Math.ceil(s));
  }
}
function xh(e, t, n) {
  var r = 1;
  var i = new G.default(e);
  if (!i.isint() && n) {
    var a = Math.abs(e);
    if (a < 1) {
      r = new G.default(10).pow(ch.getDigitCount(e) - 1);
      i = new G.default(Math.floor(i.div(r).toNumber())).mul(r);
    } else if (a > 1) {
      i = new G.default(Math.floor(e));
    }
  } else if (e === 0) {
    i = new G.default(Math.floor((t - 1) / 2));
  } else if (!n) {
    i = new G.default(Math.floor(e));
  }
  var o = Math.floor((t - 1) / 2);
  return rh(nh(function (e) {
    return i.add(new G.default(e - o).mul(r)).toNumber();
  }), th)(0, t);
}
function Sh(e, t, n, r, i = 0) {
  if (!Number.isFinite((t - e) / (n - 1))) {
    return {
      step: new G.default(0),
      tickMin: new G.default(0),
      tickMax: new G.default(0)
    };
  }
  var a = bh(new G.default(t).sub(e).div(n - 1), r, i);
  var o;
  if (e <= 0 && t >= 0) {
    o = new G.default(0);
  } else {
    o = new G.default(e).add(t).div(2);
    o = o.sub(new G.default(o).mod(a));
  }
  var s = Math.ceil(o.sub(e).div(a).toNumber());
  var c = Math.ceil(new G.default(t).sub(o).div(a).toNumber());
  var l = s + c + 1;
  if (l > n) {
    return Sh(e, t, n, r, i + 1);
  } else {
    if (l < n) {
      c = t > 0 ? c + (n - l) : c;
      s = t > 0 ? s : s + (n - l);
    }
    return {
      step: a,
      tickMin: o.sub(new G.default(s).mul(a)),
      tickMax: o.add(new G.default(c).mul(a))
    };
  }
}
function Ch(e) {
  var t = ph(e, 2);
  var n = t[0];
  var r = t[1];
  var i = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 6;
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  var o = Math.max(i, 2);
  var s = ph(yh([n, r]), 2);
  var c = s[0];
  var l = s[1];
  if (c === -Infinity || l === Infinity) {
    var u = l === Infinity ? [c].concat(lh(th(0, i - 1).map(function () {
      return Infinity;
    }))) : [].concat(lh(th(0, i - 1).map(function () {
      return -Infinity;
    })), [l]);
    if (n > r) {
      return ih(u);
    } else {
      return u;
    }
  }
  if (c === l) {
    return xh(c, i, a);
  }
  var d = Sh(c, l, o, a);
  var f = d.step;
  var p = d.tickMin;
  var m = d.tickMax;
  var h = ch.rangeStep(p, m.add(new G.default(0.1).mul(f)), f);
  if (n > r) {
    return ih(h);
  } else {
    return h;
  }
}
function wh(e, t) {
  var n = ph(e, 2);
  var r = n[0];
  var i = n[1];
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
  var o = ph(yh([r, i]), 2);
  var s = o[0];
  var c = o[1];
  if (s === -Infinity || c === Infinity) {
    return [r, i];
  }
  if (s === c) {
    return [s];
  }
  var l = Math.max(t, 2);
  var u = bh(new G.default(c).sub(s).div(l - 1), a, 0);
  var d = [].concat(lh(ch.rangeStep(new G.default(s), new G.default(c).sub(new G.default(0.99).mul(u)), u)), [c]);
  if (r > i) {
    return ih(d);
  } else {
    return d;
  }
}
var Th = ah(Ch);
var Eh = ah(wh);
var Dh = `Invariant failed`;
function Oh(e, t) {
  if (!e) {
    throw Error(Dh);
  }
}
var kh = [`offset`, `layout`, `width`, `dataKey`, `data`, `dataPointFormatter`, `xAxis`, `yAxis`];
function Ah(e) {
  "@babel/helpers - typeof";

  Ah = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Ah(e);
}
function jh() {
  jh = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return jh.apply(this, arguments);
}
function Mh(e, t) {
  return Lh(e) || Ih(e, t) || Ph(e, t) || Nh();
}
function Nh() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ph(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Fh(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Fh(e, t);
    }
  }
}
function Fh(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Ih(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Lh(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function Rh(e, t) {
  if (e == null) {
    return {};
  }
  var n = zh(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function zh(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function Bh(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function Vh(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, Zh(r.key), r);
  }
}
function Hh(e, t, n) {
  if (t) {
    Vh(e.prototype, t);
  }
  if (n) {
    Vh(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function Uh(e, t, n) {
  t = qh(t);
  return Wh(e, Kh() ? Reflect.construct(t, n || [], qh(e).constructor) : t.apply(e, n));
}
function Wh(e, t) {
  if (t && (Ah(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return Gh(e);
}
function Gh(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function Kh() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (Kh = function () {
    return !!e;
  })();
}
function qh(e) {
  qh = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return qh(e);
}
function Jh(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    Yh(e, t);
  }
}
function Yh(e, t) {
  Yh = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return Yh(e, t);
}
function Xh(e, t, n) {
  t = Zh(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Zh(e) {
  var t = Qh(e, `string`);
  if (Ah(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Qh(e, t) {
  if (Ah(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Ah(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var $h = function (e) {
  function t() {
    Bh(this, t);
    return Uh(this, t, arguments);
  }
  Jh(t, e);
  return Hh(t, [{
    key: `render`,
    value: function () {
      var e = this.props;
      var t = e.offset;
      var n = e.layout;
      var r = e.width;
      var i = e.dataKey;
      var a = e.data;
      var o = e.dataPointFormatter;
      var s = e.xAxis;
      var c = e.yAxis;
      var l = z(Rh(e, kh), false);
      if (this.props.direction === `x` && s.type !== `number`) {
        Oh(false);
      }
      var u = a.map(function (e) {
        var a = o(e, i);
        var u = a.x;
        var d = a.y;
        var f = a.value;
        var p = a.errorVal;
        if (!p) {
          return null;
        }
        var m = [];
        var h;
        var g;
        if (Array.isArray(p)) {
          var _ = Mh(p, 2);
          h = _[0];
          g = _[1];
        } else {
          h = g = p;
        }
        if (n === `vertical`) {
          var v = s.scale;
          var y = d + t;
          var b = y + r;
          var x = y - r;
          var S = v(f - h);
          var C = v(f + g);
          m.push({
            x1: C,
            y1: b,
            x2: C,
            y2: x
          });
          m.push({
            x1: S,
            y1: y,
            x2: C,
            y2: y
          });
          m.push({
            x1: S,
            y1: b,
            x2: S,
            y2: x
          });
        } else if (n === `horizontal`) {
          var w = c.scale;
          var T = u + t;
          var E = T - r;
          var D = T + r;
          var O = w(f - h);
          var k = w(f + g);
          m.push({
            x1: E,
            y1: k,
            x2: D,
            y2: k
          });
          m.push({
            x1: T,
            y1: O,
            x2: T,
            y2: k
          });
          m.push({
            x1: E,
            y1: O,
            x2: D,
            y2: O
          });
        }
        return L.createElement(B, jh({
          className: `recharts-errorBar`,
          key: `bar-${m.map(function (e) {
            return `${e.x1}-${e.x2}-${e.y1}-${e.y2}`;
          })}`
        }, l), m.map(function (e) {
          return L.createElement(`line`, jh({}, e, {
            key: `line-${e.x1}-${e.x2}-${e.y1}-${e.y2}`
          }));
        }));
      });
      return L.createElement(B, {
        className: `recharts-errorBars`
      }, u);
    }
  }]);
}(L.Component);
Xh($h, `defaultProps`, {
  stroke: `black`,
  strokeWidth: 1.5,
  width: 5,
  offset: 0,
  layout: `horizontal`
});
Xh($h, `displayName`, `ErrorBar`);
function eg(e) {
  "@babel/helpers - typeof";

  eg = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return eg(e);
}
function tg(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function ng(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      tg(Object(n), true).forEach(function (t) {
        rg(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      tg(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function rg(e, t, n) {
  t = ig(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function ig(e) {
  var t = ag(e, `string`);
  if (eg(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function ag(e, t) {
  if (eg(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (eg(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function og(e) {
  var t = e.children;
  var n = e.formattedGraphicalItems;
  var r = e.legendWidth;
  var i = e.legendContent;
  var a = Pt(t, $a);
  if (!a) {
    return null;
  }
  var o = $a.defaultProps;
  var s = o === undefined ? {} : ng(ng({}, o), a.props);
  var c = a.props && a.props.payload ? a.props && a.props.payload : i === `children` ? (n || []).reduce(function (e, t) {
    var n = t.item;
    var r = t.props;
    var i = r.sectors || r.data || [];
    return e.concat(i.map(function (e) {
      return {
        type: a.props.iconType || n.props.legendType,
        value: e.name,
        color: e.fill,
        payload: e
      };
    }));
  }, []) : (n || []).map(function (e) {
    var t = e.item;
    var n = t.type.defaultProps;
    var r = n === undefined ? {} : ng(ng({}, n), t.props);
    var i = r.dataKey;
    var a = r.name;
    var o = r.legendType;
    return {
      inactive: r.hide,
      dataKey: i,
      type: s.iconType || o || `square`,
      color: Tg(t),
      value: a || i,
      payload: r
    };
  });
  return ng(ng(ng({}, s), $a.getWithHeight(a, r)), {}, {
    payload: c,
    item: a
  });
}
var sg = o(Im());
var cg = o(Rm());
var lg = o(Bm());
var ug = o(Vm());
function dg(e) {
  "@babel/helpers - typeof";

  dg = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return dg(e);
}
function fg(e) {
  return gg(e) || hg(e) || mg(e) || pg();
}
function pg() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mg(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return _g(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return _g(e, t);
    }
  }
}
function hg(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function gg(e) {
  if (Array.isArray(e)) {
    return _g(e);
  }
}
function _g(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function vg(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function K(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      vg(Object(n), true).forEach(function (t) {
        yg(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      vg(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function yg(e, t, n) {
  t = bg(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function bg(e) {
  var t = xg(e, `string`);
  if (dg(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function xg(e, t) {
  if (dg(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (dg(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Sg(e, t, n) {
  if ((0, P.default)(e) || (0, P.default)(t)) {
    return n;
  } else if (I(t)) {
    return (0, $e.default)(e, t, n);
  } else if ((0, R.default)(t)) {
    return t(e);
  } else {
    return n;
  }
}
function Cg(e, t, n, r) {
  var i = (0, lg.default)(e, function (e) {
    return Sg(e, t);
  });
  if (n === `number`) {
    var a = i.filter(function (e) {
      return F(e) || parseFloat(e);
    });
    if (a.length) {
      return [(0, cg.default)(a), (0, sg.default)(a)];
    } else {
      return [Infinity, -Infinity];
    }
  }
  return (r ? i.filter(function (e) {
    return !(0, P.default)(e);
  }) : i).map(function (e) {
    if (I(e) || e instanceof Date) {
      return e;
    } else {
      return ``;
    }
  });
}
function wg(e, t = [], n, r) {
  var i = -1;
  var a = t?.length ?? 0;
  if (a <= 1) {
    return 0;
  }
  if (r && r.axisType === `angleAxis` && Math.abs(Math.abs(r.range[1] - r.range[0]) - 360) <= 0.000001) {
    var o = r.range;
    for (var s = 0; s < a; s++) {
      var c = s > 0 ? n[s - 1].coordinate : n[a - 1].coordinate;
      var l = n[s].coordinate;
      var u = s >= a - 1 ? n[0].coordinate : n[s + 1].coordinate;
      var d = undefined;
      if (tt(l - c) !== tt(u - l)) {
        var f = [];
        if (tt(u - l) === tt(o[1] - o[0])) {
          d = u;
          var p = l + o[1] - o[0];
          f[0] = Math.min(p, (p + c) / 2);
          f[1] = Math.max(p, (p + c) / 2);
        } else {
          d = c;
          var m = u + o[1] - o[0];
          f[0] = Math.min(l, (m + l) / 2);
          f[1] = Math.max(l, (m + l) / 2);
        }
        var h = [Math.min(l, (d + l) / 2), Math.max(l, (d + l) / 2)];
        if (e > h[0] && e <= h[1] || e >= f[0] && e <= f[1]) {
          i = n[s].index;
          break;
        }
      } else {
        var g = Math.min(c, u);
        var _ = Math.max(c, u);
        if (e > (g + l) / 2 && e <= (_ + l) / 2) {
          i = n[s].index;
          break;
        }
      }
    }
  } else {
    for (var v = 0; v < a; v++) {
      if (v === 0 && e <= (t[v].coordinate + t[v + 1].coordinate) / 2 || v > 0 && v < a - 1 && e > (t[v].coordinate + t[v - 1].coordinate) / 2 && e <= (t[v].coordinate + t[v + 1].coordinate) / 2 || v === a - 1 && e > (t[v].coordinate + t[v - 1].coordinate) / 2) {
        i = t[v].index;
        break;
      }
    }
  }
  return i;
}
function Tg(e) {
  var t;
  var n = e.type.displayName;
  var r = (t = e.type) != null && t.defaultProps ? K(K({}, e.type.defaultProps), e.props) : e.props;
  var i = r.stroke;
  var a = r.fill;
  var o;
  switch (n) {
    case `Line`:
      o = i;
      break;
    case `Area`:
    case `Radar`:
      o = i && i !== `none` ? i : a;
      break;
    default:
      o = a;
  }
  return o;
}
function Eg(e) {
  var t = e.barSize;
  var n = e.totalSize;
  var r = e.stackGroups;
  var i = r === undefined ? {} : r;
  if (!i) {
    return {};
  }
  var a = {};
  var o = Object.keys(i);
  for (var s = 0, c = o.length; s < c; s++) {
    var l = i[o[s]].stackGroups;
    var u = Object.keys(l);
    for (var d = 0, f = u.length; d < f; d++) {
      var p = l[u[d]];
      var m = p.items;
      var h = p.cateAxisId;
      var g = m.filter(function (e) {
        return kt(e.type).indexOf(`Bar`) >= 0;
      });
      if (g && g.length) {
        var _ = g[0].type.defaultProps;
        var v = _ === undefined ? g[0].props : K(K({}, _), g[0].props);
        var y = v.barSize;
        var b = v[h];
        a[b] ||= [];
        var x = (0, P.default)(y) ? t : y;
        a[b].push({
          item: g[0],
          stackList: g.slice(1),
          barSize: (0, P.default)(x) ? undefined : ot(x, n, 0)
        });
      }
    }
  }
  return a;
}
function Dg(e) {
  var t = e.barGap;
  var n = e.barCategoryGap;
  var r = e.bandSize;
  var i = e.sizeList;
  var a = i === undefined ? [] : i;
  var o = e.maxBarSize;
  var s = a.length;
  if (s < 1) {
    return null;
  }
  var c = ot(t, r, 0, true);
  var l;
  var u = [];
  if (a[0].barSize === +a[0].barSize) {
    var d = false;
    var f = r / s;
    var p = a.reduce(function (e, t) {
      return e + t.barSize || 0;
    }, 0);
    p += (s - 1) * c;
    if (p >= r) {
      p -= (s - 1) * c;
      c = 0;
    }
    if (p >= r && f > 0) {
      d = true;
      f *= 0.9;
      p = s * f;
    }
    var m = {
      offset: ((r - p) / 2 | 0) - c,
      size: 0
    };
    l = a.reduce(function (e, t) {
      var n = {
        item: t.item,
        position: {
          offset: m.offset + m.size + c,
          size: d ? f : t.barSize
        }
      };
      var r = [].concat(fg(e), [n]);
      m = r[r.length - 1].position;
      if (t.stackList && t.stackList.length) {
        t.stackList.forEach(function (e) {
          r.push({
            item: e,
            position: m
          });
        });
      }
      return r;
    }, u);
  } else {
    var h = ot(n, r, 0, true);
    if (r - h * 2 - (s - 1) * c <= 0) {
      c = 0;
    }
    var g = (r - h * 2 - (s - 1) * c) / s;
    if (g > 1) {
      g >>= 0;
    }
    var _ = o === +o ? Math.min(g, o) : g;
    l = a.reduce(function (e, t, n) {
      var r = [].concat(fg(e), [{
        item: t.item,
        position: {
          offset: h + (g + c) * n + (g - _) / 2,
          size: _
        }
      }]);
      if (t.stackList && t.stackList.length) {
        t.stackList.forEach(function (e) {
          r.push({
            item: e,
            position: r[r.length - 1].position
          });
        });
      }
      return r;
    }, u);
  }
  return l;
}
function Og(e, t, n, r) {
  var i = n.children;
  var a = n.width;
  var o = n.margin;
  var s = og({
    children: i,
    legendWidth: a - (o.left || 0) - (o.right || 0)
  });
  if (s) {
    var c = r || {};
    var l = c.width;
    var u = c.height;
    var d = s.align;
    var f = s.verticalAlign;
    var p = s.layout;
    if ((p === `vertical` || p === `horizontal` && f === `middle`) && d !== `center` && F(e[d])) {
      return K(K({}, e), {}, yg({}, d, e[d] + (l || 0)));
    }
    if ((p === `horizontal` || p === `vertical` && d === `center`) && f !== `middle` && F(e[f])) {
      return K(K({}, e), {}, yg({}, f, e[f] + (u || 0)));
    }
  }
  return e;
}
function kg(e, t, n) {
  if ((0, P.default)(t)) {
    return true;
  } else if (e === `horizontal`) {
    return t === `yAxis`;
  } else if (e === `vertical` || n === `x`) {
    return t === `xAxis`;
  } else {
    return n !== `y` || t === `yAxis`;
  }
}
function Ag(e, t, n, r, i) {
  var a = t.props.children;
  var o = Nt(a, $h).filter(function (e) {
    return kg(r, i, e.props.direction);
  });
  if (o && o.length) {
    var s = o.map(function (e) {
      return e.props.dataKey;
    });
    return e.reduce(function (e, t) {
      var r = Sg(t, n);
      if ((0, P.default)(r)) {
        return e;
      }
      var i = Array.isArray(r) ? [(0, cg.default)(r), (0, sg.default)(r)] : [r, r];
      var a = s.reduce(function (e, n) {
        var r = Sg(t, n, 0);
        var a = i[0] - Math.abs(Array.isArray(r) ? r[0] : r);
        var o = i[1] + Math.abs(Array.isArray(r) ? r[1] : r);
        return [Math.min(a, e[0]), Math.max(o, e[1])];
      }, [Infinity, -Infinity]);
      return [Math.min(a[0], e[0]), Math.max(a[1], e[1])];
    }, [Infinity, -Infinity]);
  }
  return null;
}
function jg(e, t, n, r, i) {
  var a = t.map(function (t) {
    return Ag(e, t, n, i, r);
  }).filter(function (e) {
    return !(0, P.default)(e);
  });
  if (a && a.length) {
    return a.reduce(function (e, t) {
      return [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
    }, [Infinity, -Infinity]);
  } else {
    return null;
  }
}
function Mg(e, t, n, r, i) {
  var a = t.map(function (t) {
    var a = t.props.dataKey;
    return n === `number` && a && Ag(e, t, a, r) || Cg(e, a, n, i);
  });
  if (n === `number`) {
    return a.reduce(function (e, t) {
      return [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
    }, [Infinity, -Infinity]);
  }
  var o = {};
  return a.reduce(function (e, t) {
    for (var n = 0, r = t.length; n < r; n++) {
      if (!o[t[n]]) {
        o[t[n]] = true;
        e.push(t[n]);
      }
    }
    return e;
  }, []);
}
function Ng(e, t) {
  return e === `horizontal` && t === `xAxis` || e === `vertical` && t === `yAxis` || e === `centric` && t === `angleAxis` || e === `radial` && t === `radiusAxis`;
}
function Pg(e, t, n, r) {
  if (r) {
    return e.map(function (e) {
      return e.coordinate;
    });
  }
  var i;
  var a;
  var o = e.map(function (e) {
    if (e.coordinate === t) {
      i = true;
    }
    if (e.coordinate === n) {
      a = true;
    }
    return e.coordinate;
  });
  if (!i) {
    o.push(t);
  }
  if (!a) {
    o.push(n);
  }
  return o;
}
function Fg(e, t, n) {
  if (!e) {
    return null;
  }
  var r = e.scale;
  var i = e.duplicateDomain;
  var a = e.type;
  var o = e.range;
  var s = e.realScaleType === `scaleBand` ? r.bandwidth() / 2 : 2;
  var c = (t || n) && a === `category` && r.bandwidth ? r.bandwidth() / s : 0;
  c = e.axisType === `angleAxis` && o?.length >= 2 ? tt(o[0] - o[1]) * 2 * c : c;
  if (t && (e.ticks || e.niceTicks)) {
    return (e.ticks || e.niceTicks).map(function (e) {
      return {
        coordinate: r(i ? i.indexOf(e) : e) + c,
        value: e,
        offset: c
      };
    }).filter(function (e) {
      return !(0, Qe.default)(e.coordinate);
    });
  } else if (e.isCategorical && e.categoricalDomain) {
    return e.categoricalDomain.map(function (e, t) {
      return {
        coordinate: r(e) + c,
        value: e,
        index: t,
        offset: c
      };
    });
  } else if (r.ticks && !n) {
    return r.ticks(e.tickCount).map(function (e) {
      return {
        coordinate: r(e) + c,
        value: e,
        offset: c
      };
    });
  } else {
    return r.domain().map(function (e, t) {
      return {
        coordinate: r(e) + c,
        value: i ? i[e] : e,
        index: t,
        offset: c
      };
    });
  }
}
var Ig = new WeakMap();
function Lg(e, t) {
  if (typeof t != `function`) {
    return e;
  }
  if (!Ig.has(e)) {
    Ig.set(e, new WeakMap());
  }
  var n = Ig.get(e);
  if (n.has(t)) {
    return n.get(t);
  }
  function r() {
    e.apply(undefined, arguments);
    t.apply(undefined, arguments);
  }
  n.set(t, r);
  return r;
}
function Rg(e, t, n) {
  var r = e.scale;
  var i = e.type;
  var a = e.layout;
  var o = e.axisType;
  if (r === `auto`) {
    if (a === `radial` && o === `radiusAxis`) {
      return {
        scale: Fl(),
        realScaleType: `band`
      };
    } else if (a === `radial` && o === `angleAxis`) {
      return {
        scale: Ed(),
        realScaleType: `linear`
      };
    } else if (i === `category` && t && (t.indexOf(`LineChart`) >= 0 || t.indexOf(`AreaChart`) >= 0 || t.indexOf(`ComposedChart`) >= 0 && !n)) {
      return {
        scale: Ll(),
        realScaleType: `point`
      };
    } else if (i === `category`) {
      return {
        scale: Fl(),
        realScaleType: `band`
      };
    } else {
      return {
        scale: Ed(),
        realScaleType: `linear`
      };
    }
  }
  if ((0, Ze.default)(r)) {
    var s = `scale${(0, Ar.default)(r)}`;
    return {
      scale: (Nm[s] || Ll)(),
      realScaleType: Nm[s] ? s : `point`
    };
  }
  if ((0, R.default)(r)) {
    return {
      scale: r
    };
  } else {
    return {
      scale: Ll(),
      realScaleType: `point`
    };
  }
}
var zg = 0.0001;
function Bg(e) {
  var t = e.domain();
  if (!!t && !(t.length <= 2)) {
    var n = t.length;
    var r = e.range();
    var i = Math.min(r[0], r[1]) - zg;
    var a = Math.max(r[0], r[1]) + zg;
    var o = e(t[0]);
    var s = e(t[n - 1]);
    if (o < i || o > a || s < i || s > a) {
      e.domain([t[0], t[n - 1]]);
    }
  }
}
function Vg(e, t) {
  if (!e) {
    return null;
  }
  for (var n = 0, r = e.length; n < r; n++) {
    if (e[n].item === t) {
      return e[n].position;
    }
  }
  return null;
}
function Hg(e, t) {
  if (!t || t.length !== 2 || !F(t[0]) || !F(t[1])) {
    return e;
  }
  var n = Math.min(t[0], t[1]);
  var r = Math.max(t[0], t[1]);
  var i = [e[0], e[1]];
  if (!F(e[0]) || e[0] < n) {
    i[0] = n;
  }
  if (!F(e[1]) || e[1] > r) {
    i[1] = r;
  }
  if (i[0] > r) {
    i[0] = r;
  }
  if (i[1] < n) {
    i[1] = n;
  }
  return i;
}
var Ug = {
  sign: function (e) {
    var t = e.length;
    if (!(t <= 0)) {
      for (var n = 0, r = e[0].length; n < r; ++n) {
        var i = 0;
        var a = 0;
        for (var o = 0; o < t; ++o) {
          var s = (0, Qe.default)(e[o][n][1]) ? e[o][n][0] : e[o][n][1];
          if (s >= 0) {
            e[o][n][0] = i;
            e[o][n][1] = i + s;
            i = e[o][n][1];
          } else {
            e[o][n][0] = a;
            e[o][n][1] = a + s;
            a = e[o][n][1];
          }
        }
      }
    }
  },
  expand: Dr,
  none: Sr,
  silhouette: Or,
  wiggle: kr,
  positive: function (e) {
    var t = e.length;
    if (!(t <= 0)) {
      for (var n = 0, r = e[0].length; n < r; ++n) {
        var i = 0;
        for (var a = 0; a < t; ++a) {
          var o = (0, Qe.default)(e[a][n][1]) ? e[a][n][0] : e[a][n][1];
          if (o >= 0) {
            e[a][n][0] = i;
            e[a][n][1] = i + o;
            i = e[a][n][1];
          } else {
            e[a][n][0] = 0;
            e[a][n][1] = 0;
          }
        }
      }
    }
  }
};
function Wg(e, t, n) {
  var r = t.map(function (e) {
    return e.props.dataKey;
  });
  var i = Ug[n];
  return Er().keys(r).value(function (e, t) {
    return +Sg(e, t, 0);
  }).order(Cr).offset(i)(e);
}
function Gg(e, t, n, r, i, a) {
  if (!e) {
    return null;
  }
  var o = (a ? t.reverse() : t).reduce(function (e, t) {
    var i;
    var a = (i = t.type) != null && i.defaultProps ? K(K({}, t.type.defaultProps), t.props) : t.props;
    var o = a.stackId;
    if (a.hide) {
      return e;
    }
    var s = a[n];
    var c = e[s] || {
      hasStack: false,
      stackGroups: {}
    };
    if (I(o)) {
      var l = c.stackGroups[o] || {
        numericAxisId: n,
        cateAxisId: r,
        items: []
      };
      l.items.push(t);
      c.hasStack = true;
      c.stackGroups[o] = l;
    } else {
      c.stackGroups[at(`_stackId_`)] = {
        numericAxisId: n,
        cateAxisId: r,
        items: [t]
      };
    }
    return K(K({}, e), {}, yg({}, s, c));
  }, {});
  return Object.keys(o).reduce(function (t, a) {
    var s = o[a];
    if (s.hasStack) {
      s.stackGroups = Object.keys(s.stackGroups).reduce(function (t, a) {
        var o = s.stackGroups[a];
        return K(K({}, t), {}, yg({}, a, {
          numericAxisId: n,
          cateAxisId: r,
          items: o.items,
          stackedData: Wg(e, o.items, i)
        }));
      }, {});
    }
    return K(K({}, t), {}, yg({}, a, s));
  }, {});
}
function Kg(e, t) {
  var n = t.realScaleType;
  var r = t.type;
  var i = t.tickCount;
  var a = t.originalDomain;
  var o = t.allowDecimals;
  var s = n || t.scale;
  if (s !== `auto` && s !== `linear`) {
    return null;
  }
  if (i && r === `number` && a && (a[0] === `auto` || a[1] === `auto`)) {
    var c = e.domain();
    if (!c.length) {
      return null;
    }
    var l = Th(c, i, o);
    e.domain([(0, cg.default)(l), (0, sg.default)(l)]);
    return {
      niceTicks: l
    };
  }
  if (i && r === `number`) {
    return {
      niceTicks: Eh(e.domain(), i, o)
    };
  } else {
    return null;
  }
}
function qg(e) {
  var t = e.axis;
  var n = e.ticks;
  var r = e.offset;
  var i = e.bandSize;
  var a = e.entry;
  var o = e.index;
  if (t.type === `category`) {
    if (n[o]) {
      return n[o].coordinate + r;
    } else {
      return null;
    }
  }
  var s = Sg(a, t.dataKey, t.domain[o]);
  if ((0, P.default)(s)) {
    return null;
  } else {
    return t.scale(s) - i / 2 + r;
  }
}
function Jg(e) {
  var t = e.numericAxis;
  var n = t.scale.domain();
  if (t.type === `number`) {
    var r = Math.min(n[0], n[1]);
    var i = Math.max(n[0], n[1]);
    if (r <= 0 && i >= 0) {
      return 0;
    } else if (i < 0) {
      return i;
    } else {
      return r;
    }
  }
  return n[0];
}
function Yg(e, t) {
  var n;
  var r = ((n = e.type) != null && n.defaultProps ? K(K({}, e.type.defaultProps), e.props) : e.props).stackId;
  if (I(r)) {
    var i = t[r];
    if (i) {
      var a = i.items.indexOf(e);
      if (a >= 0) {
        return i.stackedData[a];
      } else {
        return null;
      }
    }
  }
  return null;
}
function Xg(e) {
  return e.reduce(function (e, t) {
    return [(0, cg.default)(t.concat([e[0]]).filter(F)), (0, sg.default)(t.concat([e[1]]).filter(F))];
  }, [Infinity, -Infinity]);
}
function Zg(e, t, n) {
  return Object.keys(e).reduce(function (r, i) {
    var a = e[i].stackedData.reduce(function (e, r) {
      var i = Xg(r.slice(t, n + 1));
      return [Math.min(e[0], i[0]), Math.max(e[1], i[1])];
    }, [Infinity, -Infinity]);
    return [Math.min(a[0], r[0]), Math.max(a[1], r[1])];
  }, [Infinity, -Infinity]).map(function (e) {
    if (e === Infinity || e === -Infinity) {
      return 0;
    } else {
      return e;
    }
  });
}
var Qg = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
var $g = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/;
function e_(e, t, n) {
  if ((0, R.default)(e)) {
    return e(t, n);
  }
  if (!Array.isArray(e)) {
    return t;
  }
  var r = [];
  if (F(e[0])) {
    r[0] = n ? e[0] : Math.min(e[0], t[0]);
  } else if (Qg.test(e[0])) {
    var i = +Qg.exec(e[0])[1];
    r[0] = t[0] - i;
  } else {
    r[0] = (0, R.default)(e[0]) ? e[0](t[0]) : t[0];
  }
  if (F(e[1])) {
    r[1] = n ? e[1] : Math.max(e[1], t[1]);
  } else if ($g.test(e[1])) {
    var a = +$g.exec(e[1])[1];
    r[1] = t[1] + a;
  } else {
    r[1] = (0, R.default)(e[1]) ? e[1](t[1]) : t[1];
  }
  return r;
}
function t_(e, t, n) {
  if (e && e.scale && e.scale.bandwidth) {
    var r = e.scale.bandwidth();
    if (!n || r > 0) {
      return r;
    }
  }
  if (e && t && t.length >= 2) {
    var i = (0, So.default)(t, function (e) {
      return e.coordinate;
    });
    var a = Infinity;
    for (var o = 1, s = i.length; o < s; o++) {
      var c = i[o];
      var l = i[o - 1];
      a = Math.min((c.coordinate || 0) - (l.coordinate || 0), a);
    }
    if (a === Infinity) {
      return 0;
    } else {
      return a;
    }
  }
  if (n) {
    return undefined;
  } else {
    return 0;
  }
}
function n_(e, t, n) {
  if (!e || !e.length || (0, ug.default)(e, (0, $e.default)(n, `type.defaultProps.domain`))) {
    return t;
  } else {
    return e;
  }
}
function r_(e, t) {
  var n = e.type.defaultProps ? K(K({}, e.type.defaultProps), e.props) : e.props;
  var r = n.dataKey;
  var i = n.name;
  var a = n.unit;
  var o = n.formatter;
  var s = n.tooltipType;
  var c = n.chartType;
  var l = n.hide;
  return K(K({}, z(e, false)), {}, {
    dataKey: r,
    unit: a,
    formatter: o,
    name: i || r,
    color: Tg(e),
    value: Sg(t, r),
    type: s,
    payload: t,
    chartType: c,
    hide: l
  });
}
function i_(e) {
  "@babel/helpers - typeof";

  i_ = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return i_(e);
}
function a_(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function o_(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      a_(Object(n), true).forEach(function (t) {
        s_(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      a_(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function s_(e, t, n) {
  t = c_(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function c_(e) {
  var t = l_(e, `string`);
  if (i_(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function l_(e, t) {
  if (i_(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (i_(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var u_ = Math.PI / 180;
function d_(e) {
  return e * 180 / Math.PI;
}
function f_(e, t, n, r) {
  return {
    x: e + Math.cos(-u_ * r) * n,
    y: t + Math.sin(-u_ * r) * n
  };
}
function p_(e, t) {
  var n = e.x;
  var r = e.y;
  var i = t.x;
  var a = t.y;
  return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
}
function m_(e, t) {
  var n = e.x;
  var r = e.y;
  var i = t.cx;
  var a = t.cy;
  var o = p_({
    x: n,
    y: r
  }, {
    x: i,
    y: a
  });
  if (o <= 0) {
    return {
      radius: o
    };
  }
  var s = (n - i) / o;
  var c = Math.acos(s);
  if (r > a) {
    c = Math.PI * 2 - c;
  }
  return {
    radius: o,
    angle: d_(c),
    angleInRadian: c
  };
}
function h_(e) {
  var t = e.startAngle;
  var n = e.endAngle;
  var r = Math.floor(t / 360);
  var i = Math.floor(n / 360);
  var a = Math.min(r, i);
  return {
    startAngle: t - a * 360,
    endAngle: n - a * 360
  };
}
function g_(e, t) {
  var n = t.startAngle;
  var r = t.endAngle;
  var i = Math.floor(n / 360);
  var a = Math.floor(r / 360);
  return e + Math.min(i, a) * 360;
}
function __(e, t) {
  var n = e.x;
  var r = e.y;
  var i = m_({
    x: n,
    y: r
  }, t);
  var a = i.radius;
  var o = i.angle;
  var s = t.innerRadius;
  var c = t.outerRadius;
  if (a < s || a > c) {
    return false;
  }
  if (a === 0) {
    return true;
  }
  var l = h_(t);
  var u = l.startAngle;
  var d = l.endAngle;
  var f = o;
  var p;
  if (u <= d) {
    while (f > d) {
      f -= 360;
    }
    while (f < u) {
      f += 360;
    }
    p = f >= u && f <= d;
  } else {
    while (f > u) {
      f -= 360;
    }
    while (f < d) {
      f += 360;
    }
    p = f >= d && f <= u;
  }
  if (p) {
    return o_(o_({}, t), {}, {
      radius: a,
      angle: g_(f, t)
    });
  } else {
    return null;
  }
}
function v_(e) {
  "@babel/helpers - typeof";

  v_ = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return v_(e);
}
var y_ = [`offset`];
function b_(e) {
  return w_(e) || C_(e) || S_(e) || x_();
}
function x_() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function S_(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return T_(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return T_(e, t);
    }
  }
}
function C_(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function w_(e) {
  if (Array.isArray(e)) {
    return T_(e);
  }
}
function T_(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function E_(e, t) {
  if (e == null) {
    return {};
  }
  var n = D_(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function D_(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function O_(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function q(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      O_(Object(n), true).forEach(function (t) {
        k_(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      O_(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function k_(e, t, n) {
  t = A_(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function A_(e) {
  var t = j_(e, `string`);
  if (v_(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function j_(e, t) {
  if (v_(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (v_(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function M_() {
  M_ = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return M_.apply(this, arguments);
}
function N_(e) {
  var t = e.value;
  var n = e.formatter;
  var r = (0, P.default)(e.children) ? t : e.children;
  if ((0, R.default)(n)) {
    return n(r);
  } else {
    return r;
  }
}
function P_(e, t) {
  return tt(t - e) * Math.min(Math.abs(t - e), 360);
}
function F_(e, t, n) {
  var r = e.position;
  var i = e.viewBox;
  var a = e.offset;
  var o = e.className;
  var c = i;
  var l = c.cx;
  var u = c.cy;
  var d = c.innerRadius;
  var f = c.outerRadius;
  var p = c.startAngle;
  var m = c.endAngle;
  var h = c.clockWise;
  var g = (d + f) / 2;
  var _ = P_(p, m);
  var v = _ >= 0 ? 1 : -1;
  var y;
  var b;
  if (r === `insideStart`) {
    y = p + v * a;
    b = h;
  } else if (r === `insideEnd`) {
    y = m - v * a;
    b = !h;
  } else if (r === `end`) {
    y = m + v * a;
    b = h;
  }
  b = _ <= 0 ? b : !b;
  var x = f_(l, u, g, y);
  var S = f_(l, u, g, y + (b ? 1 : -1) * 359);
  var C = `M${x.x},${x.y}
    A${g},${g},0,1,${+!b},
    ${S.x},${S.y}`;
  var w = (0, P.default)(e.id) ? at(`recharts-radial-line-`) : e.id;
  return L.createElement(`text`, M_({}, n, {
    dominantBaseline: `central`,
    className: s(`recharts-radial-bar-label`, o)
  }), L.createElement(`defs`, null, L.createElement(`path`, {
    id: w,
    d: C
  })), L.createElement(`textPath`, {
    xlinkHref: `#${w}`
  }, t));
}
function I_(e) {
  var t = e.viewBox;
  var n = e.offset;
  var r = e.position;
  var i = t;
  var a = i.cx;
  var o = i.cy;
  var s = i.innerRadius;
  var c = i.outerRadius;
  var l = (i.startAngle + i.endAngle) / 2;
  if (r === `outside`) {
    var u = f_(a, o, c + n, l);
    var d = u.x;
    return {
      x: d,
      y: u.y,
      textAnchor: d >= a ? `start` : `end`,
      verticalAnchor: `middle`
    };
  }
  if (r === `center`) {
    return {
      x: a,
      y: o,
      textAnchor: `middle`,
      verticalAnchor: `middle`
    };
  }
  if (r === `centerTop`) {
    return {
      x: a,
      y: o,
      textAnchor: `middle`,
      verticalAnchor: `start`
    };
  }
  if (r === `centerBottom`) {
    return {
      x: a,
      y: o,
      textAnchor: `middle`,
      verticalAnchor: `end`
    };
  }
  var f = f_(a, o, (s + c) / 2, l);
  return {
    x: f.x,
    y: f.y,
    textAnchor: `middle`,
    verticalAnchor: `middle`
  };
}
function L_(e) {
  var t = e.viewBox;
  var n = e.parentViewBox;
  var r = e.offset;
  var i = e.position;
  var a = t;
  var o = a.x;
  var s = a.y;
  var c = a.width;
  var l = a.height;
  var u = l >= 0 ? 1 : -1;
  var d = u * r;
  var f = u > 0 ? `end` : `start`;
  var p = u > 0 ? `start` : `end`;
  var m = c >= 0 ? 1 : -1;
  var h = m * r;
  var g = m > 0 ? `end` : `start`;
  var _ = m > 0 ? `start` : `end`;
  if (i === `top`) {
    return q(q({}, {
      x: o + c / 2,
      y: s - u * r,
      textAnchor: `middle`,
      verticalAnchor: f
    }), n ? {
      height: Math.max(s - n.y, 0),
      width: c
    } : {});
  }
  if (i === `bottom`) {
    return q(q({}, {
      x: o + c / 2,
      y: s + l + d,
      textAnchor: `middle`,
      verticalAnchor: p
    }), n ? {
      height: Math.max(n.y + n.height - (s + l), 0),
      width: c
    } : {});
  }
  if (i === `left`) {
    var v = {
      x: o - h,
      y: s + l / 2,
      textAnchor: g,
      verticalAnchor: `middle`
    };
    return q(q({}, v), n ? {
      width: Math.max(v.x - n.x, 0),
      height: l
    } : {});
  }
  if (i === `right`) {
    var y = {
      x: o + c + h,
      y: s + l / 2,
      textAnchor: _,
      verticalAnchor: `middle`
    };
    return q(q({}, y), n ? {
      width: Math.max(n.x + n.width - y.x, 0),
      height: l
    } : {});
  }
  var b = n ? {
    width: c,
    height: l
  } : {};
  if (i === `insideLeft`) {
    return q({
      x: o + h,
      y: s + l / 2,
      textAnchor: _,
      verticalAnchor: `middle`
    }, b);
  } else if (i === `insideRight`) {
    return q({
      x: o + c - h,
      y: s + l / 2,
      textAnchor: g,
      verticalAnchor: `middle`
    }, b);
  } else if (i === `insideTop`) {
    return q({
      x: o + c / 2,
      y: s + d,
      textAnchor: `middle`,
      verticalAnchor: p
    }, b);
  } else if (i === `insideBottom`) {
    return q({
      x: o + c / 2,
      y: s + l - d,
      textAnchor: `middle`,
      verticalAnchor: f
    }, b);
  } else if (i === `insideTopLeft`) {
    return q({
      x: o + h,
      y: s + d,
      textAnchor: _,
      verticalAnchor: p
    }, b);
  } else if (i === `insideTopRight`) {
    return q({
      x: o + c - h,
      y: s + d,
      textAnchor: g,
      verticalAnchor: p
    }, b);
  } else if (i === `insideBottomLeft`) {
    return q({
      x: o + h,
      y: s + l - d,
      textAnchor: _,
      verticalAnchor: f
    }, b);
  } else if (i === `insideBottomRight`) {
    return q({
      x: o + c - h,
      y: s + l - d,
      textAnchor: g,
      verticalAnchor: f
    }, b);
  } else if ((0, pt.default)(i) && (F(i.x) || nt(i.x)) && (F(i.y) || nt(i.y))) {
    return q({
      x: o + ot(i.x, c),
      y: s + ot(i.y, l),
      textAnchor: `end`,
      verticalAnchor: `end`
    }, b);
  } else {
    return q({
      x: o + c / 2,
      y: s + l / 2,
      textAnchor: `middle`,
      verticalAnchor: `middle`
    }, b);
  }
}
function R_(e) {
  return `cx` in e && F(e.cx);
}
function z_(e) {
  var t = e.offset;
  var n = t === undefined ? 5 : t;
  var r = E_(e, y_);
  var i = q({
    offset: n
  }, r);
  var a = i.viewBox;
  var o = i.position;
  var c = i.value;
  var l = i.children;
  var u = i.content;
  var d = i.className;
  var f = d === undefined ? `` : d;
  var p = i.textBreakAll;
  if (!a || (0, P.default)(c) && (0, P.default)(l) && !(0, L.isValidElement)(u) && !(0, R.default)(u)) {
    return null;
  }
  if ((0, L.isValidElement)(u)) {
    return (0, L.cloneElement)(u, i);
  }
  var m;
  if ((0, R.default)(u)) {
    m = (0, L.createElement)(u, i);
    if ((0, L.isValidElement)(m)) {
      return m;
    }
  } else {
    m = N_(i);
  }
  var h = R_(a);
  var g = z(i, true);
  if (h && (o === `insideStart` || o === `insideEnd` || o === `end`)) {
    return F_(i, m, g);
  }
  var _ = h ? I_(i) : L_(i);
  return L.createElement(tl, M_({
    className: s(`recharts-label`, f)
  }, g, _, {
    breakAll: p
  }), m);
}
z_.displayName = `Label`;
function B_(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.angle;
  var i = e.startAngle;
  var a = e.endAngle;
  var o = e.r;
  var s = e.radius;
  var c = e.innerRadius;
  var l = e.outerRadius;
  var u = e.x;
  var d = e.y;
  var f = e.top;
  var p = e.left;
  var m = e.width;
  var h = e.height;
  var g = e.clockWise;
  var _ = e.labelViewBox;
  if (_) {
    return _;
  }
  if (F(m) && F(h)) {
    if (F(u) && F(d)) {
      return {
        x: u,
        y: d,
        width: m,
        height: h
      };
    }
    if (F(f) && F(p)) {
      return {
        x: f,
        y: p,
        width: m,
        height: h
      };
    }
  }
  if (F(u) && F(d)) {
    return {
      x: u,
      y: d,
      width: 0,
      height: 0
    };
  } else if (F(t) && F(n)) {
    return {
      cx: t,
      cy: n,
      startAngle: i || r || 0,
      endAngle: a || r || 0,
      innerRadius: c || 0,
      outerRadius: l || s || o || 0,
      clockWise: g
    };
  } else if (e.viewBox) {
    return e.viewBox;
  } else {
    return {};
  }
}
function V_(e, t) {
  if (e) {
    if (e === true) {
      return L.createElement(z_, {
        key: `label-implicit`,
        viewBox: t
      });
    } else if (I(e)) {
      return L.createElement(z_, {
        key: `label-implicit`,
        viewBox: t,
        value: e
      });
    } else if ((0, L.isValidElement)(e)) {
      if (e.type === z_) {
        return (0, L.cloneElement)(e, {
          key: `label-implicit`,
          viewBox: t
        });
      } else {
        return L.createElement(z_, {
          key: `label-implicit`,
          content: e,
          viewBox: t
        });
      }
    } else if ((0, R.default)(e)) {
      return L.createElement(z_, {
        key: `label-implicit`,
        content: e,
        viewBox: t
      });
    } else if ((0, pt.default)(e)) {
      return L.createElement(z_, M_({
        viewBox: t
      }, e, {
        key: `label-implicit`
      }));
    } else {
      return null;
    }
  } else {
    return null;
  }
}
z_.parseViewBox = B_;
z_.renderCallByParent = function (e, t, n = true) {
  if (!e || !e.children && n && !e.label) {
    return null;
  }
  var r = e.children;
  var i = B_(e);
  var a = Nt(r, z_).map(function (e, n) {
    return (0, L.cloneElement)(e, {
      viewBox: t || i,
      key: `label-${n}`
    });
  });
  if (n) {
    return [V_(e.label, t || i)].concat(b_(a));
  } else {
    return a;
  }
};
var H_ = o(n((e, t) => {
  function n(e) {
    var t = e == null ? 0 : e.length;
    if (t) {
      return e[t - 1];
    } else {
      return undefined;
    }
  }
  t.exports = n;
})());
function U_(e) {
  "@babel/helpers - typeof";

  U_ = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return U_(e);
}
var W_ = [`valueAccessor`];
var G_ = [`data`, `dataKey`, `clockWise`, `id`, `textBreakAll`];
function K_(e) {
  return X_(e) || Y_(e) || J_(e) || q_();
}
function q_() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function J_(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Z_(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Z_(e, t);
    }
  }
}
function Y_(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function X_(e) {
  if (Array.isArray(e)) {
    return Z_(e);
  }
}
function Z_(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Q_() {
  Q_ = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Q_.apply(this, arguments);
}
function $_(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function ev(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      $_(Object(n), true).forEach(function (t) {
        tv(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      $_(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function tv(e, t, n) {
  t = nv(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function nv(e) {
  var t = rv(e, `string`);
  if (U_(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function rv(e, t) {
  if (U_(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (U_(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function iv(e, t) {
  if (e == null) {
    return {};
  }
  var n = av(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function av(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function ov(e) {
  if (Array.isArray(e.value)) {
    return (0, H_.default)(e.value);
  } else {
    return e.value;
  }
}
function sv(e) {
  var t = e.valueAccessor;
  var n = t === undefined ? ov : t;
  var r = iv(e, W_);
  var i = r.data;
  var a = r.dataKey;
  var o = r.clockWise;
  var s = r.id;
  var c = r.textBreakAll;
  var l = iv(r, G_);
  if (!i || !i.length) {
    return null;
  } else {
    return L.createElement(B, {
      className: `recharts-label-list`
    }, i.map(function (e, t) {
      var r = (0, P.default)(a) ? n(e, t) : Sg(e && e.payload, a);
      var i = (0, P.default)(s) ? {} : {
        id: `${s}-${t}`
      };
      return L.createElement(z_, Q_({}, z(e, true), l, i, {
        parentViewBox: e.parentViewBox,
        value: r,
        textBreakAll: c,
        viewBox: z_.parseViewBox((0, P.default)(o) ? e : ev(ev({}, e), {}, {
          clockWise: o
        })),
        key: `label-${t}`,
        index: t
      }));
    }));
  }
}
sv.displayName = `LabelList`;
function cv(e, t) {
  if (e) {
    if (e === true) {
      return L.createElement(sv, {
        key: `labelList-implicit`,
        data: t
      });
    } else if (L.isValidElement(e) || (0, R.default)(e)) {
      return L.createElement(sv, {
        key: `labelList-implicit`,
        data: t,
        content: e
      });
    } else if ((0, pt.default)(e)) {
      return L.createElement(sv, Q_({
        data: t
      }, e, {
        key: `labelList-implicit`
      }));
    } else {
      return null;
    }
  } else {
    return null;
  }
}
function lv(e, t, n = true) {
  if (!e || !e.children && n && !e.label) {
    return null;
  }
  var r = e.children;
  var i = Nt(r, sv).map(function (e, n) {
    return (0, L.cloneElement)(e, {
      data: t,
      key: `labelList-${n}`
    });
  });
  if (n) {
    return [cv(e.label, t)].concat(K_(i));
  } else {
    return i;
  }
}
sv.renderCallByParent = lv;
function uv(e) {
  "@babel/helpers - typeof";

  uv = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return uv(e);
}
function dv() {
  dv = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return dv.apply(this, arguments);
}
function fv(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function pv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      fv(Object(n), true).forEach(function (t) {
        mv(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      fv(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function mv(e, t, n) {
  t = hv(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function hv(e) {
  var t = gv(e, `string`);
  if (uv(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function gv(e, t) {
  if (uv(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (uv(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function _v(e, t) {
  return tt(t - e) * Math.min(Math.abs(t - e), 359.999);
}
function vv(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.radius;
  var i = e.angle;
  var a = e.sign;
  var o = e.isExternal;
  var s = e.cornerRadius;
  var c = e.cornerIsExternal;
  var l = s * (o ? 1 : -1) + r;
  var u = Math.asin(s / l) / u_;
  var d = c ? i : i + a * u;
  var f = f_(t, n, l, d);
  var p = f_(t, n, r, d);
  var m = c ? i - a * u : i;
  return {
    center: f,
    circleTangency: p,
    lineTangency: f_(t, n, l * Math.cos(u * u_), m),
    theta: u
  };
}
function yv(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.innerRadius;
  var i = e.outerRadius;
  var a = e.startAngle;
  var o = e.endAngle;
  var s = _v(a, o);
  var c = a + s;
  var l = f_(t, n, i, a);
  var u = f_(t, n, i, c);
  var d = `M ${l.x},${l.y}
    A ${i},${i},0,
    ${+(Math.abs(s) > 180)},${+(a > c)},
    ${u.x},${u.y}
  `;
  if (r > 0) {
    var f = f_(t, n, r, a);
    var p = f_(t, n, r, c);
    d += `L ${p.x},${p.y}
            A ${r},${r},0,
            ${+(Math.abs(s) > 180)},${+(a <= c)},
            ${f.x},${f.y} Z`;
  } else {
    d += `L ${t},${n} Z`;
  }
  return d;
}
function bv(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.innerRadius;
  var i = e.outerRadius;
  var a = e.cornerRadius;
  var o = e.forceCornerRadius;
  var s = e.cornerIsExternal;
  var c = e.startAngle;
  var l = e.endAngle;
  var u = tt(l - c);
  var d = vv({
    cx: t,
    cy: n,
    radius: i,
    angle: c,
    sign: u,
    cornerRadius: a,
    cornerIsExternal: s
  });
  var f = d.circleTangency;
  var p = d.lineTangency;
  var m = d.theta;
  var h = vv({
    cx: t,
    cy: n,
    radius: i,
    angle: l,
    sign: -u,
    cornerRadius: a,
    cornerIsExternal: s
  });
  var g = h.circleTangency;
  var _ = h.lineTangency;
  var v = h.theta;
  var y = s ? Math.abs(c - l) : Math.abs(c - l) - m - v;
  if (y < 0) {
    if (o) {
      return `M ${p.x},${p.y}
        a${a},${a},0,0,1,${a * 2},0
        a${a},${a},0,0,1,${-a * 2},0
      `;
    } else {
      return yv({
        cx: t,
        cy: n,
        innerRadius: r,
        outerRadius: i,
        startAngle: c,
        endAngle: l
      });
    }
  }
  var b = `M ${p.x},${p.y}
    A${a},${a},0,0,${+(u < 0)},${f.x},${f.y}
    A${i},${i},0,${+(y > 180)},${+(u < 0)},${g.x},${g.y}
    A${a},${a},0,0,${+(u < 0)},${_.x},${_.y}
  `;
  if (r > 0) {
    var x = vv({
      cx: t,
      cy: n,
      radius: r,
      angle: c,
      sign: u,
      isExternal: true,
      cornerRadius: a,
      cornerIsExternal: s
    });
    var S = x.circleTangency;
    var C = x.lineTangency;
    var w = x.theta;
    var T = vv({
      cx: t,
      cy: n,
      radius: r,
      angle: l,
      sign: -u,
      isExternal: true,
      cornerRadius: a,
      cornerIsExternal: s
    });
    var E = T.circleTangency;
    var D = T.lineTangency;
    var O = T.theta;
    var k = s ? Math.abs(c - l) : Math.abs(c - l) - w - O;
    if (k < 0 && a === 0) {
      return `${b}L${t},${n}Z`;
    }
    b += `L${D.x},${D.y}
      A${a},${a},0,0,${+(u < 0)},${E.x},${E.y}
      A${r},${r},0,${+(k > 180)},${+(u > 0)},${S.x},${S.y}
      A${a},${a},0,0,${+(u < 0)},${C.x},${C.y}Z`;
  } else {
    b += `L${t},${n}Z`;
  }
  return b;
}
var xv = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: false,
  cornerIsExternal: false
};
function Sv(e) {
  var t = pv(pv({}, xv), e);
  var n = t.cx;
  var r = t.cy;
  var i = t.innerRadius;
  var a = t.outerRadius;
  var o = t.cornerRadius;
  var c = t.forceCornerRadius;
  var l = t.cornerIsExternal;
  var u = t.startAngle;
  var d = t.endAngle;
  var f = t.className;
  if (a < i || u === d) {
    return null;
  }
  var p = s(`recharts-sector`, f);
  var m = a - i;
  var h = ot(o, m, 0, true);
  var g = h > 0 && Math.abs(u - d) < 360 ? bv({
    cx: n,
    cy: r,
    innerRadius: i,
    outerRadius: a,
    cornerRadius: Math.min(h, m / 2),
    forceCornerRadius: c,
    cornerIsExternal: l,
    startAngle: u,
    endAngle: d
  }) : yv({
    cx: n,
    cy: r,
    innerRadius: i,
    outerRadius: a,
    startAngle: u,
    endAngle: d
  });
  return L.createElement(`path`, dv({}, z(t, true), {
    className: p,
    d: g,
    role: `img`
  }));
}
function Cv(e) {
  "@babel/helpers - typeof";

  Cv = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Cv(e);
}
function wv() {
  wv = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return wv.apply(this, arguments);
}
function Tv(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Ev(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Tv(Object(n), true).forEach(function (t) {
        Dv(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Tv(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Dv(e, t, n) {
  t = Ov(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Ov(e) {
  var t = kv(e, `string`);
  if (Cv(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function kv(e, t) {
  if (Cv(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Cv(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Av = {
  curveBasisClosed: tr,
  curveBasisOpen: rr,
  curveBasis: $n,
  curveBumpX: kn,
  curveBumpY: An,
  curveLinearClosed: ar,
  curveLinear: Cn,
  curveMonotoneX: pr,
  curveMonotoneY: mr,
  curveNatural: _r,
  curveStep: yr,
  curveStepAfter: xr,
  curveStepBefore: br
};
function jv(e) {
  return e.x === +e.x && e.y === +e.y;
}
function Mv(e) {
  return e.x;
}
function Nv(e) {
  return e.y;
}
function Pv(e, t) {
  if ((0, R.default)(e)) {
    return e;
  }
  var n = `curve${(0, Ar.default)(e)}`;
  if ((n === `curveMonotone` || n === `curveBump`) && t) {
    return Av[`${n}${t === `vertical` ? `Y` : `X`}`];
  } else {
    return Av[n] || Cn;
  }
}
function Fv(e) {
  var t = e.type;
  var n = t === undefined ? `linear` : t;
  var r = e.points;
  var i = r === undefined ? [] : r;
  var a = e.baseLine;
  var o = e.layout;
  var s = e.connectNulls;
  var c = s !== undefined && s;
  var l = Pv(n, o);
  var u = c ? i.filter(function (e) {
    return jv(e);
  }) : i;
  var d;
  if (Array.isArray(a)) {
    var f = c ? a.filter(function (e) {
      return jv(e);
    }) : a;
    var p = u.map(function (e, t) {
      return Ev(Ev({}, e), {}, {
        base: f[t]
      });
    });
    d = o === `vertical` ? Dn().y(Nv).x1(Mv).x0(function (e) {
      return e.base.x;
    }) : Dn().x(Mv).y1(Nv).y0(function (e) {
      return e.base.y;
    });
    d.defined(jv).curve(l);
    return d(p);
  }
  d = o === `vertical` && F(a) ? Dn().y(Nv).x1(Mv).x0(a) : F(a) ? Dn().x(Mv).y1(Nv).y0(a) : En().x(Mv).y(Nv);
  d.defined(jv).curve(l);
  return d(u);
}
function Iv(e) {
  var t = e.className;
  var n = e.points;
  var r = e.path;
  var i = e.pathRef;
  if ((!n || !n.length) && !r) {
    return null;
  }
  var a = n && n.length ? Fv(e) : r;
  return L.createElement(`path`, wv({}, z(e, false), bt(e), {
    className: s(`recharts-curve`, t),
    d: a,
    ref: i
  }));
}
var Lv = n((e, t) => {
  t.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
});
var Rv = n((e, t) => {
  var n = Lv();
  function r() {}
  function i() {}
  i.resetWarningCache = r;
  t.exports = function () {
    function e(e, t, r, i, a, o) {
      if (o !== n) {
        var s = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
        s.name = `Invariant Violation`;
        throw s;
      }
    }
    e.isRequired = e;
    function t() {
      return e;
    }
    var a = {
      array: e,
      bigint: e,
      bool: e,
      func: e,
      number: e,
      object: e,
      string: e,
      symbol: e,
      any: e,
      arrayOf: t,
      element: e,
      elementType: e,
      instanceOf: t,
      node: e,
      objectOf: t,
      oneOf: t,
      oneOfType: t,
      shape: t,
      exact: t,
      checkPropTypes: i,
      resetWarningCache: r
    };
    a.PropTypes = a;
    return a;
  };
});
var zv = n((e, t) => {
  t.exports = Rv()();
});
var {
  getOwnPropertyNames: Bv,
  getOwnPropertySymbols: Vv
} = Object;
var {
  hasOwnProperty: Hv
} = Object.prototype;
function Uv(e, t) {
  return function (n, r, i) {
    return e(n, r, i) && t(n, r, i);
  };
}
function Wv(e) {
  return function (t, n, r) {
    if (!t || !n || typeof t != `object` || typeof n != `object`) {
      return e(t, n, r);
    }
    let {
      cache: i
    } = r;
    let a = i.get(t);
    let o = i.get(n);
    if (a && o) {
      return a === n && o === t;
    }
    i.set(t, n);
    i.set(n, t);
    let s = e(t, n, r);
    i.delete(t);
    i.delete(n);
    return s;
  };
}
function Gv(e) {
  return e?.[Symbol.toStringTag];
}
function Kv(e) {
  return Bv(e).concat(Vv(e));
}
var qv = Object.hasOwn || ((e, t) => Hv.call(e, t));
function Jv(e, t) {
  return e === t || !e && !t && e !== e && t !== t;
}
var Yv = `__v`;
var Xv = `__o`;
var Zv = `_owner`;
var {
  getOwnPropertyDescriptor: Qv,
  keys: $v
} = Object;
function ey(e, t) {
  return e.byteLength === t.byteLength && py(new Uint8Array(e), new Uint8Array(t));
}
function ty(e, t, n) {
  let r = e.length;
  if (t.length !== r) {
    return false;
  }
  while (r-- > 0) {
    if (!n.equals(e[r], t[r], r, r, e, t, n)) {
      return false;
    }
  }
  return true;
}
function ny(e, t) {
  return e.byteLength === t.byteLength && py(new Uint8Array(e.buffer, e.byteOffset, e.byteLength), new Uint8Array(t.buffer, t.byteOffset, t.byteLength));
}
function ry(e, t) {
  return Jv(e.getTime(), t.getTime());
}
function iy(e, t) {
  return e.name === t.name && e.message === t.message && e.cause === t.cause && e.stack === t.stack;
}
function ay(e, t) {
  return e === t;
}
function oy(e, t, n) {
  let r = e.size;
  if (r !== t.size) {
    return false;
  }
  if (!r) {
    return true;
  }
  let i = Array(r);
  let a = e.entries();
  let o;
  let s;
  let c = 0;
  while ((o = a.next()) && !o.done) {
    let r = t.entries();
    let a = false;
    let l = 0;
    while ((s = r.next()) && !s.done) {
      if (i[l]) {
        l++;
        continue;
      }
      let r = o.value;
      let u = s.value;
      if (n.equals(r[0], u[0], c, l, e, t, n) && n.equals(r[1], u[1], r[0], u[0], e, t, n)) {
        a = i[l] = true;
        break;
      }
      l++;
    }
    if (!a) {
      return false;
    }
    c++;
  }
  return true;
}
var sy = Jv;
function cy(e, t, n) {
  let r = $v(e);
  let i = r.length;
  if ($v(t).length !== i) {
    return false;
  }
  while (i-- > 0) {
    if (!hy(e, t, n, r[i])) {
      return false;
    }
  }
  return true;
}
function ly(e, t, n) {
  let r = Kv(e);
  let i = r.length;
  if (Kv(t).length !== i) {
    return false;
  }
  let a;
  let o;
  let s;
  while (i-- > 0) {
    a = r[i];
    if (!hy(e, t, n, a) || (o = Qv(e, a), s = Qv(t, a), (o || s) && (!o || !s || o.configurable !== s.configurable || o.enumerable !== s.enumerable || o.writable !== s.writable))) {
      return false;
    }
  }
  return true;
}
function uy(e, t) {
  return Jv(e.valueOf(), t.valueOf());
}
function dy(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function fy(e, t, n) {
  let r = e.size;
  if (r !== t.size) {
    return false;
  }
  if (!r) {
    return true;
  }
  let i = Array(r);
  let a = e.values();
  let o;
  let s;
  while ((o = a.next()) && !o.done) {
    let r = t.values();
    let a = false;
    let c = 0;
    while ((s = r.next()) && !s.done) {
      if (!i[c] && n.equals(o.value, s.value, o.value, s.value, e, t, n)) {
        a = i[c] = true;
        break;
      }
      c++;
    }
    if (!a) {
      return false;
    }
  }
  return true;
}
function py(e, t) {
  let n = e.byteLength;
  if (t.byteLength !== n || e.byteOffset !== t.byteOffset) {
    return false;
  }
  while (n-- > 0) {
    if (e[n] !== t[n]) {
      return false;
    }
  }
  return true;
}
function my(e, t) {
  return e.hostname === t.hostname && e.pathname === t.pathname && e.protocol === t.protocol && e.port === t.port && e.hash === t.hash && e.username === t.username && e.password === t.password;
}
function hy(e, t, n, r) {
  if ((r === Zv || r === Xv || r === Yv) && (e.$$typeof || t.$$typeof)) {
    return true;
  } else {
    return qv(t, r) && n.equals(e[r], t[r], r, r, e, t, n);
  }
}
var gy = `[object ArrayBuffer]`;
var _y = `[object Arguments]`;
var vy = `[object Boolean]`;
var yy = `[object DataView]`;
var by = `[object Date]`;
var xy = `[object Error]`;
var Sy = `[object Map]`;
var Cy = `[object Number]`;
var wy = `[object Object]`;
var Ty = `[object RegExp]`;
var Ey = `[object Set]`;
var Dy = `[object String]`;
var Oy = {
  "[object Int8Array]": true,
  "[object Uint8Array]": true,
  "[object Uint8ClampedArray]": true,
  "[object Int16Array]": true,
  "[object Uint16Array]": true,
  "[object Int32Array]": true,
  "[object Uint32Array]": true,
  "[object Float16Array]": true,
  "[object Float32Array]": true,
  "[object Float64Array]": true,
  "[object BigInt64Array]": true,
  "[object BigUint64Array]": true
};
var ky = `[object URL]`;
var Ay = Object.prototype.toString;
function jy({
  areArrayBuffersEqual: e,
  areArraysEqual: t,
  areDataViewsEqual: n,
  areDatesEqual: r,
  areErrorsEqual: i,
  areFunctionsEqual: a,
  areMapsEqual: o,
  areNumbersEqual: s,
  areObjectsEqual: c,
  arePrimitiveWrappersEqual: l,
  areRegExpsEqual: u,
  areSetsEqual: d,
  areTypedArraysEqual: f,
  areUrlsEqual: p,
  unknownTagComparators: m
}) {
  return function (h, g, _) {
    if (h === g) {
      return true;
    }
    if (h == null || g == null) {
      return false;
    }
    let v = typeof h;
    if (v !== typeof g) {
      return false;
    }
    if (v !== `object`) {
      if (v === `number`) {
        return s(h, g, _);
      } else {
        return v === `function` && a(h, g, _);
      }
    }
    let y = h.constructor;
    if (y !== g.constructor) {
      return false;
    }
    if (y === Object) {
      return c(h, g, _);
    }
    if (Array.isArray(h)) {
      return t(h, g, _);
    }
    if (y === Date) {
      return r(h, g, _);
    }
    if (y === RegExp) {
      return u(h, g, _);
    }
    if (y === Map) {
      return o(h, g, _);
    }
    if (y === Set) {
      return d(h, g, _);
    }
    let b = Ay.call(h);
    if (b === by) {
      return r(h, g, _);
    }
    if (b === Ty) {
      return u(h, g, _);
    }
    if (b === Sy) {
      return o(h, g, _);
    }
    if (b === Ey) {
      return d(h, g, _);
    }
    if (b === wy) {
      return typeof h.then != `function` && typeof g.then != `function` && c(h, g, _);
    }
    if (b === ky) {
      return p(h, g, _);
    }
    if (b === xy) {
      return i(h, g, _);
    }
    if (b === _y) {
      return c(h, g, _);
    }
    if (Oy[b]) {
      return f(h, g, _);
    }
    if (b === gy) {
      return e(h, g, _);
    }
    if (b === yy) {
      return n(h, g, _);
    }
    if (b === vy || b === Cy || b === Dy) {
      return l(h, g, _);
    }
    if (m) {
      let e = m[b];
      if (!e) {
        let t = Gv(h);
        if (t) {
          e = m[t];
        }
      }
      if (e) {
        return e(h, g, _);
      }
    }
    return false;
  };
}
function My({
  circular: e,
  createCustomConfig: t,
  strict: n
}) {
  let r = {
    areArrayBuffersEqual: ey,
    areArraysEqual: n ? ly : ty,
    areDataViewsEqual: ny,
    areDatesEqual: ry,
    areErrorsEqual: iy,
    areFunctionsEqual: ay,
    areMapsEqual: n ? Uv(oy, ly) : oy,
    areNumbersEqual: sy,
    areObjectsEqual: n ? ly : cy,
    arePrimitiveWrappersEqual: uy,
    areRegExpsEqual: dy,
    areSetsEqual: n ? Uv(fy, ly) : fy,
    areTypedArraysEqual: n ? Uv(py, ly) : py,
    areUrlsEqual: my,
    unknownTagComparators: undefined
  };
  if (t) {
    r = Object.assign({}, r, t(r));
  }
  if (e) {
    let e = Wv(r.areArraysEqual);
    let t = Wv(r.areMapsEqual);
    let n = Wv(r.areObjectsEqual);
    let i = Wv(r.areSetsEqual);
    r = Object.assign({}, r, {
      areArraysEqual: e,
      areMapsEqual: t,
      areObjectsEqual: n,
      areSetsEqual: i
    });
  }
  return r;
}
function Ny(e) {
  return function (t, n, r, i, a, o, s) {
    return e(t, n, s);
  };
}
function Py({
  circular: e,
  comparator: t,
  createState: n,
  equals: r,
  strict: i
}) {
  if (n) {
    return function (a, o) {
      let {
        cache: s = e ? new WeakMap() : undefined,
        meta: c
      } = n();
      return t(a, o, {
        cache: s,
        equals: r,
        meta: c,
        strict: i
      });
    };
  }
  if (e) {
    return function (e, n) {
      return t(e, n, {
        cache: new WeakMap(),
        equals: r,
        meta: undefined,
        strict: i
      });
    };
  }
  let a = {
    cache: undefined,
    equals: r,
    meta: undefined,
    strict: i
  };
  return function (e, n) {
    return t(e, n, a);
  };
}
var Fy = Iy();
Iy({
  strict: true
});
Iy({
  circular: true
});
Iy({
  circular: true,
  strict: true
});
Iy({
  createInternalComparator: () => Jv
});
Iy({
  strict: true,
  createInternalComparator: () => Jv
});
Iy({
  circular: true,
  createInternalComparator: () => Jv
});
Iy({
  circular: true,
  createInternalComparator: () => Jv,
  strict: true
});
function Iy(e = {}) {
  let {
    circular: t = false,
    createInternalComparator: n,
    createState: r,
    strict: i = false
  } = e;
  let a = jy(My(e));
  return Py({
    circular: t,
    comparator: a,
    createState: r,
    equals: n ? n(a) : Ny(a),
    strict: i
  });
}
function Ly(e) {
  if (typeof requestAnimationFrame < `u`) {
    requestAnimationFrame(e);
  }
}
function Ry(e, t = 0) {
  var n = -1;
  requestAnimationFrame(function r(i) {
    if (n < 0) {
      n = i;
    }
    if (i - n > t) {
      e(i);
      n = -1;
    } else {
      Ly(r);
    }
  });
}
function zy(e) {
  "@babel/helpers - typeof";

  zy = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return zy(e);
}
function By(e) {
  return Gy(e) || Wy(e) || Hy(e) || Vy();
}
function Vy() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Hy(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Uy(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Uy(e, t);
    }
  }
}
function Uy(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Wy(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function Gy(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function Ky() {
  var e = {};
  function t() {
    return null;
  }
  var n = false;
  var r = function r(i) {
    if (!n) {
      if (Array.isArray(i)) {
        if (!i.length) {
          return;
        }
        var a = By(i);
        var o = a[0];
        var s = a.slice(1);
        if (typeof o == `number`) {
          Ry(r.bind(null, s), o);
          return;
        }
        r(o);
        Ry(r.bind(null, s));
      } else {
        if (zy(i) === `object`) {
          e = i;
          t(e);
        }
        if (typeof i == `function`) {
          i();
        }
      }
    }
  };
  return {
    stop: function () {
      n = true;
    },
    start: function (e) {
      n = false;
      r(e);
    },
    subscribe: function (e) {
      t = e;
      return function () {
        t = function () {
          return null;
        };
      };
    }
  };
}
function qy(e) {
  "@babel/helpers - typeof";

  qy = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return qy(e);
}
function Jy(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Yy(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Jy(Object(n), true).forEach(function (t) {
        Xy(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Jy(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Xy(e, t, n) {
  t = Zy(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Zy(e) {
  var t = Qy(e, `string`);
  if (qy(t) === `symbol`) {
    return t;
  } else {
    return String(t);
  }
}
function Qy(e, t) {
  if (qy(e) !== `object` || e === null) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (qy(r) !== `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function $y(e, t) {
  return [Object.keys(e), Object.keys(t)].reduce(function (e, t) {
    return e.filter(function (e) {
      return t.includes(e);
    });
  });
}
function eb(e) {
  return e;
}
function tb(e) {
  return e.replace(/([A-Z])/g, function (e) {
    return `-${e.toLowerCase()}`;
  });
}
function nb(e, t) {
  return Object.keys(t).reduce(function (n, r) {
    return Yy(Yy({}, n), {}, Xy({}, r, e(r, t[r])));
  }, {});
}
function rb(e, t, n) {
  return e.map(function (e) {
    return `${tb(e)} ${t}ms ${n}`;
  }).join(`,`);
}
function ib(e, t) {
  return sb(e) || ob(e, t) || ub(e, t) || ab();
}
function ab() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ob(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function sb(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function cb(e) {
  return fb(e) || db(e) || ub(e) || lb();
}
function lb() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ub(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return pb(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return pb(e, t);
    }
  }
}
function db(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function fb(e) {
  if (Array.isArray(e)) {
    return pb(e);
  }
}
function pb(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
var mb = 0.0001;
function hb(e, t) {
  return [0, e * 3, t * 3 - e * 6, e * 3 - t * 3 + 1];
}
function gb(e, t) {
  return e.map(function (e, n) {
    return e * t ** +n;
  }).reduce(function (e, t) {
    return e + t;
  });
}
function _b(e, t) {
  return function (n) {
    return gb(hb(e, t), n);
  };
}
function vb(e, t) {
  return function (n) {
    var r = hb(e, t);
    return gb([].concat(cb(r.map(function (e, t) {
      return e * t;
    }).slice(1)), [0]), n);
  };
}
function yb() {
  var e = [...arguments];
  var t = e[0];
  var n = e[1];
  var r = e[2];
  var i = e[3];
  if (e.length === 1) {
    switch (e[0]) {
      case `linear`:
        t = 0;
        n = 0;
        r = 1;
        i = 1;
        break;
      case `ease`:
        t = 0.25;
        n = 0.1;
        r = 0.25;
        i = 1;
        break;
      case `ease-in`:
        t = 0.42;
        n = 0;
        r = 1;
        i = 1;
        break;
      case `ease-out`:
        t = 0.42;
        n = 0;
        r = 0.58;
        i = 1;
        break;
      case `ease-in-out`:
        t = 0;
        n = 0;
        r = 0.58;
        i = 1;
        break;
      default:
        var a = e[0].split(`(`);
        if (a[0] === `cubic-bezier` && a[1].split(`)`)[0].split(`,`).length === 4) {
          var o = ib(a[1].split(`)`)[0].split(`,`).map(function (e) {
            return parseFloat(e);
          }), 4);
          t = o[0];
          n = o[1];
          r = o[2];
          i = o[3];
        }
    }
  }
  [t, r, n, i].every(function (e) {
    return typeof e == `number` && e >= 0 && e <= 1;
  });
  var s = _b(t, r);
  var c = _b(n, i);
  var l = vb(t, r);
  function u(e) {
    if (e > 1) {
      return 1;
    } else if (e < 0) {
      return 0;
    } else {
      return e;
    }
  }
  function d(e) {
    var t = e > 1 ? 1 : e;
    var n = t;
    for (var r = 0; r < 8; ++r) {
      var i = s(n) - t;
      var a = l(n);
      if (Math.abs(i - t) < mb || a < mb) {
        return c(n);
      }
      n = u(n - i / a);
    }
    return c(n);
  }
  d.isStepper = false;
  return d;
}
function bb(e = {}) {
  var t = e.stiff;
  var n = t === undefined ? 100 : t;
  var r = e.damping;
  var i = r === undefined ? 8 : r;
  var a = e.dt;
  var o = a === undefined ? 17 : a;
  function s(e, t, r) {
    var a = r + (-(e - t) * n - r * i) * o / 1000;
    var s = r * o / 1000 + e;
    if (Math.abs(s - t) < mb && Math.abs(a) < mb) {
      return [t, 0];
    } else {
      return [s, a];
    }
  }
  s.isStepper = true;
  s.dt = o;
  return s;
}
function xb() {
  var e = [...arguments][0];
  if (typeof e == `string`) {
    switch (e) {
      case `ease`:
      case `ease-in-out`:
      case `ease-out`:
      case `ease-in`:
      case `linear`:
        return yb(e);
      case `spring`:
        return bb();
      default:
        if (e.split(`(`)[0] === `cubic-bezier`) {
          return yb(e);
        }
    }
  }
  if (typeof e == `function`) {
    return e;
  } else {
    return null;
  }
}
function Sb(e) {
  "@babel/helpers - typeof";

  Sb = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Sb(e);
}
function Cb(e) {
  return Eb(e) || Tb(e) || Pb(e) || wb();
}
function wb() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Tb(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function Eb(e) {
  if (Array.isArray(e)) {
    return Fb(e);
  }
}
function Db(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Ob(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Db(Object(n), true).forEach(function (t) {
        kb(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Db(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function kb(e, t, n) {
  t = Ab(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Ab(e) {
  var t = jb(e, `string`);
  if (Sb(t) === `symbol`) {
    return t;
  } else {
    return String(t);
  }
}
function jb(e, t) {
  if (Sb(e) !== `object` || e === null) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Sb(r) !== `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Mb(e, t) {
  return Lb(e) || Ib(e, t) || Pb(e, t) || Nb();
}
function Nb() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pb(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Fb(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Fb(e, t);
    }
  }
}
function Fb(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Ib(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Lb(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function Rb(e, t, n) {
  return e + (t - e) * n;
}
function zb(e) {
  return e.from !== e.to;
}
var Bb = function e(t, n, r) {
  var i = nb(function (e, n) {
    if (zb(n)) {
      var r = Mb(t(n.from, n.to, n.velocity), 2);
      var i = r[0];
      var a = r[1];
      return Ob(Ob({}, n), {}, {
        from: i,
        velocity: a
      });
    }
    return n;
  }, n);
  if (r < 1) {
    return nb(function (e, t) {
      if (zb(t)) {
        return Ob(Ob({}, t), {}, {
          velocity: Rb(t.velocity, i[e].velocity, r),
          from: Rb(t.from, i[e].from, r)
        });
      } else {
        return t;
      }
    }, n);
  } else {
    return e(t, i, r - 1);
  }
};
function Vb(e, t, n, r, i) {
  var a = $y(e, t);
  var o = a.reduce(function (n, r) {
    return Ob(Ob({}, n), {}, kb({}, r, [e[r], t[r]]));
  }, {});
  var s = a.reduce(function (n, r) {
    return Ob(Ob({}, n), {}, kb({}, r, {
      from: e[r],
      velocity: 0,
      to: t[r]
    }));
  }, {});
  var c = -1;
  var l;
  var u;
  function d() {
    return null;
  }
  function f() {
    return nb(function (e, t) {
      return t.from;
    }, s);
  }
  function p() {
    return !Object.values(s).filter(zb).length;
  }
  d = n.isStepper ? function (r) {
    l ||= r;
    var a = (r - l) / n.dt;
    s = Bb(n, s, a);
    i(Ob(Ob(Ob({}, e), t), f(s)));
    l = r;
    if (!p()) {
      c = requestAnimationFrame(d);
    }
  } : function (a) {
    u ||= a;
    var s = (a - u) / r;
    var l = nb(function (e, t) {
      return Rb.apply(undefined, Cb(t).concat([n(s)]));
    }, o);
    i(Ob(Ob(Ob({}, e), t), l));
    if (s < 1) {
      c = requestAnimationFrame(d);
    } else {
      var f = nb(function (e, t) {
        return Rb.apply(undefined, Cb(t).concat([n(1)]));
      }, o);
      i(Ob(Ob(Ob({}, e), t), f));
    }
  };
  return function () {
    requestAnimationFrame(d);
    return function () {
      cancelAnimationFrame(c);
    };
  };
}
var J = o(zv());
function Hb(e) {
  "@babel/helpers - typeof";

  Hb = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Hb(e);
}
var Ub = [`children`, `begin`, `duration`, `attributeName`, `easing`, `isActive`, `steps`, `from`, `to`, `canBegin`, `onAnimationEnd`, `shouldReAnimate`, `onAnimationReStart`];
function Wb(e, t) {
  if (e == null) {
    return {};
  }
  var n = Gb(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Gb(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r = Object.keys(e), i, a = 0; a < r.length; a++) {
    i = r[a];
    if (!(t.indexOf(i) >= 0)) {
      n[i] = e[i];
    }
  }
  return n;
}
function Kb(e) {
  return Xb(e) || Yb(e) || Jb(e) || qb();
}
function qb() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Jb(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return Zb(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return Zb(e, t);
    }
  }
}
function Yb(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function Xb(e) {
  if (Array.isArray(e)) {
    return Zb(e);
  }
}
function Zb(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function Qb(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function $b(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Qb(Object(n), true).forEach(function (t) {
        ex(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Qb(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function ex(e, t, n) {
  t = ix(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function tx(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function nx(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, ix(r.key), r);
  }
}
function rx(e, t, n) {
  if (t) {
    nx(e.prototype, t);
  }
  if (n) {
    nx(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function ix(e) {
  var t = ax(e, `string`);
  if (Hb(t) === `symbol`) {
    return t;
  } else {
    return String(t);
  }
}
function ax(e, t) {
  if (Hb(e) !== `object` || e === null) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Hb(r) !== `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ox(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    sx(e, t);
  }
}
function sx(e, t) {
  sx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return sx(e, t);
}
function cx(e) {
  var t = dx();
  return function () {
    var n = fx(e);
    var r;
    if (t) {
      var i = fx(this).constructor;
      r = Reflect.construct(n, arguments, i);
    } else {
      r = n.apply(this, arguments);
    }
    return lx(this, r);
  };
}
function lx(e, t) {
  if (t && (Hb(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return ux(e);
}
function ux(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function dx() {
  if (typeof Reflect > `u` || !Reflect.construct || Reflect.construct.sham) {
    return false;
  }
  if (typeof Proxy == `function`) {
    return true;
  }
  try {
    Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    return true;
  } catch {
    return false;
  }
}
function fx(e) {
  fx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return fx(e);
}
var px = function (e) {
  ox(n, e);
  var t = cx(n);
  function n(e, r) {
    var i;
    tx(this, n);
    i = t.call(this, e, r);
    var a = i.props;
    var o = a.isActive;
    var s = a.attributeName;
    var c = a.from;
    var l = a.to;
    var u = a.steps;
    var d = a.children;
    var f = a.duration;
    i.handleStyleChange = i.handleStyleChange.bind(ux(i));
    i.changeStyle = i.changeStyle.bind(ux(i));
    if (!o || f <= 0) {
      i.state = {
        style: {}
      };
      if (typeof d == `function`) {
        i.state = {
          style: l
        };
      }
      return lx(i);
    }
    if (u && u.length) {
      i.state = {
        style: u[0].style
      };
    } else if (c) {
      if (typeof d == `function`) {
        i.state = {
          style: c
        };
        return lx(i);
      }
      i.state = {
        style: s ? ex({}, s, c) : c
      };
    } else {
      i.state = {
        style: {}
      };
    }
    return i;
  }
  rx(n, [{
    key: `componentDidMount`,
    value: function () {
      var e = this.props;
      var t = e.isActive;
      var n = e.canBegin;
      this.mounted = true;
      if (t && n) {
        this.runAnimation(this.props);
      }
    }
  }, {
    key: `componentDidUpdate`,
    value: function (e) {
      var t = this.props;
      var n = t.isActive;
      var r = t.canBegin;
      var i = t.attributeName;
      var a = t.shouldReAnimate;
      var o = t.to;
      var s = t.from;
      var c = this.state.style;
      if (r) {
        if (!n) {
          var l = {
            style: i ? ex({}, i, o) : o
          };
          if (this.state && c && (i && c[i] !== o || !i && c !== o)) {
            this.setState(l);
          }
        } else if (!Fy(e.to, o) || !e.canBegin || !e.isActive) {
          var u = !e.canBegin || !e.isActive;
          if (this.manager) {
            this.manager.stop();
          }
          if (this.stopJSAnimation) {
            this.stopJSAnimation();
          }
          var d = u || a ? s : e.to;
          if (this.state && c) {
            var f = {
              style: i ? ex({}, i, d) : d
            };
            if (i && c[i] !== d || !i && c !== d) {
              this.setState(f);
            }
          }
          this.runAnimation($b($b({}, this.props), {}, {
            from: d,
            begin: 0
          }));
        }
      }
    }
  }, {
    key: `componentWillUnmount`,
    value: function () {
      this.mounted = false;
      var e = this.props.onAnimationEnd;
      if (this.unSubscribe) {
        this.unSubscribe();
      }
      this.manager &&= (this.manager.stop(), null);
      if (this.stopJSAnimation) {
        this.stopJSAnimation();
      }
      if (e) {
        e();
      }
    }
  }, {
    key: `handleStyleChange`,
    value: function (e) {
      this.changeStyle(e);
    }
  }, {
    key: `changeStyle`,
    value: function (e) {
      if (this.mounted) {
        this.setState({
          style: e
        });
      }
    }
  }, {
    key: `runJSAnimation`,
    value: function (e) {
      var t = this;
      var n = e.from;
      var r = e.to;
      var i = e.duration;
      var a = e.easing;
      var o = e.begin;
      var s = e.onAnimationEnd;
      var c = e.onAnimationStart;
      var l = Vb(n, r, xb(a), i, this.changeStyle);
      this.manager.start([c, o, function () {
        t.stopJSAnimation = l();
      }, i, s]);
    }
  }, {
    key: `runStepAnimation`,
    value: function (e) {
      var t = this;
      var n = e.steps;
      var r = e.begin;
      var i = e.onAnimationStart;
      var a = n[0];
      var o = a.style;
      var s = a.duration;
      var c = s === undefined ? 0 : s;
      return this.manager.start([i].concat(Kb(n.reduce(function (e, r, i) {
        if (i === 0) {
          return e;
        }
        var a = r.duration;
        var o = r.easing;
        var s = o === undefined ? `ease` : o;
        var c = r.style;
        var l = r.properties;
        var u = r.onAnimationEnd;
        var d = i > 0 ? n[i - 1] : r;
        var f = l || Object.keys(c);
        if (typeof s == `function` || s === `spring`) {
          return [].concat(Kb(e), [t.runJSAnimation.bind(t, {
            from: d.style,
            to: c,
            duration: a,
            easing: s
          }), a]);
        }
        var p = rb(f, a, s);
        var m = $b($b($b({}, d.style), c), {}, {
          transition: p
        });
        return [].concat(Kb(e), [m, a, u]).filter(eb);
      }, [o, Math.max(c, r)])), [e.onAnimationEnd]));
    }
  }, {
    key: `runAnimation`,
    value: function (e) {
      this.manager ||= Ky();
      var t = e.begin;
      var n = e.duration;
      var r = e.attributeName;
      var i = e.to;
      var a = e.easing;
      var o = e.onAnimationStart;
      var s = e.onAnimationEnd;
      var c = e.steps;
      var l = e.children;
      var u = this.manager;
      this.unSubscribe = u.subscribe(this.handleStyleChange);
      if (typeof a == `function` || typeof l == `function` || a === `spring`) {
        this.runJSAnimation(e);
      } else if (c.length > 1) {
        this.runStepAnimation(e);
      } else {
        var d = r ? ex({}, r, i) : i;
        var f = rb(Object.keys(d), n, a);
        u.start([o, t, $b($b({}, d), {}, {
          transition: f
        }), n, s]);
      }
    }
  }, {
    key: `render`,
    value: function () {
      var e = this.props;
      var t = e.children;
      e.begin;
      var n = e.duration;
      e.attributeName;
      e.easing;
      var r = e.isActive;
      e.steps;
      e.from;
      e.to;
      e.canBegin;
      e.onAnimationEnd;
      e.shouldReAnimate;
      e.onAnimationReStart;
      var i = Wb(e, Ub);
      var a = L.Children.count(t);
      var o = this.state.style;
      if (typeof t == `function`) {
        return t(o);
      }
      if (!r || a === 0 || n <= 0) {
        return t;
      }
      function s(e) {
        var t = e.props;
        var n = t.style;
        var r = n === undefined ? {} : n;
        var a = t.className;
        return (0, L.cloneElement)(e, $b($b({}, i), {}, {
          style: $b($b({}, r), o),
          className: a
        }));
      }
      if (a === 1) {
        return s(L.Children.only(t));
      } else {
        return L.createElement(`div`, null, L.Children.map(t, function (e) {
          return s(e);
        }));
      }
    }
  }]);
  return n;
}(L.PureComponent);
px.displayName = `Animate`;
px.defaultProps = {
  begin: 0,
  duration: 1000,
  from: ``,
  to: ``,
  attributeName: ``,
  easing: `ease`,
  isActive: true,
  canBegin: true,
  steps: [],
  onAnimationEnd: function () {},
  onAnimationStart: function () {}
};
px.propTypes = {
  from: J.default.oneOfType([J.default.object, J.default.string]),
  to: J.default.oneOfType([J.default.object, J.default.string]),
  attributeName: J.default.string,
  duration: J.default.number,
  begin: J.default.number,
  easing: J.default.oneOfType([J.default.string, J.default.func]),
  steps: J.default.arrayOf(J.default.shape({
    duration: J.default.number.isRequired,
    style: J.default.object.isRequired,
    easing: J.default.oneOfType([J.default.oneOf([`ease`, `ease-in`, `ease-out`, `ease-in-out`, `linear`]), J.default.func]),
    properties: J.default.arrayOf(`string`),
    onAnimationEnd: J.default.func
  })),
  children: J.default.oneOfType([J.default.node, J.default.func]),
  isActive: J.default.bool,
  canBegin: J.default.bool,
  onAnimationEnd: J.default.func,
  shouldReAnimate: J.default.bool,
  onAnimationStart: J.default.func,
  onAnimationReStart: J.default.func
};
var mx = px;
function hx(e) {
  "@babel/helpers - typeof";

  hx = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return hx(e);
}
function gx() {
  gx = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return gx.apply(this, arguments);
}
function _x(e, t) {
  return Sx(e) || xx(e, t) || yx(e, t) || vx();
}
function vx() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yx(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return bx(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return bx(e, t);
    }
  }
}
function bx(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function xx(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function Sx(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function Cx(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function wx(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Cx(Object(n), true).forEach(function (t) {
        Tx(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Cx(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Tx(e, t, n) {
  t = Ex(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Ex(e) {
  var t = Dx(e, `string`);
  if (hx(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Dx(e, t) {
  if (hx(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (hx(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ox(e, t, n, r, i) {
  var a = Math.min(Math.abs(n) / 2, Math.abs(r) / 2);
  var o = r >= 0 ? 1 : -1;
  var s = n >= 0 ? 1 : -1;
  var c = +(r >= 0 && n >= 0 || r < 0 && n < 0);
  var l;
  if (a > 0 && i instanceof Array) {
    var u = [0, 0, 0, 0];
    for (var d = 0, f = 4; d < f; d++) {
      u[d] = i[d] > a ? a : i[d];
    }
    l = `M${e},${t + o * u[0]}`;
    if (u[0] > 0) {
      l += `A ${u[0]},${u[0]},0,0,${c},${e + s * u[0]},${t}`;
    }
    l += `L ${e + n - s * u[1]},${t}`;
    if (u[1] > 0) {
      l += `A ${u[1]},${u[1]},0,0,${c},
        ${e + n},${t + o * u[1]}`;
    }
    l += `L ${e + n},${t + r - o * u[2]}`;
    if (u[2] > 0) {
      l += `A ${u[2]},${u[2]},0,0,${c},
        ${e + n - s * u[2]},${t + r}`;
    }
    l += `L ${e + s * u[3]},${t + r}`;
    if (u[3] > 0) {
      l += `A ${u[3]},${u[3]},0,0,${c},
        ${e},${t + r - o * u[3]}`;
    }
    l += `Z`;
  } else if (a > 0 && i === +i && i > 0) {
    var p = Math.min(a, i);
    l = `M ${e},${t + o * p}
            A ${p},${p},0,0,${c},${e + s * p},${t}
            L ${e + n - s * p},${t}
            A ${p},${p},0,0,${c},${e + n},${t + o * p}
            L ${e + n},${t + r - o * p}
            A ${p},${p},0,0,${c},${e + n - s * p},${t + r}
            L ${e + s * p},${t + r}
            A ${p},${p},0,0,${c},${e},${t + r - o * p} Z`;
  } else {
    l = `M ${e},${t} h ${n} v ${r} h ${-n} Z`;
  }
  return l;
}
function kx(e, t) {
  if (!e || !t) {
    return false;
  }
  var n = e.x;
  var r = e.y;
  var i = t.x;
  var a = t.y;
  var o = t.width;
  var s = t.height;
  if (Math.abs(o) > 0 && Math.abs(s) > 0) {
    var c = Math.min(i, i + o);
    var l = Math.max(i, i + o);
    var u = Math.min(a, a + s);
    var d = Math.max(a, a + s);
    return n >= c && n <= l && r >= u && r <= d;
  }
  return false;
}
var Ax = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  radius: 0,
  isAnimationActive: false,
  isUpdateAnimationActive: false,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: `ease`
};
function jx(e) {
  var t = wx(wx({}, Ax), e);
  var n = (0, L.useRef)();
  var r = _x((0, L.useState)(-1), 2);
  var i = r[0];
  var a = r[1];
  (0, L.useEffect)(function () {
    if (n.current && n.current.getTotalLength) {
      try {
        var e = n.current.getTotalLength();
        if (e) {
          a(e);
        }
      } catch {}
    }
  }, []);
  var o = t.x;
  var c = t.y;
  var l = t.width;
  var u = t.height;
  var d = t.radius;
  var f = t.className;
  var p = t.animationEasing;
  var m = t.animationDuration;
  var h = t.animationBegin;
  var g = t.isAnimationActive;
  var _ = t.isUpdateAnimationActive;
  if (o !== +o || c !== +c || l !== +l || u !== +u || l === 0 || u === 0) {
    return null;
  }
  var v = s(`recharts-rectangle`, f);
  if (_) {
    return L.createElement(mx, {
      canBegin: i > 0,
      from: {
        width: l,
        height: u,
        x: o,
        y: c
      },
      to: {
        width: l,
        height: u,
        x: o,
        y: c
      },
      duration: m,
      animationEasing: p,
      isActive: _
    }, function (e) {
      var r = e.width;
      var a = e.height;
      var o = e.x;
      var s = e.y;
      return L.createElement(mx, {
        canBegin: i > 0,
        from: `0px ${i === -1 ? 1 : i}px`,
        to: `${i}px 0px`,
        attributeName: `strokeDasharray`,
        begin: h,
        duration: m,
        isActive: g,
        easing: p
      }, L.createElement(`path`, gx({}, z(t, true), {
        className: v,
        d: Ox(o, s, r, a, d),
        ref: n
      })));
    });
  } else {
    return L.createElement(`path`, gx({}, z(t, true), {
      className: v,
      d: Ox(o, c, l, u, d)
    }));
  }
}
function Mx() {
  Mx = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Mx.apply(this, arguments);
}
function Nx(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.r;
  var i = e.className;
  var a = s(`recharts-dot`, i);
  if (t === +t && n === +n && r === +r) {
    return L.createElement(`circle`, Mx({}, z(e, false), bt(e), {
      className: a,
      cx: t,
      cy: n,
      r
    }));
  } else {
    return null;
  }
}
function Px(e) {
  "@babel/helpers - typeof";

  Px = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Px(e);
}
var Fx = [`x`, `y`, `top`, `left`, `width`, `height`, `className`];
function Ix() {
  Ix = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Ix.apply(this, arguments);
}
function Lx(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Rx(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      Lx(Object(n), true).forEach(function (t) {
        zx(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      Lx(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function zx(e, t, n) {
  t = Bx(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function Bx(e) {
  var t = Vx(e, `string`);
  if (Px(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function Vx(e, t) {
  if (Px(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Px(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Hx(e, t) {
  if (e == null) {
    return {};
  }
  var n = Ux(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function Ux(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function Wx(e, t, n, r, i, a) {
  return `M${e},${i}v${r}M${a},${t}h${n}`;
}
function Gx(e) {
  var t = e.x;
  var n = t === undefined ? 0 : t;
  var r = e.y;
  var i = r === undefined ? 0 : r;
  var a = e.top;
  var o = a === undefined ? 0 : a;
  var c = e.left;
  var l = c === undefined ? 0 : c;
  var u = e.width;
  var d = u === undefined ? 0 : u;
  var f = e.height;
  var p = f === undefined ? 0 : f;
  var m = e.className;
  var h = Hx(e, Fx);
  var g = Rx({
    x: n,
    y: i,
    top: o,
    left: l,
    width: d,
    height: p
  }, h);
  if (!F(n) || !F(i) || !F(d) || !F(p) || !F(o) || !F(l)) {
    return null;
  } else {
    return L.createElement(`path`, Ix({}, z(g, true), {
      className: s(`recharts-cross`, m),
      d: Wx(n, i, d, p, o, l)
    }));
  }
}
var Kx = n((e, t) => {
  t.exports = Ki()(Object.getPrototypeOf, Object);
});
var qx = n((e, t) => {
  var n = M();
  var r = Kx();
  var i = N();
  var a = `[object Object]`;
  var o = Function.prototype;
  var s = Object.prototype;
  var c = o.toString;
  var l = s.hasOwnProperty;
  var u = c.call(Object);
  function d(e) {
    if (!i(e) || n(e) != a) {
      return false;
    }
    var t = r(e);
    if (t === null) {
      return true;
    }
    var o = l.call(t, `constructor`) && t.constructor;
    return typeof o == `function` && o instanceof o && c.call(o) == u;
  }
  t.exports = d;
});
var Jx = n((e, t) => {
  var n = M();
  var r = N();
  var i = `[object Boolean]`;
  function a(e) {
    return e === true || e === false || r(e) && n(e) == i;
  }
  t.exports = a;
});
function Yx(e) {
  "@babel/helpers - typeof";

  Yx = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Yx(e);
}
function Xx() {
  Xx = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return Xx.apply(this, arguments);
}
function Zx(e, t) {
  return nS(e) || tS(e, t) || $x(e, t) || Qx();
}
function Qx() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $x(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return eS(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return eS(e, t);
    }
  }
}
function eS(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function tS(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function nS(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function rS(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function iS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      rS(Object(n), true).forEach(function (t) {
        aS(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      rS(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function aS(e, t, n) {
  t = oS(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function oS(e) {
  var t = sS(e, `string`);
  if (Yx(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function sS(e, t) {
  if (Yx(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Yx(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function cS(e, t, n, r, i) {
  var a = n - r;
  var o = `M ${e},${t}`;
  o += `L ${e + n},${t}`;
  o += `L ${e + n - a / 2},${t + i}`;
  o += `L ${e + n - a / 2 - r},${t + i}`;
  o += `L ${e},${t} Z`;
  return o;
}
var lS = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: false,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: `ease`
};
function uS(e) {
  var t = iS(iS({}, lS), e);
  var n = (0, L.useRef)();
  var r = Zx((0, L.useState)(-1), 2);
  var i = r[0];
  var a = r[1];
  (0, L.useEffect)(function () {
    if (n.current && n.current.getTotalLength) {
      try {
        var e = n.current.getTotalLength();
        if (e) {
          a(e);
        }
      } catch {}
    }
  }, []);
  var o = t.x;
  var c = t.y;
  var l = t.upperWidth;
  var u = t.lowerWidth;
  var d = t.height;
  var f = t.className;
  var p = t.animationEasing;
  var m = t.animationDuration;
  var h = t.animationBegin;
  var g = t.isUpdateAnimationActive;
  if (o !== +o || c !== +c || l !== +l || u !== +u || d !== +d || l === 0 && u === 0 || d === 0) {
    return null;
  }
  var _ = s(`recharts-trapezoid`, f);
  if (g) {
    return L.createElement(mx, {
      canBegin: i > 0,
      from: {
        upperWidth: 0,
        lowerWidth: 0,
        height: d,
        x: o,
        y: c
      },
      to: {
        upperWidth: l,
        lowerWidth: u,
        height: d,
        x: o,
        y: c
      },
      duration: m,
      animationEasing: p,
      isActive: g
    }, function (e) {
      var r = e.upperWidth;
      var a = e.lowerWidth;
      var o = e.height;
      var s = e.x;
      var c = e.y;
      return L.createElement(mx, {
        canBegin: i > 0,
        from: `0px ${i === -1 ? 1 : i}px`,
        to: `${i}px 0px`,
        attributeName: `strokeDasharray`,
        begin: h,
        duration: m,
        easing: p
      }, L.createElement(`path`, Xx({}, z(t, true), {
        className: _,
        d: cS(s, c, r, a, o),
        ref: n
      })));
    });
  } else {
    return L.createElement(`g`, null, L.createElement(`path`, Xx({}, z(t, true), {
      className: _,
      d: cS(o, c, l, u, d)
    })));
  }
}
var dS = o(qx());
var fS = o(Jx());
var pS = [`option`, `shapeType`, `propTransformer`, `activeClassName`, `isActive`];
function mS(e) {
  "@babel/helpers - typeof";

  mS = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return mS(e);
}
function hS(e, t) {
  if (e == null) {
    return {};
  }
  var n = gS(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function gS(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function _S(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function vS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      _S(Object(n), true).forEach(function (t) {
        yS(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      _S(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function yS(e, t, n) {
  t = bS(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function bS(e) {
  var t = xS(e, `string`);
  if (mS(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function xS(e, t) {
  if (mS(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (mS(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function SS(e, t) {
  return vS(vS({}, t), e);
}
function CS(e, t) {
  return e === `symbols`;
}
function wS(e) {
  var t = e.shapeType;
  var n = e.elementProps;
  switch (t) {
    case `rectangle`:
      return L.createElement(jx, n);
    case `trapezoid`:
      return L.createElement(uS, n);
    case `sector`:
      return L.createElement(Sv, n);
    case `symbols`:
      if (CS(t, n)) {
        return L.createElement(Kr, n);
      }
      break;
    default:
      return null;
  }
}
function TS(e) {
  if ((0, L.isValidElement)(e)) {
    return e.props;
  } else {
    return e;
  }
}
function ES(e) {
  var t = e.option;
  var n = e.shapeType;
  var r = e.propTransformer;
  var i = r === undefined ? SS : r;
  var a = e.activeClassName;
  var o = a === undefined ? `recharts-active-shape` : a;
  var s = e.isActive;
  var c = hS(e, pS);
  var l;
  if ((0, L.isValidElement)(t)) {
    l = (0, L.cloneElement)(t, vS(vS({}, c), TS(t)));
  } else if ((0, R.default)(t)) {
    l = t(c);
  } else if ((0, dS.default)(t) && !(0, fS.default)(t)) {
    var u = i(t, c);
    l = L.createElement(wS, {
      shapeType: n,
      elementProps: u
    });
  } else {
    var d = c;
    l = L.createElement(wS, {
      shapeType: n,
      elementProps: d
    });
  }
  if (s) {
    return L.createElement(B, {
      className: o
    }, l);
  } else {
    return l;
  }
}
function DS(e, t) {
  return t != null && `trapezoids` in e.props;
}
function OS(e, t) {
  return t != null && `sectors` in e.props;
}
function kS(e, t) {
  return t != null && `points` in e.props;
}
function AS(e, t) {
  var n;
  var r;
  var i = e.x === (t == null || (n = t.labelViewBox) == null ? undefined : n.x) || e.x === t.x;
  var a = e.y === (t == null || (r = t.labelViewBox) == null ? undefined : r.y) || e.y === t.y;
  return i && a;
}
function jS(e, t) {
  var n = e.endAngle === t.endAngle;
  var r = e.startAngle === t.startAngle;
  return n && r;
}
function MS(e, t) {
  var n = e.x === t.x;
  var r = e.y === t.y;
  var i = e.z === t.z;
  return n && r && i;
}
function NS(e, t) {
  var n;
  if (DS(e, t)) {
    n = AS;
  } else if (OS(e, t)) {
    n = jS;
  } else if (kS(e, t)) {
    n = MS;
  }
  return n;
}
function PS(e, t) {
  var n;
  if (DS(e, t)) {
    n = `trapezoids`;
  } else if (OS(e, t)) {
    n = `sectors`;
  } else if (kS(e, t)) {
    n = `points`;
  }
  return n;
}
function FS(e, t) {
  if (DS(e, t)) {
    var n;
    if ((n = t.tooltipPayload) == null || (n = n[0]) == null || (n = n.payload) == null) {
      return undefined;
    } else {
      return n.payload;
    }
  }
  if (OS(e, t)) {
    var r;
    if ((r = t.tooltipPayload) == null || (r = r[0]) == null || (r = r.payload) == null) {
      return undefined;
    } else {
      return r.payload;
    }
  }
  if (kS(e, t)) {
    return t.payload;
  } else {
    return {};
  }
}
function IS(e) {
  var t = e.activeTooltipItem;
  var n = e.graphicalItem;
  var r = e.itemData;
  var i = PS(n, t);
  var a = FS(n, t);
  var o = r.filter(function (e, r) {
    var o = (0, ug.default)(a, e);
    var s = n.props[i].filter(function (e) {
      return NS(n, t)(e, t);
    });
    var c = r === n.props[i].indexOf(s[s.length - 1]);
    return o && c;
  });
  return r.indexOf(o[o.length - 1]);
}
var LS = n((e, t) => {
  var n = Math.ceil;
  var r = Math.max;
  function i(e, t, i, a) {
    var o = -1;
    for (var s = r(n((t - e) / (i || 1)), 0), c = Array(s); s--;) {
      c[a ? s : ++o] = e;
      e += i;
    }
    return c;
  }
  t.exports = i;
});
var RS = n((e, t) => {
  var n = Fs();
  var r = Infinity;
  var i = 1.7976931348623157e+308;
  function a(e) {
    if (e) {
      e = n(e);
      if (e === r || e === -r) {
        return (e < 0 ? -1 : 1) * i;
      } else if (e === e) {
        return e;
      } else {
        return 0;
      }
    } else if (e === 0) {
      return e;
    } else {
      return 0;
    }
  }
  t.exports = a;
});
var zS = n((e, t) => {
  var n = LS();
  var r = xo();
  var i = RS();
  function a(e) {
    return function (t, a, o) {
      if (o && typeof o != `number` && r(t, a, o)) {
        a = o = undefined;
      }
      t = i(t);
      if (a === undefined) {
        a = t;
        t = 0;
      } else {
        a = i(a);
      }
      o = o === undefined ? t < a ? 1 : -1 : i(o);
      return n(t, a, o, e);
    };
  }
  t.exports = a;
});
var BS = n((e, t) => {
  t.exports = zS()();
});
function VS(e) {
  "@babel/helpers - typeof";

  VS = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return VS(e);
}
function HS(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function US(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      HS(Object(n), true).forEach(function (t) {
        WS(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      HS(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function WS(e, t, n) {
  t = GS(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function GS(e) {
  var t = KS(e, `string`);
  if (VS(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function KS(e, t) {
  if (VS(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (VS(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var qS = [`Webkit`, `Moz`, `O`, `ms`];
function JS(e, t) {
  if (!e) {
    return null;
  }
  var n = e.replace(/(\w)/, function (e) {
    return e.toUpperCase();
  });
  var r = qS.reduce(function (e, r) {
    return US(US({}, e), {}, WS({}, r + n, t));
  }, {});
  r[e] = t;
  return r;
}
var YS = o(BS());
function XS(e) {
  "@babel/helpers - typeof";

  XS = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return XS(e);
}
function ZS() {
  ZS = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return ZS.apply(this, arguments);
}
function QS(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function $S(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      QS(Object(n), true).forEach(function (t) {
        uC(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      QS(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function eC(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function tC(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, dC(r.key), r);
  }
}
function nC(e, t, n) {
  if (t) {
    tC(e.prototype, t);
  }
  if (n) {
    tC(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function rC(e, t, n) {
  t = sC(t);
  return iC(e, oC() ? Reflect.construct(t, n || [], sC(e).constructor) : t.apply(e, n));
}
function iC(e, t) {
  if (t && (XS(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return aC(e);
}
function aC(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function oC() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (oC = function () {
    return !!e;
  })();
}
function sC(e) {
  sC = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return sC(e);
}
function cC(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    lC(e, t);
  }
}
function lC(e, t) {
  lC = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return lC(e, t);
}
function uC(e, t, n) {
  t = dC(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function dC(e) {
  var t = fC(e, `string`);
  if (XS(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function fC(e, t) {
  if (XS(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (XS(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function pC(e) {
  var t = e.data;
  var n = e.startIndex;
  var r = e.endIndex;
  var i = e.x;
  var a = e.width;
  var o = e.travellerWidth;
  if (!t || !t.length) {
    return {};
  }
  var s = t.length;
  var c = Ll().domain((0, YS.default)(0, s)).range([i, i + a - o]);
  var l = c.domain().map(function (e) {
    return c(e);
  });
  return {
    isTextActive: false,
    isSlideMoving: false,
    isTravellerMoving: false,
    isTravellerFocused: false,
    startX: c(n),
    endX: c(r),
    scale: c,
    scaleValues: l
  };
}
function mC(e) {
  return e.changedTouches && !!e.changedTouches.length;
}
var hC = function (e) {
  function t(e) {
    var n;
    eC(this, t);
    n = rC(this, t, [e]);
    uC(n, `handleDrag`, function (e) {
      if (n.leaveTimer) {
        clearTimeout(n.leaveTimer);
        n.leaveTimer = null;
      }
      if (n.state.isTravellerMoving) {
        n.handleTravellerMove(e);
      } else if (n.state.isSlideMoving) {
        n.handleSlideDrag(e);
      }
    });
    uC(n, `handleTouchMove`, function (e) {
      if (e.changedTouches != null && e.changedTouches.length > 0) {
        n.handleDrag(e.changedTouches[0]);
      }
    });
    uC(n, `handleDragEnd`, function () {
      n.setState({
        isTravellerMoving: false,
        isSlideMoving: false
      }, function () {
        var e = n.props;
        var t = e.endIndex;
        var r = e.onDragEnd;
        var i = e.startIndex;
        r?.({
          endIndex: t,
          startIndex: i
        });
      });
      n.detachDragEndListener();
    });
    uC(n, `handleLeaveWrapper`, function () {
      if (n.state.isTravellerMoving || n.state.isSlideMoving) {
        n.leaveTimer = window.setTimeout(n.handleDragEnd, n.props.leaveTimeOut);
      }
    });
    uC(n, `handleEnterSlideOrTraveller`, function () {
      n.setState({
        isTextActive: true
      });
    });
    uC(n, `handleLeaveSlideOrTraveller`, function () {
      n.setState({
        isTextActive: false
      });
    });
    uC(n, `handleSlideDragStart`, function (e) {
      var t = mC(e) ? e.changedTouches[0] : e;
      n.setState({
        isTravellerMoving: false,
        isSlideMoving: true,
        slideMoveStartX: t.pageX
      });
      n.attachDragEndListener();
    });
    n.travellerDragStartHandlers = {
      startX: n.handleTravellerDragStart.bind(n, `startX`),
      endX: n.handleTravellerDragStart.bind(n, `endX`)
    };
    n.state = {};
    return n;
  }
  cC(t, e);
  return nC(t, [{
    key: `componentWillUnmount`,
    value: function () {
      this.leaveTimer &&= (clearTimeout(this.leaveTimer), null);
      this.detachDragEndListener();
    }
  }, {
    key: `getIndex`,
    value: function (e) {
      var n = e.startX;
      var r = e.endX;
      var i = this.state.scaleValues;
      var a = this.props;
      var o = a.gap;
      var s = a.data.length - 1;
      var c = Math.min(n, r);
      var l = Math.max(n, r);
      var u = t.getIndexInRange(i, c);
      var d = t.getIndexInRange(i, l);
      return {
        startIndex: u - u % o,
        endIndex: d === s ? s : d - d % o
      };
    }
  }, {
    key: `getTextOfTick`,
    value: function (e) {
      var t = this.props;
      var n = t.data;
      var r = t.tickFormatter;
      var i = t.dataKey;
      var a = Sg(n[e], i, e);
      if ((0, R.default)(r)) {
        return r(a, e);
      } else {
        return a;
      }
    }
  }, {
    key: `attachDragEndListener`,
    value: function () {
      window.addEventListener(`mouseup`, this.handleDragEnd, true);
      window.addEventListener(`touchend`, this.handleDragEnd, true);
      window.addEventListener(`mousemove`, this.handleDrag, true);
    }
  }, {
    key: `detachDragEndListener`,
    value: function () {
      window.removeEventListener(`mouseup`, this.handleDragEnd, true);
      window.removeEventListener(`touchend`, this.handleDragEnd, true);
      window.removeEventListener(`mousemove`, this.handleDrag, true);
    }
  }, {
    key: `handleSlideDrag`,
    value: function (e) {
      var t = this.state;
      var n = t.slideMoveStartX;
      var r = t.startX;
      var i = t.endX;
      var a = this.props;
      var o = a.x;
      var s = a.width;
      var c = a.travellerWidth;
      var l = a.startIndex;
      var u = a.endIndex;
      var d = a.onChange;
      var f = e.pageX - n;
      if (f > 0) {
        f = Math.min(f, o + s - c - i, o + s - c - r);
      } else if (f < 0) {
        f = Math.max(f, o - r, o - i);
      }
      var p = this.getIndex({
        startX: r + f,
        endX: i + f
      });
      if ((p.startIndex !== l || p.endIndex !== u) && d) {
        d(p);
      }
      this.setState({
        startX: r + f,
        endX: i + f,
        slideMoveStartX: e.pageX
      });
    }
  }, {
    key: `handleTravellerDragStart`,
    value: function (e, t) {
      var n = mC(t) ? t.changedTouches[0] : t;
      this.setState({
        isSlideMoving: false,
        isTravellerMoving: true,
        movingTravellerId: e,
        brushMoveStartX: n.pageX
      });
      this.attachDragEndListener();
    }
  }, {
    key: `handleTravellerMove`,
    value: function (e) {
      var t = this.state;
      var n = t.brushMoveStartX;
      var r = t.movingTravellerId;
      var i = t.endX;
      var a = t.startX;
      var o = this.state[r];
      var s = this.props;
      var c = s.x;
      var l = s.width;
      var u = s.travellerWidth;
      var d = s.onChange;
      var f = s.gap;
      var p = s.data;
      var m = {
        startX: this.state.startX,
        endX: this.state.endX
      };
      var h = e.pageX - n;
      if (h > 0) {
        h = Math.min(h, c + l - u - o);
      } else if (h < 0) {
        h = Math.max(h, c - o);
      }
      m[r] = o + h;
      var g = this.getIndex(m);
      var _ = g.startIndex;
      var v = g.endIndex;
      function y() {
        var e = p.length - 1;
        return r === `startX` && (i > a ? _ % f === 0 : v % f === 0) || i < a && v === e || r === `endX` && (i > a ? v % f === 0 : _ % f === 0) || i > a && v === e;
      }
      this.setState(uC(uC({}, r, o + h), `brushMoveStartX`, e.pageX), function () {
        if (d && y()) {
          d(g);
        }
      });
    }
  }, {
    key: `handleTravellerMoveKeyboard`,
    value: function (e, t) {
      var n = this;
      var r = this.state;
      var i = r.scaleValues;
      var a = r.startX;
      var o = r.endX;
      var s = this.state[t];
      var c = i.indexOf(s);
      if (c !== -1) {
        var l = c + e;
        if (l !== -1 && !(l >= i.length)) {
          var u = i[l];
          if ((t !== `startX` || !(u >= o)) && (t !== `endX` || !(u <= a))) {
            this.setState(uC({}, t, u), function () {
              n.props.onChange(n.getIndex({
                startX: n.state.startX,
                endX: n.state.endX
              }));
            });
          }
        }
      }
    }
  }, {
    key: `renderBackground`,
    value: function () {
      var e = this.props;
      var t = e.x;
      var n = e.y;
      var r = e.width;
      var i = e.height;
      var a = e.fill;
      var o = e.stroke;
      return L.createElement(`rect`, {
        stroke: o,
        fill: a,
        x: t,
        y: n,
        width: r,
        height: i
      });
    }
  }, {
    key: `renderPanorama`,
    value: function () {
      var e = this.props;
      var t = e.x;
      var n = e.y;
      var r = e.width;
      var i = e.height;
      var a = e.data;
      var o = e.children;
      var s = e.padding;
      var c = L.Children.only(o);
      if (c) {
        return L.cloneElement(c, {
          x: t,
          y: n,
          width: r,
          height: i,
          margin: s,
          compact: true,
          data: a
        });
      } else {
        return null;
      }
    }
  }, {
    key: `renderTravellerLayer`,
    value: function (e, n) {
      var r = this;
      var i = this.props;
      var a = i.y;
      var o = i.travellerWidth;
      var s = i.height;
      var c = i.traveller;
      var l = i.ariaLabel;
      var u = i.data;
      var d = i.startIndex;
      var f = i.endIndex;
      var p = Math.max(e, this.props.x);
      var m = $S($S({}, z(this.props, false)), {}, {
        x: p,
        y: a,
        width: o,
        height: s
      });
      var h = l || `Min value: ${u[d]?.name}, Max value: ${u[f]?.name}`;
      return L.createElement(B, {
        tabIndex: 0,
        role: `slider`,
        "aria-label": h,
        "aria-valuenow": e,
        className: `recharts-brush-traveller`,
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.travellerDragStartHandlers[n],
        onTouchStart: this.travellerDragStartHandlers[n],
        onKeyDown: function (e) {
          if ([`ArrowLeft`, `ArrowRight`].includes(e.key)) {
            e.preventDefault();
            e.stopPropagation();
            r.handleTravellerMoveKeyboard(e.key === `ArrowRight` ? 1 : -1, n);
          }
        },
        onFocus: function () {
          r.setState({
            isTravellerFocused: true
          });
        },
        onBlur: function () {
          r.setState({
            isTravellerFocused: false
          });
        },
        style: {
          cursor: `col-resize`
        }
      }, t.renderTraveller(c, m));
    }
  }, {
    key: `renderSlide`,
    value: function (e, t) {
      var n = this.props;
      var r = n.y;
      var i = n.height;
      var a = n.stroke;
      var o = n.travellerWidth;
      var s = Math.min(e, t) + o;
      var c = Math.max(Math.abs(t - e) - o, 0);
      return L.createElement(`rect`, {
        className: `recharts-brush-slide`,
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.handleSlideDragStart,
        onTouchStart: this.handleSlideDragStart,
        style: {
          cursor: `move`
        },
        stroke: `none`,
        fill: a,
        fillOpacity: 0.2,
        x: s,
        y: r,
        width: c,
        height: i
      });
    }
  }, {
    key: `renderText`,
    value: function () {
      var e = this.props;
      var t = e.startIndex;
      var n = e.endIndex;
      var r = e.y;
      var i = e.height;
      var a = e.travellerWidth;
      var o = e.stroke;
      var s = this.state;
      var c = s.startX;
      var l = s.endX;
      var u = 5;
      var d = {
        pointerEvents: `none`,
        fill: o
      };
      return L.createElement(B, {
        className: `recharts-brush-texts`
      }, L.createElement(tl, ZS({
        textAnchor: `end`,
        verticalAnchor: `middle`,
        x: Math.min(c, l) - u,
        y: r + i / 2
      }, d), this.getTextOfTick(t)), L.createElement(tl, ZS({
        textAnchor: `start`,
        verticalAnchor: `middle`,
        x: Math.max(c, l) + a + u,
        y: r + i / 2
      }, d), this.getTextOfTick(n)));
    }
  }, {
    key: `render`,
    value: function () {
      var e = this.props;
      var t = e.data;
      var n = e.className;
      var r = e.children;
      var i = e.x;
      var a = e.y;
      var o = e.width;
      var c = e.height;
      var l = e.alwaysShowText;
      var u = this.state;
      var d = u.startX;
      var f = u.endX;
      var p = u.isTextActive;
      var m = u.isSlideMoving;
      var h = u.isTravellerMoving;
      var g = u.isTravellerFocused;
      if (!t || !t.length || !F(i) || !F(a) || !F(o) || !F(c) || o <= 0 || c <= 0) {
        return null;
      }
      var _ = s(`recharts-brush`, n);
      var v = L.Children.count(r) === 1;
      var y = JS(`userSelect`, `none`);
      return L.createElement(B, {
        className: _,
        onMouseLeave: this.handleLeaveWrapper,
        onTouchMove: this.handleTouchMove,
        style: y
      }, this.renderBackground(), v && this.renderPanorama(), this.renderSlide(d, f), this.renderTravellerLayer(d, `startX`), this.renderTravellerLayer(f, `endX`), (p || m || h || g || l) && this.renderText());
    }
  }], [{
    key: `renderDefaultTraveller`,
    value: function (e) {
      var t = e.x;
      var n = e.y;
      var r = e.width;
      var i = e.height;
      var a = e.stroke;
      var o = Math.floor(n + i / 2) - 1;
      return L.createElement(L.Fragment, null, L.createElement(`rect`, {
        x: t,
        y: n,
        width: r,
        height: i,
        fill: a,
        stroke: `none`
      }), L.createElement(`line`, {
        x1: t + 1,
        y1: o,
        x2: t + r - 1,
        y2: o,
        fill: `none`,
        stroke: `#fff`
      }), L.createElement(`line`, {
        x1: t + 1,
        y1: o + 2,
        x2: t + r - 1,
        y2: o + 2,
        fill: `none`,
        stroke: `#fff`
      }));
    }
  }, {
    key: `renderTraveller`,
    value: function (e, n) {
      if (L.isValidElement(e)) {
        return L.cloneElement(e, n);
      } else if ((0, R.default)(e)) {
        return e(n);
      } else {
        return t.renderDefaultTraveller(n);
      }
    }
  }, {
    key: `getDerivedStateFromProps`,
    value: function (e, t) {
      var n = e.data;
      var r = e.width;
      var i = e.x;
      var a = e.travellerWidth;
      var o = e.updateId;
      var s = e.startIndex;
      var c = e.endIndex;
      if (n !== t.prevData || o !== t.prevUpdateId) {
        return $S({
          prevData: n,
          prevTravellerWidth: a,
          prevUpdateId: o,
          prevX: i,
          prevWidth: r
        }, n && n.length ? pC({
          data: n,
          width: r,
          x: i,
          travellerWidth: a,
          startIndex: s,
          endIndex: c
        }) : {
          scale: null,
          scaleValues: null
        });
      }
      if (t.scale && (r !== t.prevWidth || i !== t.prevX || a !== t.prevTravellerWidth)) {
        t.scale.range([i, i + r - a]);
        var l = t.scale.domain().map(function (e) {
          return t.scale(e);
        });
        return {
          prevData: n,
          prevTravellerWidth: a,
          prevUpdateId: o,
          prevX: i,
          prevWidth: r,
          startX: t.scale(e.startIndex),
          endX: t.scale(e.endIndex),
          scaleValues: l
        };
      }
      return null;
    }
  }, {
    key: `getIndexInRange`,
    value: function (e, t) {
      var n = e.length;
      for (var r = 0, i = n - 1; i - r > 1;) {
        var a = Math.floor((r + i) / 2);
        if (e[a] > t) {
          i = a;
        } else {
          r = a;
        }
      }
      if (t >= e[i]) {
        return i;
      } else {
        return r;
      }
    }
  }]);
}(L.PureComponent);
uC(hC, `displayName`, `Brush`);
uC(hC, `defaultProps`, {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  fill: `#fff`,
  stroke: `#666`,
  padding: {
    top: 1,
    right: 1,
    bottom: 1,
    left: 1
  },
  leaveTimeOut: 1000,
  alwaysShowText: false
});
var gC = n((e, t) => {
  var n = oo();
  function r(e, t) {
    var r;
    n(e, function (e, n, i) {
      r = t(e, n, i);
      return !r;
    });
    return !!r;
  }
  t.exports = r;
});
var _C = n((e, t) => {
  var n = xi();
  var r = ya();
  var i = gC();
  var a = D();
  var o = xo();
  function s(e, t, s) {
    var c = a(e) ? n : i;
    if (s && o(e, t, s)) {
      t = undefined;
    }
    return c(e, r(t, 3));
  }
  t.exports = s;
});
function vC(e, t) {
  var n = e.alwaysShow;
  var r = e.ifOverflow;
  if (n) {
    r = `extendDomain`;
  }
  return r === t;
}
var yC = n((e, t) => {
  var n = go();
  function r(e, t, r) {
    if (t == `__proto__` && n) {
      n(e, t, {
        configurable: true,
        enumerable: true,
        value: r,
        writable: true
      });
    } else {
      e[t] = r;
    }
  }
  t.exports = r;
});
var bC = n((e, t) => {
  var n = yC();
  var r = io();
  var i = ya();
  function a(e, t) {
    var a = {};
    t = i(t, 3);
    r(e, function (e, r, i) {
      n(a, r, t(e, r, i));
    });
    return a;
  }
  t.exports = a;
});
var xC = n((e, t) => {
  function n(e, t) {
    for (var n = -1, r = e == null ? 0 : e.length; ++n < r;) {
      if (!t(e[n], n, e)) {
        return false;
      }
    }
    return true;
  }
  t.exports = n;
});
var SC = n((e, t) => {
  var n = oo();
  function r(e, t) {
    var r = true;
    n(e, function (e, n, i) {
      r = !!t(e, n, i);
      return r;
    });
    return r;
  }
  t.exports = r;
});
var CC = n((e, t) => {
  var n = xC();
  var r = SC();
  var i = ya();
  var a = D();
  var o = xo();
  function s(e, t, s) {
    var c = a(e) ? n : r;
    if (s && o(e, t, s)) {
      t = undefined;
    }
    return c(e, i(t, 3));
  }
  t.exports = s;
});
var wC = [`x`, `y`];
function TC(e) {
  "@babel/helpers - typeof";

  TC = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return TC(e);
}
function EC() {
  EC = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return EC.apply(this, arguments);
}
function DC(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function OC(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      DC(Object(n), true).forEach(function (t) {
        kC(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      DC(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function kC(e, t, n) {
  t = AC(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function AC(e) {
  var t = jC(e, `string`);
  if (TC(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function jC(e, t) {
  if (TC(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (TC(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function MC(e, t) {
  if (e == null) {
    return {};
  }
  var n = NC(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function NC(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function PC(e, t) {
  var n = e.x;
  var r = e.y;
  var i = MC(e, wC);
  var a = `${n}`;
  var o = parseInt(a, 10);
  var s = `${r}`;
  var c = parseInt(s, 10);
  var l = `${t.height || i.height}`;
  var u = parseInt(l, 10);
  var d = `${t.width || i.width}`;
  var f = parseInt(d, 10);
  return OC(OC(OC(OC(OC({}, t), i), o ? {
    x: o
  } : {}), c ? {
    y: c
  } : {}), {}, {
    height: u,
    width: f,
    name: t.name,
    radius: t.radius
  });
}
function FC(e) {
  return L.createElement(ES, EC({
    shapeType: `rectangle`,
    propTransformer: PC,
    activeClassName: `recharts-active-bar`
  }, e));
}
function IC(e, t = 0) {
  return function (n, r) {
    if (typeof e == `number`) {
      return e;
    }
    var i = F(n) || rt(n);
    if (i) {
      return e(n, r);
    } else {
      if (!i) {
        Oh(false);
      }
      return t;
    }
  };
}
var LC = [`value`, `background`];
var RC;
function zC(e) {
  "@babel/helpers - typeof";

  zC = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return zC(e);
}
function BC(e, t) {
  if (e == null) {
    return {};
  }
  var n = VC(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function VC(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function HC() {
  HC = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return HC.apply(this, arguments);
}
function UC(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      UC(Object(n), true).forEach(function (t) {
        ew(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      UC(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function WC(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function GC(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, tw(r.key), r);
  }
}
function KC(e, t, n) {
  if (t) {
    GC(e.prototype, t);
  }
  if (n) {
    GC(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function qC(e, t, n) {
  t = ZC(t);
  return JC(e, XC() ? Reflect.construct(t, n || [], ZC(e).constructor) : t.apply(e, n));
}
function JC(e, t) {
  if (t && (zC(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return YC(e);
}
function YC(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function XC() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (XC = function () {
    return !!e;
  })();
}
function ZC(e) {
  ZC = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return ZC(e);
}
function QC(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    $C(e, t);
  }
}
function $C(e, t) {
  $C = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return $C(e, t);
}
function ew(e, t, n) {
  t = tw(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function tw(e) {
  var t = nw(e, `string`);
  if (zC(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function nw(e, t) {
  if (zC(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (zC(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var rw = function (e) {
  function t() {
    var e;
    WC(this, t);
    var n = [...arguments];
    e = qC(this, t, [].concat(n));
    ew(e, `state`, {
      isAnimationFinished: false
    });
    ew(e, `id`, at(`recharts-bar-`));
    ew(e, `handleAnimationEnd`, function () {
      var t = e.props.onAnimationEnd;
      e.setState({
        isAnimationFinished: true
      });
      if (t) {
        t();
      }
    });
    ew(e, `handleAnimationStart`, function () {
      var t = e.props.onAnimationStart;
      e.setState({
        isAnimationFinished: false
      });
      if (t) {
        t();
      }
    });
    return e;
  }
  QC(t, e);
  return KC(t, [{
    key: `renderRectanglesStatically`,
    value: function (e) {
      var t = this;
      var n = this.props;
      var r = n.shape;
      var i = n.dataKey;
      var a = n.activeIndex;
      var o = n.activeBar;
      var s = z(this.props, false);
      return e && e.map(function (e, n) {
        var c = n === a;
        var l = c ? o : r;
        var u = Y(Y(Y({}, s), e), {}, {
          isActive: c,
          option: l,
          index: n,
          dataKey: i,
          onAnimationStart: t.handleAnimationStart,
          onAnimationEnd: t.handleAnimationEnd
        });
        return L.createElement(B, HC({
          className: `recharts-bar-rectangle`
        }, St(t.props, e, n), {
          key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${n}`
        }), L.createElement(FC, u));
      });
    }
  }, {
    key: `renderRectanglesWithAnimation`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.data;
      var r = t.layout;
      var i = t.isAnimationActive;
      var a = t.animationBegin;
      var o = t.animationDuration;
      var s = t.animationEasing;
      var c = t.animationId;
      var l = this.state.prevData;
      return L.createElement(mx, {
        begin: a,
        duration: o,
        isActive: i,
        easing: s,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: `bar-${c}`,
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function (t) {
        var i = t.t;
        var a = n.map(function (e, t) {
          var n = l && l[t];
          if (n) {
            var a = lt(n.x, e.x);
            var o = lt(n.y, e.y);
            var s = lt(n.width, e.width);
            var c = lt(n.height, e.height);
            return Y(Y({}, e), {}, {
              x: a(i),
              y: o(i),
              width: s(i),
              height: c(i)
            });
          }
          if (r === `horizontal`) {
            var u = lt(0, e.height)(i);
            return Y(Y({}, e), {}, {
              y: e.y + e.height - u,
              height: u
            });
          }
          var d = lt(0, e.width)(i);
          return Y(Y({}, e), {}, {
            width: d
          });
        });
        return L.createElement(B, null, e.renderRectanglesStatically(a));
      });
    }
  }, {
    key: `renderRectangles`,
    value: function () {
      var e = this.props;
      var t = e.data;
      var n = e.isAnimationActive;
      var r = this.state.prevData;
      if (n && t && t.length && (!r || !(0, ug.default)(r, t))) {
        return this.renderRectanglesWithAnimation();
      } else {
        return this.renderRectanglesStatically(t);
      }
    }
  }, {
    key: `renderBackground`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.data;
      var r = t.dataKey;
      var i = t.activeIndex;
      var a = z(this.props.background, false);
      return n.map(function (t, n) {
        t.value;
        var o = t.background;
        var s = BC(t, LC);
        if (!o) {
          return null;
        }
        var c = Y(Y(Y(Y(Y({}, s), {}, {
          fill: `#eee`
        }, o), a), St(e.props, t, n)), {}, {
          onAnimationStart: e.handleAnimationStart,
          onAnimationEnd: e.handleAnimationEnd,
          dataKey: r,
          index: n,
          className: `recharts-bar-background-rectangle`
        });
        return L.createElement(FC, HC({
          key: `background-bar-${n}`,
          option: e.props.background,
          isActive: n === i
        }, c));
      });
    }
  }, {
    key: `renderErrorBar`,
    value: function (e, t) {
      if (this.props.isAnimationActive && !this.state.isAnimationFinished) {
        return null;
      }
      var n = this.props;
      var r = n.data;
      var i = n.xAxis;
      var a = n.yAxis;
      var o = n.layout;
      var s = n.children;
      var c = Nt(s, $h);
      if (!c) {
        return null;
      }
      var l = o === `vertical` ? r[0].height / 2 : r[0].width / 2;
      function u(e, t) {
        var n = Array.isArray(e.value) ? e.value[1] : e.value;
        return {
          x: e.x,
          y: e.y,
          value: n,
          errorVal: Sg(e, t)
        };
      }
      var d = {
        clipPath: e ? `url(#clipPath-${t})` : null
      };
      return L.createElement(B, d, c.map(function (e) {
        return L.cloneElement(e, {
          key: `error-bar-${t}-${e.props.dataKey}`,
          data: r,
          xAxis: i,
          yAxis: a,
          layout: o,
          offset: l,
          dataPointFormatter: u
        });
      }));
    }
  }, {
    key: `render`,
    value: function () {
      var e = this.props;
      var t = e.hide;
      var n = e.data;
      var r = e.className;
      var i = e.xAxis;
      var a = e.yAxis;
      var o = e.left;
      var c = e.top;
      var l = e.width;
      var u = e.height;
      var d = e.isAnimationActive;
      var f = e.background;
      var p = e.id;
      if (t || !n || !n.length) {
        return null;
      }
      var m = this.state.isAnimationFinished;
      var h = s(`recharts-bar`, r);
      var g = i && i.allowDataOverflow;
      var _ = a && a.allowDataOverflow;
      var v = g || _;
      var y = (0, P.default)(p) ? this.id : p;
      return L.createElement(B, {
        className: h
      }, g || _ ? L.createElement(`defs`, null, L.createElement(`clipPath`, {
        id: `clipPath-${y}`
      }, L.createElement(`rect`, {
        x: g ? o : o - l / 2,
        y: _ ? c : c - u / 2,
        width: g ? l : l * 2,
        height: _ ? u : u * 2
      }))) : null, L.createElement(B, {
        className: `recharts-bar-rectangles`,
        clipPath: v ? `url(#clipPath-${y})` : null
      }, f ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(v, y), (!d || m) && sv.renderCallByParent(this.props, n));
    }
  }], [{
    key: `getDerivedStateFromProps`,
    value: function (e, t) {
      if (e.animationId === t.prevAnimationId) {
        if (e.data === t.curData) {
          return null;
        } else {
          return {
            curData: e.data
          };
        }
      } else {
        return {
          prevAnimationId: e.animationId,
          curData: e.data,
          prevData: t.curData
        };
      }
    }
  }]);
}(L.PureComponent);
RC = rw;
ew(rw, `displayName`, `Bar`);
ew(rw, `defaultProps`, {
  xAxisId: 0,
  yAxisId: 0,
  legendType: `rect`,
  minPointSize: 0,
  hide: false,
  data: [],
  layout: `vertical`,
  activeBar: false,
  isAnimationActive: !fs.isSsr,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: `ease`
});
ew(rw, `getComposedData`, function (e) {
  var t = e.props;
  var n = e.item;
  var r = e.barPosition;
  var i = e.bandSize;
  var a = e.xAxis;
  var o = e.yAxis;
  var s = e.xAxisTicks;
  var c = e.yAxisTicks;
  var l = e.stackedData;
  var u = e.dataStartIndex;
  var d = e.displayedData;
  var f = e.offset;
  var p = Vg(r, n);
  if (!p) {
    return null;
  }
  var m = t.layout;
  var h = n.type.defaultProps;
  var g = h === undefined ? n.props : Y(Y({}, h), n.props);
  var _ = g.dataKey;
  var v = g.children;
  var y = g.minPointSize;
  var b = m === `horizontal` ? o : a;
  var x = l ? b.scale.domain() : null;
  var S = Jg({
    numericAxis: b
  });
  var C = Nt(v, Zs);
  return Y({
    data: d.map(function (e, t) {
      var r;
      var d;
      var f;
      var h;
      var g;
      var v;
      if (l) {
        r = Hg(l[u + t], x);
      } else {
        r = Sg(e, _);
        if (!Array.isArray(r)) {
          r = [S, r];
        }
      }
      var b = IC(y, RC.defaultProps.minPointSize)(r[1], t);
      if (m === `horizontal`) {
        var w = [o.scale(r[0]), o.scale(r[1])];
        var T = w[0];
        var E = w[1];
        d = qg({
          axis: a,
          ticks: s,
          bandSize: i,
          offset: p.offset,
          entry: e,
          index: t
        });
        f = E ?? T ?? undefined;
        h = p.size;
        var D = T - E;
        g = Number.isNaN(D) ? 0 : D;
        v = {
          x: d,
          y: o.y,
          width: h,
          height: o.height
        };
        if (Math.abs(b) > 0 && Math.abs(g) < Math.abs(b)) {
          var O = tt(g || b) * (Math.abs(b) - Math.abs(g));
          f -= O;
          g += O;
        }
      } else {
        var k = [a.scale(r[0]), a.scale(r[1])];
        var A = k[0];
        var j = k[1];
        d = A;
        f = qg({
          axis: o,
          ticks: c,
          bandSize: i,
          offset: p.offset,
          entry: e,
          index: t
        });
        h = j - A;
        g = p.size;
        v = {
          x: a.x,
          y: f,
          width: a.width,
          height: g
        };
        if (Math.abs(b) > 0 && Math.abs(h) < Math.abs(b)) {
          var ee = tt(h || b) * (Math.abs(b) - Math.abs(h));
          h += ee;
        }
      }
      return Y(Y(Y({}, e), {}, {
        x: d,
        y: f,
        width: h,
        height: g,
        value: l ? r : r[1],
        payload: e,
        background: v
      }, C && C[t] && C[t].props), {}, {
        tooltipPayload: [r_(n, e)],
        tooltipPosition: {
          x: d + h / 2,
          y: f + g / 2
        }
      });
    }),
    layout: m
  }, f);
});
var iw = o(bC());
var aw = o(CC());
function ow(e) {
  "@babel/helpers - typeof";

  ow = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return ow(e);
}
function sw(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function cw(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, pw(r.key), r);
  }
}
function lw(e, t, n) {
  if (t) {
    cw(e.prototype, t);
  }
  if (n) {
    cw(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function uw(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function dw(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      uw(Object(n), true).forEach(function (t) {
        fw(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      uw(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function fw(e, t, n) {
  t = pw(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function pw(e) {
  var t = mw(e, `string`);
  if (ow(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function mw(e, t) {
  if (ow(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (ow(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function hw(e, t, n, r, i) {
  var a = e.width;
  var o = e.height;
  var s = e.layout;
  var c = e.children;
  var l = Object.keys(t);
  var u = {
    left: n.left,
    leftMirror: n.left,
    right: a - n.right,
    rightMirror: a - n.right,
    top: n.top,
    topMirror: n.top,
    bottom: o - n.bottom,
    bottomMirror: o - n.bottom
  };
  var d = !!Pt(c, rw);
  return l.reduce(function (a, o) {
    var c = t[o];
    var l = c.orientation;
    var f = c.domain;
    var p = c.padding;
    var m = p === undefined ? {} : p;
    var h = c.mirror;
    var g = c.reversed;
    var _ = `${l}${h ? `Mirror` : ``}`;
    var v;
    var y;
    var b;
    var x;
    var S;
    if (c.type === `number` && (c.padding === `gap` || c.padding === `no-gap`)) {
      var C = f[1] - f[0];
      var w = Infinity;
      var T = c.categoricalDomain.sort(dt);
      T.forEach(function (e, t) {
        if (t > 0) {
          w = Math.min((e || 0) - (T[t - 1] || 0), w);
        }
      });
      if (Number.isFinite(w)) {
        var E = w / C;
        var D = c.layout === `vertical` ? n.height : n.width;
        if (c.padding === `gap`) {
          v = E * D / 2;
        }
        if (c.padding === `no-gap`) {
          var O = ot(e.barCategoryGap, E * D);
          var k = E * D / 2;
          v = k - O - (k - O) / D * O;
        }
      }
    }
    y = r === `xAxis` ? [n.left + (m.left || 0) + (v || 0), n.left + n.width - (m.right || 0) - (v || 0)] : r === `yAxis` ? s === `horizontal` ? [n.top + n.height - (m.bottom || 0), n.top + (m.top || 0)] : [n.top + (m.top || 0) + (v || 0), n.top + n.height - (m.bottom || 0) - (v || 0)] : c.range;
    if (g) {
      y = [y[1], y[0]];
    }
    var A = Rg(c, i, d);
    var j = A.scale;
    var ee = A.realScaleType;
    j.domain(f).range(y);
    Bg(j);
    var M = Kg(j, dw(dw({}, c), {}, {
      realScaleType: ee
    }));
    if (r === `xAxis`) {
      S = l === `top` && !h || l === `bottom` && h;
      b = n.left;
      x = u[_] - S * c.height;
    } else if (r === `yAxis`) {
      S = l === `left` && !h || l === `right` && h;
      b = u[_] - S * c.width;
      x = n.top;
    }
    var N = dw(dw(dw({}, c), M), {}, {
      realScaleType: ee,
      x: b,
      y: x,
      scale: j,
      width: r === `xAxis` ? n.width : c.width,
      height: r === `yAxis` ? n.height : c.height
    });
    N.bandSize = t_(N, M);
    if (!c.hide && r === `xAxis`) {
      u[_] += (S ? -1 : 1) * N.height;
    } else if (!c.hide) {
      u[_] += (S ? -1 : 1) * N.width;
    }
    return dw(dw({}, a), {}, fw({}, o, N));
  }, {});
}
function gw(e, t) {
  var n = e.x;
  var r = e.y;
  var i = t.x;
  var a = t.y;
  return {
    x: Math.min(n, i),
    y: Math.min(r, a),
    width: Math.abs(i - n),
    height: Math.abs(a - r)
  };
}
function _w(e) {
  var t = e.x1;
  var n = e.y1;
  var r = e.x2;
  var i = e.y2;
  return gw({
    x: t,
    y: n
  }, {
    x: r,
    y: i
  });
}
var vw = function () {
  function e(t) {
    sw(this, e);
    this.scale = t;
  }
  return lw(e, [{
    key: `domain`,
    get: function () {
      return this.scale.domain;
    }
  }, {
    key: `range`,
    get: function () {
      return this.scale.range;
    }
  }, {
    key: `rangeMin`,
    get: function () {
      return this.range()[0];
    }
  }, {
    key: `rangeMax`,
    get: function () {
      return this.range()[1];
    }
  }, {
    key: `bandwidth`,
    get: function () {
      return this.scale.bandwidth;
    }
  }, {
    key: `apply`,
    value: function (e, t = {}) {
      var n = t.bandAware;
      var r = t.position;
      if (e !== undefined) {
        if (r) {
          switch (r) {
            case `start`:
              return this.scale(e);
            case `middle`:
              var i = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(e) + i;
            case `end`:
              var a = this.bandwidth ? this.bandwidth() : 0;
              return this.scale(e) + a;
            default:
              return this.scale(e);
          }
        }
        if (n) {
          var o = this.bandwidth ? this.bandwidth() / 2 : 0;
          return this.scale(e) + o;
        }
        return this.scale(e);
      }
    }
  }, {
    key: `isInRange`,
    value: function (e) {
      var t = this.range();
      var n = t[0];
      var r = t[t.length - 1];
      if (n <= r) {
        return e >= n && e <= r;
      } else {
        return e >= r && e <= n;
      }
    }
  }], [{
    key: `create`,
    value: function (t) {
      return new e(t);
    }
  }]);
}();
fw(vw, `EPS`, 0.0001);
function yw(e) {
  var t = Object.keys(e).reduce(function (t, n) {
    return dw(dw({}, t), {}, fw({}, n, vw.create(e[n])));
  }, {});
  return dw(dw({}, t), {}, {
    apply: function (e, n = {}) {
      var r = n.bandAware;
      var i = n.position;
      return (0, iw.default)(e, function (e, n) {
        return t[n].apply(e, {
          bandAware: r,
          position: i
        });
      });
    },
    isInRange: function (e) {
      return (0, aw.default)(e, function (e, n) {
        return t[n].isInRange(e);
      });
    }
  });
}
function bw(e) {
  return (e % 180 + 180) % 180;
}
function xw(e) {
  var t = e.width;
  var n = e.height;
  var r = bw(arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0) * Math.PI / 180;
  var i = Math.atan(n / t);
  var a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
  return Math.abs(a);
}
var Sw = n((e, t) => {
  var n = ya();
  var r = Yi();
  var i = Xi();
  function a(e) {
    return function (t, a, o) {
      var s = Object(t);
      if (!r(t)) {
        var c = n(a, 3);
        t = i(t);
        a = function (e) {
          return c(s[e], e, s);
        };
      }
      var l = e(t, a, o);
      if (l > -1) {
        return s[c ? t[l] : l];
      } else {
        return undefined;
      }
    };
  }
  t.exports = a;
});
var Cw = n((e, t) => {
  var n = RS();
  function r(e) {
    var t = n(e);
    var r = t % 1;
    if (t === t) {
      if (r) {
        return t - r;
      } else {
        return t;
      }
    } else {
      return 0;
    }
  }
  t.exports = r;
});
var ww = n((e, t) => {
  var n = ba();
  var r = ya();
  var i = Cw();
  var a = Math.max;
  function o(e, t, o) {
    var s = e == null ? 0 : e.length;
    if (!s) {
      return -1;
    }
    var c = o == null ? 0 : i(o);
    if (c < 0) {
      c = a(s + c, 0);
    }
    return n(e, r(t, 3), c);
  }
  t.exports = o;
});
var Tw = n((e, t) => {
  t.exports = Sw()(ww());
});
var Ew = (0, o(Fe()).default)(function (e) {
  return {
    x: e.left,
    y: e.top,
    width: e.width,
    height: e.height
  };
}, function (e) {
  return [`l`, e.left, `t`, e.top, `w`, e.width, `h`, e.height].join(``);
});
var Dw = o(Tw());
var Ow = (0, L.createContext)(undefined);
var kw = (0, L.createContext)(undefined);
var Aw = (0, L.createContext)(undefined);
var jw = (0, L.createContext)({});
var Mw = (0, L.createContext)(undefined);
var Nw = (0, L.createContext)(0);
var Pw = (0, L.createContext)(0);
function Fw(e) {
  var t = e.state;
  var n = t.xAxisMap;
  var r = t.yAxisMap;
  var i = t.offset;
  var a = e.clipPathId;
  var o = e.children;
  var s = e.width;
  var c = e.height;
  var l = Ew(i);
  return L.createElement(Ow.Provider, {
    value: n
  }, L.createElement(kw.Provider, {
    value: r
  }, L.createElement(jw.Provider, {
    value: i
  }, L.createElement(Aw.Provider, {
    value: l
  }, L.createElement(Mw.Provider, {
    value: a
  }, L.createElement(Nw.Provider, {
    value: c
  }, L.createElement(Pw.Provider, {
    value: s
  }, o)))))));
}
function Iw() {
  return (0, L.useContext)(Mw);
}
function Lw(e) {
  var t = (0, L.useContext)(Ow);
  t ?? Oh(false);
  var n = t[e];
  n ?? Oh(false);
  return n;
}
function Rw() {
  return st((0, L.useContext)(Ow));
}
function zw() {
  var e = (0, L.useContext)(kw);
  return (0, Dw.default)(e, function (e) {
    return (0, aw.default)(e.domain, Number.isFinite);
  }) || st(e);
}
function Bw(e) {
  var t = (0, L.useContext)(kw);
  t ?? Oh(false);
  var n = t[e];
  n ?? Oh(false);
  return n;
}
function Vw() {
  return (0, L.useContext)(Aw);
}
function Hw() {
  return (0, L.useContext)(jw);
}
function Uw() {
  return (0, L.useContext)(Pw);
}
function Ww() {
  return (0, L.useContext)(Nw);
}
var Gw = o(_C());
function Kw(e) {
  "@babel/helpers - typeof";

  Kw = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return Kw(e);
}
function qw(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function Jw(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, oT(r.key), r);
  }
}
function Yw(e, t, n) {
  if (t) {
    Jw(e.prototype, t);
  }
  if (n) {
    Jw(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function Xw(e, t, n) {
  t = eT(t);
  return Zw(e, $w() ? Reflect.construct(t, n || [], eT(e).constructor) : t.apply(e, n));
}
function Zw(e, t) {
  if (t && (Kw(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return Qw(e);
}
function Qw(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function $w() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return ($w = function () {
    return !!e;
  })();
}
function eT(e) {
  eT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return eT(e);
}
function tT(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    nT(e, t);
  }
}
function nT(e, t) {
  nT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return nT(e, t);
}
function rT(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function iT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      rT(Object(n), true).forEach(function (t) {
        aT(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      rT(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function aT(e, t, n) {
  t = oT(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function oT(e) {
  var t = sT(e, `string`);
  if (Kw(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function sT(e, t) {
  if (Kw(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (Kw(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function cT(e, t) {
  return pT(e) || fT(e, t) || uT(e, t) || lT();
}
function lT() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function uT(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return dT(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return dT(e, t);
    }
  }
}
function dT(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function fT(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function pT(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function mT() {
  mT = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return mT.apply(this, arguments);
}
function hT(e, t) {
  if (L.isValidElement(e)) {
    return L.cloneElement(e, t);
  } else if ((0, R.default)(e)) {
    return e(t);
  } else {
    return L.createElement(`line`, mT({}, t, {
      className: `recharts-reference-line-line`
    }));
  }
}
function gT(e, t, n, r, i, a, o, s, c) {
  var l = i.x;
  var u = i.y;
  var d = i.width;
  var f = i.height;
  if (n) {
    var p = c.y;
    var m = e.y.apply(p, {
      position: a
    });
    if (vC(c, `discard`) && !e.y.isInRange(m)) {
      return null;
    }
    var h = [{
      x: l + d,
      y: m
    }, {
      x: l,
      y: m
    }];
    if (s === `left`) {
      return h.reverse();
    } else {
      return h;
    }
  }
  if (t) {
    var g = c.x;
    var _ = e.x.apply(g, {
      position: a
    });
    if (vC(c, `discard`) && !e.x.isInRange(_)) {
      return null;
    }
    var v = [{
      x: _,
      y: u + f
    }, {
      x: _,
      y: u
    }];
    if (o === `top`) {
      return v.reverse();
    } else {
      return v;
    }
  }
  if (r) {
    var y = c.segment.map(function (t) {
      return e.apply(t, {
        position: a
      });
    });
    if (vC(c, `discard`) && (0, Gw.default)(y, function (t) {
      return !e.isInRange(t);
    })) {
      return null;
    } else {
      return y;
    }
  }
  return null;
}
function _T(e) {
  var t = e.x;
  var n = e.y;
  var r = e.segment;
  var i = e.xAxisId;
  var a = e.yAxisId;
  var o = e.shape;
  var c = e.className;
  e.alwaysShow;
  var l = Iw();
  var u = Lw(i);
  var d = Bw(a);
  var f = Vw();
  if (!l || !f) {
    return null;
  }
  var p = gT(yw({
    x: u.scale,
    y: d.scale
  }), I(t), I(n), r && r.length === 2, f, e.position, u.orientation, d.orientation, e);
  if (!p) {
    return null;
  }
  var m = cT(p, 2);
  var h = m[0];
  var g = h.x;
  var _ = h.y;
  var v = m[1];
  var y = v.x;
  var b = v.y;
  var x = iT(iT({
    clipPath: vC(e, `hidden`) ? `url(#${l})` : undefined
  }, z(e, true)), {}, {
    x1: g,
    y1: _,
    x2: y,
    y2: b
  });
  return L.createElement(B, {
    className: s(`recharts-reference-line`, c)
  }, hT(o, x), z_.renderCallByParent(e, _w({
    x1: g,
    y1: _,
    x2: y,
    y2: b
  })));
}
var vT = function (e) {
  function t() {
    qw(this, t);
    return Xw(this, t, arguments);
  }
  tT(t, e);
  return Yw(t, [{
    key: `render`,
    value: function () {
      return L.createElement(_T, this.props);
    }
  }]);
}(L.Component);
aT(vT, `displayName`, `ReferenceLine`);
aT(vT, `defaultProps`, {
  isFront: false,
  ifOverflow: `discard`,
  xAxisId: 0,
  yAxisId: 0,
  fill: `none`,
  stroke: `#ccc`,
  fillOpacity: 1,
  strokeWidth: 1,
  position: `middle`
});
function yT() {
  yT = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return yT.apply(this, arguments);
}
function bT(e) {
  "@babel/helpers - typeof";

  bT = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return bT(e);
}
function xT(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function ST(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      xT(Object(n), true).forEach(function (t) {
        NT(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      xT(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function CT(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function wT(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, PT(r.key), r);
  }
}
function TT(e, t, n) {
  if (t) {
    wT(e.prototype, t);
  }
  if (n) {
    wT(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function ET(e, t, n) {
  t = AT(t);
  return DT(e, kT() ? Reflect.construct(t, n || [], AT(e).constructor) : t.apply(e, n));
}
function DT(e, t) {
  if (t && (bT(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return OT(e);
}
function OT(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function kT() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (kT = function () {
    return !!e;
  })();
}
function AT(e) {
  AT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return AT(e);
}
function jT(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    MT(e, t);
  }
}
function MT(e, t) {
  MT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return MT(e, t);
}
function NT(e, t, n) {
  t = PT(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function PT(e) {
  var t = FT(e, `string`);
  if (bT(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function FT(e, t) {
  if (bT(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (bT(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function IT(e) {
  var t = e.x;
  var n = e.y;
  var r = e.xAxis;
  var i = e.yAxis;
  var a = yw({
    x: r.scale,
    y: i.scale
  });
  var o = a.apply({
    x: t,
    y: n
  }, {
    bandAware: true
  });
  if (vC(e, `discard`) && !a.isInRange(o)) {
    return null;
  } else {
    return o;
  }
}
var LT = function (e) {
  function t() {
    CT(this, t);
    return ET(this, t, arguments);
  }
  jT(t, e);
  return TT(t, [{
    key: `render`,
    value: function () {
      var e = this.props;
      var n = e.x;
      var r = e.y;
      var i = e.r;
      e.alwaysShow;
      var a = e.clipPathId;
      var o = I(n);
      var c = I(r);
      if (!o || !c) {
        return null;
      }
      var l = IT(this.props);
      if (!l) {
        return null;
      }
      var u = l.x;
      var d = l.y;
      var f = this.props;
      var p = f.shape;
      var m = f.className;
      var h = ST(ST({
        clipPath: vC(this.props, `hidden`) ? `url(#${a})` : undefined
      }, z(this.props, true)), {}, {
        cx: u,
        cy: d
      });
      return L.createElement(B, {
        className: s(`recharts-reference-dot`, m)
      }, t.renderDot(p, h), z_.renderCallByParent(this.props, {
        x: u - i,
        y: d - i,
        width: i * 2,
        height: i * 2
      }));
    }
  }]);
}(L.Component);
NT(LT, `displayName`, `ReferenceDot`);
NT(LT, `defaultProps`, {
  isFront: false,
  ifOverflow: `discard`,
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: `#fff`,
  stroke: `#ccc`,
  fillOpacity: 1,
  strokeWidth: 1
});
NT(LT, `renderDot`, function (e, t) {
  if (L.isValidElement(e)) {
    return L.cloneElement(e, t);
  } else if ((0, R.default)(e)) {
    return e(t);
  } else {
    return L.createElement(Nx, yT({}, t, {
      cx: t.cx,
      cy: t.cy,
      className: `recharts-reference-dot-dot`
    }));
  }
});
function RT() {
  RT = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return RT.apply(this, arguments);
}
function zT(e) {
  "@babel/helpers - typeof";

  zT = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return zT(e);
}
function BT(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function VT(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      BT(Object(n), true).forEach(function (t) {
        QT(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      BT(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function HT(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function UT(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, $T(r.key), r);
  }
}
function WT(e, t, n) {
  if (t) {
    UT(e.prototype, t);
  }
  if (n) {
    UT(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function GT(e, t, n) {
  t = YT(t);
  return KT(e, JT() ? Reflect.construct(t, n || [], YT(e).constructor) : t.apply(e, n));
}
function KT(e, t) {
  if (t && (zT(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return qT(e);
}
function qT(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function JT() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (JT = function () {
    return !!e;
  })();
}
function YT(e) {
  YT = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return YT(e);
}
function XT(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    ZT(e, t);
  }
}
function ZT(e, t) {
  ZT = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return ZT(e, t);
}
function QT(e, t, n) {
  t = $T(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function $T(e) {
  var t = eE(e, `string`);
  if (zT(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function eE(e, t) {
  if (zT(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (zT(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function tE(e, t, n, r, i) {
  var a = i.x1;
  var o = i.x2;
  var s = i.y1;
  var c = i.y2;
  var l = i.xAxis;
  var u = i.yAxis;
  if (!l || !u) {
    return null;
  }
  var d = yw({
    x: l.scale,
    y: u.scale
  });
  var f = {
    x: e ? d.x.apply(a, {
      position: `start`
    }) : d.x.rangeMin,
    y: n ? d.y.apply(s, {
      position: `start`
    }) : d.y.rangeMin
  };
  var p = {
    x: t ? d.x.apply(o, {
      position: `end`
    }) : d.x.rangeMax,
    y: r ? d.y.apply(c, {
      position: `end`
    }) : d.y.rangeMax
  };
  if (vC(i, `discard`) && (!d.isInRange(f) || !d.isInRange(p))) {
    return null;
  } else {
    return gw(f, p);
  }
}
var nE = function (e) {
  function t() {
    HT(this, t);
    return GT(this, t, arguments);
  }
  XT(t, e);
  return WT(t, [{
    key: `render`,
    value: function () {
      var e = this.props;
      var n = e.x1;
      var r = e.x2;
      var i = e.y1;
      var a = e.y2;
      var o = e.className;
      e.alwaysShow;
      var c = e.clipPathId;
      var l = I(n);
      var u = I(r);
      var d = I(i);
      var f = I(a);
      var p = this.props.shape;
      if (!l && !u && !d && !f && !p) {
        return null;
      }
      var m = tE(l, u, d, f, this.props);
      if (!m && !p) {
        return null;
      }
      var h = vC(this.props, `hidden`) ? `url(#${c})` : undefined;
      return L.createElement(B, {
        className: s(`recharts-reference-area`, o)
      }, t.renderRect(p, VT(VT({
        clipPath: h
      }, z(this.props, true)), m)), z_.renderCallByParent(this.props, m));
    }
  }]);
}(L.Component);
QT(nE, `displayName`, `ReferenceArea`);
QT(nE, `defaultProps`, {
  isFront: false,
  ifOverflow: `discard`,
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: `#ccc`,
  fillOpacity: 0.5,
  stroke: `none`,
  strokeWidth: 1
});
QT(nE, `renderRect`, function (e, t) {
  if (L.isValidElement(e)) {
    return L.cloneElement(e, t);
  } else if ((0, R.default)(e)) {
    return e(t);
  } else {
    return L.createElement(jx, RT({}, t, {
      className: `recharts-reference-area-rect`
    }));
  }
});
function rE(e, t, n) {
  if (t < 1) {
    return [];
  }
  if (t === 1 && n === undefined) {
    return e;
  }
  var r = [];
  for (var i = 0; i < e.length; i += t) {
    if (n === undefined || n(e[i]) === true) {
      r.push(e[i]);
    } else {
      return;
    }
  }
  return r;
}
function iE(e, t, n) {
  return xw({
    width: e.width + t.width,
    height: e.height + t.height
  }, n);
}
function aE(e, t, n) {
  var r = n === `width`;
  var i = e.x;
  var a = e.y;
  var o = e.width;
  var s = e.height;
  if (t === 1) {
    return {
      start: r ? i : a,
      end: r ? i + o : a + s
    };
  } else {
    return {
      start: r ? i + o : a + s,
      end: r ? i : a
    };
  }
}
function oE(e, t, n, r, i) {
  if (e * t < e * r || e * t > e * i) {
    return false;
  }
  var a = n();
  return e * (t - e * a / 2 - r) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function sE(e, t) {
  return rE(e, t + 1);
}
function cE(e, t, n, r, i) {
  for (var a = (r || []).slice(), o = t.start, s = t.end, c = 0, l = 1, u = o, d = function () {
      var t = r?.[c];
      if (t === undefined) {
        return {
          v: rE(r, l)
        };
      }
      var a = c;
      var d;
      function f() {
        if (d === undefined) {
          d = n(t, a);
        }
        return d;
      }
      var p = t.coordinate;
      var m = c === 0 || oE(e, p, f, u, s);
      if (!m) {
        c = 0;
        u = o;
        l += 1;
      }
      if (m) {
        u = p + e * (f() / 2 + i);
        c += l;
      }
    }, f; l <= a.length;) {
    f = d();
    if (f) {
      return f.v;
    }
  }
  return [];
}
function lE(e) {
  "@babel/helpers - typeof";

  lE = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return lE(e);
}
function uE(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function dE(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      uE(Object(n), true).forEach(function (t) {
        fE(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      uE(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function fE(e, t, n) {
  t = pE(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function pE(e) {
  var t = mE(e, `string`);
  if (lE(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function mE(e, t) {
  if (lE(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (lE(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function hE(e, t, n, r, i) {
  var a = (r || []).slice();
  var o = a.length;
  var s = t.start;
  var c = t.end;
  var l = function (t) {
    var r = a[t];
    var l;
    function u() {
      if (l === undefined) {
        l = n(r, t);
      }
      return l;
    }
    if (t === o - 1) {
      var d = e * (r.coordinate + e * u() / 2 - c);
      a[t] = r = dE(dE({}, r), {}, {
        tickCoord: d > 0 ? r.coordinate - d * e : r.coordinate
      });
    } else {
      a[t] = r = dE(dE({}, r), {}, {
        tickCoord: r.coordinate
      });
    }
    if (oE(e, r.tickCoord, u, s, c)) {
      c = r.tickCoord - e * (u() / 2 + i);
      a[t] = dE(dE({}, r), {}, {
        isShow: true
      });
    }
  };
  for (var u = o - 1; u >= 0; u--) {
    l(u);
  }
  return a;
}
function gE(e, t, n, r, i, a) {
  var o = (r || []).slice();
  var s = o.length;
  var c = t.start;
  var l = t.end;
  if (a) {
    var u = r[s - 1];
    var d = n(u, s - 1);
    var f = e * (u.coordinate + e * d / 2 - l);
    o[s - 1] = u = dE(dE({}, u), {}, {
      tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate
    });
    if (oE(e, u.tickCoord, function () {
      return d;
    }, c, l)) {
      l = u.tickCoord - e * (d / 2 + i);
      o[s - 1] = dE(dE({}, u), {}, {
        isShow: true
      });
    }
  }
  for (var p = a ? s - 1 : s, m = function (t) {
      var r = o[t];
      var a;
      function s() {
        if (a === undefined) {
          a = n(r, t);
        }
        return a;
      }
      if (t === 0) {
        var u = e * (r.coordinate - e * s() / 2 - c);
        o[t] = r = dE(dE({}, r), {}, {
          tickCoord: u < 0 ? r.coordinate - u * e : r.coordinate
        });
      } else {
        o[t] = r = dE(dE({}, r), {}, {
          tickCoord: r.coordinate
        });
      }
      if (oE(e, r.tickCoord, s, c, l)) {
        c = r.tickCoord + e * (s() / 2 + i);
        o[t] = dE(dE({}, r), {}, {
          isShow: true
        });
      }
    }, h = 0; h < p; h++) {
    m(h);
  }
  return o;
}
function _E(e, t, n) {
  var r = e.tick;
  var i = e.ticks;
  var a = e.viewBox;
  var o = e.minTickGap;
  var s = e.orientation;
  var c = e.interval;
  var l = e.tickFormatter;
  var u = e.unit;
  var d = e.angle;
  if (!i || !i.length || !r) {
    return [];
  }
  if (F(c) || fs.isSsr) {
    return sE(i, typeof c == `number` && F(c) ? c : 0);
  }
  var f = [];
  var p = s === `top` || s === `bottom` ? `width` : `height`;
  var m = u && p === `width` ? lc(u, {
    fontSize: t,
    letterSpacing: n
  }) : {
    width: 0,
    height: 0
  };
  function h(e, r) {
    var i = (0, R.default)(l) ? l(e.value, r) : e.value;
    if (p === `width`) {
      return iE(lc(i, {
        fontSize: t,
        letterSpacing: n
      }), m, d);
    } else {
      return lc(i, {
        fontSize: t,
        letterSpacing: n
      })[p];
    }
  }
  var g = i.length >= 2 ? tt(i[1].coordinate - i[0].coordinate) : 1;
  var _ = aE(a, g, p);
  if (c === `equidistantPreserveStart`) {
    return cE(g, _, h, i, o);
  } else {
    f = c === `preserveStart` || c === `preserveStartEnd` ? gE(g, _, h, i, o, c === `preserveStartEnd`) : hE(g, _, h, i, o);
    return f.filter(function (e) {
      return e.isShow;
    });
  }
}
var vE = [`viewBox`];
var yE = [`viewBox`];
var bE = [`ticks`];
function xE(e) {
  "@babel/helpers - typeof";

  xE = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return xE(e);
}
function SE() {
  SE = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return SE.apply(this, arguments);
}
function CE(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function X(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      CE(Object(n), true).forEach(function (t) {
        IE(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      CE(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function wE(e, t) {
  if (e == null) {
    return {};
  }
  var n = TE(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function TE(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function EE(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function DE(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, LE(r.key), r);
  }
}
function OE(e, t, n) {
  if (t) {
    DE(e.prototype, t);
  }
  if (n) {
    DE(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function kE(e, t, n) {
  t = NE(t);
  return AE(e, ME() ? Reflect.construct(t, n || [], NE(e).constructor) : t.apply(e, n));
}
function AE(e, t) {
  if (t && (xE(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return jE(e);
}
function jE(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function ME() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (ME = function () {
    return !!e;
  })();
}
function NE(e) {
  NE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return NE(e);
}
function PE(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    FE(e, t);
  }
}
function FE(e, t) {
  FE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return FE(e, t);
}
function IE(e, t, n) {
  t = LE(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function LE(e) {
  var t = RE(e, `string`);
  if (xE(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function RE(e, t) {
  if (xE(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (xE(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var zE = function (e) {
  function t(e) {
    var n;
    EE(this, t);
    n = kE(this, t, [e]);
    n.state = {
      fontSize: ``,
      letterSpacing: ``
    };
    return n;
  }
  PE(t, e);
  return OE(t, [{
    key: `shouldComponentUpdate`,
    value: function (e, t) {
      var n = e.viewBox;
      var r = wE(e, vE);
      var i = this.props;
      var a = i.viewBox;
      var o = wE(i, yE);
      return !ft(n, a) || !ft(r, o) || !ft(t, this.state);
    }
  }, {
    key: `componentDidMount`,
    value: function () {
      var e = this.layerReference;
      if (e) {
        var t = e.getElementsByClassName(`recharts-cartesian-axis-tick-value`)[0];
        if (t) {
          this.setState({
            fontSize: window.getComputedStyle(t).fontSize,
            letterSpacing: window.getComputedStyle(t).letterSpacing
          });
        }
      }
    }
  }, {
    key: `getTickLineCoord`,
    value: function (e) {
      var t = this.props;
      var n = t.x;
      var r = t.y;
      var i = t.width;
      var a = t.height;
      var o = t.orientation;
      var s = t.tickSize;
      var c = t.mirror;
      var l = t.tickMargin;
      var u;
      var d;
      var f;
      var p;
      var m;
      var h;
      var g = c ? -1 : 1;
      var _ = e.tickSize || s;
      var v = F(e.tickCoord) ? e.tickCoord : e.coordinate;
      switch (o) {
        case `top`:
          u = d = e.coordinate;
          p = r + +!c * a;
          f = p - g * _;
          h = f - g * l;
          m = v;
          break;
        case `left`:
          f = p = e.coordinate;
          d = n + +!c * i;
          u = d - g * _;
          m = u - g * l;
          h = v;
          break;
        case `right`:
          f = p = e.coordinate;
          d = n + +c * i;
          u = d + g * _;
          m = u + g * l;
          h = v;
          break;
        default:
          u = d = e.coordinate;
          p = r + +c * a;
          f = p + g * _;
          h = f + g * l;
          m = v;
      }
      return {
        line: {
          x1: u,
          y1: f,
          x2: d,
          y2: p
        },
        tick: {
          x: m,
          y: h
        }
      };
    }
  }, {
    key: `getTickTextAnchor`,
    value: function () {
      var e = this.props;
      var t = e.orientation;
      var n = e.mirror;
      var r;
      switch (t) {
        case `left`:
          r = n ? `start` : `end`;
          break;
        case `right`:
          r = n ? `end` : `start`;
          break;
        default:
          r = `middle`;
      }
      return r;
    }
  }, {
    key: `getTickVerticalAnchor`,
    value: function () {
      var e = this.props;
      var t = e.orientation;
      var n = e.mirror;
      var r = `end`;
      switch (t) {
        case `left`:
        case `right`:
          r = `middle`;
          break;
        case `top`:
          r = n ? `start` : `end`;
          break;
        default:
          r = n ? `end` : `start`;
      }
      return r;
    }
  }, {
    key: `renderAxisLine`,
    value: function () {
      var e = this.props;
      var t = e.x;
      var n = e.y;
      var r = e.width;
      var i = e.height;
      var a = e.orientation;
      var o = e.mirror;
      var c = e.axisLine;
      var l = X(X(X({}, z(this.props, false)), z(c, false)), {}, {
        fill: `none`
      });
      if (a === `top` || a === `bottom`) {
        var u = +(a === `top` && !o || a === `bottom` && o);
        l = X(X({}, l), {}, {
          x1: t,
          y1: n + u * i,
          x2: t + r,
          y2: n + u * i
        });
      } else {
        var d = +(a === `left` && !o || a === `right` && o);
        l = X(X({}, l), {}, {
          x1: t + d * r,
          y1: n,
          x2: t + d * r,
          y2: n + i
        });
      }
      return L.createElement(`line`, SE({}, l, {
        className: s(`recharts-cartesian-axis-line`, (0, $e.default)(c, `className`))
      }));
    }
  }, {
    key: `renderTicks`,
    value: function (e, n, r) {
      var i = this;
      var a = this.props;
      var o = a.tickLine;
      var c = a.stroke;
      var l = a.tick;
      var u = a.tickFormatter;
      var d = a.unit;
      var f = _E(X(X({}, this.props), {}, {
        ticks: e
      }), n, r);
      var p = this.getTickTextAnchor();
      var m = this.getTickVerticalAnchor();
      var h = z(this.props, false);
      var g = z(l, false);
      var _ = X(X({}, h), {}, {
        fill: `none`
      }, z(o, false));
      var v = f.map(function (e, n) {
        var r = i.getTickLineCoord(e);
        var a = r.line;
        var v = r.tick;
        var y = X(X(X(X({
          textAnchor: p,
          verticalAnchor: m
        }, h), {}, {
          stroke: `none`,
          fill: c
        }, g), v), {}, {
          index: n,
          payload: e,
          visibleTicksCount: f.length,
          tickFormatter: u
        });
        return L.createElement(B, SE({
          className: `recharts-cartesian-axis-tick`,
          key: `tick-${e.value}-${e.coordinate}-${e.tickCoord}`
        }, St(i.props, e, n)), o && L.createElement(`line`, SE({}, _, a, {
          className: s(`recharts-cartesian-axis-tick-line`, (0, $e.default)(o, `className`))
        })), l && t.renderTickItem(l, y, `${(0, R.default)(u) ? u(e.value, n) : e.value}${d || ``}`));
      });
      return L.createElement(`g`, {
        className: `recharts-cartesian-axis-ticks`
      }, v);
    }
  }, {
    key: `render`,
    value: function () {
      var e = this;
      var t = this.props;
      var n = t.axisLine;
      var r = t.width;
      var i = t.height;
      var a = t.ticksGenerator;
      var o = t.className;
      if (t.hide) {
        return null;
      }
      var c = this.props;
      var l = c.ticks;
      var u = wE(c, bE);
      var d = l;
      if ((0, R.default)(a)) {
        d = l && l.length > 0 ? a(this.props) : a(u);
      }
      if (r <= 0 || i <= 0 || !d || !d.length) {
        return null;
      } else {
        return L.createElement(B, {
          className: s(`recharts-cartesian-axis`, o),
          ref: function (t) {
            e.layerReference = t;
          }
        }, n && this.renderAxisLine(), this.renderTicks(d, this.state.fontSize, this.state.letterSpacing), z_.renderCallByParent(this.props));
      }
    }
  }], [{
    key: `renderTickItem`,
    value: function (e, t, n) {
      var r;
      var i = s(t.className, `recharts-cartesian-axis-tick-value`);
      r = L.isValidElement(e) ? L.cloneElement(e, X(X({}, t), {}, {
        className: i
      })) : (0, R.default)(e) ? e(X(X({}, t), {}, {
        className: i
      })) : L.createElement(tl, SE({}, t, {
        className: `recharts-cartesian-axis-tick-value`
      }), n);
      return r;
    }
  }]);
}(L.Component);
IE(zE, `displayName`, `CartesianAxis`);
IE(zE, `defaultProps`, {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  orientation: `bottom`,
  ticks: [],
  stroke: `#666`,
  tickLine: true,
  axisLine: true,
  tick: true,
  mirror: false,
  minTickGap: 5,
  tickSize: 6,
  tickMargin: 2,
  interval: `preserveEnd`
});
var BE = [`x1`, `y1`, `x2`, `y2`, `key`];
var VE = [`offset`];
function HE(e) {
  "@babel/helpers - typeof";

  HE = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return HE(e);
}
function UE(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function WE(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      UE(Object(n), true).forEach(function (t) {
        GE(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      UE(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function GE(e, t, n) {
  t = KE(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function KE(e) {
  var t = qE(e, `string`);
  if (HE(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function qE(e, t) {
  if (HE(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (HE(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function JE() {
  JE = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return JE.apply(this, arguments);
}
function YE(e, t) {
  if (e == null) {
    return {};
  }
  var n = XE(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function XE(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function ZE(e) {
  var t = e.fill;
  if (!t || t === `none`) {
    return null;
  }
  var n = e.fillOpacity;
  var r = e.x;
  var i = e.y;
  var a = e.width;
  var o = e.height;
  var s = e.ry;
  return L.createElement(`rect`, {
    x: r,
    y: i,
    ry: s,
    width: a,
    height: o,
    stroke: `none`,
    fill: t,
    fillOpacity: n,
    className: `recharts-cartesian-grid-bg`
  });
}
function QE(e, t) {
  var n;
  if (L.isValidElement(e)) {
    n = L.cloneElement(e, t);
  } else if ((0, R.default)(e)) {
    n = e(t);
  } else {
    var r = t.x1;
    var i = t.y1;
    var a = t.x2;
    var o = t.y2;
    var s = t.key;
    var c = z(YE(t, BE), false);
    c.offset;
    var l = YE(c, VE);
    n = L.createElement(`line`, JE({}, l, {
      x1: r,
      y1: i,
      x2: a,
      y2: o,
      fill: `none`,
      key: s
    }));
  }
  return n;
}
function $E(e) {
  var t = e.x;
  var n = e.width;
  var r = e.horizontal;
  var i = r === undefined || r;
  var a = e.horizontalPoints;
  if (!i || !a || !a.length) {
    return null;
  }
  var o = a.map(function (r, a) {
    return QE(i, WE(WE({}, e), {}, {
      x1: t,
      y1: r,
      x2: t + n,
      y2: r,
      key: `line-${a}`,
      index: a
    }));
  });
  return L.createElement(`g`, {
    className: `recharts-cartesian-grid-horizontal`
  }, o);
}
function eD(e) {
  var t = e.y;
  var n = e.height;
  var r = e.vertical;
  var i = r === undefined || r;
  var a = e.verticalPoints;
  if (!i || !a || !a.length) {
    return null;
  }
  var o = a.map(function (r, a) {
    return QE(i, WE(WE({}, e), {}, {
      x1: r,
      y1: t,
      x2: r,
      y2: t + n,
      key: `line-${a}`,
      index: a
    }));
  });
  return L.createElement(`g`, {
    className: `recharts-cartesian-grid-vertical`
  }, o);
}
function tD(e) {
  var t = e.horizontalFill;
  var n = e.fillOpacity;
  var r = e.x;
  var i = e.y;
  var a = e.width;
  var o = e.height;
  var s = e.horizontalPoints;
  var c = e.horizontal;
  if (c !== undefined && !c || !t || !t.length) {
    return null;
  }
  var l = s.map(function (e) {
    return Math.round(e + i - i);
  }).sort(function (e, t) {
    return e - t;
  });
  if (i !== l[0]) {
    l.unshift(0);
  }
  var u = l.map(function (e, s) {
    var c = l[s + 1] ? l[s + 1] - e : i + o - e;
    if (c <= 0) {
      return null;
    }
    var u = s % t.length;
    return L.createElement(`rect`, {
      key: `react-${s}`,
      y: e,
      x: r,
      height: c,
      width: a,
      stroke: `none`,
      fill: t[u],
      fillOpacity: n,
      className: `recharts-cartesian-grid-bg`
    });
  });
  return L.createElement(`g`, {
    className: `recharts-cartesian-gridstripes-horizontal`
  }, u);
}
function nD(e) {
  var t = e.vertical;
  var n = t === undefined || t;
  var r = e.verticalFill;
  var i = e.fillOpacity;
  var a = e.x;
  var o = e.y;
  var s = e.width;
  var c = e.height;
  var l = e.verticalPoints;
  if (!n || !r || !r.length) {
    return null;
  }
  var u = l.map(function (e) {
    return Math.round(e + a - a);
  }).sort(function (e, t) {
    return e - t;
  });
  if (a !== u[0]) {
    u.unshift(0);
  }
  var d = u.map(function (e, t) {
    var n = u[t + 1] ? u[t + 1] - e : a + s - e;
    if (n <= 0) {
      return null;
    }
    var l = t % r.length;
    return L.createElement(`rect`, {
      key: `react-${t}`,
      x: e,
      y: o,
      width: n,
      height: c,
      stroke: `none`,
      fill: r[l],
      fillOpacity: i,
      className: `recharts-cartesian-grid-bg`
    });
  });
  return L.createElement(`g`, {
    className: `recharts-cartesian-gridstripes-vertical`
  }, d);
}
function rD(e, t) {
  var n = e.xAxis;
  var r = e.width;
  var i = e.height;
  var a = e.offset;
  return Pg(_E(WE(WE(WE({}, zE.defaultProps), n), {}, {
    ticks: Fg(n, true),
    viewBox: {
      x: 0,
      y: 0,
      width: r,
      height: i
    }
  })), a.left, a.left + a.width, t);
}
function iD(e, t) {
  var n = e.yAxis;
  var r = e.width;
  var i = e.height;
  var a = e.offset;
  return Pg(_E(WE(WE(WE({}, zE.defaultProps), n), {}, {
    ticks: Fg(n, true),
    viewBox: {
      x: 0,
      y: 0,
      width: r,
      height: i
    }
  })), a.top, a.top + a.height, t);
}
var aD = {
  horizontal: true,
  vertical: true,
  horizontalPoints: [],
  verticalPoints: [],
  stroke: `#ccc`,
  fill: `none`,
  verticalFill: [],
  horizontalFill: []
};
function oD(e) {
  var t = Uw();
  var n = Ww();
  var r = Hw();
  var i = WE(WE({}, e), {}, {
    stroke: e.stroke ?? aD.stroke,
    fill: e.fill ?? aD.fill,
    horizontal: e.horizontal ?? aD.horizontal,
    horizontalFill: e.horizontalFill ?? aD.horizontalFill,
    vertical: e.vertical ?? aD.vertical,
    verticalFill: e.verticalFill ?? aD.verticalFill,
    x: F(e.x) ? e.x : r.left,
    y: F(e.y) ? e.y : r.top,
    width: F(e.width) ? e.width : r.width,
    height: F(e.height) ? e.height : r.height
  });
  var a = i.x;
  var o = i.y;
  var s = i.width;
  var c = i.height;
  var l = i.syncWithTicks;
  var u = i.horizontalValues;
  var d = i.verticalValues;
  var f = Rw();
  var p = zw();
  if (!F(s) || s <= 0 || !F(c) || c <= 0 || !F(a) || a !== +a || !F(o) || o !== +o) {
    return null;
  }
  var m = i.verticalCoordinatesGenerator || rD;
  var h = i.horizontalCoordinatesGenerator || iD;
  var g = i.horizontalPoints;
  var _ = i.verticalPoints;
  if ((!g || !g.length) && (0, R.default)(h)) {
    var v = u && u.length;
    var y = h({
      yAxis: p ? WE(WE({}, p), {}, {
        ticks: v ? u : p.ticks
      }) : undefined,
      width: t,
      height: n,
      offset: r
    }, v ? true : l);
    `${HE(y)}`;
    if (Array.isArray(y)) {
      g = y;
    }
  }
  if ((!_ || !_.length) && (0, R.default)(m)) {
    var b = d && d.length;
    var x = m({
      xAxis: f ? WE(WE({}, f), {}, {
        ticks: b ? d : f.ticks
      }) : undefined,
      width: t,
      height: n,
      offset: r
    }, b ? true : l);
    `${HE(x)}`;
    if (Array.isArray(x)) {
      _ = x;
    }
  }
  return L.createElement(`g`, {
    className: `recharts-cartesian-grid`
  }, L.createElement(ZE, {
    fill: i.fill,
    fillOpacity: i.fillOpacity,
    x: i.x,
    y: i.y,
    width: i.width,
    height: i.height,
    ry: i.ry
  }), L.createElement($E, JE({}, i, {
    offset: r,
    horizontalPoints: g,
    xAxis: f,
    yAxis: p
  })), L.createElement(eD, JE({}, i, {
    offset: r,
    verticalPoints: _,
    xAxis: f,
    yAxis: p
  })), L.createElement(tD, JE({}, i, {
    horizontalPoints: g
  })), L.createElement(nD, JE({}, i, {
    verticalPoints: _
  })));
}
oD.displayName = `CartesianGrid`;
function sD(e) {
  "@babel/helpers - typeof";

  sD = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return sD(e);
}
function cD(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function lD(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, yD(r.key), r);
  }
}
function uD(e, t, n) {
  if (t) {
    lD(e.prototype, t);
  }
  if (n) {
    lD(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function dD(e, t, n) {
  t = hD(t);
  return fD(e, mD() ? Reflect.construct(t, n || [], hD(e).constructor) : t.apply(e, n));
}
function fD(e, t) {
  if (t && (sD(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return pD(e);
}
function pD(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function mD() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (mD = function () {
    return !!e;
  })();
}
function hD(e) {
  hD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return hD(e);
}
function gD(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    _D(e, t);
  }
}
function _D(e, t) {
  _D = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return _D(e, t);
}
function vD(e, t, n) {
  t = yD(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function yD(e) {
  var t = bD(e, `string`);
  if (sD(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function bD(e, t) {
  if (sD(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (sD(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function xD() {
  xD = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return xD.apply(this, arguments);
}
function SD(e) {
  var t = e.xAxisId;
  var n = Uw();
  var r = Ww();
  var i = Lw(t);
  if (i == null) {
    return null;
  } else {
    return L.createElement(zE, xD({}, i, {
      className: s(`recharts-${i.axisType} ${i.axisType}`, i.className),
      viewBox: {
        x: 0,
        y: 0,
        width: n,
        height: r
      },
      ticksGenerator: function (e) {
        return Fg(e, true);
      }
    }));
  }
}
var CD = function (e) {
  function t() {
    cD(this, t);
    return dD(this, t, arguments);
  }
  gD(t, e);
  return uD(t, [{
    key: `render`,
    value: function () {
      return L.createElement(SD, this.props);
    }
  }]);
}(L.Component);
vD(CD, `displayName`, `XAxis`);
vD(CD, `defaultProps`, {
  allowDecimals: true,
  hide: false,
  orientation: `bottom`,
  width: 0,
  height: 30,
  mirror: false,
  xAxisId: 0,
  tickCount: 5,
  type: `category`,
  padding: {
    left: 0,
    right: 0
  },
  allowDataOverflow: false,
  scale: `auto`,
  reversed: false,
  allowDuplicatedCategory: true
});
function wD(e) {
  "@babel/helpers - typeof";

  wD = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return wD(e);
}
function TD(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function ED(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, ID(r.key), r);
  }
}
function DD(e, t, n) {
  if (t) {
    ED(e.prototype, t);
  }
  if (n) {
    ED(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function OD(e, t, n) {
  t = MD(t);
  return kD(e, jD() ? Reflect.construct(t, n || [], MD(e).constructor) : t.apply(e, n));
}
function kD(e, t) {
  if (t && (wD(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return AD(e);
}
function AD(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function jD() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (jD = function () {
    return !!e;
  })();
}
function MD(e) {
  MD = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return MD(e);
}
function ND(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    PD(e, t);
  }
}
function PD(e, t) {
  PD = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return PD(e, t);
}
function FD(e, t, n) {
  t = ID(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function ID(e) {
  var t = LD(e, `string`);
  if (wD(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function LD(e, t) {
  if (wD(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (wD(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function RD() {
  RD = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return RD.apply(this, arguments);
}
function zD(e) {
  var t = e.yAxisId;
  var n = Uw();
  var r = Ww();
  var i = Bw(t);
  if (i == null) {
    return null;
  } else {
    return L.createElement(zE, RD({}, i, {
      className: s(`recharts-${i.axisType} ${i.axisType}`, i.className),
      viewBox: {
        x: 0,
        y: 0,
        width: n,
        height: r
      },
      ticksGenerator: function (e) {
        return Fg(e, true);
      }
    }));
  }
}
var BD = function (e) {
  function t() {
    TD(this, t);
    return OD(this, t, arguments);
  }
  ND(t, e);
  return DD(t, [{
    key: `render`,
    value: function () {
      return L.createElement(zD, this.props);
    }
  }]);
}(L.Component);
FD(BD, `displayName`, `YAxis`);
FD(BD, `defaultProps`, {
  allowDuplicatedCategory: true,
  allowDecimals: true,
  hide: false,
  orientation: `left`,
  width: 60,
  height: 0,
  mirror: false,
  yAxisId: 0,
  tickCount: 5,
  type: `number`,
  padding: {
    top: 0,
    bottom: 0
  },
  allowDataOverflow: false,
  scale: `auto`,
  reversed: false
});
function VD(e) {
  return GD(e) || WD(e) || UD(e) || HD();
}
function HD() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function UD(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return KD(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return KD(e, t);
    }
  }
}
function WD(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function GD(e) {
  if (Array.isArray(e)) {
    return KD(e);
  }
}
function KD(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function qD(e, t, n, r, i) {
  var a = Nt(e, vT);
  var o = Nt(e, LT);
  var s = [].concat(VD(a), VD(o));
  var c = Nt(e, nE);
  var l = `${r}Id`;
  var u = r[0];
  var d = t;
  if (s.length) {
    d = s.reduce(function (e, t) {
      if (t.props[l] === n && vC(t.props, `extendDomain`) && F(t.props[u])) {
        var r = t.props[u];
        return [Math.min(e[0], r), Math.max(e[1], r)];
      }
      return e;
    }, d);
  }
  if (c.length) {
    var f = `${u}1`;
    var p = `${u}2`;
    d = c.reduce(function (e, t) {
      if (t.props[l] === n && vC(t.props, `extendDomain`) && F(t.props[f]) && F(t.props[p])) {
        var r = t.props[f];
        var i = t.props[p];
        return [Math.min(e[0], r, i), Math.max(e[1], r, i)];
      }
      return e;
    }, d);
  }
  if (i && i.length) {
    d = i.reduce(function (e, t) {
      if (F(t)) {
        return [Math.min(e[0], t), Math.max(e[1], t)];
      } else {
        return e;
      }
    }, d);
  }
  return d;
}
var JD = new (o(n((e, t) => {
  var n = Object.prototype.hasOwnProperty;
  var r = `~`;
  function i() {}
  if (Object.create) {
    i.prototype = Object.create(null);
    if (!new i().__proto__) {
      r = false;
    }
  }
  function a(e, t, n) {
    this.fn = e;
    this.context = t;
    this.once = n || false;
  }
  function o(e, t, n, i, o) {
    if (typeof n != `function`) {
      throw TypeError(`The listener must be a function`);
    }
    var s = new a(n, i || e, o);
    var c = r ? r + t : t;
    if (e._events[c]) {
      if (e._events[c].fn) {
        e._events[c] = [e._events[c], s];
      } else {
        e._events[c].push(s);
      }
    } else {
      e._events[c] = s;
      e._eventsCount++;
    }
    return e;
  }
  function s(e, t) {
    if (--e._eventsCount === 0) {
      e._events = new i();
    } else {
      delete e._events[t];
    }
  }
  function c() {
    this._events = new i();
    this._eventsCount = 0;
  }
  c.prototype.eventNames = function () {
    var e = [];
    var t;
    var i;
    if (this._eventsCount === 0) {
      return e;
    }
    for (i in t = this._events) {
      if (n.call(t, i)) {
        e.push(r ? i.slice(1) : i);
      }
    }
    if (Object.getOwnPropertySymbols) {
      return e.concat(Object.getOwnPropertySymbols(t));
    } else {
      return e;
    }
  };
  c.prototype.listeners = function (e) {
    var t = r ? r + e : e;
    var n = this._events[t];
    if (!n) {
      return [];
    }
    if (n.fn) {
      return [n.fn];
    }
    for (var i = 0, a = n.length, o = Array(a); i < a; i++) {
      o[i] = n[i].fn;
    }
    return o;
  };
  c.prototype.listenerCount = function (e) {
    var t = r ? r + e : e;
    var n = this._events[t];
    if (n) {
      if (n.fn) {
        return 1;
      } else {
        return n.length;
      }
    } else {
      return 0;
    }
  };
  c.prototype.emit = function (e, t, n, i, a, o) {
    var s = r ? r + e : e;
    if (!this._events[s]) {
      return false;
    }
    var c = this._events[s];
    var l = arguments.length;
    var u;
    var d;
    if (c.fn) {
      if (c.once) {
        this.removeListener(e, c.fn, undefined, true);
      }
      switch (l) {
        case 1:
          c.fn.call(c.context);
          return true;
        case 2:
          c.fn.call(c.context, t);
          return true;
        case 3:
          c.fn.call(c.context, t, n);
          return true;
        case 4:
          c.fn.call(c.context, t, n, i);
          return true;
        case 5:
          c.fn.call(c.context, t, n, i, a);
          return true;
        case 6:
          c.fn.call(c.context, t, n, i, a, o);
          return true;
      }
      d = 1;
      u = Array(l - 1);
      for (; d < l; d++) {
        u[d - 1] = arguments[d];
      }
      c.fn.apply(c.context, u);
    } else {
      var f = c.length;
      var p;
      for (d = 0; d < f; d++) {
        if (c[d].once) {
          this.removeListener(e, c[d].fn, undefined, true);
        }
        switch (l) {
          case 1:
            c[d].fn.call(c[d].context);
            break;
          case 2:
            c[d].fn.call(c[d].context, t);
            break;
          case 3:
            c[d].fn.call(c[d].context, t, n);
            break;
          case 4:
            c[d].fn.call(c[d].context, t, n, i);
            break;
          default:
            if (!u) {
              p = 1;
              u = Array(l - 1);
              for (; p < l; p++) {
                u[p - 1] = arguments[p];
              }
            }
            c[d].fn.apply(c[d].context, u);
        }
      }
    }
    return true;
  };
  c.prototype.on = function (e, t, n) {
    return o(this, e, t, n, false);
  };
  c.prototype.once = function (e, t, n) {
    return o(this, e, t, n, true);
  };
  c.prototype.removeListener = function (e, t, n, i) {
    var a = r ? r + e : e;
    if (!this._events[a]) {
      return this;
    }
    if (!t) {
      s(this, a);
      return this;
    }
    var o = this._events[a];
    if (o.fn) {
      if (o.fn === t && (!i || !!o.once) && (!n || o.context === n)) {
        s(this, a);
      }
    } else {
      for (var c = 0, l = [], u = o.length; c < u; c++) {
        if (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) {
          l.push(o[c]);
        }
      }
      if (l.length) {
        this._events[a] = l.length === 1 ? l[0] : l;
      } else {
        s(this, a);
      }
    }
    return this;
  };
  c.prototype.removeAllListeners = function (e) {
    var t;
    if (e) {
      t = r ? r + e : e;
      if (this._events[t]) {
        s(this, t);
      }
    } else {
      this._events = new i();
      this._eventsCount = 0;
    }
    return this;
  };
  c.prototype.off = c.prototype.removeListener;
  c.prototype.addListener = c.prototype.on;
  c.prefixed = r;
  c.EventEmitter = c;
  if (t !== undefined) {
    t.exports = c;
  }
})()).default)();
var YD = `recharts.syncMouseEvents`;
function XD(e) {
  "@babel/helpers - typeof";

  XD = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return XD(e);
}
function ZD(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function QD(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, tO(r.key), r);
  }
}
function $D(e, t, n) {
  if (t) {
    QD(e.prototype, t);
  }
  if (n) {
    QD(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function eO(e, t, n) {
  t = tO(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function tO(e) {
  var t = nO(e, `string`);
  if (XD(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function nO(e, t) {
  if (XD(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (XD(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var rO = function () {
  function e() {
    ZD(this, e);
    eO(this, `activeIndex`, 0);
    eO(this, `coordinateList`, []);
    eO(this, `layout`, `horizontal`);
  }
  return $D(e, [{
    key: `setDetails`,
    value: function (e) {
      var t = e.coordinateList;
      var n = t === undefined ? null : t;
      var r = e.container;
      var i = r === undefined ? null : r;
      var a = e.layout;
      var o = a === undefined ? null : a;
      var s = e.offset;
      var c = s === undefined ? null : s;
      var l = e.mouseHandlerCallback;
      var u = l === undefined ? null : l;
      this.coordinateList = n ?? this.coordinateList ?? [];
      this.container = i ?? this.container;
      this.layout = o ?? this.layout;
      this.offset = c ?? this.offset;
      this.mouseHandlerCallback = u ?? this.mouseHandlerCallback;
      this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1);
    }
  }, {
    key: `focus`,
    value: function () {
      this.spoofMouse();
    }
  }, {
    key: `keyboardEvent`,
    value: function (e) {
      if (this.coordinateList.length !== 0) {
        switch (e.key) {
          case `ArrowRight`:
            if (this.layout !== `horizontal`) {
              return;
            }
            this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1);
            this.spoofMouse();
            break;
          case `ArrowLeft`:
            if (this.layout !== `horizontal`) {
              return;
            }
            this.activeIndex = Math.max(this.activeIndex - 1, 0);
            this.spoofMouse();
        }
      }
    }
  }, {
    key: `setIndex`,
    value: function (e) {
      this.activeIndex = e;
    }
  }, {
    key: `spoofMouse`,
    value: function () {
      if (this.layout === `horizontal` && this.coordinateList.length !== 0) {
        var e = this.container.getBoundingClientRect();
        var t = e.x;
        var n = e.y;
        var r = e.height;
        var i = this.coordinateList[this.activeIndex].coordinate;
        var a = window?.scrollX || 0;
        var o = window?.scrollY || 0;
        var s = t + i + a;
        var c = n + this.offset.top + r / 2 + o;
        this.mouseHandlerCallback({
          pageX: s,
          pageY: c
        });
      }
    }
  }]);
}();
function iO(e, t, n) {
  if (n === `number` && t === true && Array.isArray(e)) {
    var r = e?.[0];
    var i = e?.[1];
    if (r && i && F(r) && F(i)) {
      return true;
    }
  }
  return false;
}
function aO(e, t, n, r) {
  var i = r / 2;
  return {
    stroke: `none`,
    fill: `#ccc`,
    x: e === `horizontal` ? t.x - i : n.left + 0.5,
    y: e === `horizontal` ? n.top + 0.5 : t.y - i,
    width: e === `horizontal` ? r : n.width - 1,
    height: e === `horizontal` ? n.height - 1 : r
  };
}
function oO(e) {
  var t = e.cx;
  var n = e.cy;
  var r = e.radius;
  var i = e.startAngle;
  var a = e.endAngle;
  return {
    points: [f_(t, n, r, i), f_(t, n, r, a)],
    cx: t,
    cy: n,
    radius: r,
    startAngle: i,
    endAngle: a
  };
}
function sO(e, t, n) {
  var r;
  var i;
  var a;
  var o;
  if (e === `horizontal`) {
    r = t.x;
    a = r;
    i = n.top;
    o = n.top + n.height;
  } else if (e === `vertical`) {
    i = t.y;
    o = i;
    r = n.left;
    a = n.left + n.width;
  } else if (t.cx != null && t.cy != null) {
    if (e === `centric`) {
      var s = t.cx;
      var c = t.cy;
      var l = t.innerRadius;
      var u = t.outerRadius;
      var d = t.angle;
      var f = f_(s, c, l, d);
      var p = f_(s, c, u, d);
      r = f.x;
      i = f.y;
      a = p.x;
      o = p.y;
    } else {
      return oO(t);
    }
  }
  return [{
    x: r,
    y: i
  }, {
    x: a,
    y: o
  }];
}
function cO(e) {
  "@babel/helpers - typeof";

  cO = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return cO(e);
}
function lO(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function uO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      lO(Object(n), true).forEach(function (t) {
        dO(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      lO(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function dO(e, t, n) {
  t = fO(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function fO(e) {
  var t = pO(e, `string`);
  if (cO(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function pO(e, t) {
  if (cO(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (cO(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function mO(e) {
  var t = e.element;
  var n = e.tooltipEventType;
  var r = e.isActive;
  var i = e.activeCoordinate;
  var a = e.activePayload;
  var o = e.offset;
  var c = e.activeTooltipIndex;
  var l = e.tooltipAxisBandSize;
  var u = e.layout;
  var d = e.chartName;
  var f = t.props.cursor ?? t.type.defaultProps?.cursor;
  if (!t || !f || !r || !i || d !== `ScatterChart` && n !== `axis`) {
    return null;
  }
  var p;
  var m = Iv;
  if (d === `ScatterChart`) {
    p = i;
    m = Gx;
  } else if (d === `BarChart`) {
    p = aO(u, i, o, l);
    m = jx;
  } else if (u === `radial`) {
    var h = oO(i);
    var g = h.cx;
    var _ = h.cy;
    var v = h.radius;
    p = {
      cx: g,
      cy: _,
      startAngle: h.startAngle,
      endAngle: h.endAngle,
      innerRadius: v,
      outerRadius: v
    };
    m = Sv;
  } else {
    p = {
      points: sO(u, i, o)
    };
    m = Iv;
  }
  var y = uO(uO(uO(uO({
    stroke: `#ccc`,
    pointerEvents: `none`
  }, o), p), z(f, false)), {}, {
    payload: a,
    payloadIndex: c,
    className: s(`recharts-tooltip-cursor`, f.className)
  });
  if ((0, L.isValidElement)(f)) {
    return (0, L.cloneElement)(f, y);
  } else {
    return (0, L.createElement)(m, y);
  }
}
var hO = [`item`];
var gO = [`children`, `className`, `width`, `height`, `style`, `compact`, `title`, `desc`];
function _O(e) {
  "@babel/helpers - typeof";

  _O = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return _O(e);
}
function vO() {
  vO = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) {
        if (Object.prototype.hasOwnProperty.call(n, r)) {
          e[r] = n[r];
        }
      }
    }
    return e;
  };
  return vO.apply(this, arguments);
}
function yO(e, t) {
  return SO(e) || xO(e, t) || LO(e, t) || bO();
}
function bO() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xO(e, t) {
  var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
  if (n != null) {
    var r;
    var i;
    var a;
    var o;
    var s = [];
    var c = true;
    var l = false;
    try {
      a = (n = n.call(e)).next;
      if (t === 0) {
        if (Object(n) !== n) {
          return;
        }
        c = false;
      } else {
        for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
      }
    } catch (e) {
      l = true;
      i = e;
    } finally {
      try {
        if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
          return;
        }
      } finally {
        if (l) {
          throw i;
        }
      }
    }
    return s;
  }
}
function SO(e) {
  if (Array.isArray(e)) {
    return e;
  }
}
function CO(e, t) {
  if (e == null) {
    return {};
  }
  var n = wO(e, t);
  var r;
  var i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++) {
      r = a[i];
      if (!(t.indexOf(r) >= 0)) {
        if (Object.prototype.propertyIsEnumerable.call(e, r)) {
          n[r] = e[r];
        }
      }
    }
  }
  return n;
}
function wO(e, t) {
  if (e == null) {
    return {};
  }
  var n = {};
  for (var r in e) {
    if (Object.prototype.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) >= 0) {
        continue;
      }
      n[r] = e[r];
    }
  }
  return n;
}
function TO(e, t) {
  if (!(e instanceof t)) {
    throw TypeError(`Cannot call a class as a function`);
  }
}
function EO(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    r.enumerable = r.enumerable || false;
    r.configurable = true;
    if (`value` in r) {
      r.writable = true;
    }
    Object.defineProperty(e, HO(r.key), r);
  }
}
function DO(e, t, n) {
  if (t) {
    EO(e.prototype, t);
  }
  if (n) {
    EO(e, n);
  }
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  return e;
}
function OO(e, t, n) {
  t = MO(t);
  return kO(e, jO() ? Reflect.construct(t, n || [], MO(e).constructor) : t.apply(e, n));
}
function kO(e, t) {
  if (t && (_O(t) === `object` || typeof t == `function`)) {
    return t;
  }
  if (t !== undefined) {
    throw TypeError(`Derived constructors may only return object or undefined`);
  }
  return AO(e);
}
function AO(e) {
  if (e === undefined) {
    throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
  }
  return e;
}
function jO() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch {}
  return (jO = function () {
    return !!e;
  })();
}
function MO(e) {
  MO = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  };
  return MO(e);
}
function NO(e, t) {
  if (typeof t != `function` && t !== null) {
    throw TypeError(`Super expression must either be null or a function`);
  }
  e.prototype = Object.create(t && t.prototype, {
    constructor: {
      value: e,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(e, "prototype", {
    writable: false
  });
  if (t) {
    PO(e, t);
  }
}
function PO(e, t) {
  PO = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
    e.__proto__ = t;
    return e;
  };
  return PO(e, t);
}
function FO(e) {
  return zO(e) || RO(e) || LO(e) || IO();
}
function IO() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function LO(e, t) {
  if (e) {
    if (typeof e == `string`) {
      return BO(e, t);
    }
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (n === `Object` && e.constructor) {
      n = e.constructor.name;
    }
    if (n === `Map` || n === `Set`) {
      return Array.from(e);
    }
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) {
      return BO(e, t);
    }
  }
}
function RO(e) {
  if (typeof Symbol < `u` && e[Symbol.iterator] != null || e[`@@iterator`] != null) {
    return Array.from(e);
  }
}
function zO(e) {
  if (Array.isArray(e)) {
    return BO(e);
  }
}
function BO(e, t) {
  if (t == null || t > e.length) {
    t = e.length;
  }
  for (var n = 0, r = Array(t); n < t; n++) {
    r[n] = e[n];
  }
  return r;
}
function VO(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    if (t) {
      r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      });
    }
    n.push.apply(n, r);
  }
  return n;
}
function Z(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    if (t % 2) {
      VO(Object(n), true).forEach(function (t) {
        Q(e, t, n[t]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(e, Object.getOwnPropertyDescriptors(n));
    } else {
      VO(Object(n)).forEach(function (t) {
        Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
      });
    }
  }
  return e;
}
function Q(e, t, n) {
  t = HO(t);
  if (t in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
function HO(e) {
  var t = UO(e, `string`);
  if (_O(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function UO(e, t) {
  if (_O(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (_O(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var WO = {
  xAxis: [`bottom`, `top`],
  yAxis: [`left`, `right`]
};
var GO = {
  width: `100%`,
  height: `100%`
};
var KO = {
  x: 0,
  y: 0
};
function qO(e) {
  return e;
}
function JO(e, t) {
  if (t === `horizontal`) {
    return e.x;
  } else if (t === `vertical`) {
    return e.y;
  } else if (t === `centric`) {
    return e.angle;
  } else {
    return e.radius;
  }
}
function YO(e, t, n, r) {
  var i = t.find(function (e) {
    return e && e.index === n;
  });
  if (i) {
    if (e === `horizontal`) {
      return {
        x: i.coordinate,
        y: r.y
      };
    }
    if (e === `vertical`) {
      return {
        x: r.x,
        y: i.coordinate
      };
    }
    if (e === `centric`) {
      var a = i.coordinate;
      var o = r.radius;
      return Z(Z(Z({}, r), f_(r.cx, r.cy, o, a)), {}, {
        angle: a,
        radius: o
      });
    }
    var s = i.coordinate;
    var c = r.angle;
    return Z(Z(Z({}, r), f_(r.cx, r.cy, s, c)), {}, {
      angle: c,
      radius: s
    });
  }
  return KO;
}
function XO(e, t) {
  var n = t.graphicalItems;
  var r = t.dataStartIndex;
  var i = t.dataEndIndex;
  var a = (n ?? []).reduce(function (e, t) {
    var n = t.props.data;
    if (n && n.length) {
      return [].concat(FO(e), FO(n));
    } else {
      return e;
    }
  }, []);
  if (a.length > 0) {
    return a;
  } else if (e && e.length && F(r) && F(i)) {
    return e.slice(r, i + 1);
  } else {
    return [];
  }
}
function ZO(e) {
  if (e === `number`) {
    return [0, `auto`];
  } else {
    return undefined;
  }
}
function QO(e, t, n, r) {
  var i = e.graphicalItems;
  var a = e.tooltipAxis;
  var o = XO(t, e);
  if (n < 0 || !i || !i.length || n >= o.length) {
    return null;
  } else {
    return i.reduce(function (i, s) {
      var c = s.props.data ?? t;
      if (c && e.dataStartIndex + e.dataEndIndex !== 0 && e.dataEndIndex - e.dataStartIndex >= n) {
        c = c.slice(e.dataStartIndex, e.dataEndIndex + 1);
      }
      var l = a.dataKey && !a.allowDuplicatedCategory ? ut(c === undefined ? o : c, a.dataKey, r) : c && c[n] || o[n];
      if (l) {
        return [].concat(FO(i), [r_(s, l)]);
      } else {
        return i;
      }
    }, []);
  }
}
function $O(e, t, n, r) {
  var i = r || {
    x: e.chartX,
    y: e.chartY
  };
  var a = JO(i, n);
  var o = e.orderedTooltipTicks;
  var s = e.tooltipAxis;
  var c = e.tooltipTicks;
  var l = wg(a, o, c, s);
  if (l >= 0 && c) {
    var u = c[l] && c[l].value;
    return {
      activeTooltipIndex: l,
      activeLabel: u,
      activePayload: QO(e, t, l, u),
      activeCoordinate: YO(n, o, l, i)
    };
  }
  return null;
}
function ek(e, t) {
  var n = t.axes;
  var r = t.graphicalItems;
  var i = t.axisType;
  var a = t.axisIdKey;
  var o = t.stackGroups;
  var s = t.dataStartIndex;
  var c = t.dataEndIndex;
  var l = e.layout;
  var u = e.children;
  var d = e.stackOffset;
  var f = Ng(l, i);
  return n.reduce(function (t, n) {
    var p = n.type.defaultProps === undefined ? n.props : Z(Z({}, n.type.defaultProps), n.props);
    var m = p.type;
    var h = p.dataKey;
    var g = p.allowDataOverflow;
    var _ = p.allowDuplicatedCategory;
    var v = p.scale;
    var y = p.ticks;
    var b = p.includeHidden;
    var x = p[a];
    if (t[x]) {
      return t;
    }
    var S = XO(e.data, {
      graphicalItems: r.filter(function (e) {
        return (a in e.props ? e.props[a] : e.type.defaultProps?.[a]) === x;
      }),
      dataStartIndex: s,
      dataEndIndex: c
    });
    var C = S.length;
    var w;
    var T;
    var E;
    if (iO(p.domain, g, m)) {
      w = e_(p.domain, null, g);
      if (f && (m === `number` || v !== `auto`)) {
        E = Cg(S, h, `category`);
      }
    }
    var D = ZO(m);
    if (!w || w.length === 0) {
      var O = p.domain ?? D;
      if (h) {
        w = Cg(S, h, m);
        if (m === `category` && f) {
          var k = ct(w);
          if (_ && k) {
            T = w;
            w = (0, YS.default)(0, C);
          } else if (!_) {
            w = n_(O, w, n).reduce(function (e, t) {
              if (e.indexOf(t) >= 0) {
                return e;
              } else {
                return [].concat(FO(e), [t]);
              }
            }, []);
          }
        } else if (m === `category`) {
          w = _ ? w.filter(function (e) {
            return e !== `` && !(0, P.default)(e);
          }) : n_(O, w, n).reduce(function (e, t) {
            if (e.indexOf(t) >= 0 || t === `` || (0, P.default)(t)) {
              return e;
            } else {
              return [].concat(FO(e), [t]);
            }
          }, []);
        } else if (m === `number`) {
          var A = jg(S, r.filter(function (e) {
            var t = a in e.props ? e.props[a] : e.type.defaultProps?.[a];
            var n = `hide` in e.props ? e.props.hide : e.type.defaultProps?.hide;
            return t === x && (b || !n);
          }), h, i, l);
          if (A) {
            w = A;
          }
        }
        if (f && (m === `number` || v !== `auto`)) {
          E = Cg(S, h, `category`);
        }
      } else {
        w = f ? (0, YS.default)(0, C) : o && o[x] && o[x].hasStack && m === `number` ? d === `expand` ? [0, 1] : Zg(o[x].stackGroups, s, c) : Mg(S, r.filter(function (e) {
          var t = a in e.props ? e.props[a] : e.type.defaultProps[a];
          var n = `hide` in e.props ? e.props.hide : e.type.defaultProps.hide;
          return t === x && (b || !n);
        }), m, l, true);
      }
      if (m === `number`) {
        w = qD(u, w, x, i, y);
        if (O) {
          w = e_(O, w, g);
        }
      } else if (m === `category` && O) {
        var j = O;
        if (w.every(function (e) {
          return j.indexOf(e) >= 0;
        })) {
          w = j;
        }
      }
    }
    return Z(Z({}, t), {}, Q({}, x, Z(Z({}, p), {}, {
      axisType: i,
      domain: w,
      categoricalDomain: E,
      duplicateDomain: T,
      originalDomain: p.domain ?? D,
      isCategorical: f,
      layout: l
    })));
  }, {});
}
function tk(e, t) {
  var n = t.graphicalItems;
  var r = t.Axis;
  var i = t.axisType;
  var a = t.axisIdKey;
  var o = t.stackGroups;
  var s = t.dataStartIndex;
  var c = t.dataEndIndex;
  var l = e.layout;
  var u = e.children;
  var d = XO(e.data, {
    graphicalItems: n,
    dataStartIndex: s,
    dataEndIndex: c
  });
  var f = d.length;
  var p = Ng(l, i);
  var m = -1;
  return n.reduce(function (e, t) {
    var h = (t.type.defaultProps === undefined ? t.props : Z(Z({}, t.type.defaultProps), t.props))[a];
    var g = ZO(`number`);
    if (!e[h]) {
      m++;
      var _;
      if (p) {
        _ = (0, YS.default)(0, f);
      } else if (o && o[h] && o[h].hasStack) {
        _ = Zg(o[h].stackGroups, s, c);
        _ = qD(u, _, h, i);
      } else {
        _ = e_(g, Mg(d, n.filter(function (e) {
          var t = a in e.props ? e.props[a] : e.type.defaultProps?.[a];
          var n = `hide` in e.props ? e.props.hide : e.type.defaultProps?.hide;
          return t === h && !n;
        }), `number`, l), r.defaultProps.allowDataOverflow);
        _ = qD(u, _, h, i);
      }
      return Z(Z({}, e), {}, Q({}, h, Z(Z({
        axisType: i
      }, r.defaultProps), {}, {
        hide: true,
        orientation: (0, $e.default)(WO, `${i}.${m % 2}`, null),
        domain: _,
        originalDomain: g,
        isCategorical: p,
        layout: l
      })));
    }
    return e;
  }, {});
}
function nk(e, t) {
  var n = t.axisType;
  var r = n === undefined ? `xAxis` : n;
  var i = t.AxisComp;
  var a = t.graphicalItems;
  var o = t.stackGroups;
  var s = t.dataStartIndex;
  var c = t.dataEndIndex;
  var l = e.children;
  var u = `${r}Id`;
  var d = Nt(l, i);
  var f = {};
  if (d && d.length) {
    f = ek(e, {
      axes: d,
      graphicalItems: a,
      axisType: r,
      axisIdKey: u,
      stackGroups: o,
      dataStartIndex: s,
      dataEndIndex: c
    });
  } else if (a && a.length) {
    f = tk(e, {
      Axis: i,
      graphicalItems: a,
      axisType: r,
      axisIdKey: u,
      stackGroups: o,
      dataStartIndex: s,
      dataEndIndex: c
    });
  }
  return f;
}
function rk(e) {
  var t = st(e);
  var n = Fg(t, false, true);
  return {
    tooltipTicks: n,
    orderedTooltipTicks: (0, So.default)(n, function (e) {
      return e.coordinate;
    }),
    tooltipAxis: t,
    tooltipAxisBandSize: t_(t, n)
  };
}
function ik(e) {
  var t = e.children;
  var n = e.defaultShowTooltip;
  var r = Pt(t, hC);
  var i = 0;
  var a = 0;
  if (e.data && e.data.length !== 0) {
    a = e.data.length - 1;
  }
  if (r && r.props) {
    if (r.props.startIndex >= 0) {
      i = r.props.startIndex;
    }
    if (r.props.endIndex >= 0) {
      a = r.props.endIndex;
    }
  }
  return {
    chartX: 0,
    chartY: 0,
    dataStartIndex: i,
    dataEndIndex: a,
    activeTooltipIndex: -1,
    isTooltipActive: !!n
  };
}
function ak(e) {
  if (!e || !e.length) {
    return false;
  } else {
    return e.some(function (e) {
      var t = kt(e && e.type);
      return t && t.indexOf(`Bar`) >= 0;
    });
  }
}
function ok(e) {
  if (e === `horizontal`) {
    return {
      numericAxisName: `yAxis`,
      cateAxisName: `xAxis`
    };
  } else if (e === `vertical`) {
    return {
      numericAxisName: `xAxis`,
      cateAxisName: `yAxis`
    };
  } else if (e === `centric`) {
    return {
      numericAxisName: `radiusAxis`,
      cateAxisName: `angleAxis`
    };
  } else {
    return {
      numericAxisName: `angleAxis`,
      cateAxisName: `radiusAxis`
    };
  }
}
function sk(e, t) {
  var n = e.props;
  var r = e.graphicalItems;
  var i = e.xAxisMap;
  var a = i === undefined ? {} : i;
  var o = e.yAxisMap;
  var s = o === undefined ? {} : o;
  var c = n.width;
  var l = n.height;
  var u = n.children;
  var d = n.margin || {};
  var f = Pt(u, hC);
  var p = Pt(u, $a);
  var m = Object.keys(s).reduce(function (e, t) {
    var n = s[t];
    var r = n.orientation;
    if (!n.mirror && !n.hide) {
      return Z(Z({}, e), {}, Q({}, r, e[r] + n.width));
    } else {
      return e;
    }
  }, {
    left: d.left || 0,
    right: d.right || 0
  });
  var h = Z(Z({}, Object.keys(a).reduce(function (e, t) {
    var n = a[t];
    var r = n.orientation;
    if (!n.mirror && !n.hide) {
      return Z(Z({}, e), {}, Q({}, r, (0, $e.default)(e, `${r}`) + n.height));
    } else {
      return e;
    }
  }, {
    top: d.top || 0,
    bottom: d.bottom || 0
  })), m);
  var g = h.bottom;
  if (f) {
    h.bottom += f.props.height || hC.defaultProps.height;
  }
  if (p && t) {
    h = Og(h, r, n, t);
  }
  var _ = c - h.left - h.right;
  var v = l - h.top - h.bottom;
  return Z(Z({
    brushBottom: g
  }, h), {}, {
    width: Math.max(_, 0),
    height: Math.max(v, 0)
  });
}
function ck(e, t) {
  if (t === `xAxis`) {
    return e[t].width;
  }
  if (t === `yAxis`) {
    return e[t].height;
  }
}
var lk = function (e) {
  var t = e.chartName;
  var n = e.GraphicalChild;
  var r = e.defaultTooltipEventType;
  var i = r === undefined ? `axis` : r;
  var a = e.validateTooltipEventTypes;
  var o = a === undefined ? [`axis`] : a;
  var c = e.axisComponents;
  var l = e.legendContent;
  var u = e.formatAxisMap;
  var d = e.defaultProps;
  function f(e, t) {
    var n = t.graphicalItems;
    var r = t.stackGroups;
    var i = t.offset;
    var a = t.updateId;
    var o = t.dataStartIndex;
    var s = t.dataEndIndex;
    var l = e.barSize;
    var u = e.layout;
    var d = e.barGap;
    var f = e.barCategoryGap;
    var p = e.maxBarSize;
    var m = ok(u);
    var h = m.numericAxisName;
    var g = m.cateAxisName;
    var _ = ak(n);
    var v = [];
    n.forEach(function (n, m) {
      var y = XO(e.data, {
        graphicalItems: [n],
        dataStartIndex: o,
        dataEndIndex: s
      });
      var b = n.type.defaultProps === undefined ? n.props : Z(Z({}, n.type.defaultProps), n.props);
      var x = b.dataKey;
      var S = b.maxBarSize;
      var C = b[`${h}Id`];
      var w = b[`${g}Id`];
      var T = c.reduce(function (e, n) {
        var r = t[`${n.axisType}Map`];
        var i = b[`${n.axisType}Id`];
        if ((!r || !r[i]) && n.axisType !== `zAxis`) {
          Oh(false);
        }
        var a = r[i];
        return Z(Z({}, e), {}, Q(Q({}, n.axisType, a), `${n.axisType}Ticks`, Fg(a)));
      }, {});
      var E = T[g];
      var D = T[`${g}Ticks`];
      var O = r && r[C] && r[C].hasStack && Yg(n, r[C].stackGroups);
      var k = kt(n.type).indexOf(`Bar`) >= 0;
      var A = t_(E, D);
      var j = [];
      var ee = _ && Eg({
        barSize: l,
        stackGroups: r,
        totalSize: ck(T, g)
      });
      if (k) {
        var M = (0, P.default)(S) ? p : S;
        var N = t_(E, D, true) ?? M ?? 0;
        j = Dg({
          barGap: d,
          barCategoryGap: f,
          bandSize: N === A ? A : N,
          sizeList: ee[w],
          maxBarSize: M
        });
        if (N !== A) {
          j = j.map(function (e) {
            return Z(Z({}, e), {}, {
              position: Z(Z({}, e.position), {}, {
                offset: e.position.offset - N / 2
              })
            });
          });
        }
      }
      var te = n && n.type && n.type.getComposedData;
      if (te) {
        v.push({
          props: Z(Z({}, te(Z(Z({}, T), {}, {
            displayedData: y,
            props: e,
            dataKey: x,
            item: n,
            bandSize: A,
            barPosition: j,
            offset: i,
            stackedData: O,
            layout: u,
            dataStartIndex: o,
            dataEndIndex: s
          }))), {}, Q(Q(Q({
            key: n.key || `item-${m}`
          }, h, T[h]), g, T[g]), `animationId`, a)),
          childIndex: Ut(n, e.children),
          item: n
        });
      }
    });
    return v;
  }
  function p(e, r) {
    var i = e.props;
    var a = e.dataStartIndex;
    var o = e.dataEndIndex;
    var s = e.updateId;
    if (!Ft({
      props: i
    })) {
      return null;
    }
    var l = i.children;
    var d = i.layout;
    var p = i.stackOffset;
    var m = i.data;
    var h = i.reverseStackOrder;
    var g = ok(d);
    var _ = g.numericAxisName;
    var v = g.cateAxisName;
    var y = Nt(l, n);
    var b = Gg(m, y, `${_}Id`, `${v}Id`, p, h);
    var x = c.reduce(function (e, t) {
      var n = `${t.axisType}Map`;
      return Z(Z({}, e), {}, Q({}, n, nk(i, Z(Z({}, t), {}, {
        graphicalItems: y,
        stackGroups: t.axisType === _ && b,
        dataStartIndex: a,
        dataEndIndex: o
      }))));
    }, {});
    var S = sk(Z(Z({}, x), {}, {
      props: i,
      graphicalItems: y
    }), r?.legendBBox);
    Object.keys(x).forEach(function (e) {
      x[e] = u(i, x[e], S, e.replace(`Map`, ``), t);
    });
    var C = x[`${v}Map`];
    var w = rk(C);
    return Z(Z({
      formattedGraphicalItems: f(i, Z(Z({}, x), {}, {
        dataStartIndex: a,
        dataEndIndex: o,
        updateId: s,
        graphicalItems: y,
        stackGroups: b,
        offset: S
      })),
      graphicalItems: y,
      offset: S,
      stackGroups: b
    }, w), x);
  }
  var m = function (e) {
    function n(e) {
      var r;
      TO(this, n);
      r = OO(this, n, [e]);
      Q(r, `eventEmitterSymbol`, Symbol(`rechartsEventEmitter`));
      Q(r, `accessibilityManager`, new rO());
      Q(r, `handleLegendBBoxUpdate`, function (e) {
        if (e) {
          var t = r.state;
          var n = t.dataStartIndex;
          var i = t.dataEndIndex;
          var a = t.updateId;
          r.setState(Z({
            legendBBox: e
          }, p({
            props: r.props,
            dataStartIndex: n,
            dataEndIndex: i,
            updateId: a
          }, Z(Z({}, r.state), {}, {
            legendBBox: e
          }))));
        }
      });
      Q(r, `handleReceiveSyncEvent`, function (e, t, n) {
        if (r.props.syncId === e) {
          if (n === r.eventEmitterSymbol && typeof r.props.syncMethod != `function`) {
            return;
          }
          r.applySyncEvent(t);
        }
      });
      Q(r, `handleBrushChange`, function (e) {
        var t = e.startIndex;
        var n = e.endIndex;
        if (t !== r.state.dataStartIndex || n !== r.state.dataEndIndex) {
          var i = r.state.updateId;
          r.setState(function () {
            return Z({
              dataStartIndex: t,
              dataEndIndex: n
            }, p({
              props: r.props,
              dataStartIndex: t,
              dataEndIndex: n,
              updateId: i
            }, r.state));
          });
          r.triggerSyncEvent({
            dataStartIndex: t,
            dataEndIndex: n
          });
        }
      });
      Q(r, `handleMouseEnter`, function (e) {
        var t = r.getMouseInfo(e);
        if (t) {
          var n = Z(Z({}, t), {}, {
            isTooltipActive: true
          });
          r.setState(n);
          r.triggerSyncEvent(n);
          var i = r.props.onMouseEnter;
          if ((0, R.default)(i)) {
            i(n, e);
          }
        }
      });
      Q(r, `triggeredAfterMouseMove`, function (e) {
        var t = r.getMouseInfo(e);
        var n = t ? Z(Z({}, t), {}, {
          isTooltipActive: true
        }) : {
          isTooltipActive: false
        };
        r.setState(n);
        r.triggerSyncEvent(n);
        var i = r.props.onMouseMove;
        if ((0, R.default)(i)) {
          i(n, e);
        }
      });
      Q(r, `handleItemMouseEnter`, function (e) {
        r.setState(function () {
          return {
            isTooltipActive: true,
            activeItem: e,
            activePayload: e.tooltipPayload,
            activeCoordinate: e.tooltipPosition || {
              x: e.cx,
              y: e.cy
            }
          };
        });
      });
      Q(r, `handleItemMouseLeave`, function () {
        r.setState(function () {
          return {
            isTooltipActive: false
          };
        });
      });
      Q(r, `handleMouseMove`, function (e) {
        e.persist();
        r.throttleTriggeredAfterMouseMove(e);
      });
      Q(r, `handleMouseLeave`, function (e) {
        r.throttleTriggeredAfterMouseMove.cancel();
        var t = {
          isTooltipActive: false
        };
        r.setState(t);
        r.triggerSyncEvent(t);
        var n = r.props.onMouseLeave;
        if ((0, R.default)(n)) {
          n(t, e);
        }
      });
      Q(r, `handleOuterEvent`, function (e) {
        var t = Ht(e);
        var n = (0, $e.default)(r.props, `${t}`);
        if (t && (0, R.default)(n)) {
          n((/.*touch.*/i.test(t) ? r.getMouseInfo(e.changedTouches[0]) : r.getMouseInfo(e)) ?? {}, e);
        }
      });
      Q(r, `handleClick`, function (e) {
        var t = r.getMouseInfo(e);
        if (t) {
          var n = Z(Z({}, t), {}, {
            isTooltipActive: true
          });
          r.setState(n);
          r.triggerSyncEvent(n);
          var i = r.props.onClick;
          if ((0, R.default)(i)) {
            i(n, e);
          }
        }
      });
      Q(r, `handleMouseDown`, function (e) {
        var t = r.props.onMouseDown;
        if ((0, R.default)(t)) {
          t(r.getMouseInfo(e), e);
        }
      });
      Q(r, `handleMouseUp`, function (e) {
        var t = r.props.onMouseUp;
        if ((0, R.default)(t)) {
          t(r.getMouseInfo(e), e);
        }
      });
      Q(r, `handleTouchMove`, function (e) {
        if (e.changedTouches != null && e.changedTouches.length > 0) {
          r.throttleTriggeredAfterMouseMove(e.changedTouches[0]);
        }
      });
      Q(r, `handleTouchStart`, function (e) {
        if (e.changedTouches != null && e.changedTouches.length > 0) {
          r.handleMouseDown(e.changedTouches[0]);
        }
      });
      Q(r, `handleTouchEnd`, function (e) {
        if (e.changedTouches != null && e.changedTouches.length > 0) {
          r.handleMouseUp(e.changedTouches[0]);
        }
      });
      Q(r, `handleDoubleClick`, function (e) {
        var t = r.props.onDoubleClick;
        if ((0, R.default)(t)) {
          t(r.getMouseInfo(e), e);
        }
      });
      Q(r, `handleContextMenu`, function (e) {
        var t = r.props.onContextMenu;
        if ((0, R.default)(t)) {
          t(r.getMouseInfo(e), e);
        }
      });
      Q(r, `triggerSyncEvent`, function (e) {
        if (r.props.syncId !== undefined) {
          JD.emit(YD, r.props.syncId, e, r.eventEmitterSymbol);
        }
      });
      Q(r, `applySyncEvent`, function (e) {
        var t = r.props;
        var n = t.layout;
        var i = t.syncMethod;
        var a = r.state.updateId;
        var o = e.dataStartIndex;
        var s = e.dataEndIndex;
        if (e.dataStartIndex !== undefined || e.dataEndIndex !== undefined) {
          r.setState(Z({
            dataStartIndex: o,
            dataEndIndex: s
          }, p({
            props: r.props,
            dataStartIndex: o,
            dataEndIndex: s,
            updateId: a
          }, r.state)));
        } else if (e.activeTooltipIndex !== undefined) {
          var c = e.chartX;
          var l = e.chartY;
          var u = e.activeTooltipIndex;
          var d = r.state;
          var f = d.offset;
          var m = d.tooltipTicks;
          if (!f) {
            return;
          }
          if (typeof i == `function`) {
            u = i(m, e);
          } else if (i === `value`) {
            u = -1;
            for (var h = 0; h < m.length; h++) {
              if (m[h].value === e.activeLabel) {
                u = h;
                break;
              }
            }
          }
          var g = Z(Z({}, f), {}, {
            x: f.left,
            y: f.top
          });
          var _ = Math.min(c, g.x + g.width);
          var v = Math.min(l, g.y + g.height);
          var y = m[u] && m[u].value;
          var b = QO(r.state, r.props.data, u);
          var x = m[u] ? {
            x: n === `horizontal` ? m[u].coordinate : _,
            y: n === `horizontal` ? v : m[u].coordinate
          } : KO;
          r.setState(Z(Z({}, e), {}, {
            activeLabel: y,
            activeCoordinate: x,
            activePayload: b,
            activeTooltipIndex: u
          }));
        } else {
          r.setState(e);
        }
      });
      Q(r, `renderCursor`, function (e) {
        var n = r.state;
        var i = n.isTooltipActive;
        var a = n.activeCoordinate;
        var o = n.activePayload;
        var s = n.offset;
        var c = n.activeTooltipIndex;
        var l = n.tooltipAxisBandSize;
        var u = r.getTooltipEventType();
        var d = e.props.active ?? i;
        var f = r.props.layout;
        var p = e.key || `_recharts-cursor`;
        return L.createElement(mO, {
          key: p,
          activeCoordinate: a,
          activePayload: o,
          activeTooltipIndex: c,
          chartName: t,
          element: e,
          isActive: d,
          layout: f,
          offset: s,
          tooltipAxisBandSize: l,
          tooltipEventType: u
        });
      });
      Q(r, `renderPolarAxis`, function (e, t, n) {
        var i = (0, $e.default)(e, `type.axisType`);
        var a = (0, $e.default)(r.state, `${i}Map`);
        var o = e.type.defaultProps;
        var c = o === undefined ? e.props : Z(Z({}, o), e.props);
        var l = a && a[c[`${i}Id`]];
        return (0, L.cloneElement)(e, Z(Z({}, l), {}, {
          className: s(i, l.className),
          key: e.key || `${t}-${n}`,
          ticks: Fg(l, true)
        }));
      });
      Q(r, `renderPolarGrid`, function (e) {
        var t = e.props;
        var n = t.radialLines;
        var i = t.polarAngles;
        var a = t.polarRadius;
        var o = r.state;
        var s = o.radiusAxisMap;
        var c = o.angleAxisMap;
        var l = st(s);
        var u = st(c);
        var d = u.cx;
        var f = u.cy;
        var p = u.innerRadius;
        var m = u.outerRadius;
        return (0, L.cloneElement)(e, {
          polarAngles: Array.isArray(i) ? i : Fg(u, true).map(function (e) {
            return e.coordinate;
          }),
          polarRadius: Array.isArray(a) ? a : Fg(l, true).map(function (e) {
            return e.coordinate;
          }),
          cx: d,
          cy: f,
          innerRadius: p,
          outerRadius: m,
          key: e.key || `polar-grid`,
          radialLines: n
        });
      });
      Q(r, `renderLegend`, function () {
        var e = r.state.formattedGraphicalItems;
        var t = r.props;
        var n = t.children;
        var i = t.width;
        var a = t.height;
        var o = r.props.margin || {};
        var s = og({
          children: n,
          formattedGraphicalItems: e,
          legendWidth: i - (o.left || 0) - (o.right || 0),
          legendContent: l
        });
        if (!s) {
          return null;
        }
        var c = s.item;
        var u = CO(s, hO);
        return (0, L.cloneElement)(c, Z(Z({}, u), {}, {
          chartWidth: i,
          chartHeight: a,
          margin: o,
          onBBoxUpdate: r.handleLegendBBoxUpdate
        }));
      });
      Q(r, `renderTooltip`, function () {
        var e = r.props;
        var t = e.children;
        var n = e.accessibilityLayer;
        var i = Pt(t, js);
        if (!i) {
          return null;
        }
        var a = r.state;
        var o = a.isTooltipActive;
        var s = a.activeCoordinate;
        var c = a.activePayload;
        var l = a.activeLabel;
        var u = a.offset;
        var d = i.props.active ?? o;
        return (0, L.cloneElement)(i, {
          viewBox: Z(Z({}, u), {}, {
            x: u.left,
            y: u.top
          }),
          active: d,
          label: l,
          payload: d ? c : [],
          coordinate: s,
          accessibilityLayer: n
        });
      });
      Q(r, `renderBrush`, function (e) {
        var t = r.props;
        var n = t.margin;
        var i = t.data;
        var a = r.state;
        var o = a.offset;
        var s = a.dataStartIndex;
        var c = a.dataEndIndex;
        var l = a.updateId;
        return (0, L.cloneElement)(e, {
          key: e.key || `_recharts-brush`,
          onChange: Lg(r.handleBrushChange, e.props.onChange),
          data: i,
          x: F(e.props.x) ? e.props.x : o.left,
          y: F(e.props.y) ? e.props.y : o.top + o.height + o.brushBottom - (n.bottom || 0),
          width: F(e.props.width) ? e.props.width : o.width,
          startIndex: s,
          endIndex: c,
          updateId: `brush-${l}`
        });
      });
      Q(r, `renderReferenceElement`, function (e, t, n) {
        if (!e) {
          return null;
        }
        var i = r.clipPathId;
        var a = r.state;
        var o = a.xAxisMap;
        var s = a.yAxisMap;
        var c = a.offset;
        var l = e.type.defaultProps || {};
        var u = e.props;
        var d = u.xAxisId;
        var f = d === undefined ? l.xAxisId : d;
        var p = u.yAxisId;
        var m = p === undefined ? l.yAxisId : p;
        return (0, L.cloneElement)(e, {
          key: e.key || `${t}-${n}`,
          xAxis: o[f],
          yAxis: s[m],
          viewBox: {
            x: c.left,
            y: c.top,
            width: c.width,
            height: c.height
          },
          clipPathId: i
        });
      });
      Q(r, `renderActivePoints`, function (e) {
        var t = e.item;
        var r = e.activePoint;
        var i = e.basePoint;
        var a = e.childIndex;
        var o = e.isRange;
        var s = [];
        var c = t.props.key;
        var l = t.item.type.defaultProps === undefined ? t.item.props : Z(Z({}, t.item.type.defaultProps), t.item.props);
        var u = l.activeDot;
        var d = l.dataKey;
        var f = Z(Z({
          index: a,
          dataKey: d,
          cx: r.x,
          cy: r.y,
          r: 4,
          fill: Tg(t.item),
          strokeWidth: 2,
          stroke: `#fff`,
          payload: r.payload,
          value: r.value
        }, z(u, false)), bt(u));
        s.push(n.renderActiveDot(u, f, `${c}-activePoint-${a}`));
        if (i) {
          s.push(n.renderActiveDot(u, Z(Z({}, f), {}, {
            cx: i.x,
            cy: i.y
          }), `${c}-basePoint-${a}`));
        } else if (o) {
          s.push(null);
        }
        return s;
      });
      Q(r, `renderGraphicChild`, function (e, t, n) {
        var i = r.filterFormatItem(e, t, n);
        if (!i) {
          return null;
        }
        var a = r.getTooltipEventType();
        var o = r.state;
        var s = o.isTooltipActive;
        var c = o.tooltipAxis;
        var l = o.activeTooltipIndex;
        var u = o.activeLabel;
        var d = r.props.children;
        var f = Pt(d, js);
        var p = i.props;
        var m = p.points;
        var h = p.isRange;
        var g = p.baseLine;
        var _ = i.item.type.defaultProps === undefined ? i.item.props : Z(Z({}, i.item.type.defaultProps), i.item.props);
        var v = _.activeDot;
        var y = _.hide;
        var b = _.activeBar;
        var x = _.activeShape;
        var S = !y && !!s && !!f && (!!v || !!b || !!x);
        var C = {};
        if (a !== `axis` && f && f.props.trigger === `click`) {
          C = {
            onClick: Lg(r.handleItemMouseEnter, e.props.onClick)
          };
        } else if (a !== `axis`) {
          C = {
            onMouseLeave: Lg(r.handleItemMouseLeave, e.props.onMouseLeave),
            onMouseEnter: Lg(r.handleItemMouseEnter, e.props.onMouseEnter)
          };
        }
        var w = (0, L.cloneElement)(e, Z(Z({}, i.props), C));
        function T(e) {
          if (typeof c.dataKey == `function`) {
            return c.dataKey(e.payload);
          } else {
            return null;
          }
        }
        if (S) {
          if (l >= 0) {
            var E;
            var D;
            if (c.dataKey && !c.allowDuplicatedCategory) {
              var O = typeof c.dataKey == `function` ? T : `payload.${c.dataKey.toString()}`;
              E = ut(m, O, u);
              D = h && g && ut(g, O, u);
            } else {
              E = m?.[l];
              D = h && g && g[l];
            }
            if (x || b) {
              var k = e.props.activeIndex === undefined ? l : e.props.activeIndex;
              return [(0, L.cloneElement)(e, Z(Z(Z({}, i.props), C), {}, {
                activeIndex: k
              })), null, null];
            }
            if (!(0, P.default)(E)) {
              return [w].concat(FO(r.renderActivePoints({
                item: i,
                activePoint: E,
                basePoint: D,
                childIndex: l,
                isRange: h
              })));
            }
          } else {
            var A = (r.getItemByXY(r.state.activeCoordinate) ?? {
              graphicalItem: w
            }).graphicalItem;
            var j = A.item;
            var ee = j === undefined ? e : j;
            var M = A.childIndex;
            var N = Z(Z(Z({}, i.props), C), {}, {
              activeIndex: M
            });
            return [(0, L.cloneElement)(ee, N), null, null];
          }
        }
        if (h) {
          return [w, null, null];
        } else {
          return [w, null];
        }
      });
      Q(r, `renderCustomized`, function (e, t, n) {
        return (0, L.cloneElement)(e, Z(Z({
          key: `recharts-customized-${n}`
        }, r.props), r.state));
      });
      Q(r, `renderMap`, {
        CartesianGrid: {
          handler: qO,
          once: true
        },
        ReferenceArea: {
          handler: r.renderReferenceElement
        },
        ReferenceLine: {
          handler: qO
        },
        ReferenceDot: {
          handler: r.renderReferenceElement
        },
        XAxis: {
          handler: qO
        },
        YAxis: {
          handler: qO
        },
        Brush: {
          handler: r.renderBrush,
          once: true
        },
        Bar: {
          handler: r.renderGraphicChild
        },
        Line: {
          handler: r.renderGraphicChild
        },
        Area: {
          handler: r.renderGraphicChild
        },
        Radar: {
          handler: r.renderGraphicChild
        },
        RadialBar: {
          handler: r.renderGraphicChild
        },
        Scatter: {
          handler: r.renderGraphicChild
        },
        Pie: {
          handler: r.renderGraphicChild
        },
        Funnel: {
          handler: r.renderGraphicChild
        },
        Tooltip: {
          handler: r.renderCursor,
          once: true
        },
        PolarGrid: {
          handler: r.renderPolarGrid,
          once: true
        },
        PolarAngleAxis: {
          handler: r.renderPolarAxis
        },
        PolarRadiusAxis: {
          handler: r.renderPolarAxis
        },
        Customized: {
          handler: r.renderCustomized
        }
      });
      r.clipPathId = `${e.id ?? at(`recharts`)}-clip`;
      r.throttleTriggeredAfterMouseMove = (0, Ls.default)(r.triggeredAfterMouseMove, e.throttleDelay ?? 1000 / 60);
      r.state = {};
      return r;
    }
    NO(n, e);
    return DO(n, [{
      key: `componentDidMount`,
      value: function () {
        this.addListener();
        this.accessibilityManager.setDetails({
          container: this.container,
          offset: {
            left: this.props.margin.left ?? 0,
            top: this.props.margin.top ?? 0
          },
          coordinateList: this.state.tooltipTicks,
          mouseHandlerCallback: this.triggeredAfterMouseMove,
          layout: this.props.layout
        });
        this.displayDefaultTooltip();
      }
    }, {
      key: `displayDefaultTooltip`,
      value: function () {
        var e = this.props;
        var t = e.children;
        var n = e.data;
        var r = e.height;
        var i = e.layout;
        var a = Pt(t, js);
        if (a) {
          var o = a.props.defaultIndex;
          if (typeof o == `number` && !(o < 0) && !(o > this.state.tooltipTicks.length - 1)) {
            var s = this.state.tooltipTicks[o] && this.state.tooltipTicks[o].value;
            var c = QO(this.state, n, o, s);
            var l = this.state.tooltipTicks[o].coordinate;
            var u = (this.state.offset.top + r) / 2;
            var d = i === `horizontal` ? {
              x: l,
              y: u
            } : {
              y: l,
              x: u
            };
            var f = this.state.formattedGraphicalItems.find(function (e) {
              return e.item.type.name === `Scatter`;
            });
            if (f) {
              d = Z(Z({}, d), f.props.points[o].tooltipPosition);
              c = f.props.points[o].tooltipPayload;
            }
            var p = {
              activeTooltipIndex: o,
              isTooltipActive: true,
              activeLabel: s,
              activePayload: c,
              activeCoordinate: d
            };
            this.setState(p);
            this.renderCursor(a);
            this.accessibilityManager.setIndex(o);
          }
        }
      }
    }, {
      key: `getSnapshotBeforeUpdate`,
      value: function (e, t) {
        if (this.props.accessibilityLayer) {
          if (this.state.tooltipTicks !== t.tooltipTicks) {
            this.accessibilityManager.setDetails({
              coordinateList: this.state.tooltipTicks
            });
          }
          if (this.props.layout !== e.layout) {
            this.accessibilityManager.setDetails({
              layout: this.props.layout
            });
          }
          if (this.props.margin !== e.margin) {
            this.accessibilityManager.setDetails({
              offset: {
                left: this.props.margin.left ?? 0,
                top: this.props.margin.top ?? 0
              }
            });
          }
        }
        return null;
      }
    }, {
      key: `componentDidUpdate`,
      value: function (e) {
        if (!zt([Pt(e.children, js)], [Pt(this.props.children, js)])) {
          this.displayDefaultTooltip();
        }
      }
    }, {
      key: `componentWillUnmount`,
      value: function () {
        this.removeListener();
        this.throttleTriggeredAfterMouseMove.cancel();
      }
    }, {
      key: `getTooltipEventType`,
      value: function () {
        var e = Pt(this.props.children, js);
        if (e && typeof e.props.shared == `boolean`) {
          var t = e.props.shared ? `axis` : `item`;
          if (o.indexOf(t) >= 0) {
            return t;
          } else {
            return i;
          }
        }
        return i;
      }
    }, {
      key: `getMouseInfo`,
      value: function (e) {
        if (!this.container) {
          return null;
        }
        var t = this.container;
        var n = t.getBoundingClientRect();
        var r = uc(n);
        var i = {
          chartX: Math.round(e.pageX - r.left),
          chartY: Math.round(e.pageY - r.top)
        };
        var a = n.width / t.offsetWidth || 1;
        var o = this.inRange(i.chartX, i.chartY, a);
        if (!o) {
          return null;
        }
        var s = this.state;
        var c = s.xAxisMap;
        var l = s.yAxisMap;
        var u = this.getTooltipEventType();
        var d = $O(this.state, this.props.data, this.props.layout, o);
        if (u !== `axis` && c && l) {
          var f = st(c).scale;
          var p = st(l).scale;
          var m = f && f.invert ? f.invert(i.chartX) : null;
          var h = p && p.invert ? p.invert(i.chartY) : null;
          return Z(Z({}, i), {}, {
            xValue: m,
            yValue: h
          }, d);
        }
        if (d) {
          return Z(Z({}, i), d);
        } else {
          return null;
        }
      }
    }, {
      key: `inRange`,
      value: function (e, t, n = 1) {
        var r = this.props.layout;
        var i = e / n;
        var a = t / n;
        if (r === `horizontal` || r === `vertical`) {
          var o = this.state.offset;
          if (i >= o.left && i <= o.left + o.width && a >= o.top && a <= o.top + o.height) {
            return {
              x: i,
              y: a
            };
          } else {
            return null;
          }
        }
        var s = this.state;
        var c = s.angleAxisMap;
        var l = s.radiusAxisMap;
        if (c && l) {
          var u = st(c);
          return __({
            x: i,
            y: a
          }, u);
        }
        return null;
      }
    }, {
      key: `parseEventsOfWrapper`,
      value: function () {
        var e = this.props.children;
        var t = this.getTooltipEventType();
        var n = Pt(e, js);
        var r = {};
        if (n && t === `axis`) {
          r = n.props.trigger === `click` ? {
            onClick: this.handleClick
          } : {
            onMouseEnter: this.handleMouseEnter,
            onDoubleClick: this.handleDoubleClick,
            onMouseMove: this.handleMouseMove,
            onMouseLeave: this.handleMouseLeave,
            onTouchMove: this.handleTouchMove,
            onTouchStart: this.handleTouchStart,
            onTouchEnd: this.handleTouchEnd,
            onContextMenu: this.handleContextMenu
          };
        }
        return Z(Z({}, bt(this.props, this.handleOuterEvent)), r);
      }
    }, {
      key: `addListener`,
      value: function () {
        JD.on(YD, this.handleReceiveSyncEvent);
      }
    }, {
      key: `removeListener`,
      value: function () {
        JD.removeListener(YD, this.handleReceiveSyncEvent);
      }
    }, {
      key: `filterFormatItem`,
      value: function (e, t, n) {
        var r = this.state.formattedGraphicalItems;
        for (var i = 0, a = r.length; i < a; i++) {
          var o = r[i];
          if (o.item === e || o.props.key === e.key || t === kt(o.item.type) && n === o.childIndex) {
            return o;
          }
        }
        return null;
      }
    }, {
      key: `renderClipPath`,
      value: function () {
        var e = this.clipPathId;
        var t = this.state.offset;
        var n = t.left;
        var r = t.top;
        var i = t.height;
        var a = t.width;
        return L.createElement(`defs`, null, L.createElement(`clipPath`, {
          id: e
        }, L.createElement(`rect`, {
          x: n,
          y: r,
          height: i,
          width: a
        })));
      }
    }, {
      key: `getXScales`,
      value: function () {
        var e = this.state.xAxisMap;
        if (e) {
          return Object.entries(e).reduce(function (e, t) {
            var n = yO(t, 2);
            var r = n[0];
            var i = n[1];
            return Z(Z({}, e), {}, Q({}, r, i.scale));
          }, {});
        } else {
          return null;
        }
      }
    }, {
      key: `getYScales`,
      value: function () {
        var e = this.state.yAxisMap;
        if (e) {
          return Object.entries(e).reduce(function (e, t) {
            var n = yO(t, 2);
            var r = n[0];
            var i = n[1];
            return Z(Z({}, e), {}, Q({}, r, i.scale));
          }, {});
        } else {
          return null;
        }
      }
    }, {
      key: `getXScaleByAxisId`,
      value: function (e) {
        var t;
        if ((t = this.state.xAxisMap) == null || (t = t[e]) == null) {
          return undefined;
        } else {
          return t.scale;
        }
      }
    }, {
      key: `getYScaleByAxisId`,
      value: function (e) {
        var t;
        if ((t = this.state.yAxisMap) == null || (t = t[e]) == null) {
          return undefined;
        } else {
          return t.scale;
        }
      }
    }, {
      key: `getItemByXY`,
      value: function (e) {
        var t = this.state;
        var n = t.formattedGraphicalItems;
        var r = t.activeItem;
        if (n && n.length) {
          for (var i = 0, a = n.length; i < a; i++) {
            var o = n[i];
            var s = o.props;
            var c = o.item;
            var l = c.type.defaultProps === undefined ? c.props : Z(Z({}, c.type.defaultProps), c.props);
            var u = kt(c.type);
            if (u === `Bar`) {
              var d = (s.data || []).find(function (t) {
                return kx(e, t);
              });
              if (d) {
                return {
                  graphicalItem: o,
                  payload: d
                };
              }
            } else if (u === `RadialBar`) {
              var f = (s.data || []).find(function (t) {
                return __(e, t);
              });
              if (f) {
                return {
                  graphicalItem: o,
                  payload: f
                };
              }
            } else if (DS(o, r) || OS(o, r) || kS(o, r)) {
              var p = IS({
                graphicalItem: o,
                activeTooltipItem: r,
                itemData: l.data
              });
              var m = l.activeIndex === undefined ? p : l.activeIndex;
              return {
                graphicalItem: Z(Z({}, o), {}, {
                  childIndex: m
                }),
                payload: kS(o, r) ? l.data[p] : o.props.data[p]
              };
            }
          }
        }
        return null;
      }
    }, {
      key: `render`,
      value: function () {
        var e = this;
        if (!Ft(this)) {
          return null;
        }
        var t = this.props;
        var n = t.children;
        var r = t.className;
        var i = t.width;
        var a = t.height;
        var o = t.style;
        var c = t.compact;
        var l = t.title;
        var u = t.desc;
        var d = z(CO(t, gO), false);
        if (c) {
          return L.createElement(Fw, {
            state: this.state,
            width: this.props.width,
            height: this.props.height,
            clipPathId: this.clipPathId
          }, L.createElement(Jt, vO({}, d, {
            width: i,
            height: a,
            title: l,
            desc: u
          }), this.renderClipPath(), Vt(n, this.renderMap)));
        }
        if (this.props.accessibilityLayer) {
          d.tabIndex = this.props.tabIndex ?? 0;
          d.role = this.props.role ?? `application`;
          d.onKeyDown = function (t) {
            e.accessibilityManager.keyboardEvent(t);
          };
          d.onFocus = function () {
            e.accessibilityManager.focus();
          };
        }
        var f = this.parseEventsOfWrapper();
        return L.createElement(Fw, {
          state: this.state,
          width: this.props.width,
          height: this.props.height,
          clipPathId: this.clipPathId
        }, L.createElement(`div`, vO({
          className: s(`recharts-wrapper`, r),
          style: Z({
            position: `relative`,
            cursor: `default`,
            width: i,
            height: a
          }, o)
        }, f, {
          ref: function (t) {
            e.container = t;
          }
        }), L.createElement(Jt, vO({}, d, {
          width: i,
          height: a,
          title: l,
          desc: u,
          style: GO
        }), this.renderClipPath(), Vt(n, this.renderMap)), this.renderLegend(), this.renderTooltip()));
      }
    }]);
  }(L.Component);
  Q(m, `displayName`, t);
  Q(m, `defaultProps`, Z({
    layout: `horizontal`,
    stackOffset: `none`,
    barCategoryGap: `10%`,
    barGap: 4,
    margin: {
      top: 5,
      right: 5,
      bottom: 5,
      left: 5
    },
    reverseStackOrder: false,
    syncMethod: `index`
  }, d));
  Q(m, `getDerivedStateFromProps`, function (e, t) {
    var n = e.dataKey;
    var r = e.data;
    var i = e.children;
    var a = e.width;
    var o = e.height;
    var s = e.layout;
    var c = e.stackOffset;
    var l = e.margin;
    var u = t.dataStartIndex;
    var d = t.dataEndIndex;
    if (t.updateId === undefined) {
      var f = ik(e);
      return Z(Z(Z({}, f), {}, {
        updateId: 0
      }, p(Z(Z({
        props: e
      }, f), {}, {
        updateId: 0
      }), t)), {}, {
        prevDataKey: n,
        prevData: r,
        prevWidth: a,
        prevHeight: o,
        prevLayout: s,
        prevStackOffset: c,
        prevMargin: l,
        prevChildren: i
      });
    }
    if (n !== t.prevDataKey || r !== t.prevData || a !== t.prevWidth || o !== t.prevHeight || s !== t.prevLayout || c !== t.prevStackOffset || !ft(l, t.prevMargin)) {
      var m = ik(e);
      var h = {
        chartX: t.chartX,
        chartY: t.chartY,
        isTooltipActive: t.isTooltipActive
      };
      var g = Z(Z({}, $O(t, r, s)), {}, {
        updateId: t.updateId + 1
      });
      var _ = Z(Z(Z({}, m), h), g);
      return Z(Z(Z({}, _), p(Z({
        props: e
      }, _), t)), {}, {
        prevDataKey: n,
        prevData: r,
        prevWidth: a,
        prevHeight: o,
        prevLayout: s,
        prevStackOffset: c,
        prevMargin: l,
        prevChildren: i
      });
    }
    if (!zt(i, t.prevChildren)) {
      var v = Pt(i, hC);
      var y = v ? v.props?.startIndex ?? u : u;
      var b = v ? v.props?.endIndex ?? d : d;
      var x = y !== u || b !== d;
      var S = !(0, P.default)(r) && !x ? t.updateId : t.updateId + 1;
      return Z(Z({
        updateId: S
      }, p(Z(Z({
        props: e
      }, t), {}, {
        updateId: S,
        dataStartIndex: y,
        dataEndIndex: b
      }), t)), {}, {
        prevChildren: i,
        dataStartIndex: y,
        dataEndIndex: b
      });
    }
    return null;
  });
  Q(m, `renderActiveDot`, function (e, t, n) {
    var r = (0, L.isValidElement)(e) ? (0, L.cloneElement)(e, t) : (0, R.default)(e) ? e(t) : L.createElement(Nx, t);
    return L.createElement(B, {
      className: `recharts-active-dot`,
      key: n
    }, r);
  });
  var h = (0, L.forwardRef)(function (e, t) {
    return L.createElement(m, vO({}, e, {
      ref: t
    }));
  });
  h.displayName = m.displayName;
  return h;
}({
  chartName: `BarChart`,
  GraphicalChild: rw,
  defaultTooltipEventType: `axis`,
  validateTooltipEventTypes: [`axis`, `item`],
  axisComponents: [{
    axisType: `xAxis`,
    AxisComp: CD
  }, {
    axisType: `yAxis`,
    AxisComp: BD
  }],
  formatAxisMap: hw
});
var $ = a();
function uk() {
  let {
    user: n
  } = h();
  let r = n?.id;
  let i = t({
    queryKey: [`Transfer`, `mine`, r],
    queryFn: () => g.entities.Transfer.filter({
      owner_id: r
    }, {
      sort: `-created_date`,
      limit: 50
    }),
    enabled: !!r
  });
  let a = t({
    queryKey: [`DownloadEvent`, `recent`, r],
    queryFn: () => g.entities.DownloadEvent.filter({
      owner_id: r,
      created_date: {
        $gte: E(new Date(), 6).toISOString()
      }
    }, {
      sort: `-created_date`,
      limit: 200
    }),
    enabled: !!r
  });
  let o = t({
    queryKey: [`SharedFile`, `storage`, r],
    queryFn: () => g.entities.SharedFile.aggregate({
      query: {
        owner_id: r
      },
      sum: [`size`]
    }),
    enabled: !!r
  });
  let s = t({
    queryKey: [`Favorite`, `count`, r],
    queryFn: () => g.entities.Favorite.count({
      created_by_id: r
    }),
    enabled: !!r
  });
  let c = i.data?.items ?? [];
  let C = a.data?.items ?? [];
  let w = o.data?.rows?.[0]?.sum_size || 0;
  let T = 5120;
  let D = Math.min(100, Math.round(w / (T * 1024 * 1024) * 100));
  let O = c.reduce((e, t) => e + (t.download_count || 0), 0);
  let k = Array.from({
    length: 7
  }).map((e, t) => {
    let n = E(new Date(), 6 - t);
    let r = n.toISOString().slice(0, 10);
    let i = C.filter(e => (e.created_date || ``).slice(0, 10) === r).length;
    return {
      day: n.toLocaleDateString(`en-US`, {
        weekday: `short`,
        timeZone: `UTC`
      }),
      count: i
    };
  });
  let A = [{
    label: `Transfers`,
    value: c.length,
    icon: u,
    to: `/transfers`
  }, {
    label: `Downloads`,
    value: O,
    icon: l,
    to: `/transfers`
  }, {
    label: `Storage used`,
    value: v(w),
    icon: d,
    to: `/files`
  }, {
    label: `Favorites`,
    value: s.data ?? 0,
    icon: m,
    to: `/favorites`
  }];
  return (0, $.jsxs)(`div`, {
    className: `mx-auto w-full max-w-5xl`,
    children: [(0, $.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, $.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, $.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl`,
          children: `Welcome back`
        }), (0, $.jsx)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: `Create a transfer, or bring in one you already sent elsewhere.`
        })]
      }), (0, $.jsx)(_, {
        asChild: true,
        variant: `outline`,
        className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
        children: (0, $.jsxs)(e, {
          to: `/import`,
          children: [(0, $.jsx)(f, {
            className: `mr-2 h-4 w-4`
          }), ` Import from URL`]
        })
      })]
    }), (0, $.jsx)(`div`, {
      className: `mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4`,
      children: A.map(t => (0, $.jsxs)(e, {
        to: t.to,
        className: `min-w-0 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 transition-colors hover:border-white/20`,
        children: [(0, $.jsxs)(`div`, {
          className: `flex items-center justify-between`,
          children: [(0, $.jsx)(t.icon, {
            className: `h-4 w-4 text-primary`
          }), (0, $.jsx)(S, {
            className: `h-3.5 w-3.5 text-white/25`
          })]
        }), (0, $.jsx)(`p`, {
          className: `mt-3 truncate font-heading text-xl font-bold text-white`,
          children: t.value
        }), (0, $.jsx)(`p`, {
          className: `text-[11px] uppercase tracking-wider text-white/40`,
          children: t.label
        })]
      }, t.label))
    }), (0, $.jsxs)(`div`, {
      className: `mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]`,
      children: [(0, $.jsx)(y, {}), (0, $.jsxs)(`div`, {
        className: `min-w-0 space-y-4`,
        children: [(0, $.jsxs)(`div`, {
          className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
          children: [(0, $.jsxs)(`div`, {
            className: `flex items-center justify-between`,
            children: [(0, $.jsx)(`p`, {
              className: `font-heading text-sm font-semibold text-white`,
              children: `Storage`
            }), (0, $.jsxs)(`span`, {
              className: `text-xs text-white/45`,
              children: [T / 1024, ` GB quota`]
            })]
          }), (0, $.jsx)(`p`, {
            className: `mt-2 font-heading text-2xl font-bold text-white`,
            children: v(w)
          }), (0, $.jsx)(x, {
            value: D,
            className: `mt-3 h-2 bg-white/10`
          }), (0, $.jsxs)(`p`, {
            className: `mt-2 text-xs text-muted-foreground`,
            children: [D, `% used · `, c.length, ` transfer`, c.length === 1 ? `` : `s`]
          })]
        }), (0, $.jsxs)(`div`, {
          className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
          children: [(0, $.jsx)(`p`, {
            className: `font-heading text-sm font-semibold text-white`,
            children: `Downloads, last 7 days`
          }), (0, $.jsx)(`div`, {
            className: `mt-3 h-36`,
            children: a.isLoading ? (0, $.jsx)(`div`, {
              className: `grid h-full place-items-center`,
              children: (0, $.jsx)(p, {
                className: `h-5 w-5 animate-spin text-white/40`
              })
            }) : C.length === 0 ? (0, $.jsx)(`div`, {
              className: `grid h-full place-items-center px-4 text-center text-xs text-white/40`,
              children: `Downloads of your files will appear here.`
            }) : (0, $.jsx)(Xs, {
              width: `100%`,
              height: `100%`,
              children: (0, $.jsxs)(lk, {
                data: k,
                margin: {
                  top: 4,
                  right: 0,
                  bottom: 0,
                  left: -28
                },
                children: [(0, $.jsx)(oD, {
                  strokeDasharray: `3 3`,
                  stroke: `rgba(255,255,255,0.06)`,
                  vertical: false
                }), (0, $.jsx)(CD, {
                  dataKey: `day`,
                  tick: {
                    fill: `rgba(255,255,255,0.45)`,
                    fontSize: 11
                  },
                  axisLine: false,
                  tickLine: false
                }), (0, $.jsx)(BD, {
                  allowDecimals: false,
                  tick: {
                    fill: `rgba(255,255,255,0.35)`,
                    fontSize: 11
                  },
                  axisLine: false,
                  tickLine: false
                }), (0, $.jsx)(js, {
                  contentStyle: {
                    background: `#151515`,
                    border: `1px solid rgba(255,255,255,0.1)`,
                    borderRadius: 12,
                    fontSize: 12
                  },
                  labelStyle: {
                    color: `#fff`
                  }
                }), (0, $.jsx)(rw, {
                  dataKey: `count`,
                  fill: `#8B5CF6`,
                  radius: [4, 4, 0, 0]
                })]
              })
            })
          })]
        })]
      })]
    }), (0, $.jsxs)(`div`, {
      className: `mt-6`,
      children: [(0, $.jsxs)(`div`, {
        className: `mb-3 flex items-center justify-between`,
        children: [(0, $.jsx)(`h2`, {
          className: `font-heading text-base font-semibold text-white`,
          children: `Recent transfers`
        }), (0, $.jsx)(e, {
          to: `/transfers`,
          className: `text-xs font-medium text-primary hover:underline`,
          children: `View all`
        })]
      }), i.isLoading ? (0, $.jsx)(`div`, {
        className: `grid gap-2`,
        children: [0, 1].map(e => (0, $.jsx)(`div`, {
          className: `h-24 animate-pulse rounded-2xl bg-white/[0.04]`
        }, e))
      }) : i.isError ? (0, $.jsxs)(`p`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
        children: [`Transfers couldn't be loaded.`, ` `, (0, $.jsx)(`button`, {
          type: `button`,
          onClick: () => i.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : c.length === 0 ? (0, $.jsx)(`p`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-6 text-center text-sm text-muted-foreground`,
        children: `No transfers yet. The first one you create appears here with its link, files and download count.`
      }) : (0, $.jsx)(`div`, {
        className: `grid gap-2`,
        children: c.slice(0, 4).map(e => (0, $.jsx)(b, {
          transfer: e
        }, e.id))
      })]
    })]
  });
}
export { uk as component };