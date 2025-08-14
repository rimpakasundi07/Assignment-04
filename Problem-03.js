// Problem-03 : FIFA Best Team Award

function bestTeam(team1, team2) {
  if (
    typeof team1 !== "object" ||
    typeof team2 !== "object" ||
    team1 === null ||
    team2 === null ||
    Array.isArray(team1) ||
    Array.isArray(team2)
  );
  let score1 = team1.foul + team1.cardY + team1.cardR;
  let score2 = team2.foul + team2.cardY + team2.cardR;

  if (score1 < score2) {
    return team1.name;
  } else if (score2 < score1) {
    return team2.name;
  } else {
    return "Tie";
  }
}

console.log(
  bestTeam(
    { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
    { name: "Argentina", foul: 7, cardY: 0, cardR: 0 }
  )
);
