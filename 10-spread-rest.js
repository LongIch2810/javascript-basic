/*
  Mục tiêu bài học:
  - Hiểu spread operator (...array hoặc ...object).
  - Hiểu rest parameter (...args).
  - Biết copy, merge dữ liệu trong backend.
*/

console.log("=== 10. SPREAD REST ===");

/*
  Dấu ... có hai cách dùng phổ biến:
  - Spread: trải phần tử/properties ra nơi khác.
  - Rest: gom nhiều giá trị vào một array.
*/

// Ví dụ spread với array
const numbers = [1, 2, 3];
const moreNumbers = [...numbers, 4, 5];

console.log("Array ban dau:", numbers);
console.log("Array sau spread:", moreNumbers);

// Ví dụ spread với object
const user = {
  id: 1,
  name: "Khoa",
};

const userWithRole = {
  ...user,
  role: "admin",
};

console.log("Object sau spread:", userWithRole);

// Ví dụ rest parameter
function sumAll(...values) {
  return values.reduce((sum, value) => sum + value, 0);
}

console.log("Tong nhieu so:", sumAll(1, 2, 3, 4));

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Merge dữ liệu mặc định với dữ liệu người dùng gửi lên.
*/

const defaultProduct = {
  active: true,
  stock: 0,
};

const requestBody = {
  name: "Monitor",
  price: 300,
};

const newProduct = {
  ...defaultProduct,
  ...requestBody,
};

console.log("Backend: Product moi:", newProduct);

/*
  Output mẫu:
  === 10. SPREAD REST ===
  Array ban dau: [ 1, 2, 3 ]
  Array sau spread: [ 1, 2, 3, 4, 5 ]
  Object sau spread: { id: 1, name: 'Khoa', role: 'admin' }
  Tong nhieu so: 10
  Backend: Product moi: { active: true, stock: 0, name: 'Monitor', price: 300 }
*/

/*
  Bài tập tự luyện:
  1. Copy array students bằng spread rồi thêm một học viên mới.
  2. Merge object user với object profile.
  3. Viết function multiplyAll(...numbers) tính tích nhiều số.
*/
