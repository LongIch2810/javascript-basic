/*
  Mục tiêu bài học:
  - Hiểu function dùng để tái sử dụng code.
  - Biết function declaration, arrow function.
  - Biết parameter, return value.
  - Biết viết function xử lý logic backend.
*/

console.log("=== 05. FUNCTIONS - HAM ===");

/*
  Function là một khối code có tên, có thể nhận đầu vào và trả về kết quả.
  Viết function giúp code gọn hơn và dễ kiểm thử hơn.
*/

// Ví dụ đơn giản: function declaration
function sayHello(name) {
  return "Xin chao " + name;
}

console.log(sayHello("Nam"));

// Ví dụ arrow function
const add = (a, b) => {
  return a + b;
};

console.log("Tong 2 + 3 =", add(2, 3));

// Arrow function ngắn gọn khi chỉ return một biểu thức
const multiply = (a, b) => a * b;

console.log("Tich 4 * 5 =", multiply(4, 5));

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Viết function validate dữ liệu tạo user.
*/

function validateCreateUser(data) {
  if (!data.name) {
    return "Ten la bat buoc";
  }

  if (!data.email) {
    return "Email la bat buoc";
  }

  return "Du lieu hop le";
}

const requestBody = {
  name: "Hoa",
  email: "hoa@example.com",
};

console.log("Backend validate:", validateCreateUser(requestBody));

/*
  Output mẫu:
  === 05. FUNCTIONS - HAM ===
  Xin chao Nam
  Tong 2 + 3 = 5
  Tich 4 * 5 = 20
  Backend validate: Du lieu hop le
*/

/*
  Bài tập tự luyện:
  1. Viết function subtract(a, b) trả về hiệu của hai số.
  2. Viết arrow function isAdult(age) trả về true nếu age >= 18.
  3. Viết function validateLogin(data) kiểm tra email và password có tồn tại không.
*/
