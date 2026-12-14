let playersData = getPlayers();
let activeSport = "All";

function filterPlayers(list, sport, query, includeSportInSearch = true) {
  const cleanQuery = query.trim().toLowerCase();

  return list.filter((player) => {
    const matchesSport = sport === "All" || player.sport === sport;
    if (!matchesSport) return false;
    if (!cleanQuery) return true;

    const inName = player.name.toLowerCase().includes(cleanQuery);
    const inPosition = player.position.toLowerCase().includes(cleanQuery);
    const inSport = includeSportInSearch && player.sport.toLowerCase().includes(cleanQuery);
    const inNumber = String(player.number).includes(cleanQuery);

    return inName || inPosition || inSport || inNumber;
  });
}

function getStatusClass(status) {
  const value = String(status).toLowerCase();
  if (value === "reserve") return "status-pill status-reserve";
  if (value === "injured") return "status-pill status-injured";
  return "status-pill";
}

function renderHomePage() {
  const cardsGrid = document.getElementById("cardsGrid");
  const sportFilter = document.getElementById("sportFilter");
  const searchInput = document.getElementById("searchInput");
  const badge = document.getElementById("totalPlayersBadge");

  if (!cardsGrid) return;

  SPORTS_LIST.forEach((sport) => {
    const option = document.createElement("option");
    option.value = sport;
    option.textContent = sport === "All" ? "All Sports" : sport;
    sportFilter.appendChild(option);
  });

  function updateCards() {
    const filtered = filterPlayers(
      playersData,
      sportFilter.value,
      searchInput.value,
      true
    );

    badge.textContent = `${filtered.length} Players`;

    if (filtered.length === 0) {
      cardsGrid.innerHTML = `<p class="muted">No matching players found.</p>`;
      return;
    }

    cardsGrid.innerHTML = filtered
      .map(
        (player) => `
          <article class="player-card">
            <div class="player-card-top">
              <span class="jersey-tag">#${player.number}</span>
              <span class="${getStatusClass(player.status)}">${player.status}</span>
            </div>
            <h3>${player.name}</h3>
            <p class="muted">${player.sport} • ${player.position}</p>
          </article>
        `
      )
      .join("");
  }

  searchInput.addEventListener("input", updateCards);
  sportFilter.addEventListener("change", updateCards);
  updateCards();
}

function renderTeamsPage() {
  const tableBody = document.getElementById("rosterTableBody");
  const sportTabs = document.getElementById("sportTabs");
  const tableSearchInput = document.getElementById("tableSearchInput");
  const resetBtn = document.getElementById("resetDataBtn");

  if (!tableBody) return;

  function renderTabs() {
    sportTabs.innerHTML = SPORTS_LIST.map(
      (sport) => `
        <button
          type="button"
          class="tab-btn ${activeSport === sport ? "active" : ""}"
          data-sport="${sport}"
        >
          ${sport}
        </button>
      `
    ).join("");

    const buttons = sportTabs.querySelectorAll(".tab-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSport = btn.dataset.sport;
        buttons.forEach((b) => b.classList.toggle("active", b.dataset.sport === activeSport));
        renderTable();
      });
    });
  }

  function renderTable() {
    const filtered = filterPlayers(
      playersData,
      activeSport,
      tableSearchInput.value,
      false
    );

    if (filtered.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="7" class="muted">No players found.</td></tr>`;
      return;
    }

    tableBody.innerHTML = filtered
      .map(
        (player, index) => `
          <tr>
            <td>${index + 1}</td>
            <td><strong>${player.name}</strong></td>
            <td>${player.sport}</td>
            <td>${player.position}</td>
            <td>#${player.number}</td>
            <td><span class="${getStatusClass(player.status)}">${player.status}</span></td>
            <td>
              <button type="button" class="btn btn-danger" data-id="${player.id}">Delete</button>
            </td>
          </tr>
        `
      )
      .join("");

    tableBody.querySelectorAll(".btn-danger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        playersData = playersData.filter((player) => player.id !== id);
        savePlayers(playersData);
        renderTable();
      });
    });
  }

  tableSearchInput.addEventListener("input", renderTable);

  resetBtn.addEventListener("click", () => {
    playersData = resetPlayers();
    activeSport = "All";
    renderTabs();
    renderTable();
  });

  renderTabs();
  renderTable();
}

renderHomePage();
renderTeamsPage();
