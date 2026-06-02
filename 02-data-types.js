/*
  Mục tiêu bài học:
  - Hiểu các kiểu dữ liệu cơ bản trong JavaScript.
  - Biết dùng typeof để kiểm tra kiểu dữ liệu.
  - Biết dữ liệu backend thường được biểu diễn bằng object và array.
*/

console.log("=== 02. DATA TYPES - KIEU DU LIEU ===");

/*
  Một số kiểu dữ liệu thường gặp:
  - string: chuỗi văn bản.
  - number: số.
  - boolean: đúng/sai.
  - undefined: biến chưa có giá trị.
  - null: cố ý biểu diễn không có giá trị.
  - object: đối tượng.
  - array: danh sách, trong JavaScript array cũng là object.
*/

// Ví dụ đơn giản
const username = "linh";
const age = 20;
const isActive = true;
let email;
const avatar = null;
const user = { id: 1, name: "Linh" };
const roles = ["user", "admin"];

console.log("username:", username, "- type:", typeof username);
console.log("age:", age, "- type:", typeof age);
console.log("isActive:", isActive, "- type:", typeof isActive);
console.log("email:", email, "- type:", typeof email);
console.log("avatar:", avatar, "- type:", typeof avatar);
console.log("user:", user, "- type:", typeof user);
console.log("roles:", roles, "- is array:", Array.isArray(roles));

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Dữ liệu trả về API thường là object chứa nhiều kiểu dữ liệu.
*/

const responseData = {
  success: true,
  message: "Lay thong tin user thanh cong",
  data: {
    id: 101,
    name: "Mai",
    email: null,
    permissions: ["read", "write"],
  },
};

console.log("API response:", responseData);

/*
  Output mẫu:
  === 02. DATA TYPES - KIEU DU LIEU ===
  username: linh - type: string
  age: 20 - type: number
  isActive: true - type: boolean
  email: undefined - type: undefined
  avatar: null - type: object
  user: { id: 1, name: 'Linh' } - type: object
  roles: [ 'user', 'admin' ] - is array: true
  API response: { success: true, message: '...', data: { ... } }

  Lưu ý: typeof null trả về "object". Đây là đặc điểm cũ của JavaScript.
*/

/*
  Bài tập tự luyện:
  1. Tạo biến productName, price, inStock rồi in ra kiểu dữ liệu.
  2. Tạo object product gồm id, name, price.
  3. Tạo array categories gồm 3 danh mục sản phẩm.
*/
