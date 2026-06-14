const matchesData = [
  {
    id: 1,
    team1: "India",
    team2: "Africa",
    targetRuns: 168,
    date: "2026-01-10",
    venue: "Delhi",
    status: "LIVE",

    scoreCard: {
      batting: [
        { name: "Rohit Sharma", runs: 5, balls: 11, fours: 3, sixes: 2 },
        { name: "Virat Kohli", runs: 50, balls: 30, fours: 3, sixes: 2 },
        { name: "Shubman Gill", runs: 13, balls: 14, fours: 3, sixes: 2 },
        { name: "Shivam Dube", runs: 7, balls: 20, fours: 3, sixes: 2 },
        { name: "Hardik Pandya", runs: 11, balls: 32, fours: 3, sixes: 2 },
        { name: "Jasprit Bumrah", runs: 19, balls: 11, fours: 3, sixes: 2 },
        { name: "Kuldeep Yadav", runs: 23, balls: 10, fours: 3, sixes: 2 },
        { name: "Arshdeep Singh", runs: 31, balls: 15, fours: 3, sixes: 2 },
        { name: "Axar Patel", runs: 10, balls: 7, fours: 3, sixes: 2 },
      ],
      bowling: [
        { name: "John Smith", maidens: 2, runs: 1, wickets: 2 },
        { name: "David Miller", maidens: 2, runs: 1, wickets: 2 },
        { name: "Marco Jansen", maidens: 2, runs: 1, wickets: 2 },
        { name: "Allan Donald,", maidens: 2, runs: 1, wickets: 2 },
        { name: "Jacques Kallis", maidens: 2, runs: 1, wickets: 2 },
        { name: "Quinton de Kock", maidens: 2, runs: 1, wickets: 2 },
        { name: "Kagiso Rabada", maidens: 2, runs: 1, wickets: 2 },
        { name: "David Miller", maidens: 2, runs: 1, wickets: 2 },
        { name: "Wiaan Mulder", maidens: 2, runs: 1, wickets: 2 },
      ],
    },
  },
  {
    id: 2,
    team1: "India",
    team2: "Pakistan",
    date: "2026-01-10",
    venue: "Delhi",
    status: "NOT LIVE",
    scoreCard: {
      batting: [
        { name: "Rohit Sharma", runs: 45, balls: 32, fours: 3, sixes: 2 },
        { name: "Virat Kohli", runs: 60, balls: 41, fours: 3, sixes: 2 },
      ],
      bowling: [
        { name: "John", runs: 28, wickets: 1, maidens: 2 },
        { name: "Smith", runs: 22, wickets: 2, maidens: 3 },
      ],
    },
  },
  {
    id: 3,
    team1: "Pakistan",
    team2: "Africa",
    date: "2026-01-10",
    venue: "Delhi",
    status: "NOT LIVE",
    scoreCard: {
      batting: [
        { name: "Rohit Sharma", runs: 45, balls: 32, fours: 3, sixes: 2 },
        { name: "Virat Kohli", runs: 60, balls: 41, fours: 3, sixes: 2 },
      ],
      bowling: [
        { name: "John", runs: 28, wickets: 1, maidens: 2 },
        { name: "Smith", runs: 22, wickets: 2, maidens: 3 },
      ],
    },
  },
];

export default matchesData;
