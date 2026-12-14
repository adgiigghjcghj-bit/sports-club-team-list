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

    if (!name || !position || !number || number < 1) {
      if (formMessage) {
        formMessage.textContent = "Please fill all fields with a valid jersey number.";
      }
      return;
    }

    const updatedPlayers = getPlayers();
    const newPlayer = {
      id: Date.now(),
      name,
      sport,
      position,
      number,
      status
    };

    updatedPlayers.push(newPlayer);
    savePlayers(updatedPlayers);

    if (typeof playersData !== "undefined") {
      playersData = updatedPlayers;
    }

    addPlayerForm.reset();
    if (formMessage) {
      formMessage.textContent = `${name} added to ${sport} roster.`;
    }
  });
}
