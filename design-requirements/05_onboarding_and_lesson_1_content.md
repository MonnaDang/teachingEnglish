# Buổi bắt đầu và Bài 1 — Nội dung triển khai

## Trạng thái

Tài liệu này là nguồn tham chiếu nội dung cho:

- `Buổi bắt đầu`
- `Bài 1 — Giới thiệu bản thân`

Nội dung giao diện trong [`../site/data/content.json`](../site/data/content.json)
phải phù hợp với tài liệu này. Các yêu cầu sản phẩm, trải nghiệm và quyền riêng
tư trong thư mục này vẫn có mức ưu tiên cao hơn nếu xảy ra xung đột.

Không đưa câu trả lời thật, tên thật, ghi chú riêng của người hướng dẫn hoặc dữ
liệu đánh giá người học vào Git.

## 1. Quy ước chung

### 1.1 Ngôn ngữ

- Tiếng Việt giải thích hoạt động và điều khiển giao diện.
- Tiếng Anh được dùng cho câu hỏi luyện tập, cụm từ, ví dụ và hội thoại.
- Đoạn tiếng Anh trong HTML phải có `lang="en"`.
- Không dịch mọi từ theo mặc định; hỗ trợ được mở dần khi người học cần.

### 1.2 Giọng điệu

Nội dung phải ngắn, ấm áp và không tạo cảm giác thi cử.

Ưu tiên:

```text
Bạn có thể dừng lại để suy nghĩ.
Không cần nói hoàn hảo.
Hãy thử diễn đạt ý của bạn.
```

Không dùng:

```text
Sai.
Không đạt.
Bạn phải hoàn thành phần này.
```

### 1.3 Hành vi chung

- Mỗi màn hình chỉ có một nhiệm vụ chính.
- Người học có thể quay lại mà không mất câu trả lời.
- Hoạt động không bắt buộc phải được ghi rõ.
- Người học có thể bỏ qua hoạt động mà không bị phạt.
- Trạng thái được lưu sau mỗi lựa chọn hoặc nội dung nhập có ý nghĩa.
- Bộ đếm giờ có thể tạm dừng hoặc bỏ qua.
- Khi hết giờ, giao diện dùng màu trung tính và lời nhắn khích lệ.
- Không ghi âm hoặc tải âm thanh lên trong phiên bản `0.1`.
- Điểm đánh giá nội bộ không xuất hiện trong giao diện người học.

### 1.4 Ba mức hỗ trợ

Các hoạt động nói khó phải hỗ trợ theo thứ tự:

1. Từ khóa
2. Câu hỏi gợi ý
3. Câu mở đầu

Giao diện không tự động mở cả ba mức.

---

# 2. Buổi bắt đầu

## 2.1 Thông tin chung

| Thuộc tính | Giá trị |
|---|---|
| ID | `onboarding` |
| Nhãn | `Buổi bắt đầu` |
| Tiêu đề | `Mình bắt đầu nhẹ nhàng nhé` |
| Thời lượng | `30–40 phút` |
| Mục đích | Làm quen, hiểu mục tiêu và chọn cách học thoải mái |
| Số giai đoạn | 9 |

Kết quả mong đợi:

- Người học trả lời ít nhất một câu hỏi đời thường bằng tiếng Anh.
- Người học thử một lượt nói ngắn.
- Người học hoàn thành một tình huống giao tiếp đơn giản.
- Người học chọn cách nhận góp ý.
- Người học xác định một nhu cầu hoặc mục tiêu tiếp theo.

## 2.2 Thứ tự giai đoạn

| Thứ tự | Stage ID | Loại | Mục tiêu |
|---:|---|---|---|
| 1 | `welcome` | `welcome` | Tạo cảm giác an toàn |
| 2 | `warmup` | `prompt` | Bắt đầu bằng câu hỏi quen thuộc |
| 3 | `goals` | `choice` | Xác định tình huống cần tiếng Anh |
| 4 | `blockers` | `choice` | Xác định điều gây ngập ngừng |
| 5 | `speaking` | `speaking` | Thử lượt nói 30–60 giây |
| 6 | `roleplay` | `roleplay` | Thực hành gặp người mới |
| 7 | `preferences` | `choice` | Chọn cách nhận góp ý |
| 8 | `reflection` | `reflection` | Ghi nhận cảm giác sau buổi học |
| 9 | `summary` | `summary` | Khích lệ và dẫn sang Bài 1 |

## 2.3 Giai đoạn `welcome`

### Nội dung

**Kicker**

```text
Chào bạn
```

**Tiêu đề**

```text
Hôm nay không phải là một bài kiểm tra.
```

**Mô tả**

```text
Mục tiêu chỉ là tìm hiểu cách bạn dùng tiếng Anh và điều gì giúp bạn cảm
thấy thoải mái hơn khi nói.
```

**Thông điệp tiếng Anh**

```text
You do not need perfect English. Just try to share your idea.
```

### Hành động

- Chính: `Bắt đầu`
- Phụ: `Xem các hoạt động hôm nay`
- Liên kết quyền riêng tư: `Xem cách dữ liệu được lưu`

### Yêu cầu

- Nêu rõ người học có thể bỏ qua câu hỏi hoặc dừng lại.
- Không yêu cầu nhập tên hoặc thông tin nhận dạng.

## 2.4 Giai đoạn `warmup`

**Kicker**

```text
Làm nóng
```

**Hướng dẫn**

```text
Hãy trả lời bằng một câu ngắn. Bạn có thể nói thêm nếu muốn.
```

**Câu hỏi**

```text
How was your day?
```

**Gợi ý**

```text
It was good because...
Today was a little busy.
The best part was...
```

**Trường ghi chú**

```text
Nhãn: Ghi lại vài từ để nhớ (không bắt buộc)
Placeholder: Ví dụ: busy, coffee, met a friend...
```

### Dữ liệu

```text
answers.onboarding.warmup: string
```

Trường này không bắt buộc.

## 2.5 Giai đoạn `goals`

**Kicker**

```text
Mục tiêu của bạn
```

**Câu hỏi**

```text
Bạn muốn dùng tiếng Anh trong tình huống nào?
```

**Mô tả**

```text
Bạn có thể chọn nhiều câu trả lời.
```

### Lựa chọn

| Value | Nhãn |
|---|---|
| `daily` | Trò chuyện hằng ngày |
| `travel` | Đi du lịch |
| `work` | Công việc hoặc học tập |
| `media` | Hiểu phim và video |
| `people` | Làm quen người mới |

### Câu hỏi tiếp theo

```text
Sau ba tháng, bạn muốn làm được điều gì bằng tiếng Anh?
```

```text
Placeholder: Ví dụ: Mình muốn nói trong năm phút mà không bị ngập ngừng quá lâu.
```

### Dữ liệu

```text
answers.onboarding.goals: string[]
answers.onboarding.threeMonthGoal: string
```

## 2.6 Giai đoạn `blockers`

**Kicker**

```text
Điều làm bạn ngập ngừng
```

**Câu hỏi**

```text
Khi nói tiếng Anh, điều gì khó nhất?
```

**Mô tả**

```text
Không có câu trả lời đúng hay sai.
```

### Lựa chọn

| Value | Nhãn |
|---|---|
| `grammar` | Sợ sai ngữ pháp |
| `words` | Không nhớ từ |
| `speed` | Cần nhiều thời gian suy nghĩ |
| `pronunciation` | Lo về phát âm |
| `continue` | Không biết nói tiếp thế nào |
| `unsure` | Mình chưa chắc |

### Câu hỏi cảm nhận

```text
Bạn cảm thấy thoải mái thế nào khi nói tiếng Anh?
```

Các nhãn hiển thị:

```text
Rất lo
Hơi lo
Lúc thoải mái, lúc không
Khá thoải mái
Rất thoải mái
```

Không hiển thị các lựa chọn này dưới dạng điểm số.

### Dữ liệu

```text
answers.onboarding.blockers: string[]
answers.onboarding.startComfort: string
```

## 2.7 Giai đoạn `speaking`

**Kicker**

```text
Thử nói một chút
```

**Hướng dẫn**

```text
Hãy nói trong khoảng 30–60 giây về một món ăn bạn thích.
Bạn có thể dừng lại để suy nghĩ.
```

**Câu hỏi tiếng Anh**

```text
Talk about a food you like.
```

### Hỗ trợ

**Mức 1 — Từ khóa**

```text
name
taste
place
with whom
why you like it
```

**Mức 2 — Câu hỏi**

```text
What is the food called?
What does it taste like?
Where do you usually eat it?
Why do you like it?
```

**Mức 3 — Câu mở đầu**

```text
One food I really like is...
It tastes...
I usually eat it...
I like it because...
```

### Bộ đếm giờ

```text
Thời lượng: 60 giây
Nút: Bắt đầu / Tạm dừng / Tiếp tục / Bỏ qua
```

Khi hết giờ:

```text
Tốt lắm — bạn đã diễn đạt được ý của mình.
```

### Dữ liệu

Chỉ lưu trạng thái hoàn thành và mức hỗ trợ đã mở. Không lưu âm thanh.

```text
answers.onboarding.speakingSupport: "none" | "keywords" | "questions" | "starters"
answers.onboarding.speakingComplete: boolean
```

## 2.8 Giai đoạn `roleplay`

**Kicker**

```text
Tình huống thực tế
```

**Tiêu đề**

```text
Gặp một người tại quán cà phê
```

**Hướng dẫn**

```text
Hãy thử chào hỏi, giới thiệu bản thân, hỏi một câu và kết thúc cuộc trò chuyện.
```

### Hội thoại gợi ý

| Người nói | Nội dung |
|---|---|
| Bạn | `Hello, my name is...` |
| Người bạn mới | `Nice to meet you. What do you like to do?` |
| Bạn | `In my free time, I usually...` |
| Bạn | `How about you?` |
| Bạn | `It was nice talking with you.` |

### Hành vi

- Từng câu được hiển thị theo thứ tự.
- Có thể xem toàn bộ hội thoại trước khi bắt đầu.
- Không yêu cầu người học nhập thông tin cá nhân thật.

## 2.9 Giai đoạn `preferences`

**Kicker**

```text
Cách học phù hợp
```

**Câu hỏi**

```text
Bạn muốn được góp ý như thế nào?
```

**Mô tả**

```text
Bạn có thể thay đổi lựa chọn này bất cứ lúc nào.
```

### Lựa chọn

| Value | Nhãn |
|---|---|
| `after` | Để mình nói xong rồi góp ý |
| `meaning` | Chỉ sửa khi ý chưa rõ |
| `now` | Sửa ngay khi mình nói |
| `depends` | Tùy hoạt động |

### Dữ liệu

```text
answers.onboarding.preferences: string
```

## 2.10 Giai đoạn `reflection`

**Kicker**

```text
Nhìn lại
```

**Câu hỏi**

```text
Bạn cảm thấy thế nào sau buổi hôm nay?
```

### Lựa chọn

| Value | Nhãn |
|---|---|
| `better` | Thoải mái hơn |
| `same` | Gần như lúc đầu |
| `nervous` | Vẫn hơi lo |
| `different` | Muốn thử cách khác |

### Câu hỏi không bắt buộc

```text
Điều gì cảm thấy dễ nhất?
Điều gì cảm thấy khó nhất?
Bạn muốn nói về chủ đề nào lần sau?
```

### Dữ liệu

```text
answers.onboarding.reflection: string
answers.onboarding.easiest: string
answers.onboarding.hardest: string
answers.onboarding.nextTopic: string
```

## 2.11 Giai đoạn `summary`

**Kicker**

```text
Hoàn thành
```

**Tiêu đề**

```text
Bạn đã bắt đầu rồi!
```

**Nội dung**

```text
Hôm nay bạn đã chia sẻ ý tưởng, thử một tình huống thực tế và chọn cách học
phù hợp với mình.
```

**Bước tiếp theo**

```text
Tiếp theo: Bài 1 — Giới thiệu bản thân
```

### Hành động

- Chính: `Bắt đầu Bài 1`
- Phụ: `Về trang chủ`

Khi màn hình này được mở:

```text
progress.onboardingComplete = true
```

---

# 3. Bài 1 — Giới thiệu bản thân

## 3.1 Thông tin chung

| Thuộc tính | Giá trị |
|---|---|
| ID | `lesson-001` |
| Số bài | `Bài 1` |
| Tiêu đề | `Giới thiệu bản thân` |
| Tiêu đề tiếng Anh | `Introduce yourself naturally` |
| Thời lượng | `20–25 phút` |
| Mục tiêu | Nói giới thiệu bản thân trong khoảng một phút bằng ít nhất bốn ý được kết nối |

## 3.2 Tiêu chí hoàn thành

Người học:

- Nói được ít nhất bốn ý về bản thân.
- Dùng ít nhất ba cụm từ mục tiêu.
- Thử nối ý bằng `and`, `also` hoặc `because`.
- Hoàn thành lượt nói; không cần đúng hoàn toàn về ngữ pháp.

Không chuyển các tiêu chí này thành điểm số hiển thị.

## 3.3 Thứ tự bài học

| Bước | Nội dung | Thời lượng gợi ý |
|---:|---|---:|
| 1 | Mục tiêu và bài mẫu | 3 phút |
| 2 | Năm thẻ cụm từ | 5 phút |
| 3 | Câu hỏi có hướng dẫn | 5 phút |
| 4 | Chuẩn bị | 2 phút |
| 5 | Nói trong một phút | 3 phút |
| 6 | Tự nhìn lại | 3 phút |
| 7 | Tóm tắt và bài tập ngắn | 2 phút |

## 3.4 Bài mẫu

**Hướng dẫn**

```text
Hãy đọc hoặc nghe bài mẫu. Chú ý cách các ý được nối với nhau.
```

**Bài mẫu**

```text
Hello, my name is Mai. I am currently working as a designer. In my free
time, I usually watch movies and meet my friends. I am interested in
photography. Recently, I have been learning to cook. One thing I want to
improve is my English because I want to feel more confident when I travel.
```

Tên `Mai` là dữ liệu mẫu, không được thay bằng tên thật trong source.

## 3.5 Cụm từ mục tiêu

| ID | Cụm từ | Ví dụ | Nghĩa ngắn |
|---|---|---|---|
| `lesson-001-phrase-01` | `I am currently...` | `I am currently working as a designer.` | Hiện tại mình đang... |
| `lesson-001-phrase-02` | `In my free time, I usually...` | `In my free time, I usually watch movies.` | Khi rảnh, mình thường... |
| `lesson-001-phrase-03` | `I am interested in...` | `I am interested in photography.` | Mình quan tâm đến... |
| `lesson-001-phrase-04` | `Recently, I have been...` | `Recently, I have been learning to cook.` | Gần đây, mình đang... |
| `lesson-001-phrase-05` | `One thing I want to improve is...` | `One thing I want to improve is my English.` | Một điều mình muốn cải thiện là... |

Mỗi thẻ cụm từ có:

- Nút `Hiện gợi ý` / `Ẩn gợi ý`
- Nút lưu cụm từ
- Trạng thái tự đánh giá: `Mới gặp`, `Đang luyện`, `Khá tự tin`

## 3.6 Câu hỏi có hướng dẫn

| Thứ tự | Câu hỏi | Câu mở đầu |
|---:|---|---|
| 1 | `What do you do?` | `I am currently...` |
| 2 | `What do you enjoy after work or school?` | `In my free time, I usually...` |
| 3 | `What are you interested in?` | `I am interested in...` |
| 4 | `What have you been learning recently?` | `Recently, I have been...` |
| 5 | `What is one goal you have?` | `One thing I want to improve is...` |

Mỗi câu hỏi:

- Hiển thị riêng.
- Có trường ghi từ khóa không bắt buộc.
- Cho phép mở câu mẫu.
- Không bắt buộc người học viết câu hoàn chỉnh trước khi nói.

## 3.7 Chuẩn bị

**Hướng dẫn**

```text
Hãy ghi vài từ khóa. Bạn không cần viết toàn bộ bài nói.
```

Các nhóm ý:

```text
Tên và điều bạn đang làm
Hoạt động lúc rảnh
Điều bạn quan tâm
Điều bạn học hoặc làm gần đây
Một mục tiêu
```

Từ nối gợi ý:

```text
and
also
but
because
recently
```

### Bộ đếm chuẩn bị

```text
Mặc định: 90 giây
Nút: Bắt đầu / Tạm dừng / Tiếp tục / Bỏ qua
```

## 3.8 Hoạt động nói

**Hướng dẫn**

```text
Hãy giới thiệu bản thân trong khoảng một phút.
Bạn có thể nhìn từ khóa và xin một gợi ý khi cần.
```

**Tiếng Anh**

```text
Introduce yourself in about one minute.
```

### Bộ đếm nói

```text
Mặc định: 60 giây
Nút: Bắt đầu / Tạm dừng / Tiếp tục / Thử lại / Bỏ qua
```

Khi hết giờ:

```text
Tốt lắm — bạn đã kết nối nhiều ý để giới thiệu bản thân.
```

Không:

- Chuyển bộ đếm sang màu đỏ.
- Phát âm thanh lớn.
- Tự động ghi âm.
- Hiển thị trạng thái thất bại.

## 3.9 Tự nhìn lại

**Câu hỏi**

```text
Điều nào đúng với bạn sau lượt nói?
```

Các lựa chọn có thể chọn nhiều:

```text
Mình đã nói được bốn ý.
Mình dùng được một vài cụm từ mới.
Mình cần thêm gợi ý để nối các ý.
Mình muốn thử lại với một chủ đề khác.
```

Trường không bắt buộc:

```text
Cụm từ mình muốn nhớ
Điều mình muốn thử ở lượt sau
```

## 3.10 Phản hồi

Phản hồi dành cho người học luôn theo thứ tự:

1. `Điểm bạn làm tốt`
2. `Một cách nói tự nhiên hơn`
3. `Một mục tiêu nhỏ cho lần sau`

Ví dụ:

```text
Bạn đã kết nối các ý rất rõ.

Thay vì “I very like movies”, bạn có thể nói:
“I really like movies.”

Lần sau, hãy thử thêm một lý do bằng “because”.
```

Không lưu ghi chú riêng hoặc điểm đánh giá của người hướng dẫn trong ứng dụng
công khai.

## 3.11 Tóm tắt

**Tiêu đề**

```text
Bạn đã hoàn thành Bài 1!
```

**Nội dung**

```text
Bạn đã giới thiệu bản thân bằng nhiều ý được kết nối. Đây là nền tảng để
bắt đầu một cuộc trò chuyện thật.
```

**Tiếng Anh**

```text
You introduced yourself with connected ideas. That is a real conversation skill.
```

### Bài tập không bắt buộc

Cho người học chọn một:

```text
A. Viết năm câu giới thiệu bản thân, mỗi câu dùng một cụm từ mục tiêu.
B. Nói lại bài giới thiệu hai lần; lượt thứ hai thêm and, also hoặc because.
C. Chuẩn bị ba câu hỏi để làm quen một người mới.
```

Nút:

- `Hoàn thành Bài 1`
- `Luyện lại`
- `Về trang chủ`

Khi hoàn thành:

```text
progress.completedLessonIds includes "lesson-001"
```

---

# 4. Mô hình dữ liệu tối thiểu

Tài liệu này mô tả ý nghĩa dữ liệu, không bắt buộc tên thuộc tính nội bộ phải
giống hoàn toàn nếu migration và backup vẫn tương thích.

```json
{
  "progress": {
    "onboardingStage": 0,
    "onboardingComplete": false,
    "lessonSteps": {
      "lesson-001": 0
    },
    "completedLessonIds": []
  },
  "answers": {
    "onboarding": {},
    "lesson001": {
      "guidedNotes": {},
      "preparationKeywords": {},
      "reflection": []
    }
  },
  "phrases": {
    "favorites": [],
    "confidence": {}
  }
}
```

Yêu cầu:

- Dữ liệu nhập tự do phải được escape trước khi render.
- Dữ liệu được lưu cục bộ trên thiết bị hiện tại.
- Backup phải có schema version và timestamp.
- Không thêm tên thật vào tên file backup.

---

# 5. Trạng thái giao diện bắt buộc

## 5.1 Đang tải

```text
Đang chuẩn bị nội dung...
```

## 5.2 Đã lưu

```text
Đã lưu trên thiết bị này.
```

Thông báo phải nhẹ và được công bố cho công nghệ hỗ trợ.

## 5.3 Không thể lưu

```text
Chưa thể lưu trên thiết bị này. Bạn vẫn có thể tiếp tục, nhưng tiến độ có
thể mất khi đóng trang.
```

## 5.4 Nội dung không tải được

```text
Chưa thể tải nội dung bài học. Hãy thử tải lại trang.
```

Hành động:

```text
Thử lại
Về trang chủ
```

## 5.5 Hoạt động được bỏ qua

```text
Đã bỏ qua. Bạn có thể quay lại bất cứ lúc nào.
```

---

# 6. Kiểm thử chấp nhận riêng

## Buổi bắt đầu

- [ ] Có đúng 9 giai đoạn theo thứ tự trong tài liệu.
- [ ] Tiếng Việt xuất hiện trước hoặc cùng lúc với câu luyện tiếng Anh.
- [ ] Người học có thể quay lại mà không mất lựa chọn.
- [ ] Các câu hỏi tùy chọn có nhãn `(không bắt buộc)`.
- [ ] Lựa chọn nhiều hoạt động đúng bằng bàn phím và cảm ứng.
- [ ] Ba mức hỗ trợ của hoạt động nói mở dần.
- [ ] Không có quyền truy cập microphone.
- [ ] Màn hình cuối đặt `onboardingComplete` và dẫn sang `lesson-001`.

## Bài 1

- [ ] Mục tiêu giao tiếp xuất hiện trước nội dung luyện tập.
- [ ] Có đủ 5 cụm từ, ví dụ và nghĩa ngắn.
- [ ] Câu hỏi dùng `What have you been learning recently?`.
- [ ] Bộ đếm chuẩn bị và bộ đếm nói có thể tạm dừng hoặc bỏ qua.
- [ ] Hết giờ không tạo trạng thái thất bại.
- [ ] Phản hồi bắt đầu bằng một điểm mạnh.
- [ ] Hoàn thành bài thêm `lesson-001` đúng một lần vào danh sách.

## Nội dung và quyền riêng tư

- [ ] Toàn bộ tiếng Việt có dấu đúng.
- [ ] Nội dung tiếng Anh có `lang="en"`.
- [ ] Không có tên thật, câu trả lời thật hoặc ghi chú riêng trong source.
- [ ] Không có điểm số hiển thị cho người học.
- [ ] Không có nội dung gây áp lực về bài tập hoặc tiến độ.

