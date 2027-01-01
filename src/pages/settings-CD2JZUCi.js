import { i as e, r as t, s as n } from "./dist-C9x2Kq7m.js";
import { t as r, y as i } from "./useQuery-CA6Tgy6l.js";
import { Z as a, a as o, et as s, i as c, n as l, nt as u, o as d, r as f, rt as p } from "./index-K8mVq2Lp.js";
import { t as m } from "./hard-drive-5kyfBz75.js";
import { t as h } from "./loader-circle-Cpagwrfj.js";
import { t as g } from "./save-CFN66IcD.js";
import { t as _ } from "./shield-check-DaPOyKvh.js";
import { o as v } from "./file-utils-0_dYq5H5.js";
import { t as y } from "./input-D2N9OaT6.js";
import { t as b } from "./label-BZVjigPr.js";
import { t as x } from "./textarea-IdlF4PqI.js";
import { t as S } from "./progress-B8dmWb8Z.js";
var C = n(e());
var w = t();
var T = 5120;
function E() {
  let {
    user: e
  } = a();
  let t = i();
  let [n, E] = (0, C.useState)(null);
  let [D, O] = (0, C.useState)(false);
  let k = r({
    queryKey: [`UserProfile`, `mine`, e?.id],
    queryFn: () => s.entities.UserProfile.filter({
      created_by_id: e?.id
    }, {
      limit: 1
    }),
    enabled: !!e?.id
  });
  let A = r({
    queryKey: [`SharedFile`, `storage`, e?.id],
    queryFn: () => s.entities.SharedFile.aggregate({
      query: {
        owner_id: e?.id
      },
      sum: [`size`]
    }),
    enabled: !!e?.id
  });
  let j = k.data?.items?.[0];
  (0, C.useEffect)(() => {
    if (!n && !k.isLoading) {
      E({
        display_name: j?.display_name || e?.full_name || ``,
        bio: j?.bio || ``,
        default_visibility: j?.default_visibility || `private`,
        default_expiry_days: String(j?.default_expiry_days ?? 7)
      });
    }
  }, [j, k.isLoading, n, e?.full_name]);
  let M = A.data?.rows?.[0]?.sum_size || 0;
  let N = Math.min(100, Math.round(M / (T * 1024 * 1024) * 100));
  return (0, w.jsxs)(`div`, {
    className: `mx-auto w-full max-w-2xl`,
    children: [(0, w.jsx)(`h1`, {
      className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
      children: `Account settings`
    }), (0, w.jsx)(`p`, {
      className: `mt-1 text-sm text-muted-foreground`,
      children: `Your profile, defaults and storage.`
    }), (0, w.jsxs)(`div`, {
      className: `mt-5 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5`,
      children: [(0, w.jsxs)(`div`, {
        className: `flex items-center justify-between`,
        children: [(0, w.jsxs)(`p`, {
          className: `inline-flex items-center gap-2 font-heading text-sm font-semibold text-white`,
          children: [(0, w.jsx)(m, {
            className: `h-4 w-4 text-primary`
          }), ` Storage usage`]
        }), (0, w.jsxs)(`span`, {
          className: `text-xs text-white/45`,
          children: [T / 1024, ` GB quota`]
        })]
      }), (0, w.jsx)(`p`, {
        className: `mt-2 font-heading text-2xl font-bold text-white`,
        children: v(M)
      }), (0, w.jsx)(S, {
        value: N,
        className: `mt-3 h-2 bg-white/10`
      })]
    }), (0, w.jsxs)(`div`, {
      className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5`,
      children: [(0, w.jsx)(`p`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Profile`
      }), k.isLoading || !n ? (0, w.jsx)(`div`, {
        className: `mt-3 grid place-items-center py-8`,
        children: (0, w.jsx)(h, {
          className: `h-5 w-5 animate-spin text-white/40`
        })
      }) : (0, w.jsxs)(`div`, {
        className: `mt-3 grid gap-3`,
        children: [(0, w.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, w.jsx)(b, {
            htmlFor: `s-name`,
            className: `text-xs text-white/60`,
            children: `Display name`
          }), (0, w.jsx)(y, {
            id: `s-name`,
            value: n.display_name,
            onChange: e => E({
              ...n,
              display_name: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, w.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, w.jsx)(b, {
            htmlFor: `s-bio`,
            className: `text-xs text-white/60`,
            children: `Bio`
          }), (0, w.jsx)(x, {
            id: `s-bio`,
            value: n.bio,
            onChange: e => E({
              ...n,
              bio: e.target.value
            }),
            placeholder: `Shown to nobody but you for now.`,
            className: `mt-1 min-h-[70px] border-white/10 bg-black/40 text-white placeholder:text-white/30`
          })]
        }), (0, w.jsxs)(`div`, {
          className: `grid gap-3 sm:grid-cols-2`,
          children: [(0, w.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, w.jsx)(b, {
              className: `text-xs text-white/60`,
              children: `Default link visibility`
            }), (0, w.jsxs)(l, {
              value: n.default_visibility,
              onValueChange: e => E({
                ...n,
                default_visibility: e
              }),
              children: [(0, w.jsx)(o, {
                className: `mt-1 h-11 border-white/10 bg-black/40 text-white`,
                children: (0, w.jsx)(d, {})
              }), (0, w.jsxs)(f, {
                className: `border-white/10 bg-[#151515] text-white`,
                children: [(0, w.jsx)(c, {
                  value: `private`,
                  children: `Private`
                }), (0, w.jsx)(c, {
                  value: `public`,
                  children: `Public`
                })]
              })]
            })]
          }), (0, w.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, w.jsx)(b, {
              className: `text-xs text-white/60`,
              children: `Default expiry (days, 0 = never)`
            }), (0, w.jsx)(y, {
              type: `number`,
              min: `0`,
              value: n.default_expiry_days,
              onChange: e => E({
                ...n,
                default_expiry_days: e.target.value
              }),
              className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
            })]
          })]
        }), (0, w.jsxs)(p, {
          onClick: async () => {
            O(true);
            try {
              let e = {
                display_name: n.display_name,
                bio: n.bio,
                default_visibility: n.default_visibility,
                default_expiry_days: Number(n.default_expiry_days) || 0,
                storage_quota_mb: T
              };
              if (j) {
                await s.entities.UserProfile.update(j.id, e);
              } else {
                await s.entities.UserProfile.create(e);
              }
              u.success(`Settings saved`);
              t.invalidateQueries({
                queryKey: [`UserProfile`]
              });
            } catch (e) {
              u.error(e?.message || `Settings could not be saved`);
            } finally {
              O(false);
            }
          },
          disabled: D,
          className: `h-11 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 sm:w-auto sm:px-6`,
          children: [D ? (0, w.jsx)(h, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, w.jsx)(g, {
            className: `mr-2 h-4 w-4`
          }), `Save settings`]
        })]
      })]
    }), (0, w.jsxs)(`div`, {
      className: `mt-4 rounded-2xl border border-white/[0.08] bg-[#151515] p-4 sm:p-5`,
      children: [(0, w.jsx)(`p`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Sign-in`
      }), (0, w.jsxs)(`p`, {
        className: `mt-1 text-sm text-muted-foreground`,
        children: [`Signed in as `, (0, w.jsx)(`span`, {
          className: `text-white`,
          children: e?.email
        })]
      }), (0, w.jsxs)(`p`, {
        className: `mt-2 inline-flex items-center gap-1.5 text-xs text-white/45`,
        children: [(0, w.jsx)(_, {
          className: `h-3.5 w-3.5`
        }), ` Role: `, e?.role || `user`]
      })]
    })]
  });
}
export { E as component };