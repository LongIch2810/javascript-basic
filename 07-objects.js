/*
  Mục tiêu bài học:
  - Hiểu object dùng để mô tả một thực thể.
  - Biết truy cập property bằng dấu chấm và dấu ngoặc vuông.
  - Biết object lồng nhau và method trong object.
*/

console.log("=== 07. OBJECTS - DOI TUONG ===");

/*
  Object lưu dữ liệu theo cặp key-value.
  Trong backend, object rất quan trọng vì request, response, user, product đều thường là object.
*/

// Ví dụ đơn giản
const user = {
  id: 1,
  name: "Lan",
  email: "lan@example.com",
  active: true,
  sayHi: function () {
    return "Xin chao, toi la " + this.name;
  },
};

console.log("User name:", user.name);
console.log("User email:", user["email"]);
console.log("User method:", user.sayHi());

// Object lồng nhau
const order = {
  id: 1001,
  customer: {
    name: "Minh",
    phone: "0900000000",
  },
  total: 250,
};

console.log("Ten khach hang:", order.customer.name);

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập object req trong ExpressJS.
*/

const req = {
  params: {
    id: "123",
  },
  body: {
    name: "New Product",
    price: 99,
  },
};

console.log("Backend: ID tu URL params:", req.params.id);
console.log("Backend: Ten san pham tu body:", req.body.name);

/*
  Output mẫu:
  === 07. OBJECTS - DOI TUONG ===
  User name: Lan
  User email: lan@example.com
  User method: Xin chao, toi la Lan
  Ten khach hang: Minh
  Backend: ID tu URL params: 123
  Backend: Ten san pham tu body: New Product
*/

/*
  Bài tập tự luyện:
  1. Tạo object book gồm title, author, year.
  2. Tạo object product có method getInfo trả về tên và giá.
  3. Tạo object req giả lập có params, query, body rồi in từng phần.
*/
