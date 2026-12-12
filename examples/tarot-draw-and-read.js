// Draw a spread, show the cards, then read the same cards.
// Node 18+: RAPIDAPI_KEY=... node tarot-draw-and-read.js
const HOST = "saju-i-ching-tarot.p.rapidapi.com";
const headers = {
  "Content-Type": "application/json",
  "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
  "X-RapidAPI-Host": HOST,
};

const post = async (path, body) =>
  (await fetch(`https://${HOST}${path}`, { method: "POST", headers, body: JSON.stringify(body) })).json();

const draw = await post("/v2/tarot/draw", { spread: "LOVE", lang: "en" });
for (const c of draw.cards) console.log(`${c.positionName}: ${c.card.name} (${c.card.orientation})`);

const reading = await post("/v2/tarot/reading", {
  spread: "LOVE",
  lang: "en",
  question: "Will we get back together?",
  cards: draw.cards.map((c) => c.card),
});
console.log(reading.summary);
console.log("Advice:", reading.advice);
