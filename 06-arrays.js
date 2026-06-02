/*
  Mục tiêu bài học:
  - Hiểu array là danh sách dữ liệu.
  - Biết truy cập, thêm, xóa phần tử trong array.
  - Biết dùng array để lưu danh sách user/product/order.
*/

console.log("=== 06. ARRAYS - MANG ===");

/*
  Array dùng để lưu nhiều giá trị trong một biến.
  Phần tử trong array được đánh số từ index 0.
*/

// Ví dụ đơn giản
const colors = ["red", "green", "blue"];

console.log("Danh sach mau:", colors);
console.log("Mau dau tien:", colors[0]);
console.log("So luong mau:", colors.length);

// Thêm phần tử vào cuối array
colors.push("yellow");
console.log("Sau khi push:", colors);

// Xóa phần tử cuối array
const removedColor = colors.pop();
console.log("Mau vua xoa:", removedColor);
console.log("Sau khi pop:", colors);

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập danh sách product lấy từ database.
*/

const products = [
  { id: 1, name: "Laptop", price: 1500 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 50 },
];

console.log("Backend: So san pham tra ve API:", products.length);
console.log("Backend: San pham dau tien:", products[0]);

/*
  Output mẫu:
  === 06. ARRAYS - MANG ===
  Danh sach mau: [ 'red', 'green', 'blue' ]
  Mau dau tien: red
  So luong mau: 3
  Sau khi push: [ 'red', 'green', 'blue', 'yellow' ]
  Mau vua xoa: yellow
  Sau khi pop: [ 'red', 'green', 'blue' ]
  Backend: So san pham tra ve API: 3
  Backend: San pham dau tien: { id: 1, name: 'Laptop', price: 1500 }
*/

/*
  Bài tập tự luyện:
  1. Tạo array students gồm 3 tên học viên.
  2. Thêm một học viên mới bằng push.
  3. Tạo array orders, mỗi order có id và total, sau đó in số lượng order.
*/
