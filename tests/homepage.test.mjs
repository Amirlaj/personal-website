import assert from "node:assert/strict";
import test from "node:test";
import worker from "../dist/server/index.js";

async function render(path) {
  const response = await worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 200);
  return response.text();
}

test("homepage groups all four links at the top of the introduction text column", async () => {
  const html = await render("/");
  assert.match(html, /My name is Amir\./);
  assert.match(html, /<img[^>]*src="\/amir-home\.jpg"/);
  assert.doesNotMatch(html, /class="portrait-placeholder"/);
  assert.match(html, /mailto:amir\.lajevardi84@gmail\.com/);
  assert.match(html, /href="\/Amir-Lajevardi-CV\.pdf"/);
  const navigation = html.match(/<nav class="personal-links"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(navigation);
  assert.equal((navigation.match(/<a\b/g) ?? []).length, 4);
  assert.doesNotMatch(navigation, /github/i);
  assert.match(navigation, /href="https:\/\/www\.linkedin\.com\/in\/amirlajevardi\/"/);
  assert.match(navigation, /href="\/interactive"/);
  assert.match(navigation, />old website<\/a>/);
  assert.match(html, /<div class="introduction-copy"><nav class="personal-links"/);
  assert.ok(html.indexOf('<nav class="personal-links"') < html.indexOf('<h1>My name is Amir.'));
  assert.doesNotMatch(html, /<footer/);
  assert.doesNotMatch(html, /<iframe/);
});

test("interactive route preserves the original résumé and offers a return link", async () => {
  const html = await render("/interactive");
  assert.match(html, /<iframe[^>]*src="\/original-portfolio\/index\.html"/);
  assert.match(html, /href="\/"[^>]*>← Back to home/);
});

test("homepage keeps the short two-paragraph bio, now without emojis", async () => {
  const html = await render("/");
  const bio = html.match(/<h1>My name is Amir\.<\/h1>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(bio);
  assert.equal((bio.match(/<p>/g) ?? []).length, 2);
  assert.match(bio, /I’m an enthusiast in research and machine learning/);
  assert.match(bio, /I recently won at ETHGlobal/);
  assert.doesNotMatch(bio, /aria-hidden="true"/);
  assert.doesNotMatch(bio, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u);
  assert.doesNotMatch(bio, /Encode AI Hackathon|tutor GCSE|mesh contraction/);
});

test("homepage lists what Amir is working on now as plain text lines", async () => {
  const html = await render("/");
  const nowList = html.match(/<ul class="now"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
  assert.ok(nowList);
  assert.equal((nowList.match(/<li>/g) ?? []).length, 3);
  assert.match(nowList, /final-year dissertation/);
  assert.match(nowList, /AI safety papers/);
  assert.match(nowList, /City St George’s, University of London/);
  assert.ok(html.indexOf("I recently won at ETHGlobal") < html.indexOf('<ul class="now"'));
});
