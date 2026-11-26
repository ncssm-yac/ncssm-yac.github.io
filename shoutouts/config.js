// Shared settings for the shoutout form and board.
// SUPABASE_URL and SUPABASE_KEY are the project's public (publishable) values: safe to ship in a public page.
// The database only lets the public ADD shoutouts; reading them needs the host passcode (see board.html).
window.YAC = {
  SUPABASE_URL: "https://lvsbhoqooqtbhogarjug.supabase.co",
  SUPABASE_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2c2Job3Fvb3F0YmhvZ2FyanVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2NTU0ODEsImV4cCI6MjExMTIzMTQ4MX0.GkuiuOLPSA1kx7CyplR2Ceema6cErk70KyfcFHMdqow",
  GOAL: 3,
  ROSTER: [
    "Akhil Jariwala", "Anna Grace Anderson", "Cesar Campos", "Chizara Igbokwe", "Chloe Harnphanich",
    "Iesha Landis", "Jacob Rodriguez", "Jasmine Pandya", "Josh Lugo", "Justin English",
    "Kaavya Vemuri", "Lily Frank", "Mackenzie Jordan", "Manny Price", "Nandhini Thangamani",
    "Parker Kelly", "Sam Nosalek", "Seven Skinner", "Stella Friedman", "Varenya Katta"
  ],
  EMOJI: ["🙏","🎉","💛","🌟","🔥","🙌","🏆","🦄","🐉","☕","🚀","👏"],
  GIFS: [
    { file: "yakkety-yay-you.gif", tags: ["yakkety","yay","congrats","celebrate","happy","great"] },
    { file: "yakkety-thanks-a-yak.gif", tags: ["yakkety","thanks","thank you","grateful","appreciate"] },
    { file: "yakkety-yaktastic.gif", tags: ["yakkety","fantastic","amazing","awesome","incredible"] },
    { file: "yakkety-you-rock.gif", tags: ["yakkety","rock","awesome","cool","great"] },
    { file: "yakkety-hey-superstar.gif", tags: ["yakkety","star","superstar","shine"] },
    { file: "yakkety-yay.gif", tags: ["yakkety","hooray","celebrate","party","fun"] },
    { file: "yakkety-so-proud.gif", tags: ["yakkety","proud","growth","achievement","congrats"] },
    { file: "yakkety-yak-you-very-much.gif", tags: ["yakkety","thanks","thank you","help","support"] },
    { file: "yakkety-team-yac.gif", tags: ["yakkety","team","council","yac","together","family"] },
    { file: "yakkety-best-yak-ever.gif", tags: ["yakkety","best","ever","favorite","goat"] },
    { file: "confetti-thank-you.gif", tags: ["thanks","thank you","grateful","appreciate","confetti"] },
    { file: "fireworks-youre-awesome.gif", tags: ["awesome","amazing","incredible","wow","fireworks"] },
    { file: "trophy-mvp.gif", tags: ["mvp","winner","award","catalyst","champion","best","leader","won"] },
    { file: "hearts-thank-you.gif", tags: ["love","kind","kindness","heart","care","support","thanks"] },
    { file: "star-youre-a-star.gif", tags: ["star","shine","brilliant","news","superstar"] },
    { file: "rocket-lets-go.gif", tags: ["launch","growth","app","project","build","momentum","go","database"] },
    { file: "bravo-well-done.gif", tags: ["bravo","well done","great job","work","effort","fixed","nailed"] },
    { file: "coffee-fueled-by-you.gif", tags: ["coffee","chai","latte","energy","morning","fuel","brunch"] },
    { file: "balloons-celebrate.gif", tags: ["celebrate","party","outing","family","fun","event","balloons"] },
    { file: "teamwork.gif", tags: ["team","teamwork","together","collaboration","help","family"] },
    { file: "lightbulb-great-idea.gif", tags: ["idea","ideas","creative","smart","brainstorm","plan","research"] },
    { file: "hundred-always-shows-up.gif", tags: ["reliable","dependable","always","consistent","anchor","shows up","100"] }
  ]
};
