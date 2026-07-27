# AI Studio → Unity Prototype Template

Template dành cho prototype game mobile nhỏ:

- Unity 2022.3.62f3 LTS.
- Tối đa 7 ngày, mục tiêu bản Unity native trong 1 ngày.
- 20 level.
- 1–2 obstacle.
- Không effect hoặc animation trang trí.
- Tập trung vào mechanic.
- AI Studio dùng asset được cấp, không tự vẽ asset bằng code.

## Template có gì?

- React + TypeScript + Vite.
- Một sample game chạy được để AI Studio thay mechanic.
- Asset registry bắt buộc.
- Placeholder rõ ràng khi thiếu asset.
- 20 level JSON mẫu.
- Tọa độ chuẩn hóa 0–1.
- Level selector và restart để QA nhanh.
- Nút `Export Unity Data`.
- Asset audit chặn Canvas, inline SVG, CSS gradient, Base64 và remote image.
- Prompt riêng cho AI Studio và Cursor.

## Quy trình cho mỗi game

### 1. Duplicate template

Tạo một bản sao project và đổi tên theo game.

### 2. Thêm asset thật

Copy asset được cấp vào:

```text
public/assets/gameplay/
public/assets/obstacles/
public/assets/ui/
public/assets/backgrounds/
```

Sau đó đăng ký tất cả asset trong:

```text
src/assets/asset-manifest.json
```

Không để AI Studio tự thay asset thiếu bằng CSS, Canvas, SVG hoặc emoji.

### 3. Viết mechanic

Điền đầy đủ:

```text
GAME_SPEC.md
```

### 4. Yêu cầu AI Studio làm game

Paste nội dung:

```text
AI_STUDIO_PROMPT.md
```

AI Studio phải hoàn thành core gameplay, dữ liệu hóa level và tạo đủ 20 level.

### 5. Kiểm tra

```bash
npm install
npm run dev
npm run build
```

`npm run build` sẽ thất bại nếu AI Studio dùng các cách tạo asset bị cấm.

Kiểm tra ít nhất level 1, 10 và 20.

### 6. Xuất dữ liệu Unity

Nhấn:

```text
Export Unity Data
```

File ZIP bao gồm:

- `levels.json`
- `game-config.json`
- `asset-manifest.json`
- `port-schema.json`

### 7. Sinh Unity C#

Trong cùng cuộc hội thoại AI Studio, paste:

```text
UNITY_PORT_PROMPT.md
```

### 8. Đưa sang Cursor

Đặt bản web hoàn chỉnh vào `WebReference` của repository Unity, copy thư mục
`UnityPort`, rồi paste:

```text
CURSOR_PORT_PROMPT.md
```

## Những file phải thay cho mỗi game

| File/thư mục | Việc cần làm |
| --- | --- |
| `GAME_SPEC.md` | Viết mechanic thật |
| `public/assets/` | Copy asset được cấp |
| `asset-manifest.json` | Đăng ký asset ID |
| `game-config.json` | Đổi tên và thông số |
| `GameState.ts` | AI Studio thay sample rules |
| `levels.json` | AI Studio thay bằng 20 level thật |

## Lưu ý

20 level hiện có chỉ là dữ liệu mẫu để chứng minh loader và exporter hoạt động.
Không dùng chúng làm level thật.

Các đường dẫn `replace_*.png` cố ý không có file. Giao diện sẽ hiện placeholder
màu hồng cho tới khi asset thật được thêm vào và manifest được cập nhật.
