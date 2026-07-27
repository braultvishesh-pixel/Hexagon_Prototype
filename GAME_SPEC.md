# GAME SPEC — Hexologic-Inspired Puzzle

## 0. Document Purpose

Tài liệu này mô tả luật chơi, hành vi object, điều kiện thắng/thua và hai obstacle chính để Google AI Studio có thể triển khai gameplay prototype.

Game là puzzle logic trên lưới lục giác. Người chơi gán giá trị `1`, `2` hoặc `3` cho từng ô sao cho tổng giá trị trên mỗi đường bằng con số được hiển thị ở đầu mũi tên.

---

## 1. Core Gameplay Summary

- Board gồm các ô lục giác.
- Mỗi ô có thể nhận một trong ba giá trị: `1`, `2`, `3`.
- Giá trị được thể hiện bằng:
  - số `1`, `2`, `3`; hoặc
  - số chấm tương ứng.
- Một đường tính tổng gồm nhiều ô lục giác thẳng hàng.
- Ở đầu hoặc cuối đường có một mũi tên chỉ hướng và một target value.
- Tổng các ô nằm trên đường phải bằng target value.
- Một ô có thể thuộc nhiều đường cùng lúc.
- Người chơi thắng khi tất cả các đường đều đạt đúng tổng.

---

## 2. Player Input

### 2.1. Người chơi thao tác gì?

Người chơi chạm hoặc click vào một ô lục giác có thể chỉnh sửa.

Mỗi lần chạm, giá trị của ô thay đổi tuần tự:

`Empty -> 1 -> 2 -> 3 -> Empty`

Có thể cấu hình bỏ trạng thái `Empty` sau lần chọn đầu tiên:

`1 -> 2 -> 3 -> 1`

Prototype mặc định dùng:

`Empty -> 1 -> 2 -> 3 -> Empty`

### 2.2. Input hợp lệ

Người chơi chỉ có thể chọn:

- ô thường;
- ô thuộc nhóm liên kết;
- ô chưa bị disable.

Người chơi không thể chọn trực tiếp:

- ô clue;
- mũi tên;
- target number;
- object trang trí;
- ô đã được đánh dấu read-only.

---

## 3. Object Reactions

### 3.1. Ô lục giác thường

Khi người chơi chọn một ô:

1. Giá trị của ô chuyển sang trạng thái kế tiếp.
2. Visual của ô cập nhật ngay.
3. Tất cả các line chứa ô đó được tính lại.
4. Màu trạng thái của từng line được cập nhật.
5. Hệ thống kiểm tra điều kiện thắng.

### 3.2. Trạng thái line

Mỗi line có ba trạng thái:

#### Incomplete

- Vẫn còn ít nhất một ô `Empty`.
- Mũi tên và target giữ màu mặc định.

#### Correct

- Tất cả ô trong line đã có giá trị.
- Tổng bằng target.
- Mũi tên và target chuyển sang màu hoàn thành.
- Có thể phát hiệu ứng nhỏ hoặc âm thanh xác nhận.

#### Incorrect

- Tất cả ô trong line đã có giá trị.
- Tổng khác target.
- Mũi tên và target chuyển sang màu cảnh báo.
- Không tự động reset giá trị.

### 3.3. Phản hồi tức thời

Sau mỗi input:

- Không chờ animation mới tính logic.
- Logic cập nhật ngay trong cùng frame hoặc event cycle.
- Animation chỉ là phần trình bày, không được làm chậm trạng thái game.

---

## 4. Win Condition

Người chơi thắng khi đồng thời thỏa mãn tất cả điều kiện sau:

1. Không còn ô cần nhập nào ở trạng thái `Empty`.
2. Tất cả line đều có tổng bằng target.
3. Tất cả obstacle đều đang ở trạng thái hợp lệ.
4. Không còn line ở trạng thái `Incorrect`.

Khi thắng:

- khóa toàn bộ input trên board;
- hiển thị hiệu ứng hoàn thành;
- reveal các target đang bị ẩn;
- hiển thị popup `Level Complete`;
- cho phép chuyển sang level tiếp theo hoặc chơi lại.

---

## 5. Lose Condition

Game không có thua ngay lập tức khi người chơi nhập sai.

Một lượt được xem là thất bại khi:

1. tất cả ô đã được điền;
2. có ít nhất một line có tổng sai;
3. người chơi nhấn nút `Check`.

Khi thất bại:

- không reset toàn bộ board;
- highlight các line sai;
- phát feedback thất bại;
- cho phép người chơi tiếp tục chỉnh sửa.

### 5.1. Hard Fail tùy chọn

Nếu cần một mode có điều kiện thua rõ ràng hơn, có thể bật giới hạn số lần kiểm tra:

- mỗi level có `maxCheckCount`;
- mỗi lần nhấn `Check` khi board sai trừ một lượt;
- khi `checkCount == 0`, level chuyển sang trạng thái thua;
- hiển thị popup `Try Again`.

Prototype mặc định:

- không giới hạn lượt;
- không hard fail;
- chỉ có trạng thái `Board Incorrect`.

---

## 6. Obstacle 1 — Linked Value Cells

### 6.1. Mô tả

Một số ô có cùng màu sẽ thuộc cùng một nhóm liên kết.

Ví dụ:

- board có ba ô màu xanh lá;
- người chơi chạm vào một trong ba ô;
- cả ba ô đồng thời chuyển sang cùng một giá trị.

### 6.2. Luật hoạt động

Tất cả các ô trong cùng `linkedGroupId` luôn có cùng giá trị.

Ví dụ:

- ba ô có `linkedGroupId = green_01`;
- ô A đang `Empty`;
- người chơi chọn ô A;
- A, B và C cùng chuyển thành `1`.

Lần chọn tiếp theo trên bất kỳ ô nào trong nhóm:

- A, B và C cùng chuyển thành `2`.

Chu kỳ giá trị:

`Empty -> 1 -> 2 -> 3 -> Empty`

### 6.3. Visual

Các ô cùng nhóm cần có dấu hiệu nhận biết giống nhau:

- cùng màu nền;
- cùng outline;
- hoặc cùng icon nhỏ.

Màu nhóm chỉ dùng để thể hiện liên kết, không được làm thay đổi cách tính điểm.

### 6.4. Tương tác

Người chơi có thể chạm vào bất kỳ ô nào trong nhóm.

Sau khi giá trị nhóm thay đổi:

1. cập nhật tất cả ô trong nhóm;
2. tìm toàn bộ line có chứa bất kỳ ô nào trong nhóm;
3. loại bỏ line trùng lặp;
4. tính lại từng line đúng một lần;
5. kiểm tra thắng.

### 6.5. Data Model gợi ý

```json
{
  "cellId": "cell_12",
  "cellType": "linked",
  "linkedGroupId": "green_01",
  "value": 2
}
```

Toàn bộ cell cùng `linkedGroupId` phải dùng chung một logical value hoặc được đồng bộ ngay sau input.

### 6.6. Edge Cases

- Một nhóm có thể chứa từ 2 ô trở lên.
- Các ô trong nhóm có thể nằm trên các line khác nhau.
- Một line có thể chứa nhiều ô thuộc cùng một nhóm.
- Mỗi ô chỉ được thuộc tối đa một linked group.
- Không cho phép linked cell đồng thời là read-only cell.

---

## 7. Obstacle 2 — Hidden Arrow Target

### 7.1. Mô tả

Một số mũi tên không hiển thị target number.

Thay vì hiện số như `6`, `8`, `10`, clue sẽ hiện:

`?`

Target thật vẫn tồn tại trong dữ liệu level nhưng bị ẩn khỏi người chơi.

### 7.2. Luật hoạt động

- Hidden arrow vẫn tính tổng như arrow thường.
- Target value được lưu trong level data.
- Người chơi phải suy luận target dựa trên các line giao nhau.
- Người chơi không thể chọn hoặc thay đổi target.
- Hidden target không được tự động reveal trong lúc chơi.

### 7.3. Trạng thái hiển thị

#### Incomplete

- mũi tên hiển thị `?`;
- dùng màu mặc định.

#### Correct

- khi line đã được điền đủ và tổng bằng hidden target:
  - mũi tên chuyển sang trạng thái đúng;
  - vẫn hiển thị `?`.

#### Incorrect

- khi line đã được điền đủ và tổng sai:
  - mũi tên chuyển sang màu cảnh báo;
  - vẫn hiển thị `?`.

#### Level Complete

- sau khi thắng, hidden target được reveal;
- `?` đổi thành target thật;
- có thể chạy animation reveal ngắn.

### 7.4. Data Model gợi ý

```json
{
  "lineId": "line_05",
  "cellIds": ["cell_03", "cell_07", "cell_11"],
  "targetValue": 7,
  "isTargetHidden": true
}
```

### 7.5. Edge Cases

- Không tạo level mà toàn bộ arrow đều bị ẩn.
- Mỗi hidden line phải có đủ thông tin giao cắt để suy luận.
- Không được dùng hidden target làm thông tin bắt buộc duy nhất để giải level.
- Level generator phải đảm bảo chỉ có một nghiệm hợp lệ.

---

## 8. Check Button

### 8.1. Trạng thái

Nút `Check` luôn có thể hiển thị nhưng chỉ enabled khi:

- không còn ô editable nào ở trạng thái `Empty`.

### 8.2. Khi nhấn Check

Nếu toàn bộ line đúng:

- gọi `CompleteLevel()`.

Nếu còn line sai:

- gọi `ShowIncorrectBoardFeedback()`;
- highlight line sai;
- không reveal đáp án;
- không tự động sửa ô.

---

## 9. Board Validation

### 9.1. Tính tổng line

```text
lineSum = tổng value của toàn bộ cell thuộc line
```

Nếu có cell `Empty`:

```text
lineState = Incomplete
```

Nếu không còn cell `Empty`:

```text
lineState = Correct nếu lineSum == targetValue
lineState = Incorrect nếu lineSum != targetValue
```

### 9.2. Kiểm tra thắng

```text
Win =
    tất cả editable cell đã có value
    AND tất cả lineState == Correct
```

Hidden target không thay đổi logic kiểm tra.

Linked cells phải được đồng bộ trước khi kiểm tra line.

---

## 10. Suggested Level Data

```json
{
  "levelId": 1,
  "cells": [
    {
      "cellId": "cell_01",
      "q": 0,
      "r": 0,
      "cellType": "normal",
      "linkedGroupId": null,
      "initialValue": 0
    },
    {
      "cellId": "cell_02",
      "q": 1,
      "r": 0,
      "cellType": "linked",
      "linkedGroupId": "green_01",
      "initialValue": 0
    }
  ],
  "lines": [
    {
      "lineId": "line_01",
      "cellIds": ["cell_01", "cell_02"],
      "targetValue": 4,
      "isTargetHidden": false,
      "arrowDirection": "NE"
    },
    {
      "lineId": "line_02",
      "cellIds": ["cell_02", "cell_03", "cell_04"],
      "targetValue": 6,
      "isTargetHidden": true,
      "arrowDirection": "E"
    }
  ],
  "settings": {
    "useCheckButton": true,
    "maxCheckCount": -1
  }
}
```

Quy ước:

- `initialValue = 0`: Empty.
- `maxCheckCount = -1`: không giới hạn.
- Tọa độ `q`, `r`: axial coordinates cho hex grid.

---

## 11. Required Game States

```text
Loading
Playing
BoardIncorrect
LevelComplete
LevelFailed
Paused
```

Prototype mặc định không dùng `LevelFailed` trừ khi bật giới hạn lượt Check.

---

## 12. Required Visual Feedback

### Cell selected

- cập nhật số hoặc số chấm;
- scale nhẹ hoặc pulse;
- không di chuyển vị trí ô.

### Linked group changed

- toàn bộ nhóm cập nhật cùng lúc;
- có thể chạy một đường sáng hoặc pulse đồng bộ.

### Line correct

- arrow và target chuyển sang trạng thái hoàn thành.

### Line incorrect

- arrow và target rung nhẹ hoặc đổi sang màu cảnh báo.

### Hidden target

- dùng ký hiệu `?`;
- chỉ reveal target thật sau khi level hoàn thành.

---

## 13. Reference Images

### Reference 01 — Core Hexologic Board

**File đề xuất:** `References/ref_01_hexologic_core_board.png`

**Nguồn tham khảo:**  
`https://www.kongregate.com/en/games/mythicowl/hexologic`

**Minh họa cho:**

- bố cục lưới lục giác;
- cách line cắt qua nhiều ô;
- cách đặt arrow và target number;
- cách thể hiện giá trị `1`, `2`, `3`;
- visual trạng thái line hoàn thành.

**Không dùng để sao chép trực tiếp:**

- art style;
- UI skin;
- level layout;
- icon;
- âm thanh;
- thương hiệu.

### Reference 02 — Linked Value Cells

**File đề xuất:** `References/ref_02_linked_cells.png`

**Minh họa cho:**

- ba ô cùng màu xanh lá;
- người chơi chọn một ô;
- cả ba ô đồng thời đổi từ `Empty` sang `1`;
- các ô vẫn nằm ở những line khác nhau.

Ảnh này nên là mockup riêng của project, có thể annotate:

`Tap one -> All linked cells change`

### Reference 03 — Hidden Arrow Target

**File đề xuất:** `References/ref_03_hidden_arrow.png`

**Minh họa cho:**

- arrow bình thường có số;
- arrow obstacle hiển thị `?`;
- line vẫn đổi trạng thái đúng hoặc sai;
- target thật chỉ reveal sau khi thắng.

Ảnh này nên chứa hai state:

1. During Gameplay: `?`
2. Level Complete: reveal target thật

### Reference 04 — Full Board With Both Obstacles

**File đề xuất:** `References/ref_04_full_board_obstacles.png`

**Minh họa cho:**

- một level hoàn chỉnh;
- linked cells;
- hidden arrow;
- line correct;
- line incorrect;
- nút Check.

Ảnh này là reference quan trọng nhất cho AI khi triển khai scene gameplay.

---

## 14. Implementation Priority

### Milestone 1 — Core Logic

- tạo hex grid;
- click cell;
- cycle value;
- line sum validation;
- win condition.

### Milestone 2 — Linked Cells

- linkedGroupId;
- đồng bộ input;
- cập nhật nhiều line.

### Milestone 3 — Hidden Arrow

- ẩn target;
- giữ logic target nội bộ;
- reveal khi thắng.

### Milestone 4 — Feedback and UI

- Check button;
- line state visual;
- win popup;
- incorrect feedback.

---

## 15. Acceptance Criteria

Gameplay được xem là hoàn thành khi:

1. Người chơi có thể thay đổi ô giữa `Empty`, `1`, `2`, `3`.
2. Mỗi input cập nhật đúng toàn bộ line liên quan.
3. Linked cells luôn giữ cùng một giá trị.
4. Chọn bất kỳ ô nào trong linked group đều thay đổi toàn bộ nhóm.
5. Hidden arrow không hiện target trong lúc chơi.
6. Hidden arrow vẫn xác định đúng trạng thái line.
7. Target ẩn được reveal sau khi thắng.
8. Board chỉ hoàn thành khi tất cả line đều đúng.
9. Board sai không tự reset.
10. Reference image được đặt đúng đường dẫn và có chú thích mục đích sử dụng.

---

## 16. Assumptions

Các giả định dùng trong bản spec này:

1. Game dùng giá trị `1`, `2`, `3`.
2. Linked cells luôn đồng bộ giá trị, không phải cộng hoặc nhân giá trị.
3. Hidden arrow target không reveal giữa level.
4. Game không có hard fail mặc định.
5. Nút `Check` dùng để xác nhận board sau khi điền hết ô.
6. Người chơi có thể sửa đáp án sau một lần Check sai.
