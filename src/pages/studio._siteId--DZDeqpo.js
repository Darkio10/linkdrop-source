import { i as e, r as t, s as n } from "./dist-fQ_55YE0.js";
import { t as r } from "./esm-BtWBYmnK.js";
import { t as i } from "./link-Dh-RcC56.js";
import { t as a } from "./useNavigate-a2QQZlaj.js";
import { t as o, y as s } from "./useQuery-CA6Tgy6l.js";
import { t as c } from "./useServerFn-nnrT7yGE.js";
import { G as l, N as u, Z as d, et as f, k as p, nt as m, rt as h } from "./index-1Vwntnli.js";
import { t as g } from "./arrow-left-DExVDGJM.js";
import { t as _ } from "./download-XHs4cliy.js";
import { t as v } from "./external-link-DIfdVDaA.js";
import { t as y } from "./loader-circle-Cpagwrfj.js";
import { t as b } from "./trash-2-DBFrvok8.js";
import { t as x } from "./wand-sparkles-dE0n7Mfc.js";
import { t as S } from "./textarea-IdlF4PqI.js";
var C = n(e());
var w = Uint8Array;
var T = Uint16Array;
var E = Int32Array;
var D = new w([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]);
var ee = new w([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]);
var O = new w([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
function k(e, t) {
  var n = new T(31);
  for (var r = 0; r < 31; ++r) {
    n[r] = t += 1 << e[r - 1];
  }
  var i = new E(n[30]);
  for (var r = 1; r < 30; ++r) {
    for (var a = n[r]; a < n[r + 1]; ++a) {
      i[a] = a - n[r] << 5 | r;
    }
  }
  return {
    b: n,
    r: i
  };
}
var A = k(D, 2);
var j = A.b;
var M = A.r;
j[28] = 258;
M[258] = 28;
var N = k(ee, 0);
N.b;
var P = N.r;
var F = new T(32768);
for (var I = 0; I < 32768; ++I) {
  var L = (I & 43690) >> 1 | (I & 21845) << 1;
  L = (L & 52428) >> 2 | (L & 13107) << 2;
  L = (L & 61680) >> 4 | (L & 3855) << 4;
  F[I] = ((L & 65280) >> 8 | (L & 255) << 8) >> 1;
}
var R = function (e, t, n) {
  for (var r = e.length, i = 0, a = new T(t); i < r; ++i) {
    if (e[i]) {
      ++a[e[i] - 1];
    }
  }
  var o = new T(t);
  for (i = 1; i < t; ++i) {
    o[i] = o[i - 1] + a[i - 1] << 1;
  }
  var s;
  if (n) {
    s = new T(1 << t);
    var c = 15 - t;
    for (i = 0; i < r; ++i) {
      if (e[i]) {
        var l = i << 4 | e[i];
        var u = t - e[i];
        for (var d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) {
          s[F[d] >> c] = l;
        }
      }
    }
  } else {
    s = new T(r);
    i = 0;
    for (; i < r; ++i) {
      if (e[i]) {
        s[i] = F[o[e[i] - 1]++] >> 15 - e[i];
      }
    }
  }
  return s;
};
var z = new w(288);
for (var I = 0; I < 144; ++I) {
  z[I] = 8;
}
for (var I = 144; I < 256; ++I) {
  z[I] = 9;
}
for (var I = 256; I < 280; ++I) {
  z[I] = 7;
}
for (var I = 280; I < 288; ++I) {
  z[I] = 8;
}
var B = new w(32);
for (var I = 0; I < 32; ++I) {
  B[I] = 5;
}
var te = R(z, 9, 0);
var ne = R(B, 5, 0);
function re(e) {
  return (e + 7) / 8 | 0;
}
function ie(e, t, n) {
  if (t == null || t < 0) {
    t = 0;
  }
  if (n == null || n > e.length) {
    n = e.length;
  }
  return new w(e.subarray(t, n));
}
var V = [`unexpected EOF`, `invalid block type`, `invalid length/literal`, `invalid distance`, `stream finished`, `no stream handler`,, `no callback`, `invalid UTF-8 data`, `invalid extra field`, `date not in range 1980-2099`, `filename too long`, `stream finishing`, `invalid zip data`, `comment too long`];
function H(e, t, n) {
  var r = Error(t || V[e]);
  r.code = e;
  if (Error.captureStackTrace) {
    Error.captureStackTrace(r, H);
  }
  if (!n) {
    throw r;
  }
  return r;
}
function U(e, t, n) {
  n <<= t & 7;
  var r = t / 8 | 0;
  e[r] |= n;
  e[r + 1] |= n >> 8;
}
function W(e, t, n) {
  n <<= t & 7;
  var r = t / 8 | 0;
  e[r] |= n;
  e[r + 1] |= n >> 8;
  e[r + 2] |= n >> 16;
}
function G(e, t) {
  var n = [];
  for (var r = 0; r < e.length; ++r) {
    if (e[r]) {
      n.push({
        s: r,
        f: e[r]
      });
    }
  }
  var i = n.length;
  var a = n.slice();
  if (i <= 1) {
    var o = i && n[0].s;
    var s = new w(o + 1);
    s[o] = 1;
    return {
      t: s,
      l: 1
    };
  }
  n.sort(function (e, t) {
    return e.f - t.f;
  });
  n.push({
    s: -1,
    f: 25001
  });
  var c = n[0];
  var l = n[1];
  var u = 0;
  var d = 1;
  var f = 2;
  for (n[0] = {
    s: -1,
    f: c.f + l.f,
    l: c,
    r: l
  }; d != i - 1;) {
    c = n[n[u].f < n[f].f ? u++ : f++];
    l = n[u != d && n[u].f < n[f].f ? u++ : f++];
    n[d++] = {
      s: -1,
      f: c.f + l.f,
      l: c,
      r: l
    };
  }
  var p = a[0].s;
  for (var r = 1; r < i; ++r) {
    if (a[r].s > p) {
      p = a[r].s;
    }
  }
  var m = new T(p + 1);
  var h = K(n[d - 1], m, 0);
  if (h > t) {
    var r = 0;
    var g = 0;
    var _ = h - t;
    var v = 1 << _;
    for (a.sort(function (e, t) {
      return m[t.s] - m[e.s] || e.f - t.f;
    }); r < i; ++r) {
      var y = a[r].s;
      if (m[y] > t) {
        g += v - (1 << h - m[y]);
        m[y] = t;
      } else {
        break;
      }
    }
    for (g >>= _; g > 0;) {
      var b = a[r].s;
      if (m[b] < t) {
        g -= 1 << t - m[b]++ - 1;
      } else {
        ++r;
      }
    }
    for (; r >= 0 && g; --r) {
      var x = a[r].s;
      if (m[x] == t) {
        --m[x];
        ++g;
      }
    }
    h = t;
  }
  return {
    t: new w(m),
    l: h
  };
}
function K(e, t, n) {
  if (e.s == -1) {
    return Math.max(K(e.l, t, n + 1), K(e.r, t, n + 1));
  } else {
    return t[e.s] = n;
  }
}
function ae(e) {
  for (var t = e.length; t && !e[--t];);
  var n = new T(++t);
  var r = 0;
  var i = e[0];
  var a = 1;
  var o = function (e) {
    n[r++] = e;
  };
  for (var s = 1; s <= t; ++s) {
    if (e[s] == i && s != t) {
      ++a;
    } else {
      if (!i && a > 2) {
        for (; a > 138; a -= 138) {
          o(32754);
        }
        if (a > 2) {
          o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305);
          a = 0;
        }
      } else if (a > 3) {
        o(i);
        --a;
        for (; a > 6; a -= 6) {
          o(8304);
        }
        if (a > 2) {
          o(a - 3 << 5 | 8208);
          a = 0;
        }
      }
      while (a--) {
        o(i);
      }
      a = 1;
      i = e[s];
    }
  }
  return {
    c: n.subarray(0, r),
    n: t
  };
}
function q(e, t) {
  var n = 0;
  for (var r = 0; r < t.length; ++r) {
    n += e[r] * t[r];
  }
  return n;
}
function oe(e, t, n) {
  var r = n.length;
  var i = re(t + 2);
  e[i] = r;
  e[i + 1] = r >> 8;
  e[i + 2] = e[i] ^ 255;
  e[i + 3] = e[i + 1] ^ 255;
  for (var a = 0; a < r; ++a) {
    e[i + a + 4] = n[a];
  }
  return (i + 4 + r) * 8;
}
function J(e, t, n, r, i, a, o, s, c, l, u) {
  U(t, u++, n);
  ++i[256];
  var d = G(i, 15);
  var f = d.t;
  var p = d.l;
  var m = G(a, 15);
  var h = m.t;
  var g = m.l;
  var _ = ae(f);
  for (var v = _.c, y = _.n, b = ae(h), x = b.c, S = b.n, C = new T(19), w = 0; w < v.length; ++w) {
    ++C[v[w] & 31];
  }
  for (var w = 0; w < x.length; ++w) {
    ++C[x[w] & 31];
  }
  var E = G(C, 7);
  for (var k = E.t, A = E.l, j = 19; j > 4 && !k[O[j - 1]]; --j);
  var M = l + 5 << 3;
  var N = q(i, z) + q(a, B) + o;
  var P = q(i, f) + q(a, h) + o + 14 + j * 3 + q(C, k) + C[16] * 2 + C[17] * 3 + C[18] * 7;
  if (c >= 0 && M <= N && M <= P) {
    return oe(t, u, e.subarray(c, c + l));
  }
  var F;
  var I;
  var L;
  var re;
  U(t, u, 1 + (P < N));
  u += 2;
  if (P < N) {
    F = R(f, p, 0);
    I = f;
    L = R(h, g, 0);
    re = h;
    var ie = R(k, A, 0);
    U(t, u, y - 257);
    U(t, u + 5, S - 1);
    U(t, u + 10, j - 4);
    u += 14;
    for (var w = 0; w < j; ++w) {
      U(t, u + w * 3, k[O[w]]);
    }
    u += j * 3;
    var V = [v, x];
    for (var H = 0; H < 2; ++H) {
      for (var K = V[H], w = 0; w < K.length; ++w) {
        var J = K[w] & 31;
        U(t, u, ie[J]);
        u += k[J];
        if (J > 15) {
          U(t, u, K[w] >> 5 & 127);
          u += K[w] >> 12;
        }
      }
    }
  } else {
    F = te;
    I = z;
    L = ne;
    re = B;
  }
  for (var w = 0; w < s; ++w) {
    var Y = r[w];
    if (Y > 255) {
      var J = Y >> 18 & 31;
      W(t, u, F[J + 257]);
      u += I[J + 257];
      if (J > 7) {
        U(t, u, Y >> 23 & 31);
        u += D[J];
      }
      var X = Y & 31;
      W(t, u, L[X]);
      u += re[X];
      if (X > 3) {
        W(t, u, Y >> 5 & 8191);
        u += ee[X];
      }
    } else {
      W(t, u, F[Y]);
      u += I[Y];
    }
  }
  W(t, u, F[256]);
  return u + I[256];
}
var Y = new E([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var X = new w(0);
function se(e, t, n, r, i, a) {
  var o = a.z == null ? e.length : a.z;
  var s = new w(r + o + (1 + Math.ceil(o / 7000)) * 5 + i);
  var c = s.subarray(r, s.length - i);
  var l = a.l;
  var u = (a.r || 0) & 7;
  var d = a.w || 0;
  if (t) {
    if (u) {
      c[0] = a.r >> 3;
    }
    var f = Y[t - 1];
    var p = f >> 13;
    var m = f & 8191;
    var h = (1 << n) - 1;
    var g = a.p || new T(32768);
    var _ = a.h || new T(h + 1);
    var v = Math.ceil(n / 3);
    var y = v * 2;
    var b = function (t) {
      return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
    };
    var x = new E(25000);
    var S = new T(288);
    var C = new T(32);
    var O = 0;
    var k = 0;
    for (var A = a.i || 0, j = 0, N = d; A + 2 < o; ++A) {
      var F = b(A);
      var I = A & 32767;
      var L = _[F];
      g[I] = L;
      _[F] = I;
      if (d <= A) {
        var R = o - A;
        if ((O > 7000 || j > 24576) && (R > 423 || !l)) {
          u = J(e, c, 0, x, S, C, k, j, N, A - N, u);
          j = O = k = 0;
          N = A;
          for (var z = 0; z < 286; ++z) {
            S[z] = 0;
          }
          for (var z = 0; z < 30; ++z) {
            C[z] = 0;
          }
        }
        var B = 2;
        var te = 0;
        var ne = m;
        var V = I - L & 32767;
        if (R > 2 && F == b(A - V)) {
          var H = Math.min(p, R) - 1;
          for (var U = Math.min(32767, A), W = Math.min(258, R); V <= U && --ne && I != L;) {
            if (e[A + B] == e[A + B - V]) {
              for (var G = 0; G < W && e[A + G] == e[A + G - V]; ++G);
              if (G > B) {
                B = G;
                te = V;
                if (G > H) {
                  break;
                }
                for (var K = Math.min(V, G - 2), ae = 0, z = 0; z < K; ++z) {
                  var q = A - V + z & 32767;
                  var X = q - g[q] & 32767;
                  if (X > ae) {
                    ae = X;
                    L = q;
                  }
                }
              }
            }
            I = L;
            L = g[I];
            V += I - L & 32767;
          }
        }
        if (te) {
          x[j++] = M[B] << 18 | 268435456 | P[te];
          var se = M[B] & 31;
          var ce = P[te] & 31;
          k += D[se] + ee[ce];
          ++S[257 + se];
          ++C[ce];
          d = A + B;
          ++O;
        } else {
          x[j++] = e[A];
          ++S[e[A]];
        }
      }
    }
    for (A = Math.max(A, d); A < o; ++A) {
      x[j++] = e[A];
      ++S[e[A]];
    }
    u = J(e, c, l, x, S, C, k, j, N, A - N, u);
    if (!l) {
      a.r = u & 7 | c[u / 8 | 0] << 3;
      u -= 7;
      a.h = _;
      a.p = g;
      a.i = A;
    }
  } else {
    for (var le = Math.max(o, d + l), A = d; A < le; A += 65535) {
      var ue = A + 65535;
      if (ue >= o) {
        c[u / 8 | 0] = l;
        ue = o;
      }
      u = oe(c, u + 1, e.subarray(A, ue));
    }
    a.i = o;
  }
  return ie(s, 0, r + re(u) + i);
}
var ce = function () {
  var e = new Int32Array(256);
  for (var t = 0; t < 256; ++t) {
    var n = t;
    for (var r = 9; --r;) {
      n = (n & 1 && -306674912) ^ n >>> 1;
    }
    e[t] = n;
  }
  return e;
}();
function le() {
  var e = -1;
  return {
    p: function (t) {
      var n = e;
      for (var r = 0; r < t.length; ++r) {
        n = ce[n & 255 ^ t[r]] ^ n >>> 8;
      }
      e = n;
    },
    d: function () {
      return ~e;
    }
  };
}
function ue(e, t, n, r, i) {
  if (!i && (i = {
    l: 1
  }, t.dictionary)) {
    var a = t.dictionary.subarray(-32768);
    var o = new w(a.length + e.length);
    o.set(a);
    o.set(e, a.length);
    e = o;
    i.w = a.length;
  }
  return se(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}
function de(e, t) {
  var n = {};
  for (var r in e) {
    n[r] = e[r];
  }
  for (var r in t) {
    n[r] = t[r];
  }
  return n;
}
function Z(e, t, n) {
  for (; n; ++t) {
    e[t] = n;
    n >>>= 8;
  }
}
function Q(e, t, n) {
  for (; n; ++t) {
    n -= e[t] = n % 256;
    n /= 256;
  }
}
function fe(e, t) {
  return ue(e, t || {}, 0, 0);
}
function pe(e, t, n, r) {
  for (var i in e) {
    var a = e[i];
    var o = t + i;
    var s = r;
    if (Array.isArray(a)) {
      s = de(r, a[1]);
      a = a[0];
    }
    if (ArrayBuffer.isView(a)) {
      n[o] = [a, s];
    } else {
      n[o += `/`] = [new w(0), s];
      pe(a, o, n, r);
    }
  }
}
var me = typeof TextEncoder < `u` && new TextEncoder();
var he = typeof TextDecoder < `u` && new TextDecoder();
try {
  he.decode(X, {
    stream: true
  });
} catch {}
function ge(e, t) {
  if (t) {
    var n = new w(e.length);
    for (var r = 0; r < e.length; ++r) {
      n[r] = e.charCodeAt(r);
    }
    return n;
  }
  if (me) {
    return me.encode(e);
  }
  for (var i = e.length, a = new w(e.length + (e.length >> 1)), o = 0, s = function (e) {
      a[o++] = e;
    }, r = 0; r < i; ++r) {
    if (o + 5 > a.length) {
      var c = new w(o + 8 + (i - r << 1));
      c.set(a);
      a = c;
    }
    var l = e.charCodeAt(r);
    if (l < 128 || t) {
      s(l);
    } else if (l < 2048) {
      s(l >> 6 | 192);
      s(l & 63 | 128);
    } else if (l > 55295 && l < 57344) {
      l = 65536 + ((l & 1023) << 10) | e.charCodeAt(++r) & 1023;
      s(l >> 18 | 240);
      s(l >> 12 & 63 | 128);
      s(l >> 6 & 63 | 128);
      s(l & 63 | 128);
    } else {
      s(l >> 12 | 224);
      s(l >> 6 & 63 | 128);
      s(l & 63 | 128);
    }
  }
  return ie(a, 0, o);
}
function _e(e) {
  var t = 0;
  if (e) {
    for (var n in e) {
      var r = e[n].length;
      t += r + 4;
    }
  }
  if (t > 65535) {
    H(9);
  }
  return t;
}
function ve(e, t, n) {
  if (Math.max(e, t, n) > 4294967295) {
    if (n < 0) {
      return 20;
    } else {
      return 28;
    }
  } else {
    return 0;
  }
}
function ye(e, t, n, r, i, a, o, s) {
  var c = r.length;
  var l = s && s.length;
  var u = n.extra;
  var d = n.size;
  if (u && u[1]) {
    H(9);
  }
  Z(e, t, o >= 0 ? 33639248 : 67324752);
  t += 4;
  if (o >= 0) {
    e[t++] = 20;
    e[t++] = n.os;
  }
  e[t] = 20;
  t += 2;
  e[t++] = n.flag << 1 | (a < 0 && 8);
  e[t++] = i && 8;
  e[t++] = n.compression;
  e[t++] = n.compression >> 8;
  var f = new Date(n.mtime == null ? Date.now() : n.mtime);
  var p = f.getFullYear() - 1980;
  if (p < 0 || p > 119) {
    H(10);
  }
  Z(e, t, p << 25 | f.getMonth() + 1 << 21 | f.getDate() << 16 | f.getHours() << 11 | f.getMinutes() << 5 | f.getSeconds() >> 1);
  t += 4;
  if (a >= 0) {
    var m = ve(d, a, o);
    if (m) {
      var h = new w(m - 4);
      u = de(u || {}, {
        1: h
      });
      Q(h, 0, d);
      Q(h, 8, a);
      if (o >= 0) {
        Q(h, 16, o);
        o = 4294967295;
      }
      d = a = 4294967295;
    }
    Z(e, t, n.crc);
    Z(e, t + 4, a);
    Z(e, t + 8, d);
  }
  Z(e, t + 12, c);
  Z(e, t + 14, _e(u));
  t += 16;
  if (o >= 0) {
    Z(e, t, l);
    Z(e, t + 6, n.attrs);
    Z(e, t + 10, o);
    t += 14;
  }
  e.set(r, t);
  t += c;
  for (var g in u) {
    var _ = u[g];
    var v = _.length;
    Z(e, t, +g);
    Z(e, t + 2, v);
    e.set(_, t + 4);
    t += 4 + v;
  }
  if (l) {
    e.set(s, t);
    t += l;
  }
  return t;
}
function be(e, t) {
  if (e > 65535 || t > 4294967295) {
    return 98;
  } else {
    return 22;
  }
}
function xe(e, t, n, r, i, a) {
  if (r > 65535 || a > 4294967295) {
    Z(e, t, 101075792);
    e[t + 4] = 44;
    e[t + 12] = e[t + 14] = 45;
    Q(e, t + 24, r);
    Q(e, t + 32, r);
    Q(e, t + 40, i);
    Q(e, t + 48, a);
    Z(e, t + 56, 117853008);
    Q(e, t + 64, t + n);
    e[t + 72] = 1;
    r = 65535;
    i = a = 4294967295;
    t += 76;
  }
  Z(e, t, 101010256);
  Z(e, t + 8, r);
  Z(e, t + 10, r);
  Z(e, t + 12, i);
  Z(e, t + 16, a);
}
function Se(e, t) {
  t ||= {};
  var n = Object.create(null);
  var r = [];
  pe(e, ``, n, t);
  var i = 0;
  var a = 0;
  for (var o in n) {
    var s = n[o];
    var c = s[0];
    var l = s[1];
    var u = l.level == 0 ? 0 : 8;
    var d = ge(o);
    var f = d.length;
    var p = l.comment;
    var m = p && ge(p);
    var h = m ? m.length : 0;
    var g = _e(l.extra);
    if (f > 65535) {
      H(11);
    }
    if (h > 65535) {
      H(15);
    }
    var _ = u ? fe(c, l) : c;
    var v = _.length;
    var y = le();
    y.p(c);
    r.push(de(l, {
      size: c.length,
      crc: y.d(),
      c: _,
      f: d,
      m,
      u: f != o.length || m && p.length != h,
      o: i,
      compression: u
    }));
    var b = 30 + f + g + ve(c.length, v, -1) + v;
    a += b + 46 + f + g + ve(c.length, v, i) + h;
    i += b;
  }
  var x = new w(a + be(r.length, i));
  var S = i;
  var C = a - i;
  for (var T = 0; T < r.length; ++T) {
    var d = r[T];
    x.set(d.c, ye(x, d.o, d, d.f, d.u, d.c.length, -1));
    i = ye(x, i, d, d.f, d.u, d.c.length, d.o, d.m);
  }
  xe(x, i, 0, r.length, C, S);
  return x;
}
var $ = t();
function Ce() {
  let {
    siteId: e
  } = p.useParams();
  let {
    user: t
  } = d();
  let n = a();
  let w = s();
  let T = c(u);
  let E = c(l);
  let [D, ee] = (0, C.useState)(false);
  let [O, k] = (0, C.useState)(``);
  let A = (0, C.useRef)(false);
  let {
    messages: j,
    isLoading: M,
    sendMessage: N
  } = r({
    threadId: `site-${e}`,
    fetcher: ({
      threadId: t,
      messages: n
    }, {
      signal: r
    }) => T({
      data: {
        site_id: e,
        threadId: t,
        messages: n.slice(-40)
      },
      signal: r
    })
  });
  let P = o({
    queryKey: [`AiSite`, `detail`, e],
    queryFn: () => f.entities.AiSite.get(e),
    refetchInterval: 2000
  });
  (0, C.useEffect)(() => {
    if (M) {
      A.current = true;
    } else if (A.current) {
      A.current = false;
      f.entities.AiSite.get(e).then(t => f.entities.AiSite.update(e, {
        build_status: `ready`,
        build_step: `Projet à jour`,
        build_updated_at: new Date().toISOString(),
        activity_log: [...(t.activity_log || []), {
          label: `Modification terminée`,
          detail: `Les changements de Code AI sont enregistrés.`,
          status: `done`,
          timestamp: new Date().toISOString()
        }].slice(-40)
      })).then(() => w.invalidateQueries({
        queryKey: [`AiSite`, `detail`, e]
      })).catch(() => {});
    }
  }, [M, e, w]);
  if (P.isLoading) {
    return (0, $.jsx)(`div`, {
      className: `mx-auto grid w-full max-w-4xl place-items-center py-20`,
      children: (0, $.jsx)(y, {
        className: `h-6 w-6 animate-spin text-white/40`
      })
    });
  } else if (P.isError || !P.data) {
    return (0, $.jsxs)(`div`, {
      className: `mx-auto w-full max-w-4xl rounded-2xl border border-white/10 bg-[#151515] p-6 text-sm text-muted-foreground`,
      children: [`This project couldn't be loaded.`, ` `, (0, $.jsx)(`button`, {
        type: `button`,
        onClick: () => P.refetch(),
        className: `text-primary underline`,
        children: `Try again`
      })]
    });
  } else {
    return (0, $.jsxs)(`div`, {
      className: `mx-auto w-full max-w-4xl`,
      children: [(0, $.jsxs)(i, {
        to: `/studio`,
        className: `inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-white`,
        children: [(0, $.jsx)(g, {
          className: `h-4 w-4`
        }), ` AI Studio`]
      }), (0, $.jsxs)(`div`, {
        className: `mt-3 flex flex-wrap items-start justify-between gap-3`,
        children: [(0, $.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, $.jsx)(`h1`, {
            className: `truncate font-heading text-2xl font-extrabold tracking-tight text-white`,
            children: P.data.title
          }), (0, $.jsxs)(`p`, {
            className: `mt-1 text-sm text-muted-foreground`,
            children: [P.data.project_type || `web`, ` · `, P.data.target_platform || `web`, ` · Version `, P.data.version || 1, ` · `, P.data.files?.length || 1, ` file(s)`]
          })]
        }), (0, $.jsxs)(`div`, {
          className: `flex flex-wrap gap-2`,
          children: [(P.data.project_type || `web`) === `web` && (0, $.jsxs)(h, {
            variant: `outline`,
            onClick: async () => {
              if (P.data?.published) {
                window.open(`/s/${e}`, `_blank`, `noopener,noreferrer`);
              } else {
                ee(true);
                try {
                  await E({
                    data: {
                      site_id: e,
                      published: true
                    }
                  });
                  await P.refetch();
                  m.success(`Site published on your Base44 address`);
                } catch (e) {
                  m.error(e?.message || `The site could not be published`);
                } finally {
                  ee(false);
                }
              }
            },
            disabled: D,
            className: `h-10 rounded-xl border-primary/40 bg-primary/10 text-white hover:bg-primary/20 hover:text-white`,
            children: [D ? (0, $.jsx)(y, {
              className: `mr-2 h-4 w-4 animate-spin`
            }) : (0, $.jsx)(v, {
              className: `mr-2 h-4 w-4`
            }), D ? `Publishing…` : P.data.published ? `Open live site` : `Publish site`]
          }), (0, $.jsxs)(h, {
            variant: `outline`,
            onClick: () => {
              let e = P.data?.files?.length ? P.data.files : [{
                path: `index.html`,
                content: P.data?.html || ``
              }];
              let t = {};
              for (let n of e) {
                t[n.path] = ge(n.content || ``);
              }
              if (!e.some(e => e.path.toLowerCase() === `readme.md`)) {
                t[`README.md`] = ge(`# ${P.data?.title || `Project`}

Project type: ${P.data?.project_type || `web`}
Target: ${P.data?.target_platform || `web`}
`);
              }
              let n = new Blob([Se(t)], {
                type: `application/zip`
              });
              let r = URL.createObjectURL(n);
              let i = document.createElement(`a`);
              i.href = r;
              i.download = `${(P.data?.title || `project`).replace(/[^a-zA-Z0-9 _-]/g, ``).trim().replace(/ +/g, `-`)}-source.zip`;
              i.click();
              URL.revokeObjectURL(r);
            },
            className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: [(0, $.jsx)(_, {
              className: `mr-2 h-4 w-4`
            }), ` Source ZIP`]
          }), P.data.html && (0, $.jsx)(h, {
            variant: `outline`,
            onClick: () => {
              let e = new Blob([P.data?.html || ``], {
                type: `text/html`
              });
              let t = URL.createObjectURL(e);
              let n = document.createElement(`a`);
              n.href = t;
              n.download = `${(P.data?.title || `site`).replace(/[^\w -]/g, ``)}.html`;
              n.click();
              URL.revokeObjectURL(t);
            },
            className: `h-10 rounded-xl border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: `Preview HTML`
          }), (0, $.jsx)(h, {
            variant: `outline`,
            onClick: async () => {
              try {
                await f.entities.AiSite.delete(e);
                w.invalidateQueries({
                  queryKey: [`AiSite`]
                });
                n({
                  to: `/studio`
                });
              } catch (e) {
                m.error(e?.message || `The project could not be deleted`);
              }
            },
            className: `h-10 rounded-xl border-red-500/30 bg-transparent text-red-300 hover:bg-red-500/10 hover:text-red-200`,
            children: (0, $.jsx)(b, {
              className: `h-4 w-4`
            })
          })]
        })]
      }), P.data.html ? (0, $.jsx)(`div`, {
        className: `mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white`,
        children: (0, $.jsx)(`iframe`, {
          title: P.data.title,
          srcDoc: P.data.html,
          sandbox: `allow-scripts allow-forms allow-popups`,
          className: `h-[60vh] min-h-[320px] w-full`
        })
      }) : (0, $.jsx)(`div`, {
        className: `mt-4 rounded-2xl border border-white/10 bg-[#151515] p-6 text-sm text-white/55`,
        children: `Aperçu interactif disponible pour les projets web. Télécharge le ZIP source pour ouvrir cette application dans son environnement de développement.`
      }), (0, $.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, $.jsx)(`p`, {
          className: `mb-3 text-sm font-semibold text-white`,
          children: `Live build activity`
        }), (0, $.jsxs)(`div`, {
          className: `space-y-3`,
          children: [(P.data.activity_log || []).slice().reverse().map((e, t) => (0, $.jsxs)(`div`, {
            className: `flex gap-3 text-sm`,
            children: [(0, $.jsx)(`span`, {
              className: `mt-1.5 h-2 w-2 shrink-0 rounded-full ${e.status === `failed` ? `bg-red-400` : e.status === `running` ? `animate-pulse bg-primary` : `bg-emerald-400`}`
            }), (0, $.jsxs)(`div`, {
              className: `min-w-0`,
              children: [(0, $.jsx)(`p`, {
                className: `font-medium text-white/85`,
                children: e.label
              }), (0, $.jsx)(`p`, {
                className: `text-xs text-white/45`,
                children: e.detail
              })]
            })]
          }, `${e.timestamp || t}-${t}`)), !(P.data.activity_log || []).length && (0, $.jsx)(`p`, {
            className: `text-xs text-white/40`,
            children: `No activity recorded yet.`
          })]
        })]
      }), (0, $.jsxs)(`div`, {
        className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, $.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3`,
          children: [(0, $.jsxs)(`p`, {
            className: `inline-flex items-center gap-2 font-heading text-sm font-semibold text-white`,
            children: [(0, $.jsx)(x, {
              className: `h-4 w-4 text-primary`
            }), ` LeakDrop Code AI`]
          }), (0, $.jsx)(`span`, {
            className: `text-xs text-white/45`,
            children: `10,000 credits / request`
          })]
        }), (0, $.jsx)(`p`, {
          className: `mt-1 text-xs text-muted-foreground`,
          children: `The assistant can inspect and edit multiple files in this project.`
        }), (0, $.jsxs)(`div`, {
          className: `mt-3 max-h-72 space-y-3 overflow-y-auto rounded-xl bg-black/30 p-3`,
          children: [j.length === 0 ? (0, $.jsx)(`p`, {
            className: `text-sm text-white/45`,
            children: `Ask for a feature, a redesign, a bug fix or a change across your project files.`
          }) : j.map((e, t) => (0, $.jsxs)(`div`, {
            className: e.role === `user` ? `ml-6 rounded-xl bg-primary/15 p-3 text-sm text-white` : `mr-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-sm text-white/85`,
            children: [(0, $.jsx)(`p`, {
              className: `mb-1 text-[10px] font-semibold uppercase tracking-wide text-white/45`,
              children: e.role === `user` ? `You` : `Code AI`
            }), (e.parts || []).filter(e => e.type === `text`).map((e, t) => (0, $.jsx)(`p`, {
              className: `whitespace-pre-wrap break-words`,
              children: e.content
            }, t))]
          }, e.id || t)), M && (0, $.jsx)(`p`, {
            className: `text-xs text-primary`,
            children: `Code AI is working through the project…`
          })]
        }), (0, $.jsx)(S, {
          value: O,
          onChange: e => k(e.target.value),
          placeholder: `Example: Add a responsive pricing page and update the navigation links.`,
          className: `mt-3 min-h-[90px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
        }), (0, $.jsxs)(h, {
          onClick: async () => {
            let e = O.trim();
            if (e.length < 3) {
              m.error(`Describe the change you want`);
            } else {
              try {
                k(``);
                await N(e);
                await P.refetch();
                w.invalidateQueries({
                  queryKey: [`AiCredits`]
                });
              } catch (t) {
                m.error(t?.message || `The assistant could not update this project`);
                k(e);
              }
            }
          },
          disabled: M || !O.trim() || !t,
          className: `mt-3 h-11 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 disabled:opacity-40 sm:w-auto sm:px-6`,
          children: [M ? (0, $.jsx)(y, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, $.jsx)(x, {
            className: `mr-2 h-4 w-4`
          }), M ? `Working…` : `Send to Code AI · 10,000 credits`]
        }), (0, $.jsxs)(`div`, {
          className: `mt-4 border-t border-white/10 pt-3`,
          children: [(0, $.jsx)(`p`, {
            className: `mb-2 text-xs font-semibold text-white/60`,
            children: `Project files`
          }), (0, $.jsx)(`div`, {
            className: `flex flex-wrap gap-2`,
            children: (P.data.files?.length ? P.data.files : [{
              path: `index.html`
            }]).map(e => (0, $.jsx)(`span`, {
              className: `rounded-lg bg-white/[0.06] px-2 py-1 font-mono text-[11px] text-white/65`,
              children: e.path
            }, e.path))
          })]
        })]
      })]
    });
  }
}
export { Ce as component };