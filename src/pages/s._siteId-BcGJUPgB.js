import { j as e } from "./index-1Vwntnli.js";
import { r as t } from "./dist-fQ_55YE0.js";
var n = t();
function r() {
  let t = e.useLoaderData();
  if (t) {
    return (0, n.jsx)(`main`, {
      className: `h-screen w-full overflow-hidden bg-white`,
      children: (0, n.jsx)(`iframe`, {
        title: t.title,
        srcDoc: t.html,
        sandbox: `allow-scripts allow-forms allow-popups`,
        className: `h-full w-full border-0`
      })
    });
  } else {
    return (0, n.jsx)(`main`, {
      className: `grid min-h-screen place-items-center bg-[#09090b] px-6 text-center text-white`,
      children: (0, n.jsxs)(`div`, {
        children: [(0, n.jsx)(`h1`, {
          className: `text-2xl font-bold`,
          children: `This site is not published`
        }), (0, n.jsx)(`p`, {
          className: `mt-2 text-sm text-white/55`,
          children: `The owner may have unpublished or deleted this project.`
        })]
      })
    });
  }
}
export { r as component };