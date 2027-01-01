import { r as e } from "./dist-fQ_55YE0.js";
var t = e();
var n = {
  swisstransfer: {
    id: `swisstransfer`,
    name: `SwissTransfer`,
    color: `#DA291C`,
    letter: `S`
  },
  mediafire: {
    id: `mediafire`,
    name: `MediaFire`,
    color: `#1299F3`,
    letter: `M`
  },
  pixeldrain: {
    id: `pixeldrain`,
    name: `Pixeldrain`,
    color: `#22C55E`,
    letter: `P`
  },
  wetransfer: {
    id: `wetransfer`,
    name: `WeTransfer`,
    color: `#3B82F6`,
    letter: `W`
  },
  transfernow: {
    id: `transfernow`,
    name: `TransferNow`,
    color: `#F59E0B`,
    letter: `T`
  },
  wormhole: {
    id: `wormhole`,
    name: `Wormhole`,
    color: `#D946EF`,
    letter: `W`
  },
  biteblob: {
    id: `biteblob`,
    name: `BiteBlob`,
    color: `#0EA5E9`,
    letter: `B`
  }
};
function r(e) {
  let t = (e || ``).toLowerCase();
  if (t.includes(`swisstransfer.com`)) {
    return n.swisstransfer;
  } else if (t.includes(`mediafire.com`)) {
    return n.mediafire;
  } else if (t.includes(`pixeldrain.com`)) {
    return n.pixeldrain;
  } else if (t.includes(`we.tl`) || t.includes(`wetransfer.com`)) {
    return n.wetransfer;
  } else if (t.includes(`transfernow.net`)) {
    return n.transfernow;
  } else if (t.includes(`wormhole.app`)) {
    return n.wormhole;
  } else if (t.includes(`biteblob.com`)) {
    return n.biteblob;
  } else {
    return null;
  }
}
function i({
  platform: e,
  size: n = `md`,
  showName: r = true
}) {
  if (e) {
    return (0, t.jsxs)(`span`, {
      className: `inline-flex items-center gap-2`,
      children: [(0, t.jsx)(`span`, {
        className: `${n === `sm` ? `h-6 w-6 text-[11px]` : `h-9 w-9 text-sm`} grid shrink-0 place-items-center rounded-lg font-heading font-bold text-white`,
        style: {
          background: e.color
        },
        children: e.letter
      }), r && (0, t.jsx)(`span`, {
        className: `text-sm font-medium text-white`,
        children: e.name
      })]
    });
  } else {
    return null;
  }
}
export { i as n, r, n as t };