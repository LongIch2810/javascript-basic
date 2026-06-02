/*
  Mục tiêu bài học:
  - Biết import function bằng cú pháp ES Module.
  - Biết sự khác nhau cơ bản giữa require và import.
  - Biết tách code tiện ích khi chuẩn bị học ExpressJS.
*/

console.log("=== 11. MODULES - ES MODULE ===");

/*
  Với ES Module, ta dùng import ... from "./file.js".
  Khác CommonJS, khi import ES Module trong Node.js thường cần ghi rõ đuôi .js.
*/

import { add, subtract, calculateDiscount } from "./math.js";

// Ví dụ đơn giản
console.log("Cong 5 + 7 =", add(5, 7));
console.log("Tru 20 - 8 =", subtract(20, 8));

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Tách logic tính giảm giá ra module riêng để nhiều route cùng dùng.
*/

const productPrice = 200;
const discountRate = 0.15;
const discount = calculateDiscount(productPrice, discountRate);

console.log("Backend: Gia san pham:", productPrice);
console.log("Backend: Giam gia:", discount);
console.log("Backend: Gia sau giam:", productPrice - discount);

/*
  Output mẫu:
  === 11. MODULES - ES MODULE ===
  Cong 5 + 7 = 12
  Tru 20 - 8 = 12
  Backend: Gia san pham: 200
  Backend: Giam gia: 30
  Backend: Gia sau giam: 170
*/

/*
  Bài tập tự luyện:
  1. Import divide sau khi bạn tạo trong math.js.
  2. Tạo module string.js export function slugify(text).
  3. Dùng slugify để tạo URL slug cho bài viết.
*/
