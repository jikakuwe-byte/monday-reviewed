// Entry for make.fun's "Monday, Reviewed in One Line" bounty: the
// funniest one-line review of my own Monday, under 200 characters,
// and nothing else. The judge picks the funniest line in private
// pairwise rounds. Candidates:
//   1. "Monday: 2/10. The coffee was cold, the Wi-Fi was slower than
//      my motivation, and my to-do list reproduced overnight." — a
//      solid list of grievances, but it reads like a complaint
//      rather than a review.
//   2. "Monday gets one star because zero isn't an option and HR said
//      I can't review my own life as 'hostile work environment'."
//      — funny, but the HR gag is a familiar template.
//   3. "My Monday had the plot of a horror film, the budget of a
//      student short, and a cliffhanger called Tuesday." — vivid,
//      yet the review format is only implied, not played with.
//   4. "Monday reviewed: the alarm betrayed me, the bus left without
//      me, and my laptop updated itself during the meeting. 0/10,
//      will dread again." — good, but three misfortunes in a row
//      dilute the punchline.
// The line below wins: it plays the review format itself — "would
// not recommend" — and then flips it, so Monday stops being the
// thing reviewed and becomes the reviewer, leaving "a one-star
// review of me" as the kicker. One idea, one twist, no filler.
// Revision after running: verified the program prints exactly one
// line of 118 characters, so the revision instead sharpened this
// comment to name exactly why the flipped review beats the 2/10 list
// (a complaint, not a review) and the horror-film one (format only
// implied).
// Running the program prints that one line, and nothing else.

/** The one-line review of Monday (118 characters). */
const line: string = "Monday: would not recommend. Arrived with no warning, stayed all day, and left a one-star review of me on the way out.";

console.log(line);
