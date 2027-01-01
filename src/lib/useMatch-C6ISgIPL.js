import { i as e, s as t } from "./dist-C9x2Kq7m.js";
import { O as n, n as r } from "./link-Dh-RcC56.js";
import { t as i } from "./invariant-DEEwAagU.js";
import { t as a } from "./useRouter-DRjMuP1E.js";
var o = `__root__`;
var s = t(e(), 1);
var c = s.createContext(undefined);
var l = s.createContext(undefined);
var u = {};
function d(e, t) {
  let r = s.useRef();
  return i => {
    let a = e?.select ? e.select(i) : i;
    if (e?.structuralSharing ?? t.options.defaultStructuralSharing) {
      return r.current = n(r.current, a);
    } else {
      return a;
    }
  };
}
function f(e) {
  let t = a();
  let n = s.useContext(e.from ? l : c);
  let o = e.from ?? n;
  let f = t.stores.getMatchStore(o);
  let p = d(e, t);
  let m = r(f, e => e ? p(e) : u);
  if (m !== u) {
    return m;
  }
  if (e.shouldThrow ?? true) {
    i();
  }
}
export { o as i, d as n, c as r, f as t };