/* Cấu hình lưu dữ liệu. Mặc định: để trống -> lưu trong trình duyệt (hoặc dùng `node server.js`).
   Muốn dùng dịch vụ mock API (mockapi.io, ...): điền địa chỉ gốc API của project, ví dụ
       mockApiUrl: 'https://65f0abc123.mockapi.io/api/v1'
   rồi tạo trên dịch vụ đó 1 resource tên `suviet` (trùng `resource` bên dưới) có 1 trường `data` kiểu String/Text.
   Để resource trống: lần mở đầu web tự tạo bản ghi id = 1 chứa toàn bộ dữ liệu. */
window.SV_CONFIG = {
  mockApiUrl: '',
  resource: 'suviet',
  recordId: '1'
};
