document.addEventListener('DOMContentLoaded', () => {
  const categorySelect = document.getElementById('category');
  const fromUnitSelect = document.getElementById('fromUnit');
  const toUnitSelect = document.getElementById('toUnit');
  const inputValue = document.getElementById('inputValue');
  const outputValue = document.getElementById('outputValue');
  const convertBtn = document.getElementById('convertBtn');

  // Load selected value
  chrome.storage.local.get('selectedValue', (data) => {
    if (data.selectedValue) {
      inputValue.value = data.selectedValue.match(/[\d.]+/)[0];
    }
  });

  function populateUnits(category) {
    fromUnitSelect.innerHTML = '';
    toUnitSelect.innerHTML = '';
    Object.keys(units[category]).forEach((unit) => {
      let option1 = new Option(unit, unit);
      let option2 = new Option(unit, unit);
      fromUnitSelect.add(option1);
      toUnitSelect.add(option2);
    });
  }

  // Initial load
  populateUnits(categorySelect.value);

  // Change category → reload units
  categorySelect.addEventListener('change', () => {
    populateUnits(categorySelect.value);
  });

  inputValue.addEventListener('focus', function () {
    this.value = '';
  });

  convertBtn.addEventListener('click', () => {
    const category = categorySelect.value;
    const value = parseFloat(inputValue.value);
    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;
    const result = convert(category, value, fromUnit, toUnit);
    // outputValue.value = formattedResult.toFixed(4);
    const formattedResult = Number(result).toLocaleString();
    outputValue.value = formattedResult;
  });
});
