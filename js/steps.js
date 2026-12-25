/* A step-by-step (guide) sheet on the screen: one step at a time, with a drawing pad below. All of them are in the archive. */
window.STEPS = { mount(box, rc) {
  "use strict";
  box.innerHTML = `<div data-pic></div><div class="middle"><button class="round" data-prev type="button" aria-label="Step before">‹</button><span data-no style="align-self:center"></span><button class="round" data-next type="button" aria-label="Next step">›</button></div>
    <canvas aria-label="Drawing pad"></canvas><div class="middle"><button class="big quiet" data-clear type="button">🧽 Clear</button></div>`;
  const q = s => box.querySelector(s), n = LTD.stepCount(rc); let step = 0;
  const show = d => { step = Math.max(0, Math.min(n - 1, step + d)); q("[data-pic]").innerHTML = LTD.stepSvg(rc, step); q("[data-no]").textContent = `${step + 1} of ${n}`; q("[data-prev]").disabled = !step; q("[data-next]").disabled = step === n - 1; };
  q("[data-prev]").addEventListener("click", () => show(-1)); q("[data-next]").addEventListener("click", () => show(1));
  show(0);
  const pad = q("canvas"), g = pad.getContext("2d"), r = pad.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  pad.width = r.width * dpr; pad.height = r.height * dpr; g.scale(dpr, dpr); g.lineCap = g.lineJoin = "round"; g.lineWidth = 4; g.strokeStyle = "#111";   // sized once: a resize would clear it
  let on = false; const at = e => { const b = pad.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  pad.addEventListener("pointerdown", e => { on = true; pad.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...at(e)); g.lineTo(...at(e)); g.stroke(); });
  pad.addEventListener("pointermove", e => { if (on) { g.lineTo(...at(e)); g.stroke(); g.beginPath(); g.moveTo(...at(e)); } });
  ["pointerup", "pointercancel"].forEach(t => pad.addEventListener(t, () => { on = false; }));
  q("[data-clear]").addEventListener("click", () => g.clearRect(0, 0, pad.width, pad.height));
} };
