// Each diagnostic runs only when its lab button is clicked.
const petActions = [
  { action: "Treat", happinessChange: 2, weightChange: 1 },
  { action: "Play", happinessChange: 3, weightChange: -1 },
  { action: "Exercise", happinessChange: -2, weightChange: -2 },
  { action: "Take Nap", happinessChange: 4, weightChange: 0 },
];

document.querySelector("#log-pet").addEventListener("click", () => {
  console.info("[GigaPet] Status requested");
  console.warn("[GigaPet] Training warning: monitor low happiness");
  console.error("[GigaPet] Training error: action could not be applied");
  console.group("GigaPet dashboard snapshot");
  console.log("Pet:", pet_info.name, "| Happiness:", pet_info.happiness, "| Weight:", pet_info.weight);
  console.table(petActions);
  console.groupEnd();
  console.log("%cGODZILLA LAB", "background:#14283d;color:#78c6ff;font-weight:bold;padding:3px 8px");
});

document.querySelector("#missing-image").addEventListener("click", () => {
  fetch("./images/missing-godzilla-badge.png");
});

document.querySelector("#type-error").addEventListener("click", () => {
  const missingBadge = document.querySelector("#missing-godzilla-badge");
  missingBadge.textContent = "Nap ready";
});

document.querySelector("#slow-handler").addEventListener("click", () => {
  const endTime = performance.now() + 350;
  while (performance.now() < endTime) {
    // Deliberately keep the main thread busy for this one click.
  }
});
