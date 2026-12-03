# Luyện Phỏng Vấn .NET

Ứng dụng luyện trả lời câu hỏi phỏng vấn .NET backend, chạy hoàn toàn trên trình duyệt (một file HTML tĩnh).
Tiến độ lưu bằng localStorage của trình duyệt đang dùng.

## Cấu trúc

```
interview-app-html/
├─ data/                 Dữ liệu câu hỏi
│  ├─ seed.json          Ngân hàng câu hỏi và câu trắc nghiệm (sửa nội dung ở đây)
│  ├─ en.js              Bản tiếng Anh của câu hỏi và ý chính
│  ├─ theory1.js         Lý thuyết và các câu hay trả lời sai (phần 1)
│  ├─ theory2.js         Lý thuyết và các câu hay trả lời sai (phần 2)
│  ├─ extra.json         Câu hỏi và trắc nghiệm bổ sung, đã ở dạng hoàn chỉnh (thêm câu mới ở đây)
│  └─ data.json          Sinh tự động bởi scripts/gen.js, không sửa tay
├─ src/
│  └─ template.html      Giao diện và logic của app
├─ scripts/
│  ├─ gen.js             Gộp dữ liệu trong data/ thành data/data.json
│  └─ build.js           Chèn data.json vào template, xuất docs/index.html
├─ docs/
│  └─ index.html         Bản build để deploy GitHub Pages, không sửa tay
└─ package.json
```

## Build

Cần Node.js. Không có dependency nào phải cài.

```bash
npm run build
```

Lệnh này chạy `gen.js` rồi `build.js`. Mở `docs/index.html` trong trình duyệt để xem thử.

## Deploy GitHub Pages

1. Push repo lên GitHub (repo public nếu dùng gói miễn phí).
2. Vào **Settings → Pages**, chọn **Deploy from a branch**, branch `main`, thư mục `/docs`.
3. Sau mỗi lần sửa: `npm run build`, commit cả `data/data.json` và `docs/index.html`, rồi push.
