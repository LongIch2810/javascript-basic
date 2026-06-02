/*
  Mục tiêu bài học:
  - Hiểu async/await giúp viết Promise dễ đọc hơn.
  - Biết function async luôn trả về Promise.
  - Biết dùng await để chờ tác vụ bất đồng bộ hoàn thành.
*/

console.log("=== 13. ASYNC AWAIT ===");

/*
  async/await thường được dùng rất nhiều trong ExpressJS,
  đặc biệt khi gọi database hoặc gọi API bên ngoài.
*/

function delay(message, milliseconds) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message);
    }, milliseconds);
  });
}

// Ví dụ đơn giản
async function runSimpleExample() {
  const result = await delay("Da cho xong 300ms", 300);
  console.log("Vi du don gian:", result);
}

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập route handler lấy user từ database.
*/

function findUserById(id) {
  const users = [
    { id: 1, name: "Lan", role: "user" },
    { id: 2, name: "Quan", role: "admin" },
  ];

  return new Promise((resolve) => {
    setTimeout(() => {
      const user = users.find((item) => item.id === id);
      resolve(user || null);
    }, 500);
  });
}

async function handleGetUserRequest(userId) {
  const user = await findUserById(userId);

  if (!user) {
    console.log("Backend response:", { status: 404, message: "User not found" });
    return;
  }

  console.log("Backend response:", { status: 200, data: user });
}

async function main() {
  await runSimpleExample();
  await handleGetUserRequest(2);
}

main();

/*
  Output mẫu:
  === 13. ASYNC AWAIT ===
  Vi du don gian: Da cho xong 300ms
  Backend response: { status: 200, data: { id: 2, name: 'Quan', role: 'admin' } }
*/

/*
  Bài tập tự luyện:
  1. Gọi handleGetUserRequest(99) để xem response 404.
  2. Viết async function handleGetProductRequest(productId).
  3. Tạo function delay khác trả về Promise sau 1 giây rồi await nó.
*/
