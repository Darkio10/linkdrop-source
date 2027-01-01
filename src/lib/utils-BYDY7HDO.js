import { i as e, s as t } from "./dist-C9x2Kq7m.js";
var n = t(e(), 1);
var r = Object.defineProperty;
var i = (e, t) => r(e, `name`, {
  value: t,
  configurable: true
});
function a(e, t) {
  if (typeof e == `function`) {
    return e(t);
  }
  if (e != null) {
    e.current = t;
  }
}
i(a, `setRef`);
function o(...e) {
  return t => {
    let n = false;
    let r = e.map(e => {
      let r = a(e, t);
      if (!n && typeof r == `function`) {
        n = true;
      }
      return r;
    });
    if (n) {
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          if (typeof n == `function`) {
            n();
          } else {
            a(e[t], null);
          }
        }
      };
    }
  };
}
i(o, `composeRefs`);
function s(...e) {
  return n.useCallback(o(...e), e);
}
i(s, `useComposedRefs`);
var c = Object.defineProperty;
var l = (e, t) => c(e, `name`, {
  value: t,
  configurable: true
});
function u(e) {
  let t = n.forwardRef((t, r) => {
    let {
      children: i,
      ...a
    } = t;
    let o = null;
    let c = false;
    let l = [];
    if (y(i) && typeof C == `function`) {
      i = C(i._payload);
    }
    n.Children.forEach(i, e => {
      if (_(e)) {
        c = true;
        let t = e;
        let n = `child` in t.props ? t.props.child : t.props.children;
        if (y(n) && typeof C == `function`) {
          n = C(n._payload);
        }
        o = m(t, n);
        l.push(o?.props?.children);
      } else {
        l.push(e);
      }
    });
    if (o) {
      o = n.cloneElement(o, undefined, l);
    } else if (!c && n.Children.count(i) === 1 && n.isValidElement(i)) {
      o = i;
    }
    let u = o ? g(o) : undefined;
    let d = s(r, u);
    if (!o) {
      if (i || i === 0) {
        throw Error(c ? S(e) : x(e));
      }
      return i;
    }
    let f = h(a, o.props ?? {});
    if (o.type !== n.Fragment) {
      f.ref = r ? d : u;
    }
    return n.cloneElement(o, f);
  });
  t.displayName = `${e}.Slot`;
  return t;
}
l(u, `createSlot`);
var d = u(`Slot`);
var f = Symbol.for(`radix.slottable`);
function p(e) {
  let t = l(e => `child` in e ? e.children(e.child) : e.children, `Slottable`);
  t.displayName = `${e}.Slottable`;
  t.__radixId = f;
  return t;
}
l(p, `createSlottable`);
var m = l((e, t) => {
  if (`child` in e.props) {
    let t = e.props.child;
    if (n.isValidElement(t)) {
      return n.cloneElement(t, undefined, e.props.children(t.props.children));
    } else {
      return null;
    }
  }
  if (n.isValidElement(t)) {
    return t;
  } else {
    return null;
  }
}, `getSlottableElementFromSlottable`);
function h(e, t) {
  let n = {
    ...t
  };
  for (let r in t) {
    let i = e[r];
    let a = t[r];
    if (/^on[A-Z]/.test(r)) {
      if (i && a) {
        n[r] = (...e) => {
          let t = a(...e);
          i(...e);
          return t;
        };
      } else if (i) {
        n[r] = i;
      }
    } else if (r === `style`) {
      n[r] = {
        ...i,
        ...a
      };
    } else if (r === `className`) {
      n[r] = [i, a].filter(Boolean).join(` `);
    }
  }
  return {
    ...e,
    ...n
  };
}
l(h, `mergeProps`);
function g(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, `ref`)?.get;
  let n = t && `isReactWarning` in t && t.isReactWarning;
  if (n) {
    return e.ref;
  } else {
    t = Object.getOwnPropertyDescriptor(e, `ref`)?.get;
    n = t && `isReactWarning` in t && t.isReactWarning;
    if (n) {
      return e.props.ref;
    } else {
      return e.props.ref || e.ref;
    }
  }
}
l(g, `getElementRef`);
function _(e) {
  return n.isValidElement(e) && typeof e.type == `function` && `__radixId` in e.type && e.type.__radixId === f;
}
l(_, `isSlottable`);
var v = Symbol.for(`react.lazy`);
function y(e) {
  return typeof e == `object` && !!e && `$$typeof` in e && e.$$typeof === v && `_payload` in e && b(e._payload);
}
l(y, `isLazyComponent`);
function b(e) {
  return typeof e == `object` && !!e && `then` in e;
}
l(b, `isPromiseLike`);
var x = l(e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, `createSlotError`);
var S = l(e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, `createSlottableError`);
var C = n.use;
function w(e) {
  var t;
  var n;
  var r = ``;
  if (typeof e == `string` || typeof e == `number`) {
    r += e;
  } else if (typeof e == `object`) {
    if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++) {
        if (e[t] && (n = w(e[t]))) {
          if (r) {
            r += ` `;
          }
          r += n;
        }
      }
    } else {
      for (n in e) {
        if (e[n]) {
          if (r) {
            r += ` `;
          }
          r += n;
        }
      }
    }
  }
  return r;
}
function T() {
  var e;
  var t;
  for (var n = 0, r = ``, i = arguments.length; n < i; n++) {
    if ((e = arguments[n]) && (t = w(e))) {
      if (r) {
        r += ` `;
      }
      r += t;
    }
  }
  return r;
}
var ee = (e, t) => {
  let n = Array(e.length + t.length);
  for (let t = 0; t < e.length; t++) {
    n[t] = e[t];
  }
  for (let r = 0; r < t.length; r++) {
    n[e.length + r] = t[r];
  }
  return n;
};
var te = (e, t) => ({
  classGroupId: e,
  validator: t
});
var E = (e = new Map(), t = null, n) => ({
  nextPart: e,
  validators: t,
  classGroupId: n
});
var D = `-`;
var O = [];
var k = `arbitrary..`;
var A = e => {
  let t = re(e);
  let {
    conflictingClassGroups: n,
    conflictingClassGroupModifiers: r
  } = e;
  return {
    getClassGroupId: e => {
      if (e.startsWith(`[`) && e.endsWith(`]`)) {
        return ne(e);
      }
      let n = e.split(D);
      return j(n, +(n[0] === `` && n.length > 1), t);
    },
    getConflictingClassGroupIds: (e, t) => {
      if (t) {
        let t = r[e];
        let i = n[e];
        if (t) {
          if (i) {
            return ee(i, t);
          } else {
            return t;
          }
        } else {
          return i || O;
        }
      }
      return n[e] || O;
    }
  };
};
var j = (e, t, n) => {
  if (e.length - t === 0) {
    return n.classGroupId;
  }
  let r = e[t];
  let i = n.nextPart.get(r);
  if (i) {
    let n = j(e, t + 1, i);
    if (n) {
      return n;
    }
  }
  let a = n.validators;
  if (a === null) {
    return;
  }
  let o = t === 0 ? e.join(D) : e.slice(t).join(D);
  let s = a.length;
  for (let e = 0; e < s; e++) {
    let t = a[e];
    if (t.validator(o)) {
      return t.classGroupId;
    }
  }
};
var ne = e => e.slice(1, -1).indexOf(`:`) === -1 ? undefined : (() => {
  let t = e.slice(1, -1);
  let n = t.indexOf(`:`);
  let r = t.slice(0, n);
  if (r) {
    return k + r;
  } else {
    return undefined;
  }
})();
var re = e => {
  let {
    theme: t,
    classGroups: n
  } = e;
  return M(n, t);
};
var M = (e, t) => {
  let n = E();
  for (let r in e) {
    let i = e[r];
    N(i, n, r, t);
  }
  return n;
};
var N = (e, t, n, r) => {
  let i = e.length;
  for (let a = 0; a < i; a++) {
    let i = e[a];
    ie(i, t, n, r);
  }
};
var ie = (e, t, n, r) => {
  if (typeof e == `string`) {
    ae(e, t, n);
  } else if (typeof e == `function`) {
    P(e, t, n, r);
  } else {
    F(e, t, n, r);
  }
};
var ae = (e, t, n) => {
  let r = e === `` ? t : I(t, e);
  r.classGroupId = n;
};
var P = (e, t, n, r) => {
  if (L(e)) {
    N(e(r), t, n, r);
  } else {
    if (t.validators === null) {
      t.validators = [];
    }
    t.validators.push(te(n, e));
  }
};
var F = (e, t, n, r) => {
  let i = Object.entries(e);
  let a = i.length;
  for (let e = 0; e < a; e++) {
    let [a, o] = i[e];
    N(o, I(t, a), n, r);
  }
};
var I = (e, t) => {
  let n = e;
  let r = t.split(D);
  let i = r.length;
  for (let e = 0; e < i; e++) {
    let t = r[e];
    let i = n.nextPart.get(t);
    if (!i) {
      i = E();
      n.nextPart.set(t, i);
    }
    n = i;
  }
  return n;
};
var L = e => `isThemeGetter` in e && e.isThemeGetter === true;
var oe = e => {
  if (e < 1) {
    return {
      get: () => undefined,
      set: () => {}
    };
  }
  let t = 0;
  let n = Object.create(null);
  let r = Object.create(null);
  let i = (i, a) => {
    n[i] = a;
    t++;
    if (t > e) {
      t = 0;
      r = n;
      n = Object.create(null);
    }
  };
  return {
    get(e) {
      let t = n[e];
      if (t !== undefined) {
        return t;
      }
      if ((t = r[e]) !== undefined) {
        i(e, t);
        return t;
      }
    },
    set(e, t) {
      if (e in n) {
        n[e] = t;
      } else {
        i(e, t);
      }
    }
  };
};
var R = `!`;
var se = `:`;
var z = [];
var B = (e, t, n, r, i) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: n,
  maybePostfixModifierPosition: r,
  isExternal: i
});
var ce = e => {
  let {
    prefix: t,
    experimentalParseClassName: n
  } = e;
  let r = e => {
    let t = [];
    let n = 0;
    let r = 0;
    let i = 0;
    let a;
    let o = e.length;
    for (let s = 0; s < o; s++) {
      let o = e[s];
      if (n === 0 && r === 0) {
        if (o === se) {
          t.push(e.slice(i, s));
          i = s + 1;
          continue;
        }
        if (o === `/`) {
          a = s;
          continue;
        }
      }
      if (o === `[`) {
        n++;
      } else if (o === `]`) {
        n--;
      } else if (o === `(`) {
        r++;
      } else if (o === `)`) {
        r--;
      }
    }
    let s = t.length === 0 ? e : e.slice(i);
    let c = s;
    let l = false;
    if (s.endsWith(R)) {
      c = s.slice(0, -1);
      l = true;
    } else if (s.startsWith(R)) {
      c = s.slice(1);
      l = true;
    }
    let u = a && a > i ? a - i : undefined;
    return B(t, l, c, u);
  };
  if (t) {
    let e = t + se;
    let n = r;
    r = t => t.startsWith(e) ? n(t.slice(e.length)) : B(z, false, t, undefined, true);
  }
  if (n) {
    let e = r;
    r = t => n({
      className: t,
      parseClassName: e
    });
  }
  return r;
};
var V = e => {
  let t = new Map();
  e.orderSensitiveModifiers.forEach((e, n) => {
    t.set(e, 1000000 + n);
  });
  return e => {
    let n = [];
    let r = [];
    for (let i = 0; i < e.length; i++) {
      let a = e[i];
      let o = a[0] === `[`;
      let s = t.has(a);
      if (o || s) {
        if (r.length > 0) {
          r.sort();
          n.push(...r);
          r = [];
        }
        n.push(a);
      } else {
        r.push(a);
      }
    }
    if (r.length > 0) {
      r.sort();
      n.push(...r);
    }
    return n;
  };
};
var le = e => ({
  cache: oe(e.cacheSize),
  parseClassName: ce(e),
  sortModifiers: V(e),
  postfixLookupClassGroupIds: ue(e),
  ...A(e)
});
var ue = e => {
  let t = Object.create(null);
  let n = e.postfixLookupClassGroups;
  if (n) {
    for (let e = 0; e < n.length; e++) {
      t[n[e]] = true;
    }
  }
  return t;
};
var de = /\s+/;
var fe = (e, t) => {
  let {
    parseClassName: n,
    getClassGroupId: r,
    getConflictingClassGroupIds: i,
    sortModifiers: a,
    postfixLookupClassGroupIds: o
  } = t;
  let s = [];
  let c = e.trim().split(de);
  let l = ``;
  for (let e = c.length - 1; e >= 0; --e) {
    let t = c[e];
    let {
      isExternal: u,
      modifiers: d,
      hasImportantModifier: f,
      baseClassName: p,
      maybePostfixModifierPosition: m
    } = n(t);
    if (u) {
      l = t + (l.length > 0 ? ` ${l}` : l);
      continue;
    }
    let h = !!m;
    let g;
    if (h) {
      g = r(p.substring(0, m));
      let e = g && o[g] ? r(p) : undefined;
      if (e && e !== g) {
        g = e;
        h = false;
      }
    } else {
      g = r(p);
    }
    if (!g) {
      if (!h || (g = r(p), !g)) {
        l = t + (l.length > 0 ? ` ${l}` : l);
        continue;
      }
      h = false;
    }
    let _ = d.length === 0 ? `` : d.length === 1 ? d[0] : a(d).join(`:`);
    let v = f ? _ + R : _;
    let y = v + g;
    if (s.indexOf(y) > -1) {
      continue;
    }
    s.push(y);
    let b = i(g, h);
    for (let e = 0; e < b.length; ++e) {
      let t = b[e];
      s.push(v + t);
    }
    l = t + (l.length > 0 ? ` ${l}` : l);
  }
  return l;
};
var pe = (...e) => {
  let t = 0;
  let n;
  let r;
  let i = ``;
  while (t < e.length) {
    if ((n = e[t++]) && (r = me(n))) {
      if (i) {
        i += ` `;
      }
      i += r;
    }
  }
  return i;
};
var me = e => {
  if (typeof e == `string`) {
    return e;
  }
  let t;
  let n = ``;
  for (let r = 0; r < e.length; r++) {
    if (e[r] && (t = me(e[r]))) {
      if (n) {
        n += ` `;
      }
      n += t;
    }
  }
  return n;
};
var he = (e, ...t) => {
  let n;
  let r;
  let i;
  let a;
  let o = o => {
    n = le(t.reduce((e, t) => t(e), e()));
    r = n.cache.get;
    i = n.cache.set;
    a = s;
    return s(o);
  };
  let s = e => {
    let t = r(e);
    if (t) {
      return t;
    }
    let a = fe(e, n);
    i(e, a);
    return a;
  };
  a = o;
  return (...e) => a(pe(...e));
};
var ge = [];
var H = e => {
  let t = t => t[e] || ge;
  t.isThemeGetter = true;
  return t;
};
var _e = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
var ve = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
var ye = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
var be = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
var xe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
var Se = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/;
var Ce = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
var we = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
var U = e => ye.test(e);
var W = e => !!e && !Number.isNaN(Number(e));
var G = e => !!e && Number.isInteger(Number(e));
var Te = e => e.endsWith(`%`) && W(e.slice(0, -1));
var K = e => be.test(e);
var Ee = () => true;
var De = e => xe.test(e) && !Se.test(e);
var Oe = () => false;
var ke = e => Ce.test(e);
var Ae = e => we.test(e);
var je = e => !q(e) && !Y(e);
var Me = e => e.startsWith(`@container`) && (e[10] === `/` && e[11] !== undefined || e[11] === `s` && e[16] !== undefined && e.startsWith(`-size/`, 10) || e[11] === `n` && e[18] !== undefined && e.startsWith(`-normal/`, 10));
var Ne = e => Q(e, qe, Oe);
var q = e => _e.test(e);
var J = e => Q(e, Je, De);
var Pe = e => Q(e, Ye, W);
var Fe = e => Q(e, Ze, Ee);
var Ie = e => Q(e, Xe, Oe);
var Le = e => Q(e, Ge, Oe);
var Re = e => Q(e, Ke, Ae);
var ze = e => Q(e, Qe, ke);
var Y = e => ve.test(e);
var X = e => $(e, Je);
var Be = e => $(e, Xe);
var Ve = e => $(e, Ge);
var He = e => $(e, qe);
var Ue = e => $(e, Ke);
var Z = e => $(e, Qe, true);
var We = e => $(e, Ze, true);
var Q = (e, t, n) => {
  let r = _e.exec(e);
  if (r) {
    if (r[1]) {
      return t(r[1]);
    } else {
      return n(r[2]);
    }
  } else {
    return false;
  }
};
var $ = (e, t, n = false) => {
  let r = ve.exec(e);
  if (r) {
    if (r[1]) {
      return t(r[1]);
    } else {
      return n;
    }
  } else {
    return false;
  }
};
var Ge = e => e === `position` || e === `percentage`;
var Ke = e => e === `image` || e === `url`;
var qe = e => e === `length` || e === `size` || e === `bg-size`;
var Je = e => e === `length`;
var Ye = e => e === `number`;
var Xe = e => e === `family-name`;
var Ze = e => e === `number` || e === `weight`;
var Qe = e => e === `shadow`;
var $e = he(() => {
  let e = H(`color`);
  let t = H(`font`);
  let n = H(`text`);
  let r = H(`font-weight`);
  let i = H(`tracking`);
  let a = H(`leading`);
  let o = H(`breakpoint`);
  let s = H(`container`);
  let c = H(`spacing`);
  let l = H(`radius`);
  let u = H(`shadow`);
  let d = H(`inset-shadow`);
  let f = H(`text-shadow`);
  let p = H(`drop-shadow`);
  let m = H(`blur`);
  let h = H(`perspective`);
  let g = H(`aspect`);
  let _ = H(`ease`);
  let v = H(`animate`);
  let y = () => [`auto`, `avoid`, `all`, `avoid-page`, `page`, `left`, `right`, `column`];
  let b = () => [`center`, `top`, `bottom`, `left`, `right`, `top-left`, `left-top`, `top-right`, `right-top`, `bottom-right`, `right-bottom`, `bottom-left`, `left-bottom`];
  let x = () => [...b(), Y, q];
  let S = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`];
  let C = () => [`auto`, `contain`, `none`];
  let w = () => [Y, q, c];
  let T = () => [U, `full`, `auto`, ...w()];
  let ee = () => [G, `none`, `subgrid`, Y, q];
  let te = () => [`auto`, {
    span: [`full`, G, Y, q]
  }, G, Y, q];
  let E = () => [G, `auto`, Y, q];
  let D = () => [`auto`, `min`, `max`, `fr`, Y, q];
  let O = () => [`start`, `end`, `center`, `between`, `around`, `evenly`, `stretch`, `baseline`, `center-safe`, `end-safe`];
  let k = () => [`start`, `end`, `center`, `stretch`, `center-safe`, `end-safe`];
  let A = () => [`auto`, ...w()];
  let j = () => [U, `auto`, `full`, `dvw`, `dvh`, `lvw`, `lvh`, `svw`, `svh`, `min`, `max`, `fit`, ...w()];
  let ne = () => [U, `screen`, `full`, `dvw`, `lvw`, `svw`, `min`, `max`, `fit`, ...w()];
  let re = () => [U, `screen`, `full`, `lh`, `dvh`, `lvh`, `svh`, `min`, `max`, `fit`, ...w()];
  let M = () => [e, Y, q];
  let N = () => [...b(), Ve, Le, {
    position: [Y, q]
  }];
  let ie = () => [`no-repeat`, {
    repeat: [``, `x`, `y`, `space`, `round`]
  }];
  let ae = () => [`auto`, `cover`, `contain`, He, Ne, {
    size: [Y, q]
  }];
  let P = () => [Te, X, J];
  let F = () => [``, `none`, `full`, l, Y, q];
  let I = () => [``, W, X, J];
  let L = () => [`solid`, `dashed`, `dotted`, `double`];
  let oe = () => [`normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `hue`, `saturation`, `color`, `luminosity`];
  let R = () => [W, Te, Ve, Le];
  let se = () => [``, `none`, m, Y, q];
  let z = () => [`none`, W, Y, q];
  let B = () => [`none`, W, Y, q];
  let ce = () => [W, Y, q];
  let V = () => [U, `full`, ...w()];
  return {
    cacheSize: 500,
    theme: {
      animate: [`spin`, `ping`, `pulse`, `bounce`],
      aspect: [`video`],
      blur: [K],
      breakpoint: [K],
      color: [Ee],
      container: [K],
      "drop-shadow": [K],
      ease: [`in`, `out`, `in-out`],
      font: [je],
      "font-weight": [`thin`, `extralight`, `light`, `normal`, `medium`, `semibold`, `bold`, `extrabold`, `black`],
      "inset-shadow": [K],
      leading: [`none`, `tight`, `snug`, `normal`, `relaxed`, `loose`],
      perspective: [`dramatic`, `near`, `normal`, `midrange`, `distant`, `none`],
      radius: [K],
      shadow: [K],
      spacing: [`px`, W],
      text: [K],
      "text-shadow": [K],
      tracking: [`tighter`, `tight`, `normal`, `wide`, `wider`, `widest`]
    },
    classGroups: {
      aspect: [{
        aspect: [`auto`, `square`, U, q, Y, g]
      }],
      container: [`container`],
      "container-type": [{
        "@container": [``, `normal`, `size`, Y, q]
      }],
      "container-named": [Me],
      columns: [{
        columns: [W, q, Y, s]
      }],
      "break-after": [{
        "break-after": y()
      }],
      "break-before": [{
        "break-before": y()
      }],
      "break-inside": [{
        "break-inside": [`auto`, `avoid`, `avoid-page`, `avoid-column`]
      }],
      "box-decoration": [{
        "box-decoration": [`slice`, `clone`]
      }],
      box: [{
        box: [`border`, `content`]
      }],
      display: [`block`, `inline-block`, `inline`, `flex`, `inline-flex`, `table`, `inline-table`, `table-caption`, `table-cell`, `table-column`, `table-column-group`, `table-footer-group`, `table-header-group`, `table-row-group`, `table-row`, `flow-root`, `grid`, `inline-grid`, `contents`, `list-item`, `hidden`],
      sr: [`sr-only`, `not-sr-only`],
      float: [{
        float: [`right`, `left`, `none`, `start`, `end`]
      }],
      clear: [{
        clear: [`left`, `right`, `both`, `none`, `start`, `end`]
      }],
      isolation: [`isolate`, `isolation-auto`],
      "object-fit": [{
        object: [`contain`, `cover`, `fill`, `none`, `scale-down`]
      }],
      "object-position": [{
        object: x()
      }],
      overflow: [{
        overflow: S()
      }],
      "overflow-x": [{
        "overflow-x": S()
      }],
      "overflow-y": [{
        "overflow-y": S()
      }],
      overscroll: [{
        overscroll: C()
      }],
      "overscroll-x": [{
        "overscroll-x": C()
      }],
      "overscroll-y": [{
        "overscroll-y": C()
      }],
      position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
      inset: [{
        inset: T()
      }],
      "inset-x": [{
        "inset-x": T()
      }],
      "inset-y": [{
        "inset-y": T()
      }],
      start: [{
        "inset-s": T(),
        start: T()
      }],
      end: [{
        "inset-e": T(),
        end: T()
      }],
      "inset-bs": [{
        "inset-bs": T()
      }],
      "inset-be": [{
        "inset-be": T()
      }],
      top: [{
        top: T()
      }],
      right: [{
        right: T()
      }],
      bottom: [{
        bottom: T()
      }],
      left: [{
        left: T()
      }],
      visibility: [`visible`, `invisible`, `collapse`],
      z: [{
        z: [G, `auto`, Y, q]
      }],
      basis: [{
        basis: [U, `full`, `auto`, s, ...w()]
      }],
      "flex-direction": [{
        flex: [`row`, `row-reverse`, `col`, `col-reverse`]
      }],
      "flex-wrap": [{
        flex: [`nowrap`, `wrap`, `wrap-reverse`]
      }],
      flex: [{
        flex: [W, U, `auto`, `initial`, `none`, q]
      }],
      grow: [{
        grow: [``, W, Y, q]
      }],
      shrink: [{
        shrink: [``, W, Y, q]
      }],
      order: [{
        order: [G, `first`, `last`, `none`, Y, q]
      }],
      "grid-cols": [{
        "grid-cols": ee()
      }],
      "col-start-end": [{
        col: te()
      }],
      "col-start": [{
        "col-start": E()
      }],
      "col-end": [{
        "col-end": E()
      }],
      "grid-rows": [{
        "grid-rows": ee()
      }],
      "row-start-end": [{
        row: te()
      }],
      "row-start": [{
        "row-start": E()
      }],
      "row-end": [{
        "row-end": E()
      }],
      "grid-flow": [{
        "grid-flow": [`row`, `col`, `dense`, `row-dense`, `col-dense`]
      }],
      "auto-cols": [{
        "auto-cols": D()
      }],
      "auto-rows": [{
        "auto-rows": D()
      }],
      gap: [{
        gap: w()
      }],
      "gap-x": [{
        "gap-x": w()
      }],
      "gap-y": [{
        "gap-y": w()
      }],
      "justify-content": [{
        justify: [...O(), `normal`]
      }],
      "justify-items": [{
        "justify-items": [...k(), `normal`]
      }],
      "justify-self": [{
        "justify-self": [`auto`, ...k()]
      }],
      "align-content": [{
        content: [`normal`, ...O()]
      }],
      "align-items": [{
        items: [...k(), {
          baseline: [``, `last`]
        }]
      }],
      "align-self": [{
        self: [`auto`, ...k(), {
          baseline: [``, `last`]
        }]
      }],
      "place-content": [{
        "place-content": O()
      }],
      "place-items": [{
        "place-items": [...k(), `baseline`]
      }],
      "place-self": [{
        "place-self": [`auto`, ...k()]
      }],
      p: [{
        p: w()
      }],
      px: [{
        px: w()
      }],
      py: [{
        py: w()
      }],
      ps: [{
        ps: w()
      }],
      pe: [{
        pe: w()
      }],
      pbs: [{
        pbs: w()
      }],
      pbe: [{
        pbe: w()
      }],
      pt: [{
        pt: w()
      }],
      pr: [{
        pr: w()
      }],
      pb: [{
        pb: w()
      }],
      pl: [{
        pl: w()
      }],
      m: [{
        m: A()
      }],
      mx: [{
        mx: A()
      }],
      my: [{
        my: A()
      }],
      ms: [{
        ms: A()
      }],
      me: [{
        me: A()
      }],
      mbs: [{
        mbs: A()
      }],
      mbe: [{
        mbe: A()
      }],
      mt: [{
        mt: A()
      }],
      mr: [{
        mr: A()
      }],
      mb: [{
        mb: A()
      }],
      ml: [{
        ml: A()
      }],
      "space-x": [{
        "space-x": w()
      }],
      "space-x-reverse": [`space-x-reverse`],
      "space-y": [{
        "space-y": w()
      }],
      "space-y-reverse": [`space-y-reverse`],
      size: [{
        size: j()
      }],
      "inline-size": [{
        inline: [`auto`, ...ne()]
      }],
      "min-inline-size": [{
        "min-inline": [`auto`, ...ne()]
      }],
      "max-inline-size": [{
        "max-inline": [`none`, ...ne()]
      }],
      "block-size": [{
        block: [`auto`, ...re()]
      }],
      "min-block-size": [{
        "min-block": [`auto`, ...re()]
      }],
      "max-block-size": [{
        "max-block": [`none`, ...re()]
      }],
      w: [{
        w: [s, `screen`, ...j()]
      }],
      "min-w": [{
        "min-w": [s, `screen`, `none`, ...j()]
      }],
      "max-w": [{
        "max-w": [s, `screen`, `none`, `prose`, {
          screen: [o]
        }, ...j()]
      }],
      h: [{
        h: [`screen`, `lh`, ...j()]
      }],
      "min-h": [{
        "min-h": [`screen`, `lh`, `none`, ...j()]
      }],
      "max-h": [{
        "max-h": [`screen`, `lh`, ...j()]
      }],
      "font-size": [{
        text: [`base`, n, X, J]
      }],
      "font-smoothing": [`antialiased`, `subpixel-antialiased`],
      "font-style": [`italic`, `not-italic`],
      "font-weight": [{
        font: [r, We, Fe]
      }],
      "font-stretch": [{
        "font-stretch": [`ultra-condensed`, `extra-condensed`, `condensed`, `semi-condensed`, `normal`, `semi-expanded`, `expanded`, `extra-expanded`, `ultra-expanded`, Te, q]
      }],
      "font-family": [{
        font: [Be, Ie, t]
      }],
      "font-features": [{
        "font-features": [q]
      }],
      "fvn-normal": [`normal-nums`],
      "fvn-ordinal": [`ordinal`],
      "fvn-slashed-zero": [`slashed-zero`],
      "fvn-figure": [`lining-nums`, `oldstyle-nums`],
      "fvn-spacing": [`proportional-nums`, `tabular-nums`],
      "fvn-fraction": [`diagonal-fractions`, `stacked-fractions`],
      tracking: [{
        tracking: [i, Y, q]
      }],
      "line-clamp": [{
        "line-clamp": [W, `none`, Y, Pe]
      }],
      leading: [{
        leading: [a, ...w()]
      }],
      "list-image": [{
        "list-image": [`none`, Y, q]
      }],
      "list-style-position": [{
        list: [`inside`, `outside`]
      }],
      "list-style-type": [{
        list: [`disc`, `decimal`, `none`, Y, q]
      }],
      "text-alignment": [{
        text: [`left`, `center`, `right`, `justify`, `start`, `end`]
      }],
      "placeholder-color": [{
        placeholder: M()
      }],
      "text-color": [{
        text: M()
      }],
      "text-decoration": [`underline`, `overline`, `line-through`, `no-underline`],
      "text-decoration-style": [{
        decoration: [...L(), `wavy`]
      }],
      "text-decoration-thickness": [{
        decoration: [W, `from-font`, `auto`, Y, J]
      }],
      "text-decoration-color": [{
        decoration: M()
      }],
      "underline-offset": [{
        "underline-offset": [W, `auto`, Y, q]
      }],
      "text-transform": [`uppercase`, `lowercase`, `capitalize`, `normal-case`],
      "text-overflow": [`truncate`, `text-ellipsis`, `text-clip`],
      "text-wrap": [{
        text: [`wrap`, `nowrap`, `balance`, `pretty`]
      }],
      indent: [{
        indent: w()
      }],
      "tab-size": [{
        tab: [G, Y, q]
      }],
      "vertical-align": [{
        align: [`baseline`, `top`, `middle`, `bottom`, `text-top`, `text-bottom`, `sub`, `super`, Y, q]
      }],
      whitespace: [{
        whitespace: [`normal`, `nowrap`, `pre`, `pre-line`, `pre-wrap`, `break-spaces`]
      }],
      break: [{
        break: [`normal`, `words`, `all`, `keep`]
      }],
      wrap: [{
        wrap: [`break-word`, `anywhere`, `normal`]
      }],
      hyphens: [{
        hyphens: [`none`, `manual`, `auto`]
      }],
      content: [{
        content: [`none`, Y, q]
      }],
      "bg-attachment": [{
        bg: [`fixed`, `local`, `scroll`]
      }],
      "bg-clip": [{
        "bg-clip": [`border`, `padding`, `content`, `text`]
      }],
      "bg-origin": [{
        "bg-origin": [`border`, `padding`, `content`]
      }],
      "bg-position": [{
        bg: N()
      }],
      "bg-repeat": [{
        bg: ie()
      }],
      "bg-size": [{
        bg: ae()
      }],
      "bg-image": [{
        bg: [`none`, {
          linear: [{
            to: [`t`, `tr`, `r`, `br`, `b`, `bl`, `l`, `tl`]
          }, G, Y, q],
          radial: [``, Y, q],
          conic: [G, Y, q]
        }, Ue, Re]
      }],
      "bg-color": [{
        bg: M()
      }],
      "gradient-from-pos": [{
        from: P()
      }],
      "gradient-via-pos": [{
        via: P()
      }],
      "gradient-to-pos": [{
        to: P()
      }],
      "gradient-from": [{
        from: M()
      }],
      "gradient-via": [{
        via: M()
      }],
      "gradient-to": [{
        to: M()
      }],
      rounded: [{
        rounded: F()
      }],
      "rounded-s": [{
        "rounded-s": F()
      }],
      "rounded-e": [{
        "rounded-e": F()
      }],
      "rounded-t": [{
        "rounded-t": F()
      }],
      "rounded-r": [{
        "rounded-r": F()
      }],
      "rounded-b": [{
        "rounded-b": F()
      }],
      "rounded-l": [{
        "rounded-l": F()
      }],
      "rounded-ss": [{
        "rounded-ss": F()
      }],
      "rounded-se": [{
        "rounded-se": F()
      }],
      "rounded-ee": [{
        "rounded-ee": F()
      }],
      "rounded-es": [{
        "rounded-es": F()
      }],
      "rounded-tl": [{
        "rounded-tl": F()
      }],
      "rounded-tr": [{
        "rounded-tr": F()
      }],
      "rounded-br": [{
        "rounded-br": F()
      }],
      "rounded-bl": [{
        "rounded-bl": F()
      }],
      "border-w": [{
        border: I()
      }],
      "border-w-x": [{
        "border-x": I()
      }],
      "border-w-y": [{
        "border-y": I()
      }],
      "border-w-s": [{
        "border-s": I()
      }],
      "border-w-e": [{
        "border-e": I()
      }],
      "border-w-bs": [{
        "border-bs": I()
      }],
      "border-w-be": [{
        "border-be": I()
      }],
      "border-w-t": [{
        "border-t": I()
      }],
      "border-w-r": [{
        "border-r": I()
      }],
      "border-w-b": [{
        "border-b": I()
      }],
      "border-w-l": [{
        "border-l": I()
      }],
      "divide-x": [{
        "divide-x": I()
      }],
      "divide-x-reverse": [`divide-x-reverse`],
      "divide-y": [{
        "divide-y": I()
      }],
      "divide-y-reverse": [`divide-y-reverse`],
      "border-style": [{
        border: [...L(), `hidden`, `none`]
      }],
      "divide-style": [{
        divide: [...L(), `hidden`, `none`]
      }],
      "border-color": [{
        border: M()
      }],
      "border-color-x": [{
        "border-x": M()
      }],
      "border-color-y": [{
        "border-y": M()
      }],
      "border-color-s": [{
        "border-s": M()
      }],
      "border-color-e": [{
        "border-e": M()
      }],
      "border-color-bs": [{
        "border-bs": M()
      }],
      "border-color-be": [{
        "border-be": M()
      }],
      "border-color-t": [{
        "border-t": M()
      }],
      "border-color-r": [{
        "border-r": M()
      }],
      "border-color-b": [{
        "border-b": M()
      }],
      "border-color-l": [{
        "border-l": M()
      }],
      "divide-color": [{
        divide: M()
      }],
      "outline-style": [{
        outline: [...L(), `none`, `hidden`]
      }],
      "outline-offset": [{
        "outline-offset": [W, Y, q]
      }],
      "outline-w": [{
        outline: [``, W, X, J]
      }],
      "outline-color": [{
        outline: M()
      }],
      shadow: [{
        shadow: [``, `none`, u, Z, ze]
      }],
      "shadow-color": [{
        shadow: M()
      }],
      "inset-shadow": [{
        "inset-shadow": [`none`, d, Z, ze]
      }],
      "inset-shadow-color": [{
        "inset-shadow": M()
      }],
      "ring-w": [{
        ring: I()
      }],
      "ring-w-inset": [`ring-inset`],
      "ring-color": [{
        ring: M()
      }],
      "ring-offset-w": [{
        "ring-offset": [W, J]
      }],
      "ring-offset-color": [{
        "ring-offset": M()
      }],
      "inset-ring-w": [{
        "inset-ring": I()
      }],
      "inset-ring-color": [{
        "inset-ring": M()
      }],
      "text-shadow": [{
        "text-shadow": [`none`, f, Z, ze]
      }],
      "text-shadow-color": [{
        "text-shadow": M()
      }],
      opacity: [{
        opacity: [W, Y, q]
      }],
      "mix-blend": [{
        "mix-blend": [...oe(), `plus-darker`, `plus-lighter`]
      }],
      "bg-blend": [{
        "bg-blend": oe()
      }],
      "mask-clip": [{
        "mask-clip": [`border`, `padding`, `content`, `fill`, `stroke`, `view`]
      }, `mask-no-clip`],
      "mask-composite": [{
        mask: [`add`, `subtract`, `intersect`, `exclude`]
      }],
      "mask-image-linear-pos": [{
        "mask-linear": [W]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": R()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": R()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": M()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": M()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": R()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": R()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": M()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": M()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": R()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": R()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": M()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": M()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": R()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": R()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": M()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": M()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": R()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": R()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": M()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": M()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": R()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": R()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": M()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": M()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": R()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": R()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": M()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": M()
      }],
      "mask-image-radial": [{
        "mask-radial": [Y, q]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": R()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": R()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": M()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": M()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": [`circle`, `ellipse`]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: [`side`, `corner`],
          farthest: [`side`, `corner`]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": b()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [W]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": R()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": R()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": M()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": M()
      }],
      "mask-mode": [{
        mask: [`alpha`, `luminance`, `match`]
      }],
      "mask-origin": [{
        "mask-origin": [`border`, `padding`, `content`, `fill`, `stroke`, `view`]
      }],
      "mask-position": [{
        mask: N()
      }],
      "mask-repeat": [{
        mask: ie()
      }],
      "mask-size": [{
        mask: ae()
      }],
      "mask-type": [{
        "mask-type": [`alpha`, `luminance`]
      }],
      "mask-image": [{
        mask: [`none`, Y, q]
      }],
      filter: [{
        filter: [``, `none`, Y, q]
      }],
      blur: [{
        blur: se()
      }],
      brightness: [{
        brightness: [W, Y, q]
      }],
      contrast: [{
        contrast: [W, Y, q]
      }],
      "drop-shadow": [{
        "drop-shadow": [``, `none`, p, Z, ze]
      }],
      "drop-shadow-color": [{
        "drop-shadow": M()
      }],
      grayscale: [{
        grayscale: [``, W, Y, q]
      }],
      "hue-rotate": [{
        "hue-rotate": [W, Y, q]
      }],
      invert: [{
        invert: [``, W, Y, q]
      }],
      saturate: [{
        saturate: [W, Y, q]
      }],
      sepia: [{
        sepia: [``, W, Y, q]
      }],
      "backdrop-filter": [{
        "backdrop-filter": [``, `none`, Y, q]
      }],
      "backdrop-blur": [{
        "backdrop-blur": se()
      }],
      "backdrop-brightness": [{
        "backdrop-brightness": [W, Y, q]
      }],
      "backdrop-contrast": [{
        "backdrop-contrast": [W, Y, q]
      }],
      "backdrop-grayscale": [{
        "backdrop-grayscale": [``, W, Y, q]
      }],
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [W, Y, q]
      }],
      "backdrop-invert": [{
        "backdrop-invert": [``, W, Y, q]
      }],
      "backdrop-opacity": [{
        "backdrop-opacity": [W, Y, q]
      }],
      "backdrop-saturate": [{
        "backdrop-saturate": [W, Y, q]
      }],
      "backdrop-sepia": [{
        "backdrop-sepia": [``, W, Y, q]
      }],
      "border-collapse": [{
        border: [`collapse`, `separate`]
      }],
      "border-spacing": [{
        "border-spacing": w()
      }],
      "border-spacing-x": [{
        "border-spacing-x": w()
      }],
      "border-spacing-y": [{
        "border-spacing-y": w()
      }],
      "table-layout": [{
        table: [`auto`, `fixed`]
      }],
      caption: [{
        caption: [`top`, `bottom`]
      }],
      transition: [{
        transition: [``, `all`, `colors`, `opacity`, `shadow`, `transform`, `none`, Y, q]
      }],
      "transition-behavior": [{
        transition: [`normal`, `discrete`]
      }],
      duration: [{
        duration: [W, `initial`, Y, q]
      }],
      ease: [{
        ease: [`linear`, `initial`, _, Y, q]
      }],
      delay: [{
        delay: [W, Y, q]
      }],
      animate: [{
        animate: [`none`, v, Y, q]
      }],
      backface: [{
        backface: [`hidden`, `visible`]
      }],
      perspective: [{
        perspective: [h, Y, q]
      }],
      "perspective-origin": [{
        "perspective-origin": x()
      }],
      rotate: [{
        rotate: z()
      }],
      "rotate-x": [{
        "rotate-x": z()
      }],
      "rotate-y": [{
        "rotate-y": z()
      }],
      "rotate-z": [{
        "rotate-z": z()
      }],
      scale: [{
        scale: B()
      }],
      "scale-x": [{
        "scale-x": B()
      }],
      "scale-y": [{
        "scale-y": B()
      }],
      "scale-z": [{
        "scale-z": B()
      }],
      "scale-3d": [`scale-3d`],
      skew: [{
        skew: ce()
      }],
      "skew-x": [{
        "skew-x": ce()
      }],
      "skew-y": [{
        "skew-y": ce()
      }],
      transform: [{
        transform: [Y, q, ``, `none`, `gpu`, `cpu`]
      }],
      "transform-origin": [{
        origin: x()
      }],
      "transform-style": [{
        transform: [`3d`, `flat`]
      }],
      translate: [{
        translate: V()
      }],
      "translate-x": [{
        "translate-x": V()
      }],
      "translate-y": [{
        "translate-y": V()
      }],
      "translate-z": [{
        "translate-z": V()
      }],
      "translate-none": [`translate-none`],
      zoom: [{
        zoom: [G, Y, q]
      }],
      accent: [{
        accent: M()
      }],
      appearance: [{
        appearance: [`none`, `auto`]
      }],
      "caret-color": [{
        caret: M()
      }],
      "color-scheme": [{
        scheme: [`normal`, `dark`, `light`, `light-dark`, `only-dark`, `only-light`]
      }],
      cursor: [{
        cursor: [`auto`, `default`, `pointer`, `wait`, `text`, `move`, `help`, `not-allowed`, `none`, `context-menu`, `progress`, `cell`, `crosshair`, `vertical-text`, `alias`, `copy`, `no-drop`, `grab`, `grabbing`, `all-scroll`, `col-resize`, `row-resize`, `n-resize`, `e-resize`, `s-resize`, `w-resize`, `ne-resize`, `nw-resize`, `se-resize`, `sw-resize`, `ew-resize`, `ns-resize`, `nesw-resize`, `nwse-resize`, `zoom-in`, `zoom-out`, Y, q]
      }],
      "field-sizing": [{
        "field-sizing": [`fixed`, `content`]
      }],
      "pointer-events": [{
        "pointer-events": [`auto`, `none`]
      }],
      resize: [{
        resize: [`none`, ``, `y`, `x`]
      }],
      "scroll-behavior": [{
        scroll: [`auto`, `smooth`]
      }],
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": M()
      }],
      "scrollbar-track-color": [{
        "scrollbar-track": M()
      }],
      "scrollbar-gutter": [{
        "scrollbar-gutter": [`auto`, `stable`, `both`]
      }],
      "scrollbar-w": [{
        scrollbar: [`auto`, `thin`, `none`]
      }],
      "scroll-m": [{
        "scroll-m": w()
      }],
      "scroll-mx": [{
        "scroll-mx": w()
      }],
      "scroll-my": [{
        "scroll-my": w()
      }],
      "scroll-ms": [{
        "scroll-ms": w()
      }],
      "scroll-me": [{
        "scroll-me": w()
      }],
      "scroll-mbs": [{
        "scroll-mbs": w()
      }],
      "scroll-mbe": [{
        "scroll-mbe": w()
      }],
      "scroll-mt": [{
        "scroll-mt": w()
      }],
      "scroll-mr": [{
        "scroll-mr": w()
      }],
      "scroll-mb": [{
        "scroll-mb": w()
      }],
      "scroll-ml": [{
        "scroll-ml": w()
      }],
      "scroll-p": [{
        "scroll-p": w()
      }],
      "scroll-px": [{
        "scroll-px": w()
      }],
      "scroll-py": [{
        "scroll-py": w()
      }],
      "scroll-ps": [{
        "scroll-ps": w()
      }],
      "scroll-pe": [{
        "scroll-pe": w()
      }],
      "scroll-pbs": [{
        "scroll-pbs": w()
      }],
      "scroll-pbe": [{
        "scroll-pbe": w()
      }],
      "scroll-pt": [{
        "scroll-pt": w()
      }],
      "scroll-pr": [{
        "scroll-pr": w()
      }],
      "scroll-pb": [{
        "scroll-pb": w()
      }],
      "scroll-pl": [{
        "scroll-pl": w()
      }],
      "snap-align": [{
        snap: [`start`, `end`, `center`, `align-none`]
      }],
      "snap-stop": [{
        snap: [`normal`, `always`]
      }],
      "snap-type": [{
        snap: [`none`, `x`, `y`, `both`]
      }],
      "snap-strictness": [{
        snap: [`mandatory`, `proximity`]
      }],
      touch: [{
        touch: [`auto`, `none`, `manipulation`]
      }],
      "touch-x": [{
        "touch-pan": [`x`, `left`, `right`]
      }],
      "touch-y": [{
        "touch-pan": [`y`, `up`, `down`]
      }],
      "touch-pz": [`touch-pinch-zoom`],
      select: [{
        select: [`none`, `text`, `all`, `auto`]
      }],
      "will-change": [{
        "will-change": [`auto`, `scroll`, `contents`, `transform`, Y, q]
      }],
      fill: [{
        fill: [`none`, ...M()]
      }],
      "stroke-w": [{
        stroke: [W, X, J, Pe]
      }],
      stroke: [{
        stroke: [`none`, ...M()]
      }],
      "forced-color-adjust": [{
        "forced-color-adjust": [`auto`, `none`]
      }]
    },
    conflictingClassGroups: {
      "container-named": [`container-type`],
      overflow: [`overflow-x`, `overflow-y`],
      overscroll: [`overscroll-x`, `overscroll-y`],
      inset: [`inset-x`, `inset-y`, `inset-bs`, `inset-be`, `start`, `end`, `top`, `right`, `bottom`, `left`],
      "inset-x": [`right`, `left`],
      "inset-y": [`top`, `bottom`],
      flex: [`basis`, `grow`, `shrink`],
      gap: [`gap-x`, `gap-y`],
      p: [`px`, `py`, `ps`, `pe`, `pbs`, `pbe`, `pt`, `pr`, `pb`, `pl`],
      px: [`pr`, `pl`],
      py: [`pt`, `pb`],
      m: [`mx`, `my`, `ms`, `me`, `mbs`, `mbe`, `mt`, `mr`, `mb`, `ml`],
      mx: [`mr`, `ml`],
      my: [`mt`, `mb`],
      size: [`w`, `h`],
      "font-size": [`leading`],
      "fvn-normal": [`fvn-ordinal`, `fvn-slashed-zero`, `fvn-figure`, `fvn-spacing`, `fvn-fraction`],
      "fvn-ordinal": [`fvn-normal`],
      "fvn-slashed-zero": [`fvn-normal`],
      "fvn-figure": [`fvn-normal`],
      "fvn-spacing": [`fvn-normal`],
      "fvn-fraction": [`fvn-normal`],
      "line-clamp": [`display`, `overflow`],
      rounded: [`rounded-s`, `rounded-e`, `rounded-t`, `rounded-r`, `rounded-b`, `rounded-l`, `rounded-ss`, `rounded-se`, `rounded-ee`, `rounded-es`, `rounded-tl`, `rounded-tr`, `rounded-br`, `rounded-bl`],
      "rounded-s": [`rounded-ss`, `rounded-es`],
      "rounded-e": [`rounded-se`, `rounded-ee`],
      "rounded-t": [`rounded-tl`, `rounded-tr`],
      "rounded-r": [`rounded-tr`, `rounded-br`],
      "rounded-b": [`rounded-br`, `rounded-bl`],
      "rounded-l": [`rounded-tl`, `rounded-bl`],
      "border-spacing": [`border-spacing-x`, `border-spacing-y`],
      "border-w": [`border-w-x`, `border-w-y`, `border-w-s`, `border-w-e`, `border-w-bs`, `border-w-be`, `border-w-t`, `border-w-r`, `border-w-b`, `border-w-l`],
      "border-w-x": [`border-w-r`, `border-w-l`],
      "border-w-y": [`border-w-t`, `border-w-b`],
      "border-color": [`border-color-x`, `border-color-y`, `border-color-s`, `border-color-e`, `border-color-bs`, `border-color-be`, `border-color-t`, `border-color-r`, `border-color-b`, `border-color-l`],
      "border-color-x": [`border-color-r`, `border-color-l`],
      "border-color-y": [`border-color-t`, `border-color-b`],
      translate: [`translate-x`, `translate-y`, `translate-none`],
      "translate-none": [`translate`, `translate-x`, `translate-y`, `translate-z`],
      "scroll-m": [`scroll-mx`, `scroll-my`, `scroll-ms`, `scroll-me`, `scroll-mbs`, `scroll-mbe`, `scroll-mt`, `scroll-mr`, `scroll-mb`, `scroll-ml`],
      "scroll-mx": [`scroll-mr`, `scroll-ml`],
      "scroll-my": [`scroll-mt`, `scroll-mb`],
      "scroll-p": [`scroll-px`, `scroll-py`, `scroll-ps`, `scroll-pe`, `scroll-pbs`, `scroll-pbe`, `scroll-pt`, `scroll-pr`, `scroll-pb`, `scroll-pl`],
      "scroll-px": [`scroll-pr`, `scroll-pl`],
      "scroll-py": [`scroll-pt`, `scroll-pb`],
      touch: [`touch-x`, `touch-y`, `touch-pz`],
      "touch-x": [`touch`],
      "touch-y": [`touch`],
      "touch-pz": [`touch`]
    },
    conflictingClassGroupModifiers: {
      "font-size": [`leading`]
    },
    postfixLookupClassGroups: [`container-type`],
    orderSensitiveModifiers: [`*`, `**`, `after`, `backdrop`, `before`, `details-content`, `file`, `first-letter`, `first-line`, `marker`, `placeholder`, `selection`]
  };
});
function et(...e) {
  return $e(T(e));
}
export { o as a, u as i, T as n, s as o, d as r, et as t };