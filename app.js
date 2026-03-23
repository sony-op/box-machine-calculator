document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('calculatorForm');
  const baseCostElement = document.getElementById('baseCost');
  const addonsCostElement = document.getElementById('addonsCost');
  const totalCostElement = document.getElementById('totalCost');

  const BASE_MACHINE_COSTS = {
    general: 10000,
    crashlock: 13000,
    fourcorner: 18500
  };

  // Formatting currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateTotal = () => {
    // Determine Base Cost dynamically
    const modelSelector = document.getElementById('baseModel');
    const baseCost = modelSelector ? BASE_MACHINE_COSTS[modelSelector.value] : 10000;

    let addonsCost = 0;

    // 1. Paper Feeding Section
    const feedingStrips = document.getElementById('feedingStrips').value;
    if (feedingStrips === '7') addonsCost += 700;

    const metalPlateAdjustment = document.getElementById('metalPlateAdjustment').value;
    if (metalPlateAdjustment === 'motorized') addonsCost += 500;

    const paperKnives = parseInt(document.getElementById('paperKnives').value) || 1;
    if (paperKnives > 1) {
      addonsCost += (paperKnives - 1) * 200; // $200 per extra knife beyond the included 1
    }

    const variableFeedSpeed = document.getElementById('variableFeedSpeed');
    if (variableFeedSpeed.checked) {
      addonsCost += parseInt(variableFeedSpeed.value); // +800
    }

    // 2. Bottom Sticking / Gluing Part
    const gluingSystem = document.getElementById('gluingSystem').value;
    if (gluingSystem === 'hotmelt') addonsCost += 2000;

    // 3. Folding Part
    const steplessVariableDevice = document.getElementById('steplessVariableDevice');
    if (steplessVariableDevice.checked) {
      addonsCost += parseInt(steplessVariableDevice.value); // +1200
    }

    // 4. Pressing Part
    const driveLength = document.getElementById('driveLength').value;
    if (driveLength === 'extended') addonsCost += 1000;

    const kickPlateDevice = document.getElementById('kickPlateDevice');
    if (kickPlateDevice.checked) {
      addonsCost += parseInt(kickPlateDevice.value); // +450
    }

    const paperAdjustmentSystem = document.getElementById('paperAdjustmentSystem');
    if (paperAdjustmentSystem.checked) {
      addonsCost += parseInt(paperAdjustmentSystem.value); // +600
    }

    // 5. Conveying & Electrical Dept
    const electricOrigin = document.getElementById('electricOrigin').value;
    if (electricOrigin === 'imported') addonsCost += 3000;

    const machineInterface = document.getElementById('machineInterface').value;
    if (machineInterface === 'touchscreen') addonsCost += 2500;
    if (machineInterface === 'custom') addonsCost += 5000;

    // Updates
    baseCostElement.textContent = formatCurrency(baseCost);
    addonsCostElement.textContent = formatCurrency(addonsCost);
    totalCostElement.textContent = formatCurrency(baseCost + addonsCost);

    // Optional: Add a subtle animation effect on cost change
    totalCostElement.style.transform = 'scale(1.1)';
    totalCostElement.style.color = '#fff6d9';
    setTimeout(() => {
      totalCostElement.style.transform = 'scale(1)';
      totalCostElement.style.color = 'var(--primary-color)';
    }, 200);
  };

  // Add event listeners to all form inputs
  const inputs = form.querySelectorAll('input, select');
  inputs.forEach(input => {
    input.addEventListener('change', calculateTotal);
    input.addEventListener('input', calculateTotal);
  });

  // Initial calculation
  calculateTotal();
});
