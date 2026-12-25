/* The sheets: the wall (newest first), the archive, and a lookup that finds both, so old links keep working. */
(function (root) {
  "use strict";
  const all = () => (root.LTD_CATALOG || []).map(r => Object.assign({ code: root.LTD.codeOf(r) }, r));
  const wall = () => all().filter(r => !r.retired).reverse();
  const archive = () => all().filter(r => r.retired).reverse();
  const find = code => all().find(r => r.code === String(code || "").toUpperCase().replace(/^(?!LD-)/, "LD-")) || null;
  const FACES = [[3, "😍", "Loved it"], [2, "🙂", "It was fine"], [1, "😕", "Not for me"]];
  const WHO = [["younger", "Younger"], ["older", "Older"], ["", "Nobody chosen"]];
  root.BANK = { all, wall, archive, find, FACES, WHO };
})(window);
