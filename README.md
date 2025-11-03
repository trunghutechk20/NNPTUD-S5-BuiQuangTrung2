# NNPTUD S5 - Final Submission

**Họ tên:** Bùi Quang Trung  
**MSSV:** 2011063300

## 🚀 Mô tả
Node.js + Express + MongoDB project với các yêu cầu:
- Tất cả code dùng async/await.
- ID tự tăng với collection `counters`.
- Xóa mềm (`isDelete = true`) cho Item và Category.
- CRUD đầy đủ cho 2 schema: `Item` và `Category`.

## 📁 Cấu trúc thư mục
```
controllers/
  itemController.js
  categoryController.js
models/
  counter.js
  item.js
  category.js
routes/
  itemRoutes.js
  categoryRoutes.js
server.js
```

## 🧠 API Endpoints

### Items
| Method | Endpoint | Mô tả |
|--------|-----------|-------|
| POST | `/api/items` | Tạo item mới |
| GET | `/api/items` | Lấy danh sách item |
| GET | `/api/items/:id` | Lấy chi tiết item |
| PUT | `/api/items/:id` | Cập nhật item |
| DELETE | `/api/items/:id` | Soft delete item |

### Categories
| Method | Endpoint | Mô tả |
|--------|-----------|-------|
| POST | `/api/categories` | Tạo category |
| GET | `/api/categories` | Lấy tất cả category |
| GET | `/api/categories/:id` | Lấy chi tiết category |
| PUT | `/api/categories/:id` | Cập nhật category |
| DELETE | `/api/categories/:id` | Soft delete category |

## ⚙️ Chạy project
```bash
npm install
cp .env.example .env   # chỉnh URI Mongo nếu cần
npm run dev
```
Server mặc định chạy tại http://localhost:3000

## 📤 Nộp bài
1. Commit code:
   ```bash
   git init
   git add .
   git commit -m "NNPTUD S5 - Bùi Quang Trung 2011063300 - Final CRUD + soft delete"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. Đảm bảo repo **Public** và gửi link GitHub lên trang nộp bài.
