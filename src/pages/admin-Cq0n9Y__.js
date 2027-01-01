import { t as e } from "./shield-alert-BlhWs6u7.js";
import { E as t, F as n, O as r, Z as i, _ as a, a as o, et as s, i as c, l, n as u, nt as d, o as f, r as p, rt as m, u as h, w as g } from "./index-K8mVq2Lp.js";
import { i as _, r as ee, s as v } from "./dist-C9x2Kq7m.js";
import { t as y, y as b } from "./useQuery-CA6Tgy6l.js";
import { t as x } from "./loader-circle-Cpagwrfj.js";
import { t as te } from "./user-plus-CJvJOxP0.js";
import { t as S } from "./input-D2N9OaT6.js";
import { t as C } from "./link-Dh-RcC56.js";
import { t as w } from "./useServerFn-nnrT7yGE.js";
import { t as T } from "./createLucideIcon-Du4ldW8w.js";
import { t as ne } from "./circle-check-DC_3gdJt.js";
import { t as re } from "./trash-2-DBFrvok8.js";
import { o as E } from "./file-utils-0_dYq5H5.js";
import { t as ie } from "./save-CFN66IcD.js";
import { t as D } from "./label-BZVjigPr.js";
import { t as ae } from "./textarea-IdlF4PqI.js";
import { t as oe } from "./switch-cCnBsJIY.js";
import { t as se } from "./download-XHs4cliy.js";
import { t as ce } from "./files-CcSxc_2F.js";
import { t as le } from "./hard-drive-5kyfBz75.js";
import { t as ue } from "./users-QOmg-l8T.js";
import { t as de } from "./link-2-CI3jRslE.js";
import { t as fe } from "./FileTypeIcon-BnkcKkX5.js";
import { t as pe } from "./dist-T4uQSJVa.js";
import { n as O, r as k, t as A } from "./dist-nAIz1z0h.js";
import { t as j } from "./utils-BYDY7HDO.js";
import { t as M } from "./SiteSuggestions-CXhSZ29n.js";
var N = T(`Ban`, [[`circle`, {
  cx: `12`,
  cy: `12`,
  r: `10`,
  key: `1mglay`
}], [`path`, {
  d: `m4.9 4.9 14.2 14.2`,
  key: `1m5liu`
}]]);
var P = v(_(), 1);
var F = ee();
var I = e => Array.isArray(e) ? e : e?.items ?? [];
function L() {
  let e = b();
  let [t, n] = (0, P.useState)(``);
  let [r, i] = (0, P.useState)(`user`);
  let [a, l] = (0, P.useState)(false);
  let h = y({
    queryKey: [`User`, `admin`],
    queryFn: () => s.entities.User.list({
      sort: `-created_date`,
      limit: 100
    })
  });
  let g = I(h.data);
  let _ = async (t, n) => {
    try {
      await s.entities.User.update(t.id, {
        role: n
      });
      d.success(`${t.email} is now ${n}`);
      e.invalidateQueries({
        queryKey: [`User`]
      });
    } catch (e) {
      d.error(e?.message || `The role could not be changed`);
    }
  };
  return (0, F.jsxs)(`div`, {
    children: [(0, F.jsxs)(`div`, {
      className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
      children: [(0, F.jsx)(`p`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Invite a user`
      }), (0, F.jsxs)(`div`, {
        className: `mt-3 flex flex-col gap-2 sm:flex-row`,
        children: [(0, F.jsx)(S, {
          value: t,
          onChange: e => n(e.target.value),
          placeholder: `name@example.com`,
          className: `h-11 min-w-0 flex-1 border-white/10 bg-black/40 text-white placeholder:text-white/30`
        }), (0, F.jsxs)(u, {
          value: r,
          onValueChange: i,
          children: [(0, F.jsx)(o, {
            className: `h-11 border-white/10 bg-black/40 text-white sm:w-[130px]`,
            children: (0, F.jsx)(f, {})
          }), (0, F.jsxs)(p, {
            className: `border-white/10 bg-[#151515] text-white`,
            children: [(0, F.jsx)(c, {
              value: `user`,
              children: `User`
            }), (0, F.jsx)(c, {
              value: `admin`,
              children: `Admin`
            })]
          })]
        }), (0, F.jsxs)(m, {
          onClick: async () => {
            if (!t.trim()) {
              d.error(`Enter an email address`);
            } else {
              l(true);
              try {
                await s.users.inviteUser(t.trim(), r);
                d.success(`Invitation sent to ${t.trim()}`);
                n(``);
              } catch (e) {
                d.error(e?.message || `The invitation could not be sent`);
              } finally {
                l(false);
              }
            }
          },
          disabled: a,
          className: `h-11 shrink-0 rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90`,
          children: [a ? (0, F.jsx)(x, {
            className: `mr-2 h-4 w-4 animate-spin`
          }) : (0, F.jsx)(te, {
            className: `mr-2 h-4 w-4`
          }), `Invite`]
        })]
      })]
    }), (0, F.jsx)(`div`, {
      className: `mt-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151515]`,
      children: h.isLoading ? (0, F.jsx)(`div`, {
        className: `grid place-items-center py-10`,
        children: (0, F.jsx)(x, {
          className: `h-5 w-5 animate-spin text-white/40`
        })
      }) : h.isError ? (0, F.jsxs)(`p`, {
        className: `p-4 text-sm text-red-300`,
        children: [`Users couldn't be loaded.`, ` `, (0, F.jsx)(`button`, {
          type: `button`,
          onClick: () => h.refetch(),
          className: `underline`,
          children: `Try again`
        })]
      }) : g.length === 0 ? (0, F.jsx)(`p`, {
        className: `p-6 text-center text-sm text-muted-foreground`,
        children: `No users yet.`
      }) : (0, F.jsx)(`ul`, {
        className: `divide-y divide-white/[0.06]`,
        children: g.map(e => (0, F.jsxs)(`li`, {
          className: `flex min-w-0 items-center gap-3 px-3 py-3`,
          children: [(0, F.jsx)(`div`, {
            className: `grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-bold text-white`,
            children: (e.full_name || e.email || `?`).slice(0, 1).toUpperCase()
          }), (0, F.jsxs)(`div`, {
            className: `min-w-0 flex-1`,
            children: [(0, F.jsx)(`p`, {
              className: `truncate text-sm font-medium text-white`,
              children: e.full_name || `—`
            }), (0, F.jsx)(`p`, {
              className: `truncate text-[11px] text-white/45`,
              children: e.email
            })]
          }), (0, F.jsxs)(u, {
            value: e.role || `user`,
            onValueChange: t => _(e, t),
            children: [(0, F.jsx)(o, {
              className: `h-9 w-[105px] shrink-0 border-white/10 bg-black/30 text-xs text-white`,
              children: (0, F.jsx)(f, {})
            }), (0, F.jsxs)(p, {
              className: `border-white/10 bg-[#151515] text-white`,
              children: [(0, F.jsx)(c, {
                value: `user`,
                children: `User`
              }), (0, F.jsx)(c, {
                value: `admin`,
                children: `Admin`
              })]
            })]
          })]
        }, e.id))
      })
    })]
  });
}
function R() {
  let e = b();
  let t = w(n);
  let [r, i] = (0, P.useState)(null);
  let a = y({
    queryKey: [`Transfer`, `admin`],
    queryFn: () => s.entities.Transfer.list({
      sort: `-created_date`,
      limit: 100
    })
  });
  let o = Array.isArray(a.data) ? a.data : a.data?.items ?? [];
  let c = async (t, n) => {
    i(t.id);
    try {
      await s.entities.Transfer.update(t.id, {
        status: n
      });
      d.success(n === `blocked` ? `Transfer taken down` : `Transfer restored`);
      e.invalidateQueries({
        queryKey: [`Transfer`]
      });
    } catch (e) {
      d.error(e?.message || `The change failed`);
    } finally {
      i(null);
    }
  };
  let l = async n => {
    i(n.id);
    try {
      await t({
        data: {
          id: n.id
        }
      });
      d.success(`Transfer deleted`);
      e.invalidateQueries({
        queryKey: [`Transfer`]
      });
    } catch (e) {
      d.error(e?.message || `The transfer could not be deleted`);
    } finally {
      i(null);
    }
  };
  if (a.isLoading) {
    return (0, F.jsx)(`div`, {
      className: `grid place-items-center py-10`,
      children: (0, F.jsx)(x, {
        className: `h-5 w-5 animate-spin text-white/40`
      })
    });
  } else if (a.isError) {
    return (0, F.jsxs)(`p`, {
      className: `rounded-2xl border border-white/10 bg-[#151515] p-4 text-sm text-red-300`,
      children: [`Transfers couldn't be loaded.`, ` `, (0, F.jsx)(`button`, {
        type: `button`,
        onClick: () => a.refetch(),
        className: `underline`,
        children: `Try again`
      })]
    });
  } else if (o.length) {
    return (0, F.jsx)(`div`, {
      className: `grid gap-2`,
      children: o.map(e => (0, F.jsx)(`div`, {
        className: `min-w-0 rounded-2xl border border-white/[0.08] bg-[#151515] p-3`,
        children: (0, F.jsxs)(`div`, {
          className: `flex min-w-0 items-start gap-2`,
          children: [(0, F.jsxs)(`div`, {
            className: `min-w-0 flex-1`,
            children: [(0, F.jsx)(C, {
              to: `/t/$code`,
              params: {
                code: e.code
              },
              className: `truncate text-sm font-medium text-white hover:text-primary`,
              children: e.title
            }), (0, F.jsxs)(`p`, {
              className: `truncate text-[11px] text-white/45`,
              children: [e.owner_name || `unknown`, ` · `, e.file_count || 0, ` files ·`, ` `, E(e.total_size || 0), ` · `, e.download_count || 0, ` downloads ·`, ` `, e.status]
            })]
          }), (0, F.jsxs)(`div`, {
            className: `flex shrink-0 gap-1`,
            children: [e.status === `blocked` ? (0, F.jsx)(`button`, {
              type: `button`,
              onClick: () => c(e, `active`),
              disabled: r === e.id,
              "aria-label": `Restore transfer`,
              className: `grid h-8 w-8 place-items-center rounded-lg text-emerald-300 hover:bg-white/10`,
              children: (0, F.jsx)(ne, {
                className: `h-4 w-4`
              })
            }) : (0, F.jsx)(`button`, {
              type: `button`,
              onClick: () => c(e, `blocked`),
              disabled: r === e.id,
              "aria-label": `Take down transfer`,
              className: `grid h-8 w-8 place-items-center rounded-lg text-amber-300 hover:bg-white/10`,
              children: (0, F.jsx)(N, {
                className: `h-4 w-4`
              })
            }), (0, F.jsx)(`button`, {
              type: `button`,
              onClick: () => l(e),
              disabled: r === e.id,
              "aria-label": `Delete transfer`,
              className: `grid h-8 w-8 place-items-center rounded-lg text-white/40 hover:bg-white/10 hover:text-red-300`,
              children: (0, F.jsx)(re, {
                className: `h-4 w-4`
              })
            })]
          })]
        })
      }, e.id))
    });
  } else {
    return (0, F.jsx)(`p`, {
      className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
      children: `No transfers on the platform yet.`
    });
  }
}
function z() {
  let e = b();
  let [t, n] = (0, P.useState)(null);
  let [r, i] = (0, P.useState)(false);
  let a = y({
    queryKey: [`PlatformConfig`, `admin`],
    queryFn: async () => (await s.entities.PlatformConfig.list({
      limit: 1
    }))?.items?.[0] ?? null
  });
  (0, P.useEffect)(() => {
    if (t || a.isLoading) {
      return;
    }
    let e = a.data;
    n({
      max_file_size_mb: String(e?.max_file_size_mb ?? 2048),
      default_expiry_days: String(e?.default_expiry_days ?? 7),
      imports_enabled: e?.imports_enabled !== false,
      announcement: e?.announcement || ``
    });
  }, [a.data, a.isLoading, t]);
  if (a.isLoading || !t) {
    return (0, F.jsx)(`div`, {
      className: `grid place-items-center py-10`,
      children: (0, F.jsx)(x, {
        className: `h-5 w-5 animate-spin text-white/40`
      })
    });
  } else {
    return (0, F.jsxs)(`div`, {
      className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
      children: [(0, F.jsx)(`p`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Platform configuration`
      }), (0, F.jsx)(`p`, {
        className: `mt-1 text-xs text-muted-foreground`,
        children: `These limits are enforced when a transfer is created.`
      }), (0, F.jsxs)(`div`, {
        className: `mt-3 grid gap-3 sm:grid-cols-2`,
        children: [(0, F.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, F.jsx)(D, {
            htmlFor: `c-max`,
            className: `text-xs text-white/60`,
            children: `Max transfer size (MB)`
          }), (0, F.jsx)(S, {
            id: `c-max`,
            type: `number`,
            min: `1`,
            value: t.max_file_size_mb,
            onChange: e => n({
              ...t,
              max_file_size_mb: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, F.jsxs)(`div`, {
          className: `min-w-0`,
          children: [(0, F.jsx)(D, {
            htmlFor: `c-expiry`,
            className: `text-xs text-white/60`,
            children: `Default expiry (days, 0 = never)`
          }), (0, F.jsx)(S, {
            id: `c-expiry`,
            type: `number`,
            min: `0`,
            value: t.default_expiry_days,
            onChange: e => n({
              ...t,
              default_expiry_days: e.target.value
            }),
            className: `mt-1 h-11 border-white/10 bg-black/40 text-white`
          })]
        }), (0, F.jsxs)(`div`, {
          className: `flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2 sm:col-span-2`,
          children: [(0, F.jsxs)(`div`, {
            className: `min-w-0`,
            children: [(0, F.jsx)(`p`, {
              className: `text-sm font-medium text-white`,
              children: `External imports enabled`
            }), (0, F.jsx)(`p`, {
              className: `text-[11px] text-white/45`,
              children: `Turning this off blocks new imports from other services`
            })]
          }), (0, F.jsx)(oe, {
            checked: t.imports_enabled,
            onCheckedChange: e => n({
              ...t,
              imports_enabled: e
            })
          })]
        }), (0, F.jsxs)(`div`, {
          className: `min-w-0 sm:col-span-2`,
          children: [(0, F.jsx)(D, {
            htmlFor: `c-announcement`,
            className: `text-xs text-white/60`,
            children: `Announcement shown in the admin panel`
          }), (0, F.jsx)(ae, {
            id: `c-announcement`,
            value: t.announcement,
            onChange: e => n({
              ...t,
              announcement: e.target.value
            }),
            className: `mt-1 min-h-[70px] border-white/10 bg-black/40 text-white`
          })]
        })]
      }), (0, F.jsxs)(m, {
        onClick: async () => {
          i(true);
          try {
            let n = {
              max_file_size_mb: Number(t.max_file_size_mb) || 2048,
              default_expiry_days: Number(t.default_expiry_days) || 0,
              imports_enabled: t.imports_enabled,
              announcement: t.announcement
            };
            if (a.data) {
              await s.entities.PlatformConfig.update(a.data.id, n);
            } else {
              await s.entities.PlatformConfig.create(n);
            }
            d.success(`Platform configuration saved`);
            e.invalidateQueries({
              queryKey: [`PlatformConfig`]
            });
          } catch (e) {
            d.error(e?.message || `Configuration could not be saved`);
          } finally {
            i(false);
          }
        },
        disabled: r,
        className: `mt-4 h-11 w-full rounded-xl bg-gradient-to-r from-primary to-accent font-heading text-sm font-semibold text-white hover:opacity-90 sm:w-auto sm:px-6`,
        children: [r ? (0, F.jsx)(x, {
          className: `mr-2 h-4 w-4 animate-spin`
        }) : (0, F.jsx)(ie, {
          className: `mr-2 h-4 w-4`
        }), `Save configuration`]
      })]
    });
  }
}
function B() {
  let e = y({
    queryKey: [`admin`, `counts`],
    queryFn: async () => {
      let [e, t, n, r] = await Promise.all([s.entities.Transfer.count({}), s.entities.SharedFile.count({}), s.entities.DownloadEvent.count({}), s.entities.User.list({
        limit: 100
      })]);
      return {
        transfers: e,
        files: t,
        downloads: n,
        users: Array.isArray(r) ? r.length : r?.items?.length ?? 0
      };
    }
  });
  let t = y({
    queryKey: [`admin`, `storage`],
    queryFn: () => s.entities.SharedFile.aggregate({
      sum: [`size`]
    })
  });
  let n = [{
    label: `Users`,
    value: e.data?.users ?? `—`,
    icon: ue
  }, {
    label: `Transfers`,
    value: e.data?.transfers ?? `—`,
    icon: ce
  }, {
    label: `Files`,
    value: e.data?.files ?? `—`,
    icon: de
  }, {
    label: `Downloads`,
    value: e.data?.downloads ?? `—`,
    icon: se
  }, {
    label: `Stored`,
    value: E(t.data?.rows?.[0]?.sum_size || 0),
    icon: le
  }];
  return (0, F.jsx)(`div`, {
    className: `grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5`,
    children: n.map(t => (0, F.jsxs)(`div`, {
      className: `min-w-0 rounded-2xl border border-white/[0.08] bg-[#151515] p-3`,
      children: [(0, F.jsx)(t.icon, {
        className: `h-4 w-4 text-primary`
      }), (0, F.jsx)(`p`, {
        className: `mt-2 truncate font-heading text-lg font-bold text-white`,
        children: e.isLoading ? (0, F.jsx)(x, {
          className: `h-4 w-4 animate-spin text-white/40`
        }) : t.value
      }), (0, F.jsx)(`p`, {
        className: `text-[10px] uppercase tracking-wider text-white/40`,
        children: t.label
      })]
    }, t.label))
  });
}
function me() {
  let e = y({
    queryKey: [`SharedFile`, `admin`],
    queryFn: () => s.entities.SharedFile.list({
      sort: `-created_date`,
      limit: 100
    })
  });
  let t = Array.isArray(e.data) ? e.data : e.data?.items ?? [];
  if (e.isLoading) {
    return (0, F.jsx)(`div`, {
      className: `grid place-items-center py-10`,
      children: (0, F.jsx)(x, {
        className: `h-5 w-5 animate-spin text-white/40`
      })
    });
  } else if (t.length) {
    return (0, F.jsx)(`div`, {
      className: `overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151515]`,
      children: (0, F.jsx)(`ul`, {
        className: `divide-y divide-white/[0.06]`,
        children: t.map(e => (0, F.jsxs)(`li`, {
          className: `flex min-w-0 items-center gap-3 px-3 py-2.5`,
          children: [(0, F.jsx)(fe, {
            category: e.category,
            className: `h-4 w-4 shrink-0 text-white/50`
          }), (0, F.jsxs)(`div`, {
            className: `min-w-0 flex-1`,
            children: [(0, F.jsx)(`p`, {
              className: `truncate text-sm text-white`,
              children: e.name
            }), (0, F.jsxs)(`p`, {
              className: `truncate text-[11px] text-white/45`,
              children: [`/t/`, e.transfer_code, ` · `, e.storage === `external` ? `external link` : `stored privately`]
            })]
          }), (0, F.jsx)(`span`, {
            className: `shrink-0 text-xs text-white/50`,
            children: E(e.size || 0)
          })]
        }, e.id))
      })
    });
  } else {
    return (0, F.jsx)(`p`, {
      className: `rounded-2xl border border-dashed border-white/10 bg-[#111111] p-8 text-center text-sm text-muted-foreground`,
      children: `No files stored yet.`
    });
  }
}
function he() {
  let e = y({
    queryKey: [`DownloadEvent`, `admin`],
    queryFn: () => s.entities.DownloadEvent.list({
      sort: `-created_date`,
      limit: 100
    })
  });
  let t = y({
    queryKey: [`ImportHistory`, `admin`],
    queryFn: () => s.entities.ImportHistory.list({
      sort: `-created_date`,
      limit: 100
    })
  });
  let n = Array.isArray(e.data) ? e.data : e.data?.items ?? [];
  let r = Array.isArray(t.data) ? t.data : t.data?.items ?? [];
  let i = [...n.map(e => ({
    id: `d-${e.id}`,
    at: e.created_date,
    text: `${e.kind === `external_open` ? `External open` : `Download`}: ${e.file_name} (/t/${e.transfer_code})`,
    tone: `text-emerald-300`
  })), ...r.map(e => ({
    id: `i-${e.id}`,
    at: e.created_date,
    text: `Import ${e.status.replace(`_`, ` `)}: ${e.platform} — ${e.file_name || e.url}`,
    tone: e.status === `failed` ? `text-red-300` : `text-sky-300`
  }))].sort((e, t) => new Date(t.at || 0) - new Date(e.at || 0)).slice(0, 60);
  return (0, F.jsxs)(`div`, {
    className: `grid gap-3`,
    children: [(0, F.jsxs)(`div`, {
      className: `grid gap-2 sm:grid-cols-2`,
      children: [(0, F.jsxs)(`div`, {
        className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, F.jsx)(`p`, {
          className: `text-xs uppercase tracking-wider text-white/40`,
          children: `Downloads recorded`
        }), (0, F.jsx)(`p`, {
          className: `mt-1 font-heading text-2xl font-bold text-white`,
          children: e.isLoading ? `—` : n.length
        }), (0, F.jsx)(`p`, {
          className: `text-[11px] text-white/40`,
          children: `latest 100 events`
        })]
      }), (0, F.jsxs)(`div`, {
        className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
        children: [(0, F.jsx)(`p`, {
          className: `text-xs uppercase tracking-wider text-white/40`,
          children: `Imports attempted`
        }), (0, F.jsx)(`p`, {
          className: `mt-1 font-heading text-2xl font-bold text-white`,
          children: t.isLoading ? `—` : r.length
        }), (0, F.jsxs)(`p`, {
          className: `text-[11px] text-white/40`,
          children: [r.filter(e => e.status === `failed`).length, ` failed`]
        })]
      })]
    }), (0, F.jsxs)(`div`, {
      className: `rounded-2xl border border-white/[0.08] bg-[#151515] p-4`,
      children: [(0, F.jsx)(`p`, {
        className: `font-heading text-sm font-semibold text-white`,
        children: `Activity log`
      }), e.isLoading || t.isLoading ? (0, F.jsx)(`div`, {
        className: `grid place-items-center py-8`,
        children: (0, F.jsx)(x, {
          className: `h-5 w-5 animate-spin text-white/40`
        })
      }) : i.length === 0 ? (0, F.jsx)(`p`, {
        className: `py-6 text-center text-sm text-muted-foreground`,
        children: `No activity yet. Downloads and imports are listed here as they happen.`
      }) : (0, F.jsx)(`ul`, {
        className: `mt-2 divide-y divide-white/[0.06]`,
        children: i.map(e => (0, F.jsxs)(`li`, {
          className: `flex min-w-0 items-baseline gap-2 py-2`,
          children: [(0, F.jsx)(`span`, {
            className: `shrink-0 font-mono text-[10px] text-white/30`,
            children: e.at ? new Date(e.at).toLocaleString(`en-US`, {
              timeZone: `UTC`
            }) : ``
          }), (0, F.jsx)(`span`, {
            className: `min-w-0 truncate text-xs ${e.tone}`,
            children: e.text
          })]
        }, e.id))
      })]
    })]
  });
}
var ge = Object.defineProperty;
var V = (e, t) => ge(e, `name`, {
  value: t,
  configurable: true
});
var H = `Tabs`;
var [_e, ve] = pe(H, [k]);
var U = k();
var [ye, W] = _e(H);
var be = P.forwardRef(V(function (e, n) {
  let {
    __scopeTabs: r,
    value: i,
    onValueChange: o,
    defaultValue: s,
    orientation: c = `horizontal`,
    dir: u,
    activationMode: d = `automatic`,
    ...f
  } = e;
  let p = t(u);
  let [m, h] = l({
    prop: i,
    onChange: o,
    defaultProp: s ?? ``,
    caller: H
  });
  return (0, F.jsx)(ye, {
    scope: r,
    baseId: a(),
    value: m,
    onValueChange: h,
    orientation: c,
    dir: p,
    activationMode: d,
    children: (0, F.jsx)(g.div, {
      dir: p,
      "data-orientation": c,
      ...f,
      ref: n
    })
  });
}, `Tabs`));
var xe = `TabsList`;
var Se = P.forwardRef(V(function (e, t) {
  let {
    __scopeTabs: n,
    loop: r = true,
    ...i
  } = e;
  let a = W(xe, n);
  let o = U(n);
  return (0, F.jsx)(O, {
    asChild: true,
    ...o,
    orientation: a.orientation,
    dir: a.dir,
    loop: r,
    children: (0, F.jsx)(g.div, {
      role: `tablist`,
      "aria-orientation": a.orientation,
      ...i,
      ref: t
    })
  });
}, `TabsList`));
var Ce = `TabsTrigger`;
var we = P.forwardRef(V(function (e, t) {
  let {
    __scopeTabs: n,
    value: i,
    disabled: a = false,
    ...o
  } = e;
  let s = W(Ce, n);
  let c = U(n);
  let l = G(s.baseId, i);
  let u = K(s.baseId, i);
  let d = i === s.value;
  return (0, F.jsx)(A, {
    asChild: true,
    ...c,
    focusable: !a,
    active: d,
    children: (0, F.jsx)(g.button, {
      type: `button`,
      role: `tab`,
      "aria-selected": d,
      "aria-controls": u,
      "data-state": d ? `active` : `inactive`,
      "data-disabled": a ? `` : undefined,
      disabled: a,
      id: l,
      ...o,
      ref: t,
      onMouseDown: r(e.onMouseDown, e => {
        if (!a && e.button === 0 && e.ctrlKey === false) {
          s.onValueChange(i);
        } else {
          e.preventDefault();
        }
      }),
      onKeyDown: r(e.onKeyDown, e => {
        if (!a && e.target === e.currentTarget) {
          if ([` `, `Enter`].includes(e.key)) {
            s.onValueChange(i);
          }
        }
      }),
      onFocus: r(e.onFocus, () => {
        let e = s.activationMode !== `manual`;
        if (!d && !a && e) {
          s.onValueChange(i);
        }
      })
    })
  });
}, `TabsTrigger`));
var Te = `TabsContent`;
var Ee = P.forwardRef(V(function (e, t) {
  let {
    __scopeTabs: n,
    value: r,
    forceMount: i,
    children: a,
    ...o
  } = e;
  let s = W(Te, n);
  let c = G(s.baseId, r);
  let l = K(s.baseId, r);
  let u = r === s.value;
  let d = P.useRef(u);
  P.useEffect(() => {
    let e = requestAnimationFrame(() => d.current = false);
    return () => cancelAnimationFrame(e);
  }, []);
  return (0, F.jsx)(h, {
    present: i || u,
    children: ({
      present: n
    }) => (0, F.jsx)(g.div, {
      "data-state": u ? `active` : `inactive`,
      "data-orientation": s.orientation,
      role: `tabpanel`,
      "aria-labelledby": c,
      hidden: !n,
      id: l,
      tabIndex: 0,
      ...o,
      ref: t,
      style: {
        ...e.style,
        animationDuration: d.current ? `0s` : undefined
      },
      children: n && a
    })
  });
}, `TabsContent`));
function G(e, t) {
  return `${e}-trigger-${t}`;
}
V(G, `makeTriggerId`);
function K(e, t) {
  return `${e}-content-${t}`;
}
V(K, `makeContentId`);
var q = be;
var J = Se;
var Y = we;
var X = Ee;
var De = q;
var Z = P.forwardRef(({
  className: e,
  ...t
}, n) => (0, F.jsx)(J, {
  ref: n,
  className: j(`inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground`, e),
  ...t
}));
Z.displayName = J.displayName;
var Q = P.forwardRef(({
  className: e,
  ...t
}, n) => (0, F.jsx)(Y, {
  ref: n,
  className: j(`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow`, e),
  ...t
}));
Q.displayName = Y.displayName;
var $ = P.forwardRef(({
  className: e,
  ...t
}, n) => (0, F.jsx)(X, {
  ref: n,
  className: j(`mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`, e),
  ...t
}));
$.displayName = X.displayName;
var Oe = [{
  value: `overview`,
  label: `Overview`
}, {
  value: `users`,
  label: `Users`
}, {
  value: `transfers`,
  label: `Transfers`
}, {
  value: `files`,
  label: `Files`
}, {
  value: `reports`,
  label: `Reports`
}, {
  value: `config`,
  label: `Configuration`
}, {
  value: `suggestions`,
  label: `Suggestions`
}];
function ke() {
  let {
    user: t
  } = i();
  if (t && t.role !== `admin`) {
    return (0, F.jsxs)(`div`, {
      className: `mx-auto w-full max-w-lg rounded-2xl border border-white/[0.08] bg-[#151515] p-6 text-center`,
      children: [(0, F.jsx)(e, {
        className: `mx-auto h-6 w-6 text-amber-300`
      }), (0, F.jsx)(`p`, {
        className: `mt-2 font-heading text-base font-semibold text-white`,
        children: `Admins only`
      }), (0, F.jsx)(`p`, {
        className: `mt-1 text-sm text-muted-foreground`,
        children: `Your account doesn't have access to the administration panel.`
      })]
    });
  } else {
    return (0, F.jsxs)(`div`, {
      className: `mx-auto w-full max-w-5xl`,
      children: [(0, F.jsx)(`h1`, {
        className: `font-heading text-2xl font-extrabold tracking-tight text-white`,
        children: `Admin panel`
      }), (0, F.jsx)(`p`, {
        className: `mt-1 text-sm text-muted-foreground`,
        children: `Users, transfers, storage, moderation and platform limits.`
      }), (0, F.jsxs)(De, {
        defaultValue: `overview`,
        className: `mt-5`,
        children: [(0, F.jsx)(`div`, {
          className: `-mx-4 overflow-x-auto px-4 no-scrollbar`,
          children: (0, F.jsx)(Z, {
            className: `inline-flex w-max border border-white/10 bg-[#151515]`,
            children: Oe.map(e => (0, F.jsx)(Q, {
              value: e.value,
              className: `text-xs text-white/60 data-[state=active]:bg-white/10 data-[state=active]:text-white`,
              children: e.label
            }, e.value))
          })
        }), (0, F.jsx)($, {
          value: `overview`,
          className: `mt-4`,
          children: (0, F.jsx)(B, {})
        }), (0, F.jsx)($, {
          value: `users`,
          className: `mt-4`,
          children: (0, F.jsx)(L, {})
        }), (0, F.jsx)($, {
          value: `transfers`,
          className: `mt-4`,
          children: (0, F.jsx)(R, {})
        }), (0, F.jsx)($, {
          value: `files`,
          className: `mt-4`,
          children: (0, F.jsx)(me, {})
        }), (0, F.jsx)($, {
          value: `reports`,
          className: `mt-4`,
          children: (0, F.jsx)(he, {})
        }), (0, F.jsx)($, {
          value: `config`,
          className: `mt-4`,
          children: (0, F.jsx)(z, {})
        }), (0, F.jsx)($, {
          value: `suggestions`,
          className: `mt-4`,
          children: (0, F.jsx)(M, {})
        })]
      })]
    });
  }
}
export { ke as component };