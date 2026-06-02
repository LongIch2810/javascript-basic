# JavaScript Basic To ExpressJS

Project này dành cho người mới học JavaScript từ số 0 và chuẩn bị học Node.js/ExpressJS.

Mỗi chủ đề là một file `.js` riêng, có thể chạy độc lập bằng Node.js. Code không dùng thư viện ngoài.

## Yêu Cầu

- Cài Node.js phiên bản hiện đại, khuyến nghị Node.js 18 trở lên.
- Không cần chạy `npm install`.

Kiểm tra Node.js:

```bash
node -v
```

## Cách Chạy

Chạy từng file theo thứ tự:

```bash
node 01-variables.js
node 02-data-types.js
node 03-if-else.js
```

Ví dụ chạy bài array methods:

```bash
node 08-array-methods-map-filter-find-reduce.js
```

Ví dụ chạy CommonJS module:

```bash
node 11-modules/commonjs/app.js
```

Ví dụ chạy ES Module:

```bash
node 11-modules/esmodule/app.js
```

## Lộ Trình Học

1. `01-variables.js`: Biến với `let`, `const`.
2. `02-data-types.js`: Kiểu dữ liệu cơ bản.
3. `03-if-else.js`: Điều kiện `if`, `else if`, `else`.
4. `04-loops.js`: Vòng lặp `for`, `while`, `for...of`.
5. `05-functions.js`: Function, parameter, return, arrow function.
6. `06-arrays.js`: Array, truy cập, thêm/xóa phần tử.
7. `07-objects.js`: Object, property, method, object lồng nhau.
8. `08-array-methods-map-filter-find-reduce.js`: `map`, `filter`, `find`, `reduce`.
9. `09-destructuring.js`: Destructuring object và array.
10. `10-spread-rest.js`: Spread và rest operator.
11. `11-modules/commonjs`: Module kiểu CommonJS với `require` và `module.exports`.
12. `11-modules/esmodule`: Module kiểu ES Module với `import` và `export`.
13. `12-promise.js`: Promise, `then`, `catch`, `finally`.
14. `13-async-await.js`: `async`, `await`.
15. `14-try-catch.js`: Xử lý lỗi với `try/catch`.

## Gợi Ý Cách Học

- Đọc comment tiếng Việt trong file trước.
- Chạy file bằng Node.js.
- So sánh kết quả thực tế với phần `Output mẫu` trong comment.
- Sửa giá trị trong ví dụ để quan sát kết quả thay đổi.
- Làm phần `Bài tập tự luyện` ở cuối mỗi file.

## Vì Sao Có Ví Dụ Backend/ExpressJS?

ExpressJS là framework backend chạy trên Node.js. Trước khi học ExpressJS, bạn cần quen với:

- Object giống `req.body`, `req.params`, `req.query`.
- Array dữ liệu như danh sách users, products, orders.
- Function để tách logic xử lý.
- Module để chia nhỏ code.
- Promise và async/await để xử lý database/API.
- try/catch để xử lý lỗi trong request handler.

Các file trong project này mô phỏng những tình huống đó nhưng chưa cần cài ExpressJS thật.

## CommonJS Và ES Module

Node.js hỗ trợ hai kiểu module phổ biến:

- CommonJS: dùng `require` và `module.exports`.
- ES Module: dùng `import` và `export`.

Thư mục `11-modules/esmodule` có file `package.json` riêng:

```json
{
  "type": "module"
}
```

File này giúp Node.js hiểu các file trong thư mục đó đang dùng ES Module.

## Sau Khi Học Xong

Khi đã hiểu các bài này, bạn có thể bắt đầu học ExpressJS với các chủ đề:

- Tạo server Express.
- Route `GET`, `POST`, `PUT`, `DELETE`.
- Middleware.
- Validate request body.
- Tách route/controller/service.
- Kết nối database.
- Xử lý lỗi tập trung.
