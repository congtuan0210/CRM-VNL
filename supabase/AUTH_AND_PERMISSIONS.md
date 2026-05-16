# Kiến trúc Xác thực (Auth) & Phân quyền (Permissions)

Tài liệu này mô tả chi tiết luồng xác thực người dùng, giải pháp liên kết tài khoản (Identity Linking) và cơ chế phân quyền (Row Level Security - RLS) cho hệ thống CRM Yến Sào Vĩnh Hưng sử dụng Supabase.

## 1. Flow Xác thực (Authentication Flow)

Hệ thống hỗ trợ 2 phương thức đăng nhập đồng thời: Email/Password và Google OAuth. 
Mỗi người dùng sẽ chỉ có duy nhất **một ID** trong bảng `auth.users` và **một hồ sơ** trong bảng `public.profiles`.

### 1.1 Đăng ký bằng Email + Mật khẩu
1. Người dùng nhập Email, Mật khẩu, và Họ Tên (tùy chọn) trên form đăng ký.
2. Client gọi API `supabase.auth.signUp()`.
3. Supabase tạo record trong bảng `auth.users` ở trạng thái "chờ xác nhận" (nếu bật Confirm Email).
4. **Trigger `on_auth_user_created`** tự động chạy ở phía database, tạo một dòng tương ứng trong bảng `public.profiles` với cùng ID, gán role mặc định là `sales` (hoặc `admin` nếu là user đầu tiên).
5. (Tuỳ chọn) Hệ thống gửi email chứa link xác nhận đến người dùng.

### 1.2 Xác nhận Email (Email Confirmation)
1. Người dùng click vào link trong email.
2. Link trỏ về ứng dụng, ứng dụng tự động gọi Supabase để xác minh token.
3. Tài khoản trong `auth.users` chuyển sang trạng thái "đã xác nhận" (email_confirmed_at có giá trị). Người dùng chính thức được đăng nhập.

### 1.3 Đăng nhập bằng Email + Mật khẩu
1. Người dùng nhập Email và Mật khẩu.
2. Client gọi API `supabase.auth.signInWithPassword()`.
3. Supabase cấp trả về Session Token (JWT). JWT này sẽ được dùng để gọi API database.

### 1.4 Đăng nhập bằng Google OAuth
1. Người dùng click nút "Đăng nhập bằng Google".
2. Client gọi API `supabase.auth.signInWithOAuth({ provider: 'google' })`.
3. Trình duyệt chuyển hướng qua Google để người dùng xác nhận.
4. Google trả về token cho Supabase. 
5. Nếu là lần đăng nhập đầu tiên bằng Google, Supabase sẽ tạo user mới trong `auth.users` (hoặc link với user cũ - xem phần Identity Linking bên dưới).
6. Trigger database `on_auth_user_created` (nếu tạo mới) lại tự động chạy để tạo record trong `public.profiles`.
7. Supabase trả về ứng dụng với Session Token.

### 1.5 Quên mật khẩu / Đặt lại mật khẩu
1. Người dùng nhập email vào form quên mật khẩu.
2. Client gọi API `supabase.auth.resetPasswordForEmail()`.
3. Supabase gửi email chứa link đặt lại mật khẩu.
4. Người dùng click link, mở form đặt lại mật khẩu mới.
5. Client gọi `supabase.auth.updateUser({ password: 'new_password' })`.

---

## 2. Xử lý Identity Linking (Liên kết tài khoản cùng Email)

**Yêu cầu:** Nếu cùng một email được dùng cho cả 2 cách (Email/Password và Google), hệ thống phải ưu tiên gom về cùng một user, không tạo trùng hồ sơ.

### Đề xuất cách xử lý (Supabase Native Identity Linking):
Kể từ tháng 2/2024, Supabase hỗ trợ tính năng **Automatic Identity Linking**. Đây là phương pháp được khuyến nghị và ổn định nhất.

#### Kịch bản 1: Có tài khoản Email/Password trước, sau đó đăng nhập bằng Google
1. User đã có tài khoản `nguyenvana@gmail.com` bằng email/password.
2. User nhấn "Đăng nhập với Google" và chọn đúng email `nguyenvana@gmail.com`.
3. **Nếu Automatic Linking bật:** Supabase sẽ kiểm tra email từ Google trả về. Vì email đã tồn tại và đã được verified (hoặc Google provider được coi là trust), Supabase sẽ tự động "link" Google Identity vào tài khoản `auth.users` hiện tại.
4. User đăng nhập thành công vào đúng tài khoản cũ. Không có user mới nào được tạo trong `auth.users`, do đó trigger `on_auth_user_created` không chạy lại, không bị trùng `profiles`.

#### Kịch bản 2: Có tài khoản Google trước, sau đó đăng ký bằng Email/Password
1. User đăng nhập lần đầu bằng Google với email `nguyenvana@gmail.com`. Hệ thống tạo user trong `auth.users` và `profiles`.
2. Vài ngày sau, user vào màn hình "Đăng ký" và nhập email `nguyenvana@gmail.com` cùng một mật khẩu mới.
3. Supabase sẽ báo lỗi "User already registered" (Do email đã tồn tại).
4. **Cách xử lý UX:** Tại giao diện, nếu nhận được lỗi này, hiển thị thông báo: *"Email này đã được đăng ký trong hệ thống (có thể thông qua Google). Vui lòng đăng nhập, hoặc sử dụng chức năng Quên mật khẩu nếu bạn muốn tạo mật khẩu mới cho email này."*
5. Nếu user dùng "Quên mật khẩu" và đặt pass mới, user đó sẽ có cả 2 phương thức: Mật khẩu và Google, trỏ về cùng 1 `auth.users` record.

**Cấu hình trên Supabase Dashboard:**
- Vào **Authentication** > **Providers** > **Google**.
- Bật tuỳ chọn: **Link identities (Automatically link user identities based on the users' email addresses)**.

---

## 3. Cơ chế Phân quyền (Authorization & RLS)

Cơ chế phân quyền được thực thi ở mức cơ sở dữ liệu (Database-level) thông qua tính năng **Row Level Security (RLS)** của PostgreSQL. Điều này đảm bảo rằng dù gọi từ giao diện CRM hay trực tiếp qua API, quyền truy cập dữ liệu vẫn luôn được đảm bảo tuyệt đối.

Vai trò (Role) của người dùng được lưu tại trường `role` (kiểu ENUM `user_role`) trong bảng `public.profiles`. Nó độc lập hoàn toàn với cách đăng nhập (Email hay Google).

### 3.1 Quy tắc Phân quyền chung
Hệ thống sử dụng các hàm trợ giúp như `get_user_role()` và `get_user_teams()` để làm ngắn gọn các policy.

*   **Admin (`admin`)**: Thấy và có quyền thao tác (CRUD) trên toàn bộ dữ liệu của hệ thống (Toàn bộ Khách hàng, Cơ hội, Công việc, Thanh toán, Cấu hình).
*   **Trưởng nhóm (`team_leader`)**: Thấy và có quyền thao tác trên toàn bộ dữ liệu thuộc về **những nhóm (teams)** mà trưởng nhóm này là thành viên (`team_id` nằm trong danh sách team của leader).
*   **Sales (`sales`)**: Chỉ thấy và thao tác trên những dữ liệu **do chính mình phụ trách** (`owner_id = auth.uid()`).

### 3.2 Cách RLS hoạt động trên các bảng nghiệp vụ chính

*   **Bảng `profiles` (Hồ sơ)**: 
    *   Mọi người dùng đã đăng nhập đều có thể xem profile của người khác (để phục vụ việc chọn người phụ trách, chuyển assign lead).
    *   Người dùng chỉ được phép UPDATE thông tin cá nhân của chính mình. Riêng Admin có quyền UPDATE mọi hồ sơ (để đổi role, disable user).
*   **Bảng `leads` (Khách hàng)**: 
    *   `Admin`: Xem tất cả.
    *   `Team Leader`: Xem lead nếu `team_id` của lead trùng với `team_id` của leader.
    *   `Sales`: Xem lead nếu `owner_id` (người phụ trách) bằng với `auth.uid()`, hoặc chính user là người tạo (`created_by`).
*   **Bảng `opportunities` & `tasks` (Cơ hội & Công việc)**:
    *   Tương tự như `leads`, dữ liệu được lọc theo `team_id` (đối với trưởng nhóm) và `owner_id` (đối với sales).
*   **Bảng `subscriptions` (Thanh toán)**:
    *   Kế thừa logic trên: Sales chỉ thấy thanh toán do mình ghi nhận (`recorded_by = auth.uid()`) hoặc thanh toán của các khách hàng do mình quản lý. Trưởng nhóm và Admin có quyền xem rộng hơn tương ứng.

Nhờ RLS, các câu truy vấn từ ứng dụng Frontend sẽ tự động bị filter mà không cần viết thêm logic phức tạp: ví dụ khi Sales gọi `supabase.from('leads').select()`, hệ thống DB tự động chỉ trả về các Leads của Sales đó.
