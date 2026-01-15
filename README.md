# WebSieure - Nền tảng Mua Bán Source Code

Website chuyên nghiệp để đăng tải, trưng bày và kinh doanh source code.

## Công nghệ sử dụng

- **Frontend**: React (JSX)
- **Backend**: Firebase
  - Firestore (Database)
  - Authentication (Đăng nhập Admin)
  - Storage (Lưu trữ hình ảnh)

## Tính năng

### Người dùng
- Xem danh sách source code với hình ảnh preview
- Lọc theo giá và công nghệ
- Xem chi tiết source code với gallery hình ảnh
- Truy cập link demo
- Giao diện responsive, hiện đại

### Admin
- Đăng nhập bảo mật với Firebase Auth
- Thêm/sửa/xóa source code
- Upload nhiều hình ảnh
- Quản lý thông tin: tên, mô tả, giá, công nghệ, demo link

## Cài đặt

1. Clone repository:
```bash
git clone <repository-url>
cd websieure
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Cấu hình Firebase:
   - Tạo project trên Firebase Console
   - Bật Authentication (Email/Password)
   - Tạo Firestore Database
   - Bật Storage
   - Copy config vào `src/firebase/firebaseConfig.js`

4. Cấu hình Firestore Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /sourceCodes/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

5. Cấu hình Storage Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /sourceCodes/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

6. Tạo tài khoản Admin:
   - Vào Firebase Console > Authentication
   - Thêm user với email/password

7. Chạy ứng dụng:
```bash
npm start
```

## Cấu trúc thư mục

```
src/
├── components/
│   ├── CodeCard.jsx          # Card hiển thị source code
│   ├── Navbar.jsx            # Navigation bar
│   └── PrivateRoute.jsx      # Route bảo vệ cho admin
├── pages/
│   ├── Home.jsx              # Trang chủ
│   ├── CodeDetail.jsx        # Chi tiết source code
│   └── Admin/
│       ├── Login.jsx         # Đăng nhập admin
│       ├── Dashboard.jsx     # Quản lý source code
│       ├── AddCode.jsx       # Thêm source code
│       └── EditCode.jsx      # Sửa source code
├── firebase/
│   ├── firebaseConfig.js     # Cấu hình Firebase
│   └── services.js           # Firebase services
└── App.jsx                   # Main app component
```

## Routes

- `/` - Trang chủ
- `/code/:id` - Chi tiết source code
- `/admin/login` - Đăng nhập admin
- `/admin/dashboard` - Dashboard admin
- `/admin/add` - Thêm source code
- `/admin/edit/:id` - Sửa source code

## Mở rộng

- Thêm giỏ hàng và thanh toán
- Tích hợp payment gateway
- Hệ thống đánh giá và review
- Tìm kiếm nâng cao
- Phân loại theo danh mục
- Hệ thống thông báo

## License

MIT
