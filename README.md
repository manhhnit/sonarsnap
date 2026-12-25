<p align="center"><img src="SonarSnap.svg" width="128" alt="SonarSnap"></p>
<h1 align="center">SonarSnap</h1>
<p align="center">Chụp màn hình, vẽ chú thích, ghim ảnh và lấy chữ trong ảnh cho Windows.<br>
<a href="#english">English</a></p>

## Tải về

Vào [**bản mới nhất**](https://github.com/manhhnit/sonarsnap/releases/latest) và chọn một file:

| File | Dành cho |
|---|---|
| `SonarSnap-…-setup.exe` | Hầu hết mọi người. Cài cho riêng bạn, không cần quyền quản trị, cập nhật ngay trong app. |
| `SonarSnap-…-portable.zip` | Không muốn cài. Giải nén rồi chạy `SonarSnap.exe`; cài đặt nằm trong thư mục `Data` bên cạnh. |

Cần Windows 10 (1809) trở lên, 64-bit. Không cần cài thêm gì.

### Windows báo "Windows protected your PC"?

App chưa có chữ ký số nên Windows có thể cảnh báo khi mở lần đầu. Hãy chắc chắn bạn tải từ đúng trang này, rồi bấm **More info → Run anyway**.
Muốn kiểm tra kỹ hơn, so mã SHA-256 hiện cạnh mỗi file ở trang tải với kết quả của lệnh `Get-FileHash <file>` trong PowerShell.

## Làm được gì

- **Chụp** một vùng, một cửa sổ hoặc cả trang dài phải cuộn. Phím mặc định là `PrtSc`, đổi được trong Cài đặt.
- **Vẽ** mũi tên, khung, chữ, số bước, emoji và che mờ thông tin riêng.
- **Kính lúp**: giữ `Space` để phóng to và xem mã màu.
- **Ghim** ảnh lên trên các cửa sổ khác.
- **Lấy chữ** trong ảnh, chạy ngay trên máy bạn.
- Giao diện tiếng Việt, tiếng Anh và tiếng Trung.

Trong app, mở **Hướng dẫn** ở biểu tượng khay hệ thống để xem đủ tính năng và phím tắt.

## Quyền riêng tư

Ảnh của bạn không rời khỏi máy. App chỉ tự kết nối tới GitHub mỗi ngày một lần để xem có bản mới, tắt được trong **Cài đặt → Giới thiệu**. Nút Dịch mở Google Dịch trong trình duyệt với phần chữ bạn đã chọn.

## Báo lỗi và góp ý

Viết ở mục [Issues](https://github.com/manhhnit/sonarsnap/issues). Hãy ghi phiên bản app và phiên bản Windows, và che thông tin riêng trong ảnh đính kèm.

---

## English

SonarSnap takes screenshots on Windows, lets you mark them up, pins them to the screen and copies text out of them.

**Download** the [latest release](https://github.com/manhhnit/sonarsnap/releases/latest): `setup.exe` installs for your account only, without admin rights, and can update itself; `portable.zip` runs without installing. Needs 64-bit Windows 10 (1809) or later.

**"Windows protected your PC"** may appear because the app is not code-signed. Make sure the file came from this page, then choose **More info → Run anyway**. You can compare the SHA-256 shown next to each download with `Get-FileHash <file>`.

- Capture an area, a window or a long scrolling page (`PrtSc` by default)
- Arrows, boxes, text, step numbers, emoji and blurring of private details
- Hold `Space` for a magnifier with colour codes
- Pin images above other windows
- Text recognition that runs on your computer
- English, Vietnamese and Chinese

**Privacy:** your images stay on your computer. The app contacts GitHub once a day to look for a new version; turn this off in **Settings → About**. The Translate button opens Google Translate in your browser with the text you selected.

**Problems and ideas:** [Issues](https://github.com/manhhnit/sonarsnap/issues).
