document.getElementById("rollBtn").addEventListener("click", () => {
  const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  const roll = Math.floor(Math.random() * 6); // Random number 0–5
  document.getElementById("dice").textContent = diceFaces[roll];
  document.getElementById("result").textContent = `You rolled a ${roll + 1}!`;
});
