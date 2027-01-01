import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r } from "./link-Dh-RcC56.js";
import { t as i, y as a } from "./useQuery-CA6Tgy6l.js";
import { t as o } from "./useServerFn-nnrT7yGE.js";
import { C as s, D as c, E as l, F as u, O as d, T as f, Z as p, _ as m, a as h, b as ee, c as g, d as _, et as v, f as y, h as b, i as x, l as S, m as C, n as w, nt as T, o as E, p as te, r as D, rt as ne, s as O, u as k, w as A, x as re, y as ie } from "./index-K8mVq2Lp.js";
import { t as j } from "./plus-Bf9lCMRY.js";
import { t as ae } from "./search-D1qpWUTZ.js";
import { r as oe, t as se } from "./ShareLinkDialog-DL3uLDZf.js";
import { t as M } from "./createLucideIcon-Du4ldW8w.js";
import { t as ce } from "./trash-2-DBFrvok8.js";
import { t as le } from "./TransferCard-Bv54rKdF.js";
import { t as ue } from "./CreateTransferPanel-BH1mQz_S.js";
import { t as de } from "./input-D2N9OaT6.js";
import { i as fe, o as N, t as P } from "./utils-BYDY7HDO.js";
import { n as pe, t as me } from "./dist-T4uQSJVa.js";
import { n as he, r as ge, t as _e } from "./dist-nAIz1z0h.js";
import { t as ve } from "./circle-BbVfmL7P.js";
import { a as ye, c as be, i as xe, n as Se, o as Ce, r as we, s as Te, t as Ee } from "./alert-dialog-C7w-zftz.js";
var De = M(`ChevronRight`, [[`path`, {
  d: `m9 18 6-6-6-6`,
  key: `mthhwq`
}]]);
var Oe = M(`Ellipsis`, [[`circle`, {
  cx: `12`,
  cy: `12`,
  r: `1`,
  key: `41hilf`
}], [`circle`, {
  cx: `19`,
  cy: `12`,
  r: `1`,
  key: `1wjl8i`
}], [`circle`, {
  cx: `5`,
  cy: `12`,
  r: `1`,
  key: `1pcz8c`
}]]);
var ke = M(`Settings2`, [[`path`, {
  d: `M20 7h-9`,
  key: `3s1dr2`
}], [`path`, {
  d: `M14 17H5`,
  key: `gfn3mx`
}], [`circle`, {
  cx: `17`,
  cy: `17`,
  r: `3`,
  key: `18b49y`
}], [`circle`, {
  cx: `7`,
  cy: `7`,
  r: `3`,
  key: `dfmy0x`
}]]);
var F = n(e(), 1);
var I = t();
var Ae = Object.defineProperty;
var L = (e, t) => Ae(e, `name`, {
  value: t,
  configurable: true
});
var R = [`Enter`, ` `];
var je = [`ArrowDown`, `PageUp`, `Home`];
var Me = [`ArrowUp`, `PageDown`, `End`];
var Ne = [...je, ...Me];
var Pe = {
  ltr: [...R, `ArrowRight`],
  rtl: [...R, `ArrowLeft`]
};
var Fe = {
  ltr: [`ArrowLeft`],
  rtl: [`ArrowRight`]
};
var z = `Menu`;
var [B, Ie, Le] = c(z);
var [V, Re] = me(z, [Le, b, ge]);
var H = b();
var ze = ge();
var [Be, U] = V(z);
var [Ve, W] = V(z);
var He = L(e => {
  let {
    __scopeMenu: t,
    open: n = false,
    children: r,
    dir: i,
    onOpenChange: a,
    modal: o = true
  } = e;
  let c = H(t);
  let [u, d] = F.useState(null);
  let f = F.useRef(false);
  let p = s(a);
  let m = l(i);
  F.useEffect(() => {
    let e = L(() => {
      f.current = true;
      document.addEventListener(`pointerdown`, t, {
        capture: true,
        once: true
      });
      document.addEventListener(`pointermove`, t, {
        capture: true,
        once: true
      });
    }, `handleKeyDown`);
    let t = L(() => f.current = false, `handlePointer`);
    document.addEventListener(`keydown`, e, {
      capture: true
    });
    return () => {
      document.removeEventListener(`keydown`, e, {
        capture: true
      });
      document.removeEventListener(`pointerdown`, t, {
        capture: true
      });
      document.removeEventListener(`pointermove`, t, {
        capture: true
      });
    };
  }, []);
  F.useEffect(() => {
    if (!n) {
      return;
    }
    let e = L(() => p(false), `handleBlur`);
    window.addEventListener(`blur`, e);
    return () => window.removeEventListener(`blur`, e);
  }, [n, p]);
  return (0, I.jsx)(C, {
    ...c,
    children: (0, I.jsx)(Be, {
      scope: t,
      open: n,
      onOpenChange: p,
      content: u,
      onContentChange: d,
      children: (0, I.jsx)(Ve, {
        scope: t,
        onClose: F.useCallback(() => p(false), [p]),
        isUsingKeyboardRef: f,
        dir: m,
        modal: o,
        children: r
      })
    })
  });
}, `Menu`);
var Ue = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    ...r
  } = e;
  let i = H(n);
  return (0, I.jsx)(y, {
    ...i,
    ...r,
    ref: t
  });
}, `MenuAnchor`));
var We = `MenuPortal`;
var [Ge, Ke] = V(We, {
  forceMount: undefined
});
var qe = L(e => {
  let {
    __scopeMenu: t,
    forceMount: n,
    children: r,
    container: i
  } = e;
  let a = U(We, t);
  return (0, I.jsx)(Ge, {
    scope: t,
    forceMount: n,
    children: (0, I.jsx)(k, {
      present: n || a.open,
      children: (0, I.jsx)(_, {
        asChild: true,
        container: i,
        children: r
      })
    })
  });
}, `MenuPortal`);
var G = `MenuContent`;
var [Je, K] = V(G);
var Ye = F.forwardRef(L(function (e, t) {
  let n = Ke(G, e.__scopeMenu);
  let {
    forceMount: r = n.forceMount,
    ...i
  } = e;
  let a = U(G, e.__scopeMenu);
  let o = W(G, e.__scopeMenu);
  return (0, I.jsx)(B.Provider, {
    scope: e.__scopeMenu,
    children: (0, I.jsx)(k, {
      present: r || a.open,
      children: (0, I.jsx)(B.Slot, {
        scope: e.__scopeMenu,
        children: o.modal ? (0, I.jsx)(Xe, {
          ...i,
          ref: t
        }) : (0, I.jsx)(Ze, {
          ...i,
          ref: t
        })
      })
    })
  });
}, `MenuContent`));
var Xe = F.forwardRef(L(function (e, t) {
  let n = U(G, e.__scopeMenu);
  let r = F.useRef(null);
  let i = N(t, r);
  F.useEffect(() => {
    let e = r.current;
    if (e) {
      return g(e);
    }
  }, []);
  return (0, I.jsx)($e, {
    ...e,
    ref: i,
    trapFocus: n.open,
    disableOutsidePointerEvents: n.open,
    disableOutsideScroll: true,
    onFocusOutside: d(e.onFocusOutside, e => e.preventDefault(), {
      checkForDefaultPrevented: false
    }),
    onDismiss: () => n.onOpenChange(false)
  });
}, `MenuRootContentModal`));
var Ze = F.forwardRef(L(function (e, t) {
  let n = U(G, e.__scopeMenu);
  return (0, I.jsx)($e, {
    ...e,
    ref: t,
    trapFocus: false,
    disableOutsidePointerEvents: false,
    disableOutsideScroll: false,
    onDismiss: () => n.onOpenChange(false)
  });
}, `MenuRootContentNonModal`));
var Qe = fe(`MenuContent.ScrollLock`);
var $e = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    loop: r = false,
    trapFocus: i,
    onOpenAutoFocus: a,
    onCloseAutoFocus: o,
    disableOutsidePointerEvents: s,
    onEntryFocus: c,
    onEscapeKeyDown: l,
    onPointerDownOutside: u,
    onFocusOutside: f,
    onInteractOutside: p,
    onDismiss: m,
    disableOutsideScroll: h,
    ...g
  } = e;
  let _ = U(G, n);
  let v = W(G, n);
  let y = H(n);
  let b = ze(n);
  let x = Ie(n);
  let [S, C] = F.useState(null);
  let w = F.useRef(null);
  let T = N(t, w, _.onContentChange);
  let E = F.useRef(0);
  let D = F.useRef(``);
  let ne = F.useRef(0);
  let k = F.useRef(null);
  let A = F.useRef(`right`);
  let j = F.useRef(0);
  let ae = h ? O : F.Fragment;
  let oe = h ? {
    as: Qe,
    allowPinchZoom: true
  } : undefined;
  let se = L(e => {
    let t = D.current + e;
    let n = x().filter(e => !e.disabled);
    let r = document.activeElement;
    let i = n.find(e => e.ref.current === r)?.textValue;
    let a = Ct(n.map(e => e.textValue), t, i);
    let o = n.find(e => e.textValue === a)?.ref.current;
    L(function e(t) {
      D.current = t;
      window.clearTimeout(E.current);
      if (t !== ``) {
        E.current = window.setTimeout(() => e(``), 1000);
      }
    }, `updateSearch`)(t);
    if (o) {
      setTimeout(() => o.focus());
    }
  }, `handleTypeaheadSearch`);
  F.useEffect(() => () => window.clearTimeout(E.current), []);
  ee();
  let M = F.useCallback(e => A.current === k.current?.side && Tt(e, k.current?.area), []);
  return (0, I.jsx)(Je, {
    scope: n,
    searchRef: D,
    onItemEnter: F.useCallback(e => {
      if (M(e)) {
        e.preventDefault();
      }
    }, [M]),
    onItemLeave: F.useCallback(e => {
      if (!M(e)) {
        w.current?.focus();
        C(null);
      }
    }, [M]),
    onTriggerLeave: F.useCallback(e => {
      if (M(e)) {
        e.preventDefault();
      }
    }, [M]),
    pointerGraceTimerRef: ne,
    onPointerGraceIntentChange: F.useCallback(e => {
      k.current = e;
    }, []),
    children: (0, I.jsx)(ae, {
      ...oe,
      children: (0, I.jsx)(ie, {
        asChild: true,
        trapped: i,
        onMountAutoFocus: d(a, e => {
          e.preventDefault();
          w.current?.focus({
            preventScroll: true
          });
        }),
        onUnmountAutoFocus: o,
        children: (0, I.jsx)(re, {
          asChild: true,
          disableOutsidePointerEvents: s,
          onEscapeKeyDown: l,
          onPointerDownOutside: u,
          onFocusOutside: f,
          onInteractOutside: p,
          onDismiss: m,
          children: (0, I.jsx)(he, {
            asChild: true,
            ...b,
            dir: v.dir,
            orientation: `vertical`,
            loop: r,
            currentTabStopId: S,
            onCurrentTabStopIdChange: C,
            onEntryFocus: d(c, e => {
              if (!v.isUsingKeyboardRef.current) {
                e.preventDefault();
              }
            }),
            preventScrollOnEntryFocus: true,
            children: (0, I.jsx)(te, {
              role: `menu`,
              "aria-orientation": `vertical`,
              "data-state": bt(_.open),
              "data-radix-menu-content": ``,
              dir: v.dir,
              ...y,
              ...g,
              ref: T,
              style: {
                outline: `none`,
                ...g.style
              },
              onKeyDown: d(g.onKeyDown, e => {
                let t = e.target.closest(`[data-radix-menu-content]`) === e.currentTarget;
                let n = e.ctrlKey || e.altKey || e.metaKey;
                let r = e.key.length === 1;
                if (t) {
                  if (e.key === `Tab`) {
                    e.preventDefault();
                  }
                  if (!n && r) {
                    se(e.key);
                  }
                }
                let i = w.current;
                if (e.target !== i || !Ne.includes(e.key)) {
                  return;
                }
                e.preventDefault();
                let a = x().filter(e => !e.disabled).map(e => e.ref.current);
                if (Me.includes(e.key)) {
                  a.reverse();
                }
                xt(a);
              }),
              onBlur: d(e.onBlur, e => {
                if (!e.currentTarget.contains(e.target)) {
                  window.clearTimeout(E.current);
                  D.current = ``;
                }
              }),
              onPointerMove: d(e.onPointerMove, X(e => {
                let t = e.target;
                let n = j.current !== e.clientX;
                if (e.currentTarget.contains(t) && n) {
                  let t = e.clientX > j.current ? `right` : `left`;
                  A.current = t;
                  j.current = e.clientX;
                }
              }))
            })
          })
        })
      })
    })
  });
}, `MenuContentImpl`));
var et = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    ...r
  } = e;
  return (0, I.jsx)(A.div, {
    ...r,
    ref: t
  });
}, `MenuLabel`));
var tt = `MenuItem`;
var nt = `menu.itemSelect`;
var rt = F.forwardRef(L(function (e, t) {
  let {
    disabled: n = false,
    onSelect: r,
    ...i
  } = e;
  let a = F.useRef(null);
  let o = W(tt, e.__scopeMenu);
  let s = K(tt, e.__scopeMenu);
  let c = N(t, a);
  let l = F.useRef(false);
  let u = L(() => {
    let e = a.current;
    if (!n && e) {
      let t = new CustomEvent(nt, {
        bubbles: true,
        cancelable: true
      });
      e.addEventListener(nt, e => r?.(e), {
        once: true
      });
      f(e, t);
      if (t.defaultPrevented) {
        l.current = false;
      } else {
        o.onClose();
      }
    }
  }, `handleSelect`);
  return (0, I.jsx)(it, {
    ...i,
    ref: c,
    disabled: n,
    onClick: d(e.onClick, u),
    onPointerDown: t => {
      e.onPointerDown?.(t);
      l.current = true;
    },
    onPointerUp: d(e.onPointerUp, e => {
      if (!l.current) {
        e.currentTarget?.click();
      }
    }),
    onKeyDown: d(e.onKeyDown, e => {
      if (!n && e.target === e.currentTarget) {
        if ((s.searchRef.current === `` || e.key !== ` `) && R.includes(e.key)) {
          e.currentTarget.click();
          e.preventDefault();
        }
      }
    })
  });
}, `MenuItem`));
var it = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    disabled: r = false,
    textValue: i,
    ...a
  } = e;
  let o = K(tt, n);
  let s = ze(n);
  let c = F.useRef(null);
  let l = N(t, c);
  let [u, f] = F.useState(false);
  let [p, m] = F.useState(``);
  F.useEffect(() => {
    let e = c.current;
    if (e) {
      m((e.textContent ?? ``).trim());
    }
  }, [a.children]);
  return (0, I.jsx)(B.ItemSlot, {
    scope: n,
    disabled: r,
    textValue: i ?? p,
    children: (0, I.jsx)(_e, {
      asChild: true,
      ...s,
      focusable: !r,
      children: (0, I.jsx)(A.div, {
        role: `menuitem`,
        "data-highlighted": u ? `` : undefined,
        "aria-disabled": r || undefined,
        "data-disabled": r ? `` : undefined,
        ...a,
        ref: l,
        onPointerMove: d(e.onPointerMove, X(e => {
          if (r) {
            o.onItemLeave(e);
          } else {
            o.onItemEnter(e);
            if (!e.defaultPrevented) {
              e.currentTarget.focus({
                preventScroll: true
              });
            }
          }
        })),
        onPointerLeave: d(e.onPointerLeave, X(e => o.onItemLeave(e))),
        onFocus: d(e.onFocus, () => f(true)),
        onBlur: d(e.onBlur, () => f(false))
      })
    })
  });
}, `MenuItemImpl`));
var at = F.forwardRef(L(function (e, t) {
  let {
    checked: n = false,
    onCheckedChange: r,
    ...i
  } = e;
  return (0, I.jsx)(dt, {
    scope: e.__scopeMenu,
    checked: n,
    children: (0, I.jsx)(rt, {
      role: `menuitemcheckbox`,
      "aria-checked": J(n) ? `mixed` : n,
      ...i,
      ref: t,
      "data-state": Y(n),
      onSelect: d(i.onSelect, () => r?.(J(n) ? true : !n), {
        checkForDefaultPrevented: false
      })
    })
  });
}, `MenuCheckboxItem`));
var [ot, st] = V(`MenuRadioGroup`, {
  value: undefined,
  onValueChange: L(() => {}, `onValueChange`)
});
var ct = `MenuRadioItem`;
var lt = F.forwardRef(L(function (e, t) {
  let {
    value: n,
    ...r
  } = e;
  let i = st(ct, e.__scopeMenu);
  let a = n === i.value;
  return (0, I.jsx)(dt, {
    scope: e.__scopeMenu,
    checked: a,
    children: (0, I.jsx)(rt, {
      role: `menuitemradio`,
      "aria-checked": a,
      ...r,
      ref: t,
      "data-state": Y(a),
      onSelect: d(r.onSelect, () => i.onValueChange?.(n), {
        checkForDefaultPrevented: false
      })
    })
  });
}, `MenuRadioItem`));
var ut = `MenuItemIndicator`;
var [dt, ft] = V(ut, {
  checked: false
});
var pt = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    forceMount: r,
    ...i
  } = e;
  let a = ft(ut, n);
  return (0, I.jsx)(k, {
    present: r || J(a.checked) || a.checked === true,
    children: (0, I.jsx)(A.span, {
      ...i,
      ref: t,
      "data-state": Y(a.checked)
    })
  });
}, `MenuItemIndicator`));
var mt = F.forwardRef(L(function (e, t) {
  let {
    __scopeMenu: n,
    ...r
  } = e;
  return (0, I.jsx)(A.div, {
    role: `separator`,
    "aria-orientation": `horizontal`,
    ...r,
    ref: t
  });
}, `MenuSeparator`));
var [ht, gt] = V(`MenuSub`);
var q = `MenuSubTrigger`;
var _t = F.forwardRef(L(function (e, t) {
  let n = U(q, e.__scopeMenu);
  let r = W(q, e.__scopeMenu);
  let i = gt(q, e.__scopeMenu);
  let a = K(q, e.__scopeMenu);
  let o = F.useRef(null);
  let {
    pointerGraceTimerRef: s,
    onPointerGraceIntentChange: c
  } = a;
  let l = {
    __scopeMenu: e.__scopeMenu
  };
  let u = F.useCallback(() => {
    if (o.current) {
      window.clearTimeout(o.current);
    }
    o.current = null;
  }, []);
  F.useEffect(() => u, [u]);
  F.useEffect(() => {
    let e = s.current;
    return () => {
      window.clearTimeout(e);
      c(null);
    };
  }, [s, c]);
  let f = N(t, i.onTriggerChange);
  return (0, I.jsx)(Ue, {
    asChild: true,
    ...l,
    children: (0, I.jsx)(it, {
      id: i.triggerId,
      "aria-haspopup": `menu`,
      "aria-expanded": n.open,
      "aria-controls": n.open ? i.contentId : undefined,
      "data-state": bt(n.open),
      ...e,
      ref: f,
      onClick: t => {
        e.onClick?.(t);
        if (!e.disabled && !t.defaultPrevented) {
          t.currentTarget.focus();
          if (!n.open) {
            n.onOpenChange(true);
          }
        }
      },
      onPointerMove: d(e.onPointerMove, X(t => {
        a.onItemEnter(t);
        if (!t.defaultPrevented && !e.disabled && !n.open && !o.current) {
          a.onPointerGraceIntentChange(null);
          o.current = window.setTimeout(() => {
            n.onOpenChange(true);
            u();
          }, 100);
        }
      })),
      onPointerLeave: d(e.onPointerLeave, X(e => {
        u();
        let t = n.content?.getBoundingClientRect();
        if (t) {
          let r = n.content?.dataset.side;
          let i = r === `right`;
          let o = i ? -5 : 5;
          let c = t[i ? `left` : `right`];
          let l = t[i ? `right` : `left`];
          a.onPointerGraceIntentChange({
            area: [{
              x: e.clientX + o,
              y: e.clientY
            }, {
              x: c,
              y: t.top
            }, {
              x: l,
              y: t.top
            }, {
              x: l,
              y: t.bottom
            }, {
              x: c,
              y: t.bottom
            }],
            side: r
          });
          window.clearTimeout(s.current);
          s.current = window.setTimeout(() => a.onPointerGraceIntentChange(null), 300);
        } else {
          a.onTriggerLeave(e);
          if (e.defaultPrevented) {
            return;
          }
          a.onPointerGraceIntentChange(null);
        }
      })),
      onKeyDown: d(e.onKeyDown, t => {
        if (!e.disabled && t.target === t.currentTarget) {
          if ((a.searchRef.current === `` || t.key !== ` `) && Pe[r.dir].includes(t.key)) {
            n.onOpenChange(true);
            n.content?.focus();
            t.preventDefault();
          }
        }
      })
    })
  });
}, `MenuSubTrigger`));
var vt = `MenuSubContent`;
var yt = F.forwardRef(L(function (e, t) {
  let n = Ke(G, e.__scopeMenu);
  let {
    forceMount: r = n.forceMount,
    align: i = `start`,
    ...a
  } = e;
  let o = U(G, e.__scopeMenu);
  let s = W(G, e.__scopeMenu);
  let c = gt(vt, e.__scopeMenu);
  let l = F.useRef(null);
  let u = N(t, l);
  return (0, I.jsx)(B.Provider, {
    scope: e.__scopeMenu,
    children: (0, I.jsx)(k, {
      present: r || o.open,
      children: (0, I.jsx)(B.Slot, {
        scope: e.__scopeMenu,
        children: (0, I.jsx)($e, {
          id: c.contentId,
          "aria-labelledby": c.triggerId,
          ...a,
          ref: u,
          align: i,
          side: s.dir === `rtl` ? `left` : `right`,
          disableOutsidePointerEvents: false,
          disableOutsideScroll: false,
          trapFocus: false,
          onOpenAutoFocus: e => {
            if (s.isUsingKeyboardRef.current) {
              l.current?.focus();
            }
            e.preventDefault();
          },
          onCloseAutoFocus: e => e.preventDefault(),
          onFocusOutside: d(e.onFocusOutside, e => {
            if (e.target !== c.trigger) {
              o.onOpenChange(false);
            }
          }),
          onEscapeKeyDown: d(e.onEscapeKeyDown, e => {
            s.onClose();
            e.preventDefault();
          }),
          onKeyDown: d(e.onKeyDown, e => {
            let t = e.currentTarget.contains(e.target);
            let n = Fe[s.dir].includes(e.key);
            if (t && n) {
              o.onOpenChange(false);
              c.trigger?.focus();
              e.preventDefault();
            }
          })
        })
      })
    })
  });
}, `MenuSubContent`));
function bt(e) {
  if (e) {
    return `open`;
  } else {
    return `closed`;
  }
}
L(bt, `getOpenState`);
function J(e) {
  return e === `indeterminate`;
}
L(J, `isIndeterminate`);
function Y(e) {
  if (J(e)) {
    return `indeterminate`;
  } else if (e) {
    return `checked`;
  } else {
    return `unchecked`;
  }
}
L(Y, `getCheckedState`);
function xt(e) {
  let t = document.activeElement;
  for (let n of e) {
    if (n === t || (n.focus(), document.activeElement !== t)) {
      return;
    }
  }
}
L(xt, `focusFirst`);
function St(e, t) {
  return e.map((n, r) => e[(t + r) % e.length]);
}
L(St, `wrapArray`);
function Ct(e, t, n) {
  let r = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t;
  let i = n ? e.indexOf(n) : -1;
  let a = St(e, Math.max(i, 0));
  if (r.length === 1) {
    a = a.filter(e => e !== n);
  }
  let o = a.find(e => e.toLowerCase().startsWith(r.toLowerCase()));
  if (o === n) {
    return undefined;
  } else {
    return o;
  }
}
L(Ct, `getNextMatch`);
function wt(e, t) {
  let {
    x: n,
    y: r
  } = e;
  let i = false;
  for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
    let o = t[e];
    let s = t[a];
    let c = o.x;
    let l = o.y;
    let u = s.x;
    let d = s.y;
    if (l > r != d > r && n < (u - c) * (r - l) / (d - l) + c) {
      i = !i;
    }
  }
  return i;
}
L(wt, `isPointInPolygon`);
function Tt(e, t) {
  if (t) {
    return wt({
      x: e.clientX,
      y: e.clientY
    }, t);
  } else {
    return false;
  }
}
L(Tt, `isPointerInGraceArea`);
function X(e) {
  return t => t.pointerType === `mouse` ? e(t) : undefined;
}
L(X, `whenMouse`);
var Et = He;
var Dt = Ue;
var Ot = qe;
var kt = Ye;
var At = et;
var jt = rt;
var Mt = at;
var Nt = lt;
var Pt = pt;
var Ft = mt;
var It = _t;
var Lt = yt;
var Rt = Object.defineProperty;
var Z = (e, t) => Rt(e, `name`, {
  value: t,
  configurable: true
});
var zt = `DropdownMenu`;
var [Bt, Vt] = me(zt, [Re]);
var Q = Re();
var [Ht, Ut] = Bt(zt);
var Wt = Z(e => {
  let {
    __scopeDropdownMenu: t,
    children: n,
    dir: r,
    open: i,
    defaultOpen: a,
    onOpenChange: o,
    modal: s = true
  } = e;
  let c = Q(t);
  let l = F.useRef(null);
  let [u, d] = S({
    prop: i,
    defaultProp: a ?? false,
    onChange: o,
    caller: zt
  });
  return (0, I.jsx)(Ht, {
    scope: t,
    triggerId: m(),
    triggerRef: l,
    contentId: m(),
    open: u,
    onOpenChange: d,
    onOpenToggle: F.useCallback(() => d(e => !e), [d]),
    modal: s,
    children: (0, I.jsx)(Et, {
      ...c,
      open: u,
      onOpenChange: d,
      dir: r,
      modal: s,
      children: n
    })
  });
}, `DropdownMenu`);
var Gt = `DropdownMenuTrigger`;
var Kt = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    disabled: r = false,
    ...i
  } = e;
  let a = Ut(Gt, n);
  let o = Q(n);
  let s = N(t, a.triggerRef);
  return (0, I.jsx)(Dt, {
    asChild: true,
    ...o,
    children: (0, I.jsx)(A.button, {
      type: `button`,
      id: a.triggerId,
      "aria-haspopup": `menu`,
      "aria-expanded": a.open,
      "aria-controls": a.open ? a.contentId : undefined,
      "data-state": a.open ? `open` : `closed`,
      "data-disabled": r ? `` : undefined,
      disabled: r,
      ...i,
      ref: s,
      onPointerDown: d(e.onPointerDown, e => {
        if (!r && e.button === 0 && e.ctrlKey === false) {
          a.onOpenToggle();
          if (!a.open) {
            e.preventDefault();
          }
        }
      }),
      onKeyDown: d(e.onKeyDown, e => {
        if (!r) {
          if ([`Enter`, ` `].includes(e.key)) {
            a.onOpenToggle();
          }
          if (e.key === `ArrowDown`) {
            a.onOpenChange(true);
          }
          if ([`Enter`, ` `, `ArrowDown`].includes(e.key)) {
            e.preventDefault();
          }
        }
      })
    })
  });
}, `DropdownMenuTrigger`));
var qt = Z(e => {
  let {
    __scopeDropdownMenu: t,
    ...n
  } = e;
  let r = Q(t);
  return (0, I.jsx)(Ot, {
    ...r,
    ...n
  });
}, `DropdownMenuPortal`);
var Jt = `DropdownMenuContent`;
var Yt = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Ut(Jt, n);
  let a = Q(n);
  let o = F.useRef(false);
  return (0, I.jsx)(kt, {
    id: i.contentId,
    "aria-labelledby": i.triggerId,
    ...a,
    ...r,
    ref: t,
    onCloseAutoFocus: d(e.onCloseAutoFocus, e => {
      if (!o.current) {
        i.triggerRef.current?.focus();
      }
      o.current = false;
      e.preventDefault();
    }),
    onInteractOutside: d(e.onInteractOutside, e => {
      let t = e.detail.originalEvent;
      let n = t.button === 0 && t.ctrlKey === true;
      let r = t.button === 2 || n;
      if (!i.modal || r) {
        o.current = true;
      }
    }),
    style: {
      ...e.style,
      "--radix-dropdown-menu-content-transform-origin": `var(--radix-popper-transform-origin)`,
      "--radix-dropdown-menu-content-available-width": `var(--radix-popper-available-width)`,
      "--radix-dropdown-menu-content-available-height": `var(--radix-popper-available-height)`,
      "--radix-dropdown-menu-trigger-width": `var(--radix-popper-anchor-width)`,
      "--radix-dropdown-menu-trigger-height": `var(--radix-popper-anchor-height)`
    }
  });
}, `DropdownMenuContent`));
var Xt = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(At, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuLabel`));
var Zt = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(jt, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuItem`));
var Qt = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(Mt, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuCheckboxItem`));
var $t = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(Nt, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuRadioItem`));
var en = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(Pt, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuItemIndicator`));
var tn = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(Ft, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuSeparator`));
var nn = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(It, {
    ...i,
    ...r,
    ref: t
  });
}, `DropdownMenuSubTrigger`));
var rn = F.forwardRef(Z(function (e, t) {
  let {
    __scopeDropdownMenu: n,
    ...r
  } = e;
  let i = Q(n);
  return (0, I.jsx)(Lt, {
    ...i,
    ...r,
    ref: t,
    style: {
      ...e.style,
      "--radix-dropdown-menu-content-transform-origin": `var(--radix-popper-transform-origin)`,
      "--radix-dropdown-menu-content-available-width": `var(--radix-popper-available-width)`,
      "--radix-dropdown-menu-content-available-height": `var(--radix-popper-available-height)`,
      "--radix-dropdown-menu-trigger-width": `var(--radix-popper-anchor-width)`,
      "--radix-dropdown-menu-trigger-height": `var(--radix-popper-anchor-height)`
    }
  });
}, `DropdownMenuSubContent`));
var an = Wt;
var on = Kt;
var sn = qt;
var cn = Yt;
var ln = Xt;
var un = Zt;
var dn = Qt;
var fn = $t;
var pn = en;
var mn = tn;
var hn = nn;
var gn = rn;
var _n = an;
var vn = on;
var yn = F.forwardRef(({
  className: e,
  inset: t,
  children: n,
  ...r
}, i) => (0, I.jsxs)(hn, {
  ref: i,
  className: P(`flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`, t && `pl-8`, e),
  ...r,
  children: [n, (0, I.jsx)(De, {
    className: `ml-auto`
  })]
}));
yn.displayName = hn.displayName;
var bn = F.forwardRef(({
  className: e,
  ...t
}, n) => (0, I.jsx)(gn, {
  ref: n,
  className: P(`z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`, e),
  ...t
}));
bn.displayName = gn.displayName;
var xn = F.forwardRef(({
  className: e,
  sideOffset: t = 4,
  ...n
}, r) => (0, I.jsx)(sn, {
  children: (0, I.jsx)(cn, {
    ref: r,
    sideOffset: t,
    className: P(`z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md`, `data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`, e),
    ...n
  })
}));
xn.displayName = cn.displayName;
var $ = F.forwardRef(({
  className: e,
  inset: t,
  ...n
}, r) => (0, I.jsx)(un, {
  ref: r,
  className: P(`relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0`, t && `pl-8`, e),
  ...n
}));
$.displayName = un.displayName;
var Sn = F.forwardRef(({
  className: e,
  children: t,
  checked: n,
  ...r
}, i) => (0, I.jsxs)(dn, {
  ref: i,
  className: P(`relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, e),
  checked: n,
  ...r,
  children: [(0, I.jsx)(`span`, {
    className: `absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,
    children: (0, I.jsx)(pn, {
      children: (0, I.jsx)(pe, {
        className: `h-4 w-4`
      })
    })
  }), t]
}));
Sn.displayName = dn.displayName;
var Cn = F.forwardRef(({
  className: e,
  children: t,
  ...n
}, r) => (0, I.jsxs)(fn, {
  ref: r,
  className: P(`relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50`, e),
  ...n,
  children: [(0, I.jsx)(`span`, {
    className: `absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,
    children: (0, I.jsx)(pn, {
      children: (0, I.jsx)(ve, {
        className: `h-2 w-2 fill-current`
      })
    })
  }), t]
}));
Cn.displayName = fn.displayName;
var wn = F.forwardRef(({
  className: e,
  inset: t,
  ...n
}, r) => (0, I.jsx)(ln, {
  ref: r,
  className: P(`px-2 py-1.5 text-sm font-semibold`, t && `pl-8`, e),
  ...n
}));
wn.displayName = ln.displayName;
var Tn = F.forwardRef(({
  className: e,
  ...t
}, n) => (0, I.jsx)(mn, {
  ref: n,
  className: P(`-mx-1 my-1 h-px bg-muted`, e),
  ...t
}));
Tn.displayName = mn.displayName;
var En = [{
  value: `new`,
  label: `Newest first`,
  sort: `-created_date`
}, {
  value: `old`,
  label: `Oldest first`,
  sort: `created_date`
}, {
  value: `downloads`,
  label: `Most downloaded`,
  sort: `-download_count`
}, {
  value: `size`,
  label: `Largest first`,
  sort: `-total_size`
}];
function Dn() {
  let {
    user: e
  } = p();
  let t = a();
  let n = o(u);
  let [s, c] = (0, F.useState)(``);
  let [l, d] = (0, F.useState)(`new`);
  let [f, m] = (0, F.useState)(`all`);
  let [ee, g] = (0, F.useState)(false);
  let [_, y] = (0, F.useState)(null);
  let [b, S] = (0, F.useState)(null);
  let C = En.find(e => e.value === l) || En[0];
  let te = {
    owner_id: e?.id,
    ...(s.trim() ? {
      title: {
        $regex: s.trim(),
        $options: `i`
      }
    } : {}),
    ...(f === `all` ? {} : {
      visibility: f
    })
  };
  let O = i({
    queryKey: [`Transfer`, `mine`, e?.id, s, l, f],
    queryFn: () => v.entities.Transfer.filter(te, {
      sort: C.sort,
      limit: 100
    }),
    enabled: !!e?.id
  });
  let k = O.data?.items ?? [];
  return (0, I.jsxs)(`div`, {
    className: `mx-auto w-full max-w-5xl`,
    children: [(0, I.jsxs)(`div`, {
      className: `flex flex-wrap items-end justify-between gap-3`,
      children: [(0, I.jsxs)(`div`, {
        className: `min-w-0`,
        children: [(0, I.jsx)(`h1`, {
          className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
          children: `My transfers`
        }), (0, I.jsxs)(`p`, {
          className: `mt-1 text-sm text-muted-foreground`,
          children: [k.length, ` transfer`, k.length === 1 ? `` : `s`, ` · manage links, passwords and limits`]
        })]
      }), (0, I.jsxs)(ne, {
        onClick: () => g(e => !e),
        className: `h-10 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
        children: [(0, I.jsx)(j, {
          className: `mr-2 h-4 w-4`
        }), ` New transfer`]
      })]
    }), ee && (0, I.jsx)(`div`, {
      className: `mt-4`,
      children: (0, I.jsx)(ue, {
        onCreated: e => {
          g(false);
          t.invalidateQueries({
            queryKey: [`Transfer`]
          });
          y({
            code: e.code,
            title: `New transfer`
          });
        }
      })
    }), (0, I.jsxs)(`div`, {
      className: `mt-4 flex flex-col gap-2 sm:flex-row`,
      children: [(0, I.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#151515] px-3`,
        children: [(0, I.jsx)(ae, {
          className: `h-4 w-4 shrink-0 text-white/35`
        }), (0, I.jsx)(de, {
          value: s,
          onChange: e => c(e.target.value),
          placeholder: `Search by title`,
          className: `h-11 border-0 bg-transparent px-0 text-sm text-white placeholder:text-white/30 focus-visible:ring-0`
        })]
      }), (0, I.jsxs)(`div`, {
        className: `flex gap-2`,
        children: [(0, I.jsxs)(w, {
          value: f,
          onValueChange: m,
          children: [(0, I.jsx)(h, {
            className: `h-11 w-[130px] border-white/10 bg-[#151515] text-sm text-white`,
            children: (0, I.jsx)(E, {})
          }), (0, I.jsxs)(D, {
            className: `border-white/10 bg-[#151515] text-white`,
            children: [(0, I.jsx)(x, {
              value: `all`,
              children: `All links`
            }), (0, I.jsx)(x, {
              value: `public`,
              children: `Public`
            }), (0, I.jsx)(x, {
              value: `private`,
              children: `Private`
            })]
          })]
        }), (0, I.jsxs)(w, {
          value: l,
          onValueChange: d,
          children: [(0, I.jsx)(h, {
            className: `h-11 w-[165px] border-white/10 bg-[#151515] text-sm text-white`,
            children: (0, I.jsx)(E, {})
          }), (0, I.jsx)(D, {
            className: `border-white/10 bg-[#151515] text-white`,
            children: En.map(e => (0, I.jsx)(x, {
              value: e.value,
              children: e.label
            }, e.value))
          })]
        })]
      })]
    }), (0, I.jsx)(`div`, {
      className: `mt-4 grid gap-2`,
      children: O.isLoading ? [0, 1, 2].map(e => (0, I.jsx)(`div`, {
        className: `h-24 animate-pulse rounded-2xl bg-white/[0.04]`
      }, e)) : O.isError ? (0, I.jsxs)(`p`, {
        className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
        children: [`Transfers couldn't be loaded.`, ` `, (0, I.jsx)(`button`, {
          type: `button`,
          onClick: () => O.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : k.length === 0 ? (0, I.jsx)(`p`, {
        className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
        children: s || f !== `all` ? `No transfer matches these filters.` : `No transfers yet. Your first transfer appears here with its link, files and download count.`
      }) : k.map(e => (0, I.jsx)(le, {
        transfer: e,
        actions: (0, I.jsxs)(_n, {
          children: [(0, I.jsx)(vn, {
            asChild: true,
            children: (0, I.jsx)(`button`, {
              type: `button`,
              "aria-label": `Transfer actions`,
              className: `rounded-lg p-1.5 text-white/40 hover:bg-white/10 hover:text-white`,
              children: (0, I.jsx)(Oe, {
                className: `h-4 w-4`
              })
            })
          }), (0, I.jsxs)(xn, {
            align: `end`,
            className: `border-white/10 bg-[#151515] text-white`,
            children: [(0, I.jsxs)($, {
              onClick: () => y(e),
              className: `gap-2`,
              children: [(0, I.jsx)(oe, {
                className: `h-4 w-4`
              }), ` Share link`]
            }), (0, I.jsx)($, {
              asChild: true,
              className: `gap-2`,
              children: (0, I.jsxs)(r, {
                to: `/transfers/$transferId`,
                params: {
                  transferId: e.id
                },
                children: [(0, I.jsx)(ke, {
                  className: `h-4 w-4`
                }), ` Manage`]
              })
            }), (0, I.jsxs)($, {
              onClick: () => S(e),
              className: `gap-2 text-red-300 focus:text-red-200`,
              children: [(0, I.jsx)(ce, {
                className: `h-4 w-4`
              }), ` Delete`]
            })]
          })]
        })
      }, e.id))
    }), (0, I.jsx)(se, {
      open: !!_,
      onOpenChange: e => !e && y(null),
      code: _?.code,
      title: _?.title
    }), (0, I.jsx)(Ee, {
      open: !!b,
      onOpenChange: e => !e && S(null),
      children: (0, I.jsxs)(xe, {
        className: `border-white/10 bg-[#151515] text-white`,
        children: [(0, I.jsxs)(Te, {
          children: [(0, I.jsx)(be, {
            className: `font-heading`,
            children: `Delete this transfer?`
          }), (0, I.jsxs)(ye, {
            className: `text-muted-foreground`,
            children: [`“`, b?.title, `” and its `, b?.file_count || 0, ` file`, b?.file_count === 1 ? `` : `s`, ` will be removed. The link stops working immediately.`]
          })]
        }), (0, I.jsxs)(Ce, {
          children: [(0, I.jsx)(we, {
            className: `border-white/15 bg-transparent text-white hover:bg-white/10 hover:text-white`,
            children: `Cancel`
          }), (0, I.jsx)(Se, {
            onClick: async () => {
              try {
                await n({
                  data: {
                    id: b.id
                  }
                });
                T.success(`Transfer deleted`);
                S(null);
                t.invalidateQueries({
                  queryKey: [`Transfer`]
                });
              } catch (e) {
                T.error(e?.message || `The transfer could not be deleted`);
              }
            },
            className: `bg-red-500 text-white hover:bg-red-600`,
            children: `Delete transfer`
          })]
        })]
      })
    })]
  });
}
export { Dn as component };