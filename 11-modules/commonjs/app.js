/*
  Mục tiêu bài học:
  - Biết import module bằng require.
  - Biết dùng function được export từ file khác.
  - Hiểu cách tách code tiện ích khi làm backend Node.js/ExpressJS.
*/

console.log("=== 11. MODULES - COMMONJS ===");

/*
  require dùng để lấy dữ liệu/function từ module khác.
  Đường dẫn ./math nghĩa là file math.js cùng thư mục hiện tại.
*/

const { add, subtract, calculateTax } = require("./math");

// Ví dụ đơn giản
console.log("Cong 2 + 3 =", add(2, 3));
console.log("Tru 10 - 4 =", subtract(10, 4));

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Tách logic tính thuế ra file riêng để route handler có thể dùng lại.
*/

const productPrice = 100;
const taxRate = 0.1;
const tax = calculateTax(productPrice, taxRate);

console.log("Backend: Gia san pham:", productPrice);
console.log("Backend: Thue phai tra:", tax);
console.log("Backend: Tong tien:", productPrice + tax);

/*
  Output mẫu:
  === 11. MODULES - COMMONJS ===
  Cong 2 + 3 = 5
  Tru 10 - 4 = 6
  Backend: Gia san pham: 100
  Backend: Thue phai tra: 10
  Backend: Tong tien: 110
*/

/*
  Bài tập tự luyện:
  1. Import thêm function multiply sau khi bạn tạo trong math.js.
  2. Tạo function formatCurrency trong math.js hoặc file helper.js.
  3. Tưởng tượng app.js là route handler và in response object ra console.
*/
