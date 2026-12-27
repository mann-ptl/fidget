import assert from "node:assert/strict";
import { attr, eventually, jump, key } from "../../../scripts/help.mjs";

export const check = async (p) => {
  const is = (on, n) => eventually(async () => assert.deepEqual([await attr(p, ".fg-dandy", "aria-pressed"), await p.innerText(".fg-dandy span")], [on, n]));
  await is("false", "128");
  assert.equal(await p.evaluate(() => document.getElementById(document.querySelector(".fg-dandy").getAttribute("aria-describedby")).textContent), "128", "the number is read out too");
  await key(p, ".fg-dandy", "Space");
  await is("true", "129");
  await key(p, ".fg-dandy", "Enter");
  await is("false", "128");
  if (await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  // A seed fades out before its hairs reach the edge of the canvas. Before, the edge cut them off in a straight line.
  const cut = await p.evaluate(async () => {
    const button = document.querySelector(".fg-dandy"), c = button.querySelector("canvas"), g = c.getContext("2d");
    const most = (...box) => g.getImageData(...box).data.reduce((max, v, i) => (i % 4 === 3 ? Math.max(max, v) : max), 0);
    let max = 0;
    button.click();
    for (const end = performance.now() + 2200; performance.now() < end; await new Promise(requestAnimationFrame)) max = Math.max(max, most(c.width - 2, 0, 2, c.height), most(0, 0, c.width, 2));
    return max;
  });
  assert.ok(cut < 16, `seeds are cut off at the edge, at ${cut} of 255`);
  // Clicked fast, seeds in the air stay there and new ones grow from nothing. Before, the whole head came and went in one frame.
  const most = await jump(p, ".fg-dandy", [500, 300, 300, 300, 300, 600]);
  assert.ok(most < 0.5, `${most.toFixed(2)} of the drawing changed in one frame`);
};

export const pose = async (p) => { await p.click(".fg-dandy"); await p.waitForTimeout(620); };

export const scene = async (p, s) => {
  await p.click(".fg-dandy"); await s(120); await s(150); await s(250); await s(500); await s(900); await s(2500);
  await p.click(".fg-dandy"); await s(400); await s(1500);
};
