/*
  Mục tiêu bài học:
  - Biết dùng vòng lặp for, while, for...of.
  - Biết duyệt danh sách dữ liệu.
  - Biết áp dụng loop để xử lý danh sách trong backend.
*/

console.log("=== 04. LOOPS - VONG LAP ===");

/*
  Vòng lặp giúp chạy một đoạn code nhiều lần.
  Khi làm backend, ta thường lặp qua danh sách user, product, order...
*/

// Ví dụ đơn giản với for
for (let i = 1; i <= 3; i++) {
  console.log("Lan lap for:", i);
}

// Ví dụ với while
let count = 1;

while (count <= 3) {
  console.log("Lan lap while:", count);
  count++;
}

// Ví dụ với for...of để duyệt array
const fruits = ["apple", "banana", "orange"];

for (const fruit of fruits) {
  console.log("Trai cay:", fruit);
}

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập lọc danh sách user đang hoạt động.
*/

const users = [
  { id: 1, name: "An", active: true },
  { id: 2, name: "Binh", active: false },
  { id: 3, name: "Chi", active: true },
];

const activeUsers = [];

for (const user of users) {
  if (user.active) {
    activeUsers.push(user.name);
  }
}

console.log("Backend: User dang hoat dong:", activeUsers);

/*
  Output mẫu:
  === 04. LOOPS - VONG LAP ===
  Lan lap for: 1
  Lan lap for: 2
  Lan lap for: 3
  Lan lap while: 1
  Lan lap while: 2
  Lan lap while: 3
  Trai cay: apple
  Trai cay: banana
  Trai cay: orange
  Backend: User dang hoat dong: [ 'An', 'Chi' ]
*/

/*
  Bài tập tự luyện:
  1. Dùng for in ra các số từ 1 đến 10.
  2. Dùng for...of duyệt array products và in tên sản phẩm.
  3. Tạo array orders, tính tổng tiền bằng vòng lặp.
*/
