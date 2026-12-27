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
    const button = document.querySelector(".fg-dandy"), c = button.querySelector("canvas");
    // Reading the canvas itself on every frame slows down the pages that are tested at the same time.
    const strip = Object.assign(document.createElement("canvas"), { width: 4, height: Math.max(c.width, c.height) }).getContext("2d", { willReadFrequently: true });
    let max = 0;
    button.click();
    for (let i = 0; i < 22; i++) {
      await new Promise((r) => setTimeout(r, 100));
      strip.setTransform(1, 0, 0, 1, 0, 0);
      strip.clearRect(0, 0, 4, strip.canvas.height);
      strip.drawImage(c, 2 - c.width, 0);
      strip.clearRect(2, 0, 2, strip.canvas.height);
      strip.setTransform(0, 1, 1, 0, 2, 0); // the top edge, turned to stand beside the right one
      strip.drawImage(c, 0, 0, c.width, 2, 0, 0, c.width, 2);
      max = strip.getImageData(0, 0, 4, strip.canvas.height).data.reduce((most, v, i) => (i % 4 === 3 ? Math.max(most, v) : most), max);
    }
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
