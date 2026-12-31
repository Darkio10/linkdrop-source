function e(e) {
  if (e == null || Number.isNaN(e)) {
    return `—`;
  }
  if (e === 0) {
    return `0 B`;
  }
  let t = [`B`, `KB`, `MB`, `GB`, `TB`];
  let n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1);
  let r = e / 1024 ** n;
  return `${r >= 10 || n === 0 ? Math.round(r) : r.toFixed(1)} ${t[n]}`;
}
var t = {
  image: {
    label: `Image`,
    color: `text-fuchsia-300`,
    bg: `bg-fuchsia-500/15`
  },
  video: {
    label: `Video`,
    color: `text-violet-300`,
    bg: `bg-violet-500/15`
  },
  audio: {
    label: `Audio`,
    color: `text-sky-300`,
    bg: `bg-sky-500/15`
  },
  document: {
    label: `Document`,
    color: `text-emerald-300`,
    bg: `bg-emerald-500/15`
  },
  archive: {
    label: `Archive`,
    color: `text-amber-300`,
    bg: `bg-amber-500/15`
  },
  other: {
    label: `File`,
    color: `text-white/60`,
    bg: `bg-white/10`
  }
};
function n(e = ``) {
  let t = e.split(`.`);
  if (t.length > 1) {
    return t.pop().toLowerCase().slice(0, 8);
  } else {
    return ``;
  }
}
function r(e = ``, t = ``) {
  let r = (e || ``).toLowerCase();
  let i = n(t);
  if (r.startsWith(`image/`) || [`jpg`, `jpeg`, `png`, `gif`, `webp`, `svg`, `avif`, `heic`].includes(i)) {
    return `image`;
  } else if (r.startsWith(`video/`) || [`mp4`, `mov`, `mkv`, `webm`, `avi`].includes(i)) {
    return `video`;
  } else if (r.startsWith(`audio/`) || [`mp3`, `wav`, `flac`, `m4a`, `ogg`].includes(i)) {
    return `audio`;
  } else if ([`zip`, `rar`, `7z`, `tar`, `gz`, `bz2`].includes(i)) {
    return `archive`;
  } else if (r.includes(`pdf`) || r.startsWith(`text/`) || [`pdf`, `doc`, `docx`, `xls`, `xlsx`, `ppt`, `pptx`, `txt`, `csv`, `md`, `json`].includes(i)) {
    return `document`;
  } else {
    return `other`;
  }
}
function i(e) {
  if (!e) {
    return `Never expires`;
  }
  let t = new Date(e).getTime() - Date.now();
  if (t <= 0) {
    return `Expired`;
  }
  let n = Math.floor(t / 86400000);
  if (n >= 1) {
    return `Expires in ${n} day${n === 1 ? `` : `s`}`;
  }
  let r = Math.max(1, Math.floor(t / 3600000));
  return `Expires in ${r} hour${r === 1 ? `` : `s`}`;
}
function a(e) {
  return !!e && new Date(e).getTime() < Date.now();
}
function o(e) {
  if (typeof window > `u`) {
    return `/t/${e}`;
  } else {
    return `${window.location.origin}/t/${e}`;
  }
}
async function s(e) {
  try {
    await navigator.clipboard.writeText(e);
    return true;
  } catch {
    return false;
  }
}
function c(e, t = 220) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${t}x${t}&margin=0&data=${encodeURIComponent(e)}`;
}
export { n as a, c, i, o as l, r as n, e as o, s as r, a as s, t };