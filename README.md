# Hệ Thống Quản Lý Nhà Cung Cấp & Sản Phẩm

Ứng dụng CRUD đầy đủ cho việc quản lý nhà cung cấp và sản phẩm sử dụng Node.js, Express, MongoDB và Mongoose theo kiến trúc MVC.

## Tính năng

- **Quản lý nhà cung cấp**: Thêm, xem, sửa, xóa nhà cung cấp
- **Quản lý sản phẩm**: Quản lý sản phẩm có liên kết với nhà cung cấp
- **Giao diện responsive**: Giao diện sử dụng Bootstrap
- **Thông báo Flash**: Hiển thị thông báo cho tất cả thao tác

## Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Frontend**: EJS templating, Bootstrap 5, Font Awesome
- **Architecture**: MVC (Model-View-Controller)

## Cấu trúc thư mục dự án

```
node-mvc-crud-product-supplier/
├── package.json
├── .env
├── app.js
├── seed.js
├── models/
│   ├── Supplier.js
│   └── Product.js
├── controllers/
│   ├── supplierController.js
│   └── productController.js
├── routes/
│   ├── supplierRoutes.js
│   └── productRoutes.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── index.ejs
│   ├── 404.ejs
│   ├── 500.ejs
│   ├── suppliers/
│   │   ├── index.ejs
│   │   ├── new.ejs
│   │   └── edit.ejs
│   └── products/
│       ├── index.ejs
│       ├── new.ejs
│       └── edit.ejs
└── public/
    └── css/
        └── style.css
```

## Thiết kế CSDL

### Nhà cung cấp (Suppliers)
- `name`: String (required, max 100 chars)
- `address`: String (required, max 200 chars)
- `phone`: String (required, validated format)
- `createdAt`: Date (auto-generated)
- `updatedAt`: Date (auto-generated)

### Sản phẩm (Products)
- `name`: String (required, max 100 chars)
- `price`: Number (required, min 0)
- `quantity`: Number (required, min 0)
- `supplierId`: ObjectId (required, references Supplier)
- `createdAt`: Date (auto-generated)
- `updatedAt`: Date (auto-generated)


### Các bước thực hiện

1. **Đi đến thư mục dự án:**
   ```bash
   cd Lab05_part1
   ```

2. **Cài đặt các gói phụ thuộc:**
   ```bash
   npm install
   ```

3. **Cấu hình biến môi trường trong .env:**
   Update the `.env` file with your MongoDB connection string:
   ```env
   MONGO_URI=mongodb://localhost:27017/product_supplier_db
   PORT=3000
   SESSION_SECRET=your-secret-key-here
   ```

4. **Start MongoDB:**
   - For local MongoDB: `mongod`
   - For MongoDB Atlas: Ensure your cluster is running


5. **Chạy ứng dụng**
   ```bash
   npm start
   ```


6. **Truy cập ứng dụng:**
   Open your browser and navigate to: `http://localhost:3000`

## API Endpoints

### Nhà cung cấp
- `GET /suppliers` - Danh sách nhà cung cấp
- `GET /suppliers/new` - Form thêm nhà cung cấp
- `POST /suppliers` - Thêm nhà cung cấp mới
- `GET /suppliers/:id` - Xem chi tiết nhà cung cấp theo id
- `GET /suppliers/:id/edit` - Form chỉnh sửa nhà cung cấp theo id
- `PUT /suppliers/:id` - Cập nhật nhà cung cấp theo id
- `DELETE /suppliers/:id` - Xóa nhà cung cấp theo id

### Sản phẩm
- `GET /products` - Danh sách sản phẩm
- `GET /products/new` - Form thêm sản phẩm
- `POST /products` - Thêm sản phẩm mới
- `GET /products/:id` - Xem chi tiết sản phẩm theo id
- `GET /products/:id/edit` - Form chỉnh sửa sản phẩm theo id
- `PUT /products/:id` - Cập nhật sản phẩm theo id
- `DELETE /products/:id` - Xóa sản phẩm theo id

