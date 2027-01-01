import { i as e, s as t } from "./dist-C9x2Kq7m.js";
import { t as n } from "./redirect-DmtLUW0N.js";
import { t as r } from "./useRouter-DRjMuP1E.js";
var i = t(e(), 1);
function a(e) {
  let t = r();
  return i.useCallback(async (...r) => {
    try {
      let t = await e(...r);
      if (n(t)) {
        throw t;
      }
      return t;
    } catch (e) {
      if (n(e)) {
        e.options._fromLocation = t.stores.location.get();
        return t.navigate(t.resolveRedirect(e).options);
      }
      throw e;
    }
  }, [t, e]);
}
export { a as t };