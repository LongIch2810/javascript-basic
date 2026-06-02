/*
  Mục tiêu bài học:
  - Biết dùng map, filter, find, reduce.
  - Hiểu khi nào dùng từng method.
  - Biết xử lý danh sách dữ liệu kiểu backend.
*/

console.log("=== 08. ARRAY METHODS - MAP FILTER FIND REDUCE ===");

/*
  Các method quan trọng:
  - map: biến đổi từng phần tử và trả về array mới.
  - filter: lọc phần tử thỏa điều kiện.
  - find: tìm phần tử đầu tiên thỏa điều kiện.
  - reduce: gom array thành một kết quả duy nhất.
*/

const numbers = [1, 2, 3, 4];

// Ví dụ đơn giản với map
const doubledNumbers = numbers.map((number) => number * 2);
console.log("map - Nhan doi:", doubledNumbers);

// Ví dụ đơn giản với filter
const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log("filter - So chan:", evenNumbers);

// Ví dụ đơn giản với find
const firstNumberGreaterThanTwo = numbers.find((number) => number > 2);
console.log("find - So dau tien > 2:", firstNumberGreaterThanTwo);

// Ví dụ đơn giản với reduce
const total = numbers.reduce((sum, number) => sum + number, 0);
console.log("reduce - Tong:", total);

/*
  Ví dụ thực tế liên quan backend/ExpressJS:
  Giả lập xử lý danh sách orders trước khi trả response API.
*/

const orders = [
  { id: 1, userId: 10, total: 100, status: "paid" },
  { id: 2, userId: 11, total: 50, status: "pending" },
  { id: 3, userId: 10, total: 200, status: "paid" },
];

const orderSummaries = orders.map((order) => ({
  id: order.id,
  total: order.total,
}));

const paidOrders = orders.filter((order) => order.status === "paid");
const orderOfUser11 = orders.find((order) => order.userId === 11);
const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);

console.log("Backend: Tom tat order:", orderSummaries);
console.log("Backend: Order da thanh toan:", paidOrders);
console.log("Backend: Order cua user 11:", orderOfUser11);
console.log("Backend: Doanh thu da thanh toan:", revenue);

/*
  Output mẫu:
  === 08. ARRAY METHODS - MAP FILTER FIND REDUCE ===
  map - Nhan doi: [ 2, 4, 6, 8 ]
  filter - So chan: [ 2, 4 ]
  find - So dau tien > 2: 3
  reduce - Tong: 10
  Backend: Tom tat order: [ { id: 1, total: 100 }, { id: 2, total: 50 }, { id: 3, total: 200 } ]
  Backend: Order da thanh toan: [ { id: 1, ... }, { id: 3, ... } ]
  Backend: Order cua user 11: { id: 2, userId: 11, total: 50, status: 'pending' }
  Backend: Doanh thu da thanh toan: 300
*/

/*
  Bài tập tự luyện:
  1. Dùng map để lấy danh sách tên users.
  2. Dùng filter để lấy products có price > 100.
  3. Dùng find để tìm user theo id.
  4. Dùng reduce để tính tổng total của orders.
*/
