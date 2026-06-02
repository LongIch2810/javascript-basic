/*
  Mục tiêu bài học:
  - Biết dùng if, else if, else.
  - Biết dùng toán tử so sánh.
  - Biết áp dụng điều kiện để kiểm tra quyền truy cập backend.
*/

console.log("=== 03. IF ELSE - DIEU KIEN ===");

/*
  if else giúp chương trình ra quyết định.

  Một số toán tử so sánh:
  - === bằng cả giá trị và kiểu dữ liệu.
  - !== khác giá trị hoặc khác kiểu dữ liệu.
  - >, <, >=, <= so sánh số.
*/

// Ví dụ đơn giản
const score = 8;

if (score >= 8) {
  console.log("Ket qua: Gioi");
} else if (score >= 5) {
  console.log("Ket qua: Dat");
} else {
  console.log("Ket qua: Chua dat");
}

// Ví dụ kiểm tra boolean
const isLoggedIn = true;

if (isLoggedIn) {
  console.log("Nguoi dung da dang nhap");
} else {
  console.log("Vui long dang nhap");
}

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập kiểm tra quyền admin trước khi cho phép xóa user.
*/

const currentUser = {
  id: 1,
  name: "Admin User",
  role: "admin",
};

if (currentUser.role === "admin") {
  console.log("Backend: Cho phep xoa user");
} else {
  console.log("Backend: Tu choi, ban khong co quyen");
}

/*
  Output mẫu:
  === 03. IF ELSE - DIEU KIEN ===
  Ket qua: Gioi
  Nguoi dung da dang nhap
  Backend: Cho phep xoa user
*/

/*
  Bài tập tự luyện:
  1. Tạo biến age, nếu age >= 18 thì in "Du tuoi", ngược lại in "Chua du tuoi".
  2. Tạo biến role, nếu là "admin" thì in "Quan tri vien".
  3. Giả lập kiểm tra password, nếu độ dài password >= 8 thì hợp lệ.
*/
