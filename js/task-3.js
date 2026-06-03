function getElementWidth(content, padding, border) {
  // Витягуємо числа з рядків
  const contentValue = parseFloat(content);
  const paddingValue = parseFloat(padding);
  const borderValue = parseFloat(border);

  // Розраховуємо загальну ширину
  // Оскільки padding і border є з обох сторін, множимо їх на 2
  const totalWidth = contentValue + paddingValue * 2 + borderValue * 2;

  return totalWidth;
}

// Код для перевірки
console.log(getElementWidth('50px', '8px', '4px')); // 74
console.log(getElementWidth('60px', '12px', '8.5px')); // 101
console.log(getElementWidth('200px', '0px', '0px')); // 200
