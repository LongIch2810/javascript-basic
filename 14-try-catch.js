/*
  Mục tiêu bài học:
  - Hiểu try/catch dùng để bắt lỗi.
  - Biết throw Error để tự tạo lỗi.
  - Biết áp dụng xử lý lỗi trong backend/ExpressJS.
*/

console.log("=== 14. TRY CATCH - XU LY LOI ===");

/*
  Khi code có thể bị lỗi, ta đặt vào try.
  Nếu lỗi xảy ra, chương trình nhảy vào catch thay vì bị dừng đột ngột.
*/

// Ví dụ đơn giản
try {
  const result = JSON.parse('{"name":"Nam"}');
  console.log("Parse JSON thanh cong:", result);
} catch (error) {
  console.log("Parse JSON that bai:", error.message);
}

// Ví dụ throw Error
function divide(a, b) {
  if (b === 0) {
    throw new Error("Khong the chia cho 0");
  }

  return a / b;
}

try {
  console.log("10 / 2 =", divide(10, 2));
  console.log("10 / 0 =", divide(10, 0));
} catch (error) {
  console.log("Loi khi chia:", error.message);
}

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập validate request body khi tạo user.
*/

function createUser(data) {
  if (!data.email) {
    throw new Error("Email la bat buoc");
  }

  if (!data.password || data.password.length < 8) {
    throw new Error("Password phai co it nhat 8 ky tu");
  }

  return {
    id: 1,
    email: data.email,
  };
}

function handleCreateUserRequest(reqBody) {
  try {
    const user = createUser(reqBody);
    console.log("Backend response:", { status: 201, data: user });
  } catch (error) {
    console.log("Backend response:", { status: 400, message: error.message });
  }
}

handleCreateUserRequest({ email: "test@example.com", password: "12345678" });
handleCreateUserRequest({ email: "bad@example.com", password: "123" });

/*
  Output mẫu:
  === 14. TRY CATCH - XU LY LOI ===
  Parse JSON thanh cong: { name: 'Nam' }
  10 / 2 = 5
  Loi khi chia: Khong the chia cho 0
  Backend response: { status: 201, data: { id: 1, email: 'test@example.com' } }
  Backend response: { status: 400, message: 'Password phai co it nhat 8 ky tu' }
*/

/*
  Bài tập tự luyện:
  1. Thử JSON.parse với chuỗi JSON sai để catch lỗi.
  2. Viết function validateProduct(data), yêu cầu name và price > 0.
  3. Viết handleCreateProductRequest dùng try/catch để trả status 201 hoặc 400.
*/
