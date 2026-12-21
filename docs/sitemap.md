# Sơ đồ trang (Sitemap)

Sơ đồ cho thấy các trang được nhóm theo vai trò và từ trang nào đi được tới trang nào. Mã S01…S23 khớp với [bảng kiểm kê màn hình](screen-list.md).

## 1. Sơ đồ tổng

```mermaid
flowchart TB
    HOME["S01 Trang chủ<br/>index.html"]

    subgraph KHACH["Khách (công khai)"]
        COURSES["S02 Khóa học"]
        LIB["S03 Thư viện phân tử"]
    end

    subgraph AUTH["Xác thực"]
        LOGIN["S16 Đăng nhập"]
        REG["S17 Đăng ký"]
        FORGOT["S18 Quên mật khẩu"]
    end

    subgraph SV["Sinh viên"]
        LESSON["S04 Học bài"]
        BAL["S05 Cân bằng phương trình"]
        PRAC["S06 Làm bài tập"]
        EXAM["S07 Làm đề kiểm tra"]
        PROG["S08 Bảng điểm & tiến độ"]
    end

    subgraph GV["Giảng viên"]
        LEDIT["S09 Soạn bài giảng"]
        MEDIT["S10 Thiết kế phân tử"]
        ASSIGN["S11 Quản lý bài & chấm"]
        STATS["S12 Thống kê lớp"]
    end

    subgraph AD["Quản trị viên"]
        DASH["S15 Bảng điều khiển"]
        USERS["S13 Quản lý tài khoản"]
        TOPICS["S14 Quản lý chương"]
    end

    subgraph CHUNG["Dùng chung (sau khi đăng nhập)"]
        PROFILE["S20 Hồ sơ"]
        SETTINGS["S21 Cài đặt"]
        NOTI["S22 Thông báo"]
    end

    E403["S19 403"]
    E404["S23 404"]

    HOME --> COURSES & LIB & LOGIN & REG
    COURSES --> LOGIN & REG & LESSON
    LIB --> LOGIN & LESSON
    REG --> LOGIN
    LOGIN <--> FORGOT
    LOGIN --> REG
    LOGIN -- "vai trò SV" --> LESSON
    LOGIN -- "vai trò GV" --> LEDIT
    LOGIN -- "vai trò Admin" --> DASH

    LESSON --> BAL & PRAC & PROG
    LESSON --> COURSES
    BAL --> PRAC
    PRAC --> PROG
    PROG --> LESSON
    PROG <--> EXAM

    LEDIT <--> MEDIT
    LEDIT <-->|Menu giảng viên| ASSIGN
    ASSIGN <--> STATS

    DASH <--> USERS
    DASH <--> TOPICS
    PROFILE <--> SETTINGS
    E404 --> HOME
```

- Trang chính sau khi đăng nhập: Sinh viên → **S04 Học bài**, Giảng viên → **S09 Soạn bài giảng**, Quản trị viên → **S15 Bảng điều khiển**.
- Từ mọi trang đã đăng nhập đều mở được **S20 Hồ sơ**, **S21 Cài đặt**, **S22 Thông báo** qua menu tài khoản trên header.
- **S19 403** hiện khi vào trang sai vai trò; **S23 404** hiện khi đường dẫn không tồn tại.

## 2. Menu theo vai trò

| Vai trò | Menu chính (header) |
|---|---|
| Khách | Trang chủ · Khóa học · Thư viện phân tử · Đăng nhập · Đăng ký |
| Sinh viên | Học bài · Cân bằng phương trình · Bài tập · Đề kiểm tra · Tiến độ · 🔔 · Tài khoản |
| Giảng viên | Bài giảng · Mô hình phân tử · Bài tập & Đề · Thống kê · 🔔 · Tài khoản |
| Quản trị viên | Bảng điều khiển · Tài khoản · Chương · 🔔 · Tài khoản |

Menu "Tài khoản": Hồ sơ · Cài đặt · Đăng xuất.

## 3. Ma trận quyền truy cập

✅ = được vào · ❌ = chuyển tới 403 (hoặc tới login nếu chưa đăng nhập)

| Trang | Khách | Sinh viên | Giảng viên | Quản trị viên |
|---|:-:|:-:|:-:|:-:|
| S01 Trang chủ, S02 Khóa học, S03 Thư viện phân tử | ✅ | ✅ | ✅ | ✅ |
| S16 Đăng nhập, S17 Đăng ký, S18 Quên mật khẩu | ✅ | – | – | – |
| S04 → S08 (trang Sinh viên) | ❌ | ✅ | ❌ | ❌ |
| S09 → S12 (trang Giảng viên) | ❌ | ❌ | ✅ | ❌ |
| S13 → S15 (trang Quản trị) | ❌ | ❌ | ❌ | ✅ |
| S20 Hồ sơ, S21 Cài đặt, S22 Thông báo | ❌ | ✅ | ✅ | ✅ |
| S19 403, S23 404 | ✅ | ✅ | ✅ | ✅ |

**Xem trước bài giảng.** Giảng viên xem bản nháp ngay trong S09 bằng phần hiển thị nội dung dùng chung với S04. Đóng bản xem trước để tiếp tục soạn bài. Giảng viên truy cập trực tiếp S04 vẫn chuyển đến S19. Xem trước không ghi tiến độ học tập.

Ma trận này là đầu vào cho TASK-26 (xác thực & phân quyền).
