import { t as e } from "./useRouter-DRjMuP1E.js";
import { i as t, s as n } from "./dist-fQ_55YE0.js";
var r = n(t(), 1);
function i(t) {
  let n = e();
  return r.useCallback(e => n.navigate({
    ...e,
    from: e.from ?? t?.from
  }), [t?.from, n]);
}
export { i as t };