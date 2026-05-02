function calculateCompoundInterest() {
    const principal = parseFloat(document.getElementById("initialAmount").value);
    const rate = parseFloat(document.getElementById("interestRate").value) / 100;
    const years = parseInt(document.getElementById("years").value);
    const result = document.getElementById("interestResult");
  
    if (isNaN(principal) || isNaN(rate) || isNaN(years) || years <= 0) {
      result.textContent = "Por favor, insira valores válidos.";
      return;
    }
  
    const finalAmount = (principal * Math.pow(1 + rate, years)).toFixed(2);
    result.textContent = `O valor final após ${years} anos será de R$${finalAmount}.`;
  }
  