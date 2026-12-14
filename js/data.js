const STORAGE_KEY = "sports_club_team_list_v1";

const SPORTS_LIST = [
  "All",
  "Football",
  "Basketball",
  "Volleyball",
  "Tennis",
  "Table Tennis",
  "Boxing"
];

const INITIAL_PLAYERS = [
  { id: 1, name: "Abdulrahman Sherif Ramadan", sport: "Football", position: "Forward", number: 9, status: "Active" },
  { id: 2, name: "Abdulrahman Mohamed Hassan", sport: "Basketball", position: "Guard", number: 7, status: "Active" },
  { id: 3, name: "Abdulrahman Mustafa Mohamed", sport: "Volleyball", position: "Setter", number: 4, status: "Active" },
  { id: 4, name: "Karim Ashraf Adel", sport: "Tennis", position: "Singles", number: 11, status: "Active" },
  { id: 5, name: "Youssef Tarek Samir", sport: "Table Tennis", position: "Singles", number: 14, status: "Reserve" },
  { id: 6, name: "Mahmoud Hany Nabil", sport: "Boxing", position: "Welterweight", number: 21, status: "Active" }
];

function savePlayers(players) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
}

function resetPlayers() {
  savePlayers(INITIAL_PLAYERS);
  return [...INITIAL_PLAYERS];
}

function getPlayers() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return resetPlayers();
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : resetPlayers();
  } catch {
    return resetPlayers();
  }
}
