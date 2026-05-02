function calculateSavingsChallenge() {
  const dailyAmount = parseFloat(document.getElementById("dailySavings").value);
  const days = parseInt(document.getElementById("challengeDays").value);
  const result = document.getElementById("challengeResult");

  if (isNaN(dailyAmount) || isNaN(days) || days <= 0) {
    result.textContent = "Por favor, insira valores válidos.";
    return;
  }

  const totalSavings = (dailyAmount * days).toFixed(2);
  result.textContent = `Você economizará R$${totalSavings} após ${days} dias.`;
}
