/*
  Mục tiêu bài học:
  - Hiểu biến là gì.
  - Biết cách dùng let và const.
  - Biết đặt tên biến rõ nghĩa khi viết code backend.
*/

/*
  Biến dùng để lưu dữ liệu trong chương trình.

  Trong JavaScript hiện đại, nên dùng:
  - const: khi giá trị không cần gán lại.
  - let: khi giá trị có thể thay đổi.

  Hạn chế dùng var vì var có phạm vi hoạt động khó hiểu với người mới.
*/

console.log("=== 01. VARIABLES - BIEN ===");

// Ví dụ đơn giản
const appName = "JavaScript Basic";
let currentLesson = 1;

console.log("Ten ung dung:", appName);
console.log("Bai hoc hien tai:", currentLesson);

currentLesson = 2;
console.log("Bai hoc sau khi cap nhat:", currentLesson);

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Khi làm backend, ta thường lưu thông tin như port, tên môi trường,
  hoặc dữ liệu nhận từ request.
*/

const PORT = 3000;
let requestCount = 0;

requestCount = requestCount + 1;
requestCount = requestCount + 1;

console.log("Server dang chay o port:", PORT);
console.log("So request da xu ly:", requestCount);

/*
  Output mẫu:
  === 01. VARIABLES - BIEN ===
  Ten ung dung: JavaScript Basic
  Bai hoc hien tai: 1
  Bai hoc sau khi cap nhat: 2
  Server dang chay o port: 3000
  So request da xu ly: 2
*/

/*
  Bài tập tự luyện:
  1. Tạo biến const tenHocVien và in ra màn hình.
  2. Tạo biến let diemSo, gán điểm ban đầu là 5, sau đó cập nhật thành 8.
  3. Tạo biến const API_URL chứa địa chỉ giả lập: "http://localhost:3000/api".
*/
