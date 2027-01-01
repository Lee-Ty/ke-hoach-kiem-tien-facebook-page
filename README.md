# Kế hoạch kiếm tiền Facebook page

Lịch đăng bài 31/12/2026 đến 6/1/2027 cho hai page tiếng Anh, hướng tới người xem ở Mỹ:

- **Daily Brain Math**: hoài niệm Mỹ thập niên 50 đến 80, 12 ảnh mỗi ngày trong ba ngày Tết (1 đến 3/1), sau đó 7 ảnh.
- **Your State Says**: cách nói và món ăn của từng bang, 10 ảnh mỗi ngày trong ba ngày Tết, sau đó 5 ảnh.

Mọi bài là ảnh và đều đăng chéo vào nhóm, không có bài chỉ đăng trên tường page. Lịch tuần trước (25/12 đến 31/12) nằm ở nhánh `main`.

## Trong repo có gì

- `lich/index.html`: trang lịch, mở bằng trình duyệt.
- `lich/bai-dang.js`, `lich/bai-dang-2.js`: bài viết, prompt ảnh Muse, khung giờ và nhóm của từng page.
- `lich/*.png`, `lich/*.mp4`: ảnh làm sẵn. Các video là của tuần trước, lịch này không dùng.
- `lich/nhac.txt`: danh sách bài theo giờ. `lich/nhac-dang-bai.ics`: file nhắc giờ cho ứng dụng Lịch.
- `lich/du-tru.json`: các bài để dành, bị bài năm mới thay chỗ.
- `.claude/skills/bai-hoi-keo-binh-luan/`: skill viết câu hỏi kéo bình luận, kèm số liệu các mẫu đã thắng và câu hỏi viết sẵn.
- `cong-cu/`: các script tạo ảnh năm ẩn, câu đố "ai lấy", bảng chữ "kể tên", ảnh dạng danh sách, thẻ chữ, danh sách nhắc và file lịch.

## Chạy script

Chạy từ trong thư mục `lich`:

    node ../cong-cu/tao-danh-sach-nhac.js
    python3 ../cong-cu/tao-file-lich.py
    python3 ../cong-cu/ve-nam-an.py
    node ../cong-cu/ve-ai-lay.js
    node ../cong-cu/ve-bang-chu.js
    node ../cong-cu/ve-danh-sach.js
    node ../cong-cu/ve-the-chu.js

`ve-nam-an.py` cần Pillow, numpy và font Inter. `tao-file-lich.py` chỉ ghi các giờ còn ở phía trước.

## Lưu ý

- Nút tải và dấu "đã đăng" dùng chung giữa các máy chỉ chạy trên bản lịch online trong Claude.
- Chưa có trong repo: `video-1-what-did-it-cost.mp4`, `video-2-what-was-this-for.mp4`, `video-4-what-did-it-cost-2.mp4`.
