/*
  Mục tiêu bài học:
  - Hiểu cách export trong ES Module.
  - Biết dùng export trước function.
*/

/*
  ES Module là cú pháp import/export hiện đại.
  Để Node.js hiểu file này là ES Module, thư mục này có package.json với "type": "module".
*/

export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function calculateDiscount(price, discountRate) {
  return price * discountRate;
}

/*
  Bài tập tự luyện:
  1. Thêm export function divide(a, b).
  2. Import divide trong app.js.
  3. Kiểm tra trường hợp chia cho 0.
*/
