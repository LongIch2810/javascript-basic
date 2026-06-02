/*
  Mục tiêu bài học:
  - Hiểu Promise dùng để xử lý tác vụ bất đồng bộ.
  - Biết then, catch, finally.
  - Biết liên hệ Promise với thao tác database/API trong backend.
*/

console.log("=== 12. PROMISE ===");

/*
  Promise đại diện cho một kết quả sẽ có trong tương lai.

  Promise có 3 trạng thái chính:
  - pending: đang chờ.
  - fulfilled: thành công.
  - rejected: thất bại.
*/

// Ví dụ đơn giản
const simplePromise = new Promise((resolve) => {
  resolve("Promise thanh cong");
});

simplePromise.then((message) => {
  console.log("Vi du don gian:", message);
});

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập tìm user trong database. setTimeout dùng để mô phỏng độ trễ.
*/

function findUserById(id) {
  const users = [
    { id: 1, name: "An" },
    { id: 2, name: "Binh" },
  ];

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((item) => item.id === id);

      if (user) {
        resolve(user);
      } else {
        reject("Khong tim thay user");
      }
    }, 500);
  });
}

findUserById(1)
  .then((user) => {
    console.log("Backend: Tim thay user:", user);
  })
  .catch((error) => {
    console.log("Backend: Loi:", error);
  })
  .finally(() => {
    console.log("Backend: Ket thuc thao tac tim user");
  });

/*
  Output mẫu:
  === 12. PROMISE ===
  Vi du don gian: Promise thanh cong
  Backend: Tim thay user: { id: 1, name: 'An' }
  Backend: Ket thuc thao tac tim user
*/

/*
  Bài tập tự luyện:
  1. Gọi findUserById(99) để xem catch hoạt động.
  2. Viết function findProductById(id) trả về Promise.
  3. Dùng then/catch để xử lý kết quả tìm product.
*/
