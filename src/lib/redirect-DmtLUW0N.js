function e(e) {
  e.statusCode = e.statusCode || e.code || 307;
  let t = new Headers(e.headers);
  if (e.href && t.get(`Location`) === null) {
    t.set(`Location`, e.href);
  }
  let n = new Response(null, {
    status: e.statusCode,
    headers: t
  });
  n.options = e;
  if (e.throw) {
    throw n;
  }
  return n;
}
function t(e) {
  return e instanceof Response && !!e.options;
}
function n(t) {
  if (typeof t == `object` && t && t.isSerializedRedirect) {
    return e(t);
  }
}
export { n, e as r, t };