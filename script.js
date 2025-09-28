celebrateBtn.addEventListener("click", () => {
  launchBalloons();
  launchConfetti();
});

// 🎈 Balloons function
function launchBalloons() {
  for (let i = 0; i < 20; i++) {
    let balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.textContent = "🎈";
    balloon.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(balloon);

    setTimeout(() => balloon.remove(), 6000);
  }
}

// 🎊 Confetti function
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor =
      ["red", "blue", "green", "yellow", "orange", "purple"][Math.floor(Math.random() * 6)];
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 4000);
  }
}