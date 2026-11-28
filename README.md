# Trò Chơi Trắc Nghiệm Thời Gian Thực - Công Nghệ 10 (Bài 8)

Chủ đề: **Bài 8 – Bản vẽ kĩ thuật và các tiêu chuẩn trình bày bản vẽ kĩ thuật** (Công nghệ Thiết kế 10 – Kết nối tri thức).

Ứng dụng chạy trên **Node.js + Express + Socket.IO**, lưu trạng thái trực tiếp trên RAM, đo thời gian chính xác theo mili-giây (`performance.now()`), tự động tạo mã QR, có âm thanh đếm ngược 20 giây và xuất kết quả ra file Excel (`.xlsx`).

## 1. Cấu trúc thư mục
- `package.json`: Khai báo thư viện.
- `server.js`: Máy chủ Node.js, 20 câu hỏi Bài 8 và logic tính điểm/đồng hạng (`20 câu × 20 giây`, đúng `+5 điểm`, sai/bỏ qua `+0 điểm`, không loại thí sinh).
- `public/index.html`: Giao diện điện thoại cho người chơi.
- `public/admin.html`: Giao diện máy chiếu & bảng điều khiển MC (Mã PIN mặc định: `2026`).

---

## 2. Đưa dự án lên GitHub (Không cần cài Git)

1. Truy cập [github.com](https://github.com) và đăng nhập tài khoản.
2. Bấm dấu **+** (góc trên bên phải) -> chọn **New repository**.
3. Đặt tên repository (ví dụ: `quiz-cong-nghe-10`), chọn **Public** -> bấm **Create repository**.
4. Tại trang repository vừa tạo, bấm dòng chữ **uploading an existing file**.
5. Giải nén file ZIP tải về, sau đó kéo thả toàn bộ các file (`package.json`, `server.js`, `README.md`) và thư mục `public` vào khung upload của GitHub.
6. Bấm **Commit changes** để lưu lại.

---

## 3. Đưa lên mạng miễn phí để lấy Link Public

### Cách 1: Dùng Render.com (Khuyên dùng - Miễn phí)
1. Truy cập [render.com](https://render.com) -> Đăng nhập bằng tài khoản **GitHub**.
2. Bấm nút **New +** -> chọn **Web Service**.
3. Chọn repository `quiz-cong-nghe-10` vừa tải lên -> bấm **Connect**.
4. Điền thông số:
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Chọn gói **Free** ($0/month).
5. Bấm **Create Web Service** và chờ khoảng 1–2 phút. Khi thấy chữ **Live**, bạn sẽ nhận được đường link dạng: `https://quiz-cong-nghe-10.onrender.com`.

### Cách 2: Dùng Railway.app
1. Truy cập [railway.app](https://railway.app) -> Đăng nhập bằng **GitHub**.
2. Bấm **New Project** -> **Deploy from GitHub repo** -> chọn `quiz-cong-nghe-10`.
3. Sau khi deploy xong, vào tab **Settings** -> mục **Networking** -> bấm **Generate Domain** để lấy link public.

---

## 4. Cách tổ chức tại sự kiện

1. **Mở màn hình máy chiếu (MC):** Truy cập `https://<link-của-bạn>/admin.html` và nhập mã PIN `2026`.
2. **Người chơi tham gia:** Quét **mã QR** hiển thị trực tiếp trên màn hình máy chiếu bằng camera điện thoại (hoặc nhập link gốc).
3. **Điều khiển:** Bấm **Bắt đầu cuộc thi** -> sau mỗi 20 giây hệ thống tự chốt đáp án -> bấm **Bảng xếp hạng** hoặc **Câu hỏi tiếp theo**.
4. **Lưu kết quả:** Bấm nút **Tải kết quả Excel (.xlsx)** để tải bảng điểm chi tiết về máy tính.

> **Lưu ý:** Gói miễn phí của Render sẽ tự nghỉ sau 15 phút không có người truy cập. Trước giờ tổ chức 5 phút, bạn hãy mở trước link `/admin.html` để đánh thức server.
