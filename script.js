const container = document.getElementById("flash-container");
const boxTop = document.getElementById("box-top");
const boxBottom = document.getElementById("box-bottom");
const boxLeft = document.getElementById("box-left");
const boxRight = document.getElementById("box-right");

function resizeGame() {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  const aspectRatio = 5.5 / 3;

  // Use 95% of available space instead of 100%
  let width = Math.floor(windowWidth * 1);
  let height = Math.floor(width / aspectRatio);

  if (height > windowHeight * 1) {
    height = Math.floor(windowHeight * 1);
    width = Math.floor(height * aspectRatio);
  }

  container.style.width = `${width}px`;
  container.style.height = `${height}px`;

  // Calculate margins
  const topMargin = (windowHeight - height) / 2;
  const leftMargin = (windowWidth - width) / 2;

  // Set black box sizes
  boxTop.style.height = `${topMargin}px`;
  boxBottom.style.height = `${topMargin}px`;
  boxLeft.style.width = `${leftMargin}px`;
  boxRight.style.width = `${leftMargin}px`;
}

window.addEventListener("resize", resizeGame);
window.addEventListener("DOMContentLoaded", () => {
  resizeGame();
  const ruffle =
    window.RufflePlayer?.newest() || window.RufflePlayer?.createPlayer();
  if (ruffle && container) {
    const player = ruffle.createPlayer();
    player.style.width = "100%";
    player.style.height = "100%";
    player.style.background = "black";
    container.appendChild(player);
    player.load("$1");
  } else {
    container.textContent = "Ruffle failed to load.";
  }
});