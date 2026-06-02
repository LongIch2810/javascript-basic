/*
  Mục tiêu bài học:
  - Hiểu cách export function trong CommonJS.
  - Biết module.exports dùng để chia sẻ code cho file khác.
*/

/*
  CommonJS là kiểu module truyền thống trong Node.js.
  Ta dùng module.exports để xuất dữ liệu/function.
  File app.js sẽ dùng require để import các function này.
*/

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function calculateTax(price, taxRate) {
  return price * taxRate;
}

module.exports = {
  add,
  subtract,
  calculateTax,
};

/*
  Bài tập tự luyện:
  1. Thêm function multiply(a, b).
  2. Export function multiply.
  3. Import và dùng multiply trong app.js.
*/
