const units = {
  length: {
    centimeter: 0.01,
    millimeter: 0.001,
    meter: 1,
    kilometer: 1000,
    inch: 0.0251,
    foot: 0.3048,
    yard: 0.9144,
    mile: 1609.344,
  },
  weight: {
    gram: 1,
    milligram: 0.001,
    kilogram: 1000,
    ounce: 28.3495,
    pound: 453.5923,
    ton: 1000000,
  },
  temperature: {
    celsius: 'c',
    fahrenheit: 'f',
    kelvin: 'k',
  },
  velocity: {
    'km/h': 0.277778,
    'm/s': 1,
    mph: 0.44704,
    knot: 0.514444,
  },
  area: {
    'square meter (m2)': 1,
    'square centimeter (cm2)': 0.0001,
    'square millimeter (mm2)': 0.000001,
    'square kilometer (km2)': 1000000,
    'square inch (in2)': 0.00064516,
    'square foot (ft2)': 0.09290304,
    'square yard (yd2)': 0.83612736,
    'square mile (mile2)': 2589988.110627,
    ha: 10000,
    acre: 4046.85642186,
  },
  volume: {
    liter: 1,
    milliliter: 0.001,
    'cubic meter (m3)': 1000,
    gallon: 3.785412,
    'ounce (fl oz)': 0.0295735,
  },
};

function convert(category, value, fromUnit, toUnit) {
  if (category === 'temperature') {
    return convertTemperature(value, fromUnit, toUnit);
  }
  const factorFrom = units[category][fromUnit];
  const factorTo = units[category][toUnit];
  return (value * factorFrom) / factorTo;
}

function convertTemperature(value, from, to) {
  let temp = parseFloat(value);
  if (from === 'celsius') {
    if (to === 'fahrenheit') return (temp * 9) / 5 + 32;
    if (to === 'kelvin') return temp + 273.15;
  } else if (from === 'fahrenheit') {
    if (to === 'celsius') return ((temp - 32) * 5) / 9;
    if (to === 'kelvin') return ((temp - 32) * 5) / 9 + 273.15;
  } else if (from === 'kelvin') {
    if (to === 'celsius') return temp - 273.15;
    if (to === 'fahrenheit') return ((temp - 273.15) * 9) / 5 + 32;
  }
  return temp;
}
