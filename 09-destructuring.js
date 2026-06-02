/*
  Mục tiêu bài học:
  - Hiểu destructuring là cách lấy dữ liệu ngắn gọn từ object/array.
  - Biết đổi tên biến khi destructuring.
  - Biết áp dụng với req.params, req.body trong backend.
*/

console.log("=== 09. DESTRUCTURING ===");

/*
  Destructuring giúp lấy property trong object hoặc phần tử trong array
  mà không cần viết lặp lại nhiều lần.
*/

// Ví dụ đơn giản với object
const user = {
  id: 1,
  name: "Trang",
  email: "trang@example.com",
};

const { name, email } = user;
console.log("Ten user:", name);
console.log("Email user:", email);

// Đổi tên biến khi destructuring
const { id: userId } = user;
console.log("User ID:", userId);

// Ví dụ đơn giản với array
const colors = ["red", "green", "blue"];
const [firstColor, secondColor] = colors;

console.log("Mau dau tien:", firstColor);
console.log("Mau thu hai:", secondColor);

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Trong ExpressJS, ta thường lấy dữ liệu từ req.params và req.body.
*/

const req = {
  params: {
    id: "55",
  },
  body: {
    title: "Hoc JavaScript",
    published: true,
  },
};

const { id } = req.params;
const { title, published } = req.body;

console.log("Backend: ID bai viet:", id);
console.log("Backend: Title bai viet:", title);
console.log("Backend: Trang thai published:", published);

/*
  Output mẫu:
  === 09. DESTRUCTURING ===
  Ten user: Trang
  Email user: trang@example.com
  User ID: 1
  Mau dau tien: red
  Mau thu hai: green
  Backend: ID bai viet: 55
  Backend: Title bai viet: Hoc JavaScript
  Backend: Trang thai published: true
*/

/*
  Bài tập tự luyện:
  1. Tạo object product và destructuring name, price.
  2. Tạo array scores và lấy phần tử đầu tiên, thứ hai.
  3. Giả lập req.query có page, limit rồi destructuring hai giá trị này.
*/
