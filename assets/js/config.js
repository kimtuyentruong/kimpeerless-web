/* CẤU HÌNH SHOP kimpeerLess — chỉ cần sửa file này, không đụng code khác. */
window.KP = {
  zalo: '0901432113',                       // số Zalo nhận tin (nút nổi + gửi đơn qua Zalo)
  instagram: 'https://www.instagram.com/kimpeerless/',
  // Nơi nhận đơn: trên máy chủ có admin là 'api/don-hang.php' (tự nối đường dẫn gốc). Để trống: đơn chỉ gửi được qua Zalo.
  orderUrl: '',
  coc: 0.5,                                 // tỉ lệ cọc bắt buộc (50%)
  // Khách quen: mua từ lần thứ 3 trở đi + đơn hơn 3.000.000đ (ship COD) thì không cần cọc. Shop kiểm tra theo SĐT.
  mienCocTren: 3000000,                     // 0 = tắt
  mienCocLan: 3,
  // Giá web = giá IG + 100.000đ (dưới 300.000đ cộng 50.000đ): tính trong build.py (hàm gia_web).
  giaoHang: '10–14 ngày',
  // Tài khoản nhận cọc: hiện mã QR có sẵn số tiền sau khi đặt. Để bank: null nếu chưa muốn hiện.
  bank: { bin: '970407', acc: '19032272332029', name: 'TRUONG BIEN KIM TUYEN', bank: 'Techcombank' },
  // Ưu đãi trên IG (CHỜ TUYỀN XÁC NHẬN có giữ trên web không): để 0 là tắt.
  freeshipTu: 0,                            // ví dụ 2 = freeship khi đặt từ 2 sản phẩm; 0 = tắt
  giamTraDu: 0                              // ví dụ 0.2 = giảm 20% khi chuyển khoản đủ 100%; 0 = tắt
};
