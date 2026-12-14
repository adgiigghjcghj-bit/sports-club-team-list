const addPlayerForm = document.getElementById("addPlayerForm");
const formMessage = document.getElementById("formMessage");

if (addPlayerForm) {
  addPlayerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("playerName").value.trim();
    const sport = document.getElementById("playerSport").value;
    const position = document.getElementById("playerPosition").value.trim();
    const number = Number(document.getElementById("playerNumber").value);
    const status = document.getElementById("playerStatus").value;

    if (!name || !position || !number) return;

    const currentPlayers = getPlayers();
    const newPlayer = {
      id: Date.now(),
      name,
      sport,
      position,
      number,
      status
    };

    currentPlayers.push(newPlayer);
    savePlayers(currentPlayers);

    addPlayerForm.reset();
    formMessage.textContent = `${name} added to ${sport} roster.`;
  });
}
