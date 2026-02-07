function topFunction() {
  var currentScroll = document.documentElement.scrollTop || document.body.scrollTop;
  var scrollStep = -window.scrollY / (1000 / 30);
  var scrollInterval = setInterval(function () {
    if (window.scrollY === 0) {
      clearInterval(scrollInterval);
    } else {
      window.scrollBy(0, scrollStep);
    }
  }, 15);
}

// Event listeners for static elements (if any) or shared logic
document.addEventListener("DOMContentLoaded", () => {
  // Scroll function for "Go to top" button
  const mybutton = document.getElementById("myBtn");
  if (mybutton) {
    window.onscroll = function () {
      if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
      } else {
        mybutton.style.display = "none";
      }
    };
  }

  // Dynamic Player Loading
  const contentJucatori = document.getElementById("contentjucatori");
  if (contentJucatori && typeof PLAYERS_DATA !== 'undefined') {
    const path = window.location.href;
    const page = path.split("/").pop().split("?")[0].split("#")[0] || "index.html";
    const teamId = page.replace(".html", "");
    const players = PLAYERS_DATA[teamId];
    if (players) {
      renderPlayers(players, contentJucatori);
    }
  }

  // Dynamic Champions Loading
  const timelineContainer = document.querySelector(".timeline");
  if (timelineContainer && typeof CHAMPIONS_DATA !== 'undefined') {
    renderChampions(CHAMPIONS_DATA, timelineContainer);
  }
});

// Functions for rendering
function renderPlayers(players, container) {
  container.innerHTML = "";
  players.forEach(player => {
    const playerDiv = document.createElement("div");
    playerDiv.id = "patratejuc";
    playerDiv.innerHTML = `
            <img src="${player.image}" class="pozajucator">
            <div class="numejucator">${player.name}</div>
            <div class="numarjucator">${player.number}</div>
            <div class="pozitiejucator">${player.position}</div>
        `;
    container.appendChild(playerDiv);
  });
}

function renderChampions(champions, container) {
  container.innerHTML = "";
  [...champions].reverse().forEach(champ => {
    const box = document.createElement("div");
    box.className = "timelinebox";
    box.innerHTML = `
            <div class="normalSize myBox">
                <h1>${champ.year}</h1>
                <p>${champ.team}</p>
                <div id="timelineTeam" class="invisible" style="background-image: url('${champ.logo}');"></div>
                <p id="trophyCount" class="invisible">${champ.trophies}</p>
                <p id="timelineText" class="invisible">${champ.description}</p>
            </div>
        `;

    // Add click listener to the newly created box
    const myBox = box.querySelector(".myBox");
    myBox.addEventListener("click", function () {
      this.classList.toggle("expandedSize");
      this.querySelector("#timelineTeam").classList.toggle("visible");
      this.querySelector("#trophyCount").classList.toggle("visible");
      this.querySelector("#timelineText").classList.toggle("visible");
    });

    container.appendChild(box);
  });
}
