import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
var r = n(e(), 1);
var i = t();
var a = r.createContext(undefined);
var o = e => {
  let t = r.useContext(a);
  if (e) {
    return e;
  }
  if (!t) {
    throw Error(`No QueryClient set, use QueryClientProvider to set one`);
  }
  return t;
};
var s = ({
  client: e,
  children: t
}) => {
  r.useEffect(() => {
    e.mount();
    return () => {
      e.unmount();
    };
  }, [e]);
  return (0, i.jsx)(a.Provider, {
    value: e,
    children: t
  });
};
var c = {
  setTimeout: (e, t) => setTimeout(e, t),
  clearTimeout: e => clearTimeout(e),
  setInterval: (e, t) => setInterval(e, t),
  clearInterval: e => clearInterval(e)
};
var l = new class {
  #e = c;
  setTimeoutProvider(e) {
    this.#e = e;
  }
  setTimeout(e, t) {
    return this.#e.setTimeout(e, t);
  }
  clearTimeout(e) {
    this.#e.clearTimeout(e);
  }
  setInterval(e, t) {
    return this.#e.setInterval(e, t);
  }
  clearInterval(e) {
    this.#e.clearInterval(e);
  }
}();
function u(e) {
  setTimeout(e, 0);
}
var d = typeof window > `u` || `Deno` in globalThis;
function f() {}
function p(e, t) {
  if (typeof e == `function`) {
    return e(t);
  } else {
    return e;
  }
}
function m(e) {
  return typeof e == `number` && e >= 0 && e !== Infinity;
}
function h(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function g(e, t) {
  if (typeof e == `function`) {
    return e(t);
  } else {
    return e;
  }
}
function _(e, t) {
  let {
    type: n = `all`,
    exact: r,
    fetchStatus: i,
    predicate: a,
    queryKey: o,
    stale: s
  } = e;
  if (o) {
    if (r) {
      if (t.queryHash !== y(o, t.options)) {
        return false;
      }
    } else if (!x(t.queryKey, o)) {
      return false;
    }
  }
  if (n !== `all`) {
    let e = t.isActive();
    if (n === `active` && !e || n === `inactive` && e) {
      return false;
    }
  }
  return (typeof s != `boolean` || t.isStale() === s) && (!i || i === t.state.fetchStatus) && (!a || !!a(t));
}
function v(e, t) {
  let {
    exact: n,
    status: r,
    predicate: i,
    mutationKey: a
  } = e;
  if (a) {
    if (!t.options.mutationKey) {
      return false;
    }
    if (n) {
      if (b(t.options.mutationKey) !== b(a)) {
        return false;
      }
    } else if (!x(t.options.mutationKey, a)) {
      return false;
    }
  }
  return (!r || t.state.status === r) && (!i || !!i(t));
}
function y(e, t) {
  return (t?.queryKeyHashFn || b)(e);
}
function b(e) {
  return JSON.stringify(e, (e, t) => T(t) ? Object.keys(t).sort().reduce((e, n) => {
    e[n] = t[n];
    return e;
  }, {}) : t);
}
function x(e, t) {
  if (e === t) {
    return true;
  }
  if (typeof e != typeof t) {
    return false;
  }
  if (e && t && typeof e == `object` && typeof t == `object`) {
    if (Array.isArray(e) && Array.isArray(t)) {
      if (t.length > e.length) {
        return false;
      }
      for (let n = 0; n < t.length; n++) {
        if (!x(e[n], t[n])) {
          return false;
        }
      }
      return true;
    }
    let n = Object.keys(t);
    for (let r of n) {
      if (!x(e[r], t[r])) {
        return false;
      }
    }
    return true;
  }
  return false;
}
var ee = Object.prototype.hasOwnProperty;
function S(e, t, n = 0) {
  if (e === t) {
    return e;
  }
  if (n > 500) {
    return t;
  }
  let r = w(e) && w(t);
  if (!r && (!T(e) || !T(t))) {
    return t;
  }
  let i = (r ? e : Object.keys(e)).length;
  let a = r ? t : Object.keys(t);
  let o = a.length;
  let s = r ? Array(o) : {};
  let c = 0;
  for (let l = 0; l < o; l++) {
    let o = r ? l : a[l];
    let u = e[o];
    let d = t[o];
    if (u === d) {
      s[o] = u;
      if (r ? l < i : ee.call(e, o)) {
        c++;
      }
      continue;
    }
    if (u === null || d === null || typeof u != `object` || typeof d != `object`) {
      s[o] = d;
      continue;
    }
    let f = S(u, d, n + 1);
    s[o] = f;
    if (f === u) {
      c++;
    }
  }
  if (i === o && c === i) {
    return e;
  } else {
    return s;
  }
}
function C(e, t) {
  if (!t || Object.keys(e).length !== Object.keys(t).length) {
    return false;
  }
  for (let n in e) {
    if (e[n] !== t[n]) {
      return false;
    }
  }
  return true;
}
function w(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function T(e) {
  if (!E(e)) {
    return false;
  }
  let t = Object.getPrototypeOf(e);
  let n = t?.constructor;
  if (n === undefined) {
    return true;
  }
  if (typeof n != `function`) {
    return false;
  }
  let r = n.prototype;
  return !!E(r) && !!r.hasOwnProperty(`isPrototypeOf`) && t === Object.prototype;
}
function E(e) {
  return Object.prototype.toString.call(e) === `[object Object]`;
}
function te(e) {
  return new Promise(t => {
    l.setTimeout(t, e);
  });
}
function D(e, t, n) {
  if (typeof n.structuralSharing == `function`) {
    return n.structuralSharing(e, t);
  } else if (n.structuralSharing === false) {
    return t;
  } else {
    return S(e, t);
  }
}
function ne(e, t, n = 0) {
  let r = [...e, t];
  if (n && r.length > n) {
    return r.slice(1);
  } else {
    return r;
  }
}
function re(e, t, n = 0) {
  let r = [t, ...e];
  if (n && r.length > n) {
    return r.slice(0, -1);
  } else {
    return r;
  }
}
var O = Symbol();
function k(e, t) {
  if (!e.queryFn && t?.initialPromise) {
    return () => t.initialPromise;
  } else if (!e.queryFn || e.queryFn === O) {
    return () => Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`));
  } else {
    return e.queryFn;
  }
}
function A(e, t) {
  if (typeof e == `function`) {
    return e(...t);
  } else {
    return !!e;
  }
}
function ie(e, t, n) {
  let r = false;
  let i;
  Object.defineProperty(e, "signal", {
    enumerable: true,
    get: () => {
      i ??= t();
      if (!r) {
        r = true;
        if (i.aborted) {
          n();
        } else {
          i.addEventListener(`abort`, n, {
            once: true
          });
        }
      }
      return i;
    }
  });
  return e;
}
var ae = () => d;
var j = () => ae();
var M = class {
  constructor() {
    this.listeners = new Set();
    this.subscribe = this.subscribe.bind(this);
  }
  subscribe(e) {
    this.listeners.add(e);
    this.onSubscribe();
    return () => {
      this.listeners.delete(e);
      this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {}
  onUnsubscribe() {}
};
var N = new class extends M {
  #e;
  #t;
  #n;
  constructor() {
    super();
    this.#n = e => {
      if (typeof window < `u` && window.addEventListener) {
        let t = () => e();
        window.addEventListener(`visibilitychange`, t, false);
        return () => {
          window.removeEventListener(`visibilitychange`, t);
        };
      }
    };
  }
  onSubscribe() {
    if (!this.#t) {
      this.setEventListener(this.#n);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#t?.();
      this.#t = undefined;
    }
  }
  setEventListener(e) {
    this.#n = e;
    this.#t?.();
    this.#t = e(e => {
      if (typeof e == `boolean`) {
        this.setFocused(e);
      } else {
        this.onFocus();
      }
    });
  }
  setFocused(e) {
    if (this.#e !== e) {
      this.#e = e;
      this.onFocus();
    }
  }
  onFocus() {
    let e = this.isFocused();
    this.listeners.forEach(t => {
      t(e);
    });
  }
  isFocused() {
    if (typeof this.#e == `boolean`) {
      return this.#e;
    } else {
      return globalThis.document?.visibilityState !== `hidden`;
    }
  }
}();
var P = u;
function F() {
  let e = [];
  let t = 0;
  let n = e => {
    e();
  };
  let r = e => {
    e();
  };
  let i = P;
  let a = r => {
    if (t) {
      e.push(r);
    } else {
      i(() => {
        n(r);
      });
    }
  };
  let o = () => {
    let t = e;
    e = [];
    if (t.length) {
      i(() => {
        r(() => {
          t.forEach(e => {
            n(e);
          });
        });
      });
    }
  };
  return {
    batch: e => {
      let n;
      t++;
      try {
        n = e();
      } finally {
        t--;
        if (!t) {
          o();
        }
      }
      return n;
    },
    batchCalls: e => (...t) => {
      a(() => {
        e(...t);
      });
    },
    schedule: a,
    setNotifyFunction: e => {
      n = e;
    },
    setBatchNotifyFunction: e => {
      r = e;
    },
    setScheduler: e => {
      i = e;
    }
  };
}
var I = F();
var L = new class extends M {
  #e = true;
  #t;
  #n;
  constructor() {
    super();
    this.#n = e => {
      if (typeof window < `u` && window.addEventListener) {
        let t = () => e(true);
        let n = () => e(false);
        window.addEventListener(`online`, t, false);
        window.addEventListener(`offline`, n, false);
        return () => {
          window.removeEventListener(`online`, t);
          window.removeEventListener(`offline`, n);
        };
      }
    };
  }
  onSubscribe() {
    if (!this.#t) {
      this.setEventListener(this.#n);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.#t?.();
      this.#t = undefined;
    }
  }
  setEventListener(e) {
    this.#n = e;
    this.#t?.();
    this.#t = e(this.setOnline.bind(this));
  }
  setOnline(e) {
    if (this.#e !== e) {
      this.#e = e;
      this.listeners.forEach(t => {
        t(e);
      });
    }
  }
  isOnline() {
    return this.#e;
  }
}();
function oe(e) {
  return Math.min(2 ** e * 1000, 30000);
}
function R(e) {
  return (e ?? `online`) !== `online` || L.isOnline();
}
var z = class extends Error {
  constructor(e) {
    super(`CancelledError`);
    this.revert = e?.revert;
    this.silent = e?.silent;
  }
};
function B(e) {
  let t = false;
  let n = 0;
  let r;
  let i = `pending`;
  let a;
  let o;
  let s = new Promise((e, t) => {
    a = e;
    o = t;
  });
  s.catch(f);
  let c = () => i !== `pending`;
  let l = t => {
    if (!c()) {
      let n = new z(t);
      g(n);
      e.onCancel?.(n);
    }
  };
  let u = () => {
    t = true;
  };
  let d = () => {
    t = false;
  };
  let p = () => N.isFocused() && (e.networkMode === `always` || L.isOnline()) && e.canRun();
  let m = () => R(e.networkMode) && e.canRun();
  let h = e => {
    if (!c()) {
      r?.();
      i = `resolved`;
      a(e);
    }
  };
  let g = e => {
    if (!c()) {
      r?.();
      i = `rejected`;
      o(e);
    }
  };
  let _ = () => new Promise(t => {
    r = e => {
      if (c() || p()) {
        t(e);
      }
    };
    e.onPause?.();
  }).then(() => {
    r = undefined;
    if (!c()) {
      e.onContinue?.();
    }
  });
  let v = () => {
    if (c()) {
      return;
    }
    let r;
    let i = n === 0 ? e.initialPromise : undefined;
    try {
      r = i ?? e.fn();
    } catch (e) {
      r = Promise.reject(e);
    }
    Promise.resolve(r).then(h).catch(r => {
      if (c()) {
        return;
      }
      let i = e.retry ?? (j() ? 0 : 3);
      let a = e.retryDelay ?? oe;
      let o = typeof a == `function` ? a(n, r) : a;
      let s = i === true || typeof i == `number` && n < i || typeof i == `function` && i(n, r);
      if (t || !s) {
        g(r);
      } else {
        n++;
        e.onFail?.(n, r);
        te(o).then(() => p() ? undefined : _()).then(() => {
          if (t) {
            g(r);
          } else {
            v();
          }
        });
      }
    });
  };
  return {
    promise: s,
    status: () => i,
    cancel: l,
    continue: () => {
      r?.();
      return s;
    },
    cancelRetry: u,
    continueRetry: d,
    canStart: m,
    start: () => {
      if (m()) {
        v();
      } else {
        _().then(v);
      }
      return s;
    }
  };
}
var V = class {
  #e;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout();
    if (m(this.gcTime)) {
      this.#e = l.setTimeout(() => {
        this.optionalRemove();
      }, this.gcTime);
    }
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (j() ? Infinity : 300000));
  }
  clearGcTimeout() {
    if (this.#e !== undefined) {
      l.clearTimeout(this.#e);
      this.#e = undefined;
    }
  }
};
function se(e) {
  return {
    onFetch: (t, n) => {
      let r = t.options;
      let i = t.fetchOptions?.meta?.fetchMore?.direction;
      let a = t.state.data?.pages || [];
      let o = t.state.data?.pageParams || [];
      let s = {
        pages: [],
        pageParams: []
      };
      let c = 0;
      let l = async () => {
        let n = false;
        let l = e => {
          ie(e, () => t.signal, () => n = true);
        };
        let u = k(t.options, t.fetchOptions);
        let d = async (e, r, i) => {
          if (n) {
            return Promise.reject(t.signal.reason);
          }
          if (r == null && e.pages.length) {
            return Promise.resolve(e);
          }
          let a = (() => {
            let e = {
              client: t.client,
              queryKey: t.queryKey,
              pageParam: r,
              direction: i ? `backward` : `forward`,
              meta: t.options.meta
            };
            l(e);
            return e;
          })();
          let o = await u(a);
          let {
            maxPages: s
          } = t.options;
          let c = i ? re : ne;
          return {
            pages: c(e.pages, o, s),
            pageParams: c(e.pageParams, r, s)
          };
        };
        if (i && a.length) {
          let e = i === `backward`;
          let t = e ? U : H;
          let n = {
            pages: a,
            pageParams: o
          };
          s = await d(n, t(r, n), e);
        } else {
          let t = e ?? a.length;
          do {
            let e = c === 0 ? o[0] ?? r.initialPageParam : H(r, s);
            if (c > 0 && e == null) {
              break;
            }
            s = await d(s, e);
            c++;
          } while (c < t);
        }
        return s;
      };
      t.fetchFn = t.options.persister ? () => t.options.persister?.(l, {
        client: t.client,
        queryKey: t.queryKey,
        meta: t.options.meta,
        signal: t.signal
      }, n) : l;
    }
  };
}
function H(e, {
  pages: t,
  pageParams: n
}) {
  let r = t.length - 1;
  if (t.length > 0) {
    return e.getNextPageParam(t[r], t, n[r], n);
  } else {
    return undefined;
  }
}
function U(e, {
  pages: t,
  pageParams: n
}) {
  if (t.length > 0) {
    return e.getPreviousPageParam?.(t[0], t, n[0], n);
  } else {
    return undefined;
  }
}
var W = class extends V {
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  constructor(e) {
    super();
    this.#s = false;
    this.#o = e.defaultOptions;
    this.setOptions(e.options);
    this.observers = [];
    this.#i = e.client;
    this.#r = this.#i.getQueryCache();
    this.queryKey = e.queryKey;
    this.queryHash = e.queryHash;
    this.#t = q(this.options);
    this.state = e.state ?? this.#t;
    this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#e;
  }
  get promise() {
    return this.#a?.promise;
  }
  setOptions(e) {
    this.options = {
      ...this.#o,
      ...e
    };
    if (e?._type) {
      this.#e = e._type;
    }
    this.updateGcTime(this.options.gcTime);
    if (this.state && this.state.data === undefined) {
      let e = q(this.options);
      if (e.data !== undefined) {
        this.setState(K(e.data, e.dataUpdatedAt));
        this.#t = e;
      }
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === `idle`) {
      this.#r.remove(this);
    }
  }
  setData(e, t) {
    let n = D(this.state.data, e, this.options);
    this.#c({
      data: n,
      type: `success`,
      dataUpdatedAt: t?.updatedAt,
      manual: t?.manual
    });
    return n;
  }
  setState(e) {
    this.#c({
      type: `setState`,
      state: e
    });
  }
  cancel(e) {
    let t = this.#a?.promise;
    this.#a?.cancel(e);
    if (t) {
      return t.then(f).catch(f);
    } else {
      return Promise.resolve();
    }
  }
  destroy() {
    super.destroy();
    this.cancel({
      silent: true
    });
  }
  get resetState() {
    return this.#t;
  }
  reset() {
    this.destroy();
    this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some(e => g(e.options.enabled, this) !== false);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) {
      return !this.isActive();
    } else {
      return this.options.queryFn === O || !this.isFetched();
    }
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    return this.getObserversCount() > 0 && this.observers.some(e => g(e.options.staleTime, this) === `static`);
  }
  isStale() {
    if (this.getObserversCount() > 0) {
      return this.observers.some(e => e.getCurrentResult().isStale);
    } else {
      return this.state.data === undefined || this.state.isInvalidated;
    }
  }
  isStaleByTime(e = 0) {
    if (this.state.data === undefined) {
      return true;
    } else if (e === `static`) {
      return false;
    } else if (this.state.isInvalidated) {
      return true;
    } else {
      return !h(this.state.dataUpdatedAt, e);
    }
  }
  onFocus() {
    this.observers.find(e => e.shouldFetchOnWindowFocus())?.refetch({
      cancelRefetch: false
    });
    this.#a?.continue();
  }
  onOnline() {
    this.observers.find(e => e.shouldFetchOnReconnect())?.refetch({
      cancelRefetch: false
    });
    this.#a?.continue();
  }
  addObserver(e) {
    if (!this.observers.includes(e)) {
      this.observers.push(e);
      this.clearGcTimeout();
      this.#r.notify({
        type: `observerAdded`,
        query: this,
        observer: e
      });
    }
  }
  removeObserver(e) {
    let t = this.observers.indexOf(e);
    if (t !== -1) {
      this.observers.splice(t, 1);
      if (!this.observers.length) {
        if (this.#a) {
          if (this.#s || this.state.fetchStatus === `paused` && this.state.status === `pending`) {
            this.#a.cancel({
              revert: true
            });
          } else {
            this.#a.cancelRetry();
          }
        }
        this.scheduleGc();
      }
      this.#r.notify({
        type: `observerRemoved`,
        query: this,
        observer: e
      });
    }
  }
  getObserversCount() {
    return this.observers.length;
  }
  invalidate() {
    if (!this.state.isInvalidated) {
      this.#c({
        type: `invalidate`
      });
    }
  }
  async fetch(e, t) {
    if (this.state.fetchStatus !== `idle` && this.#a?.status() !== `rejected`) {
      if (this.state.data !== undefined && t?.cancelRefetch) {
        this.cancel({
          silent: true
        });
      } else if (this.#a) {
        this.#a.continueRetry();
        return this.#a.promise;
      }
    }
    if (e) {
      this.setOptions(e);
    }
    if (!this.options.queryFn) {
      let e = this.observers.find(e => e.options.queryFn);
      if (e) {
        this.setOptions(e.options);
      }
    }
    let n = new AbortController();
    let r = e => {
      Object.defineProperty(e, "signal", {
        enumerable: true,
        get: () => {
          this.#s = true;
          return n.signal;
        }
      });
    };
    let i = () => {
      let e = k(this.options, t);
      let n = (() => {
        let e = {
          client: this.#i,
          queryKey: this.queryKey,
          meta: this.meta
        };
        r(e);
        return e;
      })();
      this.#s = false;
      if (this.options.persister) {
        return this.options.persister(e, n, this);
      } else {
        return e(n);
      }
    };
    let a = (() => {
      let e = {
        fetchOptions: t,
        options: this.options,
        queryKey: this.queryKey,
        client: this.#i,
        state: this.state,
        fetchFn: i
      };
      r(e);
      return e;
    })();
    (this.#e === `infinite` ? se(this.options.pages) : this.options.behavior)?.onFetch(a, this);
    this.#n = this.state;
    if (this.state.fetchStatus === `idle` || this.state.fetchMeta !== a.fetchOptions?.meta) {
      this.#c({
        type: `fetch`,
        meta: a.fetchOptions?.meta
      });
    }
    let o = this.#a = B({
      initialPromise: t?.initialPromise,
      fn: a.fetchFn,
      onCancel: e => {
        if (e instanceof z && e.revert) {
          this.setState({
            ...this.#n,
            fetchStatus: `idle`
          });
        }
        n.abort();
      },
      onFail: (e, t) => {
        this.#c({
          type: `failed`,
          failureCount: e,
          error: t
        });
      },
      onPause: () => {
        this.#c({
          type: `pause`
        });
      },
      onContinue: () => {
        this.#c({
          type: `continue`
        });
      },
      retry: a.options.retry,
      retryDelay: a.options.retryDelay,
      networkMode: a.options.networkMode,
      canRun: () => true
    });
    try {
      let e = await o.start();
      if (e === undefined) {
        throw Error(`${this.queryHash} data is undefined`);
      }
      this.setData(e);
      this.#r.config.onSuccess?.(e, this);
      this.#r.config.onSettled?.(e, this.state.error, this);
      return e;
    } catch (e) {
      if (e instanceof z) {
        if (e.silent) {
          return this.#a.promise;
        }
        if (e.revert) {
          if (this.state.data === undefined) {
            throw e;
          }
          return this.state.data;
        }
      }
      this.#c({
        type: `error`,
        error: e
      });
      this.#r.config.onError?.(e, this);
      this.#r.config.onSettled?.(this.state.data, e, this);
      throw e;
    } finally {
      if (this.#a === o) {
        this.#a = undefined;
      }
      this.scheduleGc();
    }
  }
  #c(e) {
    let t = t => {
      switch (e.type) {
        case `failed`:
          return {
            ...t,
            fetchFailureCount: e.failureCount,
            fetchFailureReason: e.error
          };
        case `pause`:
          return {
            ...t,
            fetchStatus: `paused`
          };
        case `continue`:
          return {
            ...t,
            fetchStatus: `fetching`
          };
        case `fetch`:
          return {
            ...t,
            ...G(t.data, this.options),
            fetchMeta: e.meta ?? null
          };
        case `success`:
          let n = {
            ...t,
            ...K(e.data, e.dataUpdatedAt),
            dataUpdateCount: t.dataUpdateCount + 1,
            ...(!e.manual && {
              fetchStatus: `idle`,
              fetchFailureCount: 0,
              fetchFailureReason: null
            })
          };
          this.#n = e.manual ? n : undefined;
          return n;
        case `error`:
          let r = e.error;
          return {
            ...t,
            error: r,
            errorUpdateCount: t.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: t.fetchFailureCount + 1,
            fetchFailureReason: r,
            fetchStatus: `idle`,
            status: `error`,
            isInvalidated: true
          };
        case `invalidate`:
          return {
            ...t,
            isInvalidated: true
          };
        case `setState`:
          return {
            ...t,
            ...e.state
          };
      }
    };
    this.state = t(this.state);
    I.batch(() => {
      this.observers.slice().forEach(e => {
        e.onQueryUpdate();
      });
      this.#r.notify({
        query: this,
        type: `updated`,
        action: e
      });
    });
  }
};
function G(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: R(t.networkMode) ? `fetching` : `paused`,
    ...(e === undefined && {
      error: null,
      status: `pending`
    })
  };
}
function K(e, t) {
  return {
    data: e,
    dataUpdatedAt: t ?? Date.now(),
    error: null,
    isInvalidated: false,
    status: `success`
  };
}
function q(e) {
  let t = typeof e.initialData == `function` ? e.initialData() : e.initialData;
  let n = t !== undefined;
  let r = n ? typeof e.initialDataUpdatedAt == `function` ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? r ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: false,
    status: n ? `success` : `pending`,
    fetchStatus: `idle`
  };
}
var ce = class extends M {
  #e;
  #t = undefined;
  #n = undefined;
  #r = undefined;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u;
  #d;
  #f;
  #p = new Set();
  constructor(e, t) {
    super();
    this.options = t;
    this.#e = e;
    this.#o = null;
    this.bindMethods();
    this.setOptions(t);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      this.#t.addObserver(this);
      if (J(this.#t, this.options)) {
        this.#m();
      } else {
        this.updateResult();
      }
      this.#y();
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return Y(this.#t, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return Y(this.#t, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set();
    this.#b();
    this.#x();
    this.#t.removeObserver(this);
  }
  setOptions(e) {
    let t = this.options;
    let n = this.#t;
    this.options = this.#e.defaultQueryOptions(e);
    if (this.options.enabled !== undefined && typeof this.options.enabled != `boolean` && typeof this.options.enabled != `function` && typeof g(this.options.enabled, this.#t) != `boolean`) {
      throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
    }
    this.#S();
    this.#t.setOptions(this.options);
    if (t._defaulted && !C(this.options, t)) {
      this.#e.getQueryCache().notify({
        type: `observerOptionsUpdated`,
        query: this.#t,
        observer: this
      });
    }
    let r = this.hasListeners();
    if (r && X(this.#t, n, this.options, t)) {
      this.#m();
    }
    this.updateResult();
    if (r && (this.#t !== n || g(this.options.enabled, this.#t) !== g(t.enabled, this.#t) || g(this.options.staleTime, this.#t) !== g(t.staleTime, this.#t))) {
      this.#g();
    }
    let i = this.#_();
    if (r && (this.#t !== n || g(this.options.enabled, this.#t) !== g(t.enabled, this.#t) || i !== this.#f)) {
      this.#v(i);
    }
  }
  getOptimisticResult(e) {
    let t = this.#e.getQueryCache().build(this.#e, e);
    let n = this.createResult(t, e);
    if (!C(this.getCurrentResult(), n)) {
      this.#r = n;
      this.#a = this.options;
      this.#i = this.#t.state;
    }
    return n;
  }
  getCurrentResult() {
    return this.#r;
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => {
        this.trackProp(n);
        t?.(n);
        return Reflect.get(e, n);
      }
    });
  }
  trackProp(e) {
    this.#p.add(e);
  }
  getCurrentQuery() {
    return this.#t;
  }
  refetch({
    ...e
  } = {}) {
    return this.fetch({
      ...e
    });
  }
  fetchOptimistic(e) {
    let t = this.#e.defaultQueryOptions(e);
    let n = this.#e.getQueryCache().build(this.#e, t);
    let r = () => {};
    let i;
    let a = new Promise(e => {
      i = e;
      r = this.#e.getQueryCache().subscribe(i => {
        if (i.type === `updated` && i.query.queryHash === n.queryHash && n.state.data !== undefined) {
          r();
          e(this.createResult(n, t));
        }
      });
    });
    return Promise.race([n.fetch().then(() => {
      let e = this.createResult(n, t);
      i?.(e);
      return e;
    }).finally(() => {
      r();
    }), a]);
  }
  fetch(e) {
    return this.#m({
      ...e,
      cancelRefetch: e.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return this.#r;
    });
  }
  #m(e) {
    this.#S();
    let t = this.#t.fetch(this.options, e);
    if (!e?.throwOnError) {
      t = t.catch(f);
    }
    return t;
  }
  #h(e) {
    return !j() && g(this.options.enabled, this.#t) !== false && m(e);
  }
  #g() {
    this.#b();
    let e = g(this.options.staleTime, this.#t);
    if (this.#r.isStale || !this.#h(e)) {
      return;
    }
    let t = h(this.#r.dataUpdatedAt, e) + 1;
    this.#u = l.setTimeout(() => {
      if (!this.#r.isStale) {
        this.updateResult();
      }
    }, t);
  }
  #_() {
    return g(this.options.refetchInterval, this.#t) ?? false;
  }
  #v(e) {
    this.#x();
    this.#f = e;
    if (this.#f !== 0 && this.#h(this.#f)) {
      this.#d = l.setInterval(() => {
        if (this.options.refetchIntervalInBackground || N.isFocused()) {
          this.#m();
        }
      }, this.#f);
    }
  }
  #y() {
    this.#g();
    this.#v(this.#_());
  }
  #b() {
    if (this.#u !== undefined) {
      l.clearTimeout(this.#u);
      this.#u = undefined;
    }
  }
  #x() {
    if (this.#d !== undefined) {
      l.clearInterval(this.#d);
      this.#d = undefined;
    }
  }
  createResult(e, t) {
    let n = this.#t;
    let r = this.options;
    let i = this.#r;
    let a = this.#i;
    let o = this.#a;
    let s = e === n ? this.#n : e.state;
    let {
      state: c
    } = e;
    let l = {
      ...c
    };
    let u = false;
    let d;
    if (t._optimisticResults) {
      let i = this.hasListeners();
      let a = !i && J(e, t);
      let o = i && X(e, n, t, r);
      if (a || o) {
        l = {
          ...l,
          ...G(c.data, e.options)
        };
      }
      if (t._optimisticResults === `isRestoring`) {
        l.fetchStatus = `idle`;
      }
    }
    let {
      error: f,
      errorUpdatedAt: p,
      status: m
    } = l;
    d = l.data;
    let h = false;
    if (t.placeholderData !== undefined && d === undefined && m === `pending`) {
      let e;
      if (i?.isPlaceholderData && t.placeholderData === o?.placeholderData) {
        e = i.data;
        h = true;
      } else {
        e = typeof t.placeholderData == `function` ? t.placeholderData(this.#l?.state.data, this.#l) : t.placeholderData;
      }
      if (e !== undefined) {
        m = `success`;
        d = D(i?.data, e, t);
        u = true;
      }
    }
    if (t.select && d !== undefined && !h) {
      if (i && d === a?.data && t.select === this.#s) {
        d = this.#c;
      } else {
        try {
          this.#s = t.select;
          d = t.select(d);
          d = D(i?.data, d, t);
          this.#c = d;
          this.#o = null;
        } catch (e) {
          this.#o = e;
        }
      }
    } else if (d === undefined) {
      this.#o = null;
    }
    if (this.#o) {
      f = this.#o;
      d = this.#c;
      p = Date.now();
      m = `error`;
      u = false;
    }
    let _ = l.fetchStatus === `fetching`;
    let v = m === `pending`;
    let y = m === `error`;
    let b = v && _;
    let x = d !== undefined;
    return {
      status: m,
      fetchStatus: l.fetchStatus,
      isPending: v,
      isSuccess: m === `success`,
      isError: y,
      isInitialLoading: b,
      isLoading: b,
      data: d,
      dataUpdatedAt: l.dataUpdatedAt,
      error: f,
      errorUpdatedAt: p,
      failureCount: l.fetchFailureCount,
      failureReason: l.fetchFailureReason,
      errorUpdateCount: l.errorUpdateCount,
      isFetched: e.isFetched(),
      isFetchedAfterMount: l.dataUpdateCount > s.dataUpdateCount || l.errorUpdateCount > s.errorUpdateCount,
      isFetching: _,
      isRefetching: _ && !v,
      isLoadingError: y && !x,
      isPaused: l.fetchStatus === `paused`,
      isPlaceholderData: u,
      isRefetchError: y && x,
      isStale: Z(e, t),
      refetch: this.refetch,
      isEnabled: g(t.enabled, e) !== false
    };
  }
  updateResult() {
    let e = this.#r;
    let t = this.createResult(this.#t, this.options);
    this.#i = this.#t.state;
    this.#a = this.options;
    if (this.#i.data !== undefined) {
      this.#l = this.#t;
    }
    if (C(t, e)) {
      return;
    }
    this.#r = t;
    let n = (() => {
      if (!e) {
        return true;
      }
      let {
        notifyOnChangeProps: t
      } = this.options;
      let n = typeof t == `function` ? t() : t;
      if (n === `all` || !n && !this.#p.size) {
        return true;
      }
      let r = new Set(n ?? this.#p);
      if (this.options.throwOnError) {
        r.add(`error`);
      }
      return Object.keys(this.#r).some(t => {
        let n = t;
        return this.#r[n] !== e[n] && r.has(n);
      });
    })();
    I.batch(() => {
      if (n) {
        this.listeners.forEach(e => {
          e(this.#r);
        });
      }
      this.#e.getQueryCache().notify({
        query: this.#t,
        type: `observerResultsUpdated`
      });
    });
  }
  #S() {
    let e = this.#e.getQueryCache().build(this.#e, this.options);
    if (e === this.#t) {
      return;
    }
    let t = this.#t;
    this.#t = e;
    this.#n = e.state;
    if (this.hasListeners()) {
      t?.removeObserver(this);
      e.addObserver(this);
    }
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      this.#y();
    }
  }
};
function le(e, t) {
  return g(t.enabled, e) !== false && e.state.data === undefined && (e.state.status !== `error` || g(t.retryOnMount, e) !== false);
}
function J(e, t) {
  return le(e, t) || e.state.data !== undefined && Y(e, t, t.refetchOnMount);
}
function Y(e, t, n) {
  if (g(t.enabled, e) !== false && g(t.staleTime, e) !== `static`) {
    let r = g(n, e);
    return r === `always` || r !== false && Z(e, t);
  }
  return false;
}
function X(e, t, n, r) {
  return (e !== t || g(r.enabled, e) === false) && (!n.suspense || e.state.status !== `error`) && Z(e, n);
}
function Z(e, t) {
  return g(t.enabled, e) !== false && e.isStaleByTime(g(t.staleTime, e));
}
var Q = r.createContext(false);
var ue = () => r.useContext(Q);
Q.Provider;
function de() {
  let e = false;
  return {
    clearReset: () => {
      e = false;
    },
    reset: () => {
      e = true;
    },
    isReset: () => e
  };
}
var fe = r.createContext(de());
var pe = () => r.useContext(fe);
var $ = (e, t, n) => {
  let r = n?.state.error && typeof e.throwOnError == `function` ? A(e.throwOnError, [n.state.error, n]) : e.throwOnError;
  if (e.suspense || r) {
    if (!t.isReset()) {
      e.retryOnMount = false;
    }
  }
};
var me = e => {
  r.useEffect(() => {
    e.clearReset();
  }, [e]);
};
var he = ({
  result: e,
  errorResetBoundary: t,
  throwOnError: n,
  query: r,
  suspense: i
}) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === undefined || A(n, [e.error, r]));
var ge = e => {
  if (e.suspense) {
    let t = 1000;
    let n = e => e === `static` ? e : Math.max(e ?? t, t);
    let r = e.staleTime;
    e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r);
    if (typeof e.gcTime == `number`) {
      e.gcTime = Math.max(e.gcTime, t);
    }
  }
};
var _e = (e, t) => e?.suspense && t.isPending;
var ve = (e, t, n) => t.fetchOptimistic(e).catch(() => {
  n.clearReset();
});
function ye(e, t, n) {
  let i = ue();
  let a = pe();
  let s = o(n);
  let c = s.defaultQueryOptions(e);
  let l = s.getQueryCache().get(c.queryHash);
  let u = e.subscribed !== false;
  c._optimisticResults = i ? `isRestoring` : u ? `optimistic` : undefined;
  ge(c);
  $(c, a, l);
  me(a);
  let [d] = r.useState(() => new t(s, c));
  let p = d.getOptimisticResult(c);
  let m = !i && u;
  r.useSyncExternalStore(r.useCallback(e => {
    let t = m ? d.subscribe(I.batchCalls(e)) : f;
    d.updateResult();
    return t;
  }, [d, m]), () => d.getCurrentResult(), () => d.getCurrentResult());
  r.useEffect(() => {
    d.setOptions(c);
  }, [c, d]);
  if (_e(c, p)) {
    throw ve(c, d, a);
  }
  if (he({
    result: p,
    errorResetBoundary: a,
    throwOnError: c.throwOnError,
    query: l,
    suspense: c.suspense
  })) {
    throw p.error;
  }
  if (c.notifyOnChangeProps) {
    return p;
  } else {
    return d.trackResult(p);
  }
}
function be(e, t) {
  return ye(e, ce, t);
}
export { O as _, L as a, M as c, y as d, v as f, g, x as h, B as i, p as l, f as m, W as n, I as o, _ as p, V as r, N as s, be as t, b as u, s as v, o as y };