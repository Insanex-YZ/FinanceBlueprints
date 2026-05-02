function calculateGoal() {
    const amount = parseFloat(document.getElementById("goalAmount").value);
    const months = parseInt(document.getElementById("goalMonths").value);
    const result = document.getElementById("goalResult");
  
    if (isNaN(amount) || isNaN(months) || months <= 0) {
      result.textContent = "Por favor, insira valores válidos.";
      return;
    }
  
    const monthlySavings = (amount / months).toFixed(2);
    result.textContent = `Você precisa economizar R$${monthlySavings} por mês para alcançar sua meta em ${months} meses.`;
  }
  