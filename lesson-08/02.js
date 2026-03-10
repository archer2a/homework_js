/*
 * Напишите функцию isNumeric, которая принимает строку и проверяет, представляет ли эта строка корректное числовое значение.
 * Если строка является числом, функция должна возвращать true, в противном случае - false.
 */

function isNumeric(str) {
  // Проверяем, что это строка
  if (typeof str !== 'string') return false;
  
  // Убираем пробелы
  str = str.trim();
  
  // Пустая строка - не число
  if (str.length === 0) return false;
  
  // Пытаемся преобразовать в число
  const num = Number(str);
  
  // Проверяем, что получилось конечное число (не NaN и не Infinity)
  return !isNaN(num) && isFinite(num);
}

console.log(isNumeric("123")) // Ожидаемый результат: true
console.log(isNumeric("12.3")) // Ожидаемый результат: true
console.log(isNumeric("123abc")) // Ожидаемый результат: false
console.log(isNumeric("abc")) // Ожидаемый результат: false
console.log(isNumeric(" ")) // Ожидаемый результат: false
