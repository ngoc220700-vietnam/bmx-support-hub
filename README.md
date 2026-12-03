# bMX Clinical & Field Support Hub

Website chuyên dụng hỗ trợ công việc kỹ thuật (Field Service) và chuyên viên ứng dụng lâm sàng (Clinical Application Specialist) cho **7 hệ thống bioMérieux**:
1. **VITEK® 2 Compact**
2. **BACT/ALERT® 3D**
3. **BACT/ALERT® VIRTUO®**
4. **BIOFIRE® FILMARRAY®**
5. **VIDAS®**
6. **VITEK® MS**
7. **MAESTRIA™**

Đi kèm phân hệ tra cứu nhanh **CLSI M100 & EUCAST**, thư viện **User Manual / Service Manual PDF** có tìm kiếm toàn văn từng trang, **Nhật ký Service Log** và **Trợ lý AI RAG**.

---

## 1. Cách chạy ngay trên máy tính Windows (không cần cài Node.js)
- Nháy đúp vào file `start-local.bat` trong thư mục dự án.
- Trình duyệt sẽ tự động mở tại địa chỉ `http://localhost:8088`.
- Toàn bộ thư viện lõi (`PDF.js`, `SheetJS`, `Supabase SDK`) đã được đóng gói sẵn trong `assets/vendor/`, nên website hoạt động ổn định cả khi **không có mạng Internet** trong phòng xét nghiệm.

## 2. Cách triển khai Online (Cloud) để dùng trên Điện thoại & iPad
Website được thiết kế dạng **Zero-Build Static PWA** (không cần bước biên dịch phức tạp), bạn có thể đưa lên mạng trong 1 phút bằng 1 trong các cách miễn phí sau:
- **Netlify Drop**: Truy cập `https://app.netlify.com/drop` → kéo thả cả thư mục `biomerieux-hub` vào → nhận ngay đường link `https://...netlify.app`!
- **Cloudflare Pages** hoặc **Vercel** hoặc **GitHub Pages**: Đẩy thư mục dự án lên GitHub và kết nối xuất bản trực tiếp từ nhánh `main` (thư mục gốc `/`).
- **Cài như App trên iPad / iPhone / Android**: Mở link web bằng Safari (iOS/iPadOS) → chọn *Chia sẻ (Share)* → *Thêm vào MH chính (Add to Home Screen)*.

## 3. Đồng bộ dữ liệu & File PDF giữa Laptop / iPad / Điện thoại (Supabase)
1. Tạo tài khoản miễn phí tại [supabase.com](https://supabase.com) và tạo 1 Project mới.
2. Mở mục **SQL Editor** trong Supabase → copy toàn bộ nội dung file `supabase/schema.sql` → bấm **Run**.
3. Vào **Authentication → Users → Add user** để tạo tài khoản email & mật khẩu riêng (giúp bảo mật tài liệu Service Manual nội bộ của bạn).
4. Vào **Project Settings → API** lấy `Project URL` và `anon public key`.
5. Mở website → vào mục **Cài đặt & Cloud** → dán 2 thông tin trên → đăng nhập → bấm **Đồng bộ ngay**.

## 4. Kích hoạt Trợ lý AI hỏi-đáp theo tài liệu Manual PDF đã nạp
- Mặc định mục **Trợ lý AI RAG** đã có sẵn **Chế độ Tra cứu thông minh cục bộ** (tự tìm trang PDF, ca lỗi & Breakpoint liên quan mà không cần API Key).
- Để AI tổng hợp câu trả lời chi tiết bằng tiếng Việt có trích dẫn số trang Manual: vào **Cài đặt & Cloud** → nhập **Google Gemini API Key** (lấy miễn phí tại Google AI Studio) hoặc **OpenAI API Key**.
