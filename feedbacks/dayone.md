# Ôn lại từ và cụm từ — Buổi đầu tiên

## Mục đích

Tài liệu này chứa những từ, cụm từ và cách nói được ghi lại trong `Buổi bắt
đầu` để người học ôn lại sau buổi học.

Đây không phải là:

- Bảng chấm điểm.
- Danh sách tất cả lỗi sai.
- Ghi chú đánh giá riêng của người hướng dẫn.
- Bản chép lại toàn bộ cuộc trò chuyện.

Chỉ giữ những nội dung ngắn, hữu ích và có thể dùng lại trong giao tiếp.

Phần ôn tập hoàn chỉnh kết hợp các ghi chú này với `Bài 1 — Giới thiệu bản
thân` được mô tả tại [`bai1-review.md`](bai1-review.md).

> Không commit tên thật, câu chuyện riêng tư hoặc thông tin nhận dạng. Nếu một
> ví dụ đến từ cuộc trò chuyện thật, hãy đổi thành ngữ cảnh chung trước khi đưa
> vào repository.

---

# 1. Thiết kế trải nghiệm

## Tên hiển thị

```text
Ôn lại từ & cụm từ
```

## Mô tả

```text
Những cách nói hữu ích mình đã gặp trong buổi đầu tiên.
Mỗi lần chỉ cần ôn vài cụm từ nhé.
```

## Vị trí trong website

```text
Luyện tập
└── Ôn lại từ & cụm từ
    └── Buổi đầu tiên
```

Có thể thêm lối tắt từ màn hình hoàn thành `Buổi bắt đầu`:

```text
[Ôn lại cụm từ] [Bắt đầu Bài 1]
```

## Nguyên tắc

- Mỗi lượt chỉ hiển thị từ 3 đến 5 thẻ.
- Ưu tiên cụm từ có thể dùng lại, không ưu tiên từ hiếm.
- Tiếng Anh là nội dung chính; nghĩa tiếng Việt được mở khi cần.
- Không dùng màu đỏ hoặc nhãn `Sai`.
- Không bắt buộc người học nhớ chính xác ngay lần đầu.
- Không tự động phát âm thanh.
- Không yêu cầu hoặc lưu bản ghi âm.

---

# 2. Nhóm nội dung

Mỗi ghi chú thuộc đúng một nhóm.

## `useful`

Tên hiển thị:

```text
Cụm từ hữu ích
```

Dùng cho từ hoặc cụm từ mới có thể sử dụng trong nhiều cuộc trò chuyện.

Ví dụ minh họa:

```text
in my free time
```

## `natural`

Tên hiển thị:

```text
Cách nói tự nhiên hơn
```

Dùng khi người học đã truyền đạt được ý nhưng có một cách diễn đạt tự nhiên
hơn.

Hiển thị theo hướng cải thiện:

```text
Bạn đã diễn đạt:
[original]

Cách nói tự nhiên hơn:
[suggestion]
```

Không dùng:

```text
Sai:
Đáp án đúng:
```

## `repair`

Tên hiển thị:

```text
Cụm từ giúp nói tiếp
```

Dùng cho những câu giúp người học xử lý khi chưa nghe rõ hoặc chưa nhớ từ.

Ví dụ minh họa:

```text
Could you say that again?
Let me think for a moment.
How do you say ... in English?
```

## `pronunciation`

Tên hiển thị:

```text
Phát âm cần luyện
```

Chỉ dùng khi phát âm ảnh hưởng đến khả năng hiểu.

Không cần ký hiệu IPA nếu người học chưa quen. Có thể dùng:

- Từ được nhấn.
- Cách chia âm tiết đơn giản.
- Một từ quen thuộc để so sánh.
- Nút nghe mẫu trong phiên bản tương lai.

---

# 3. Thiết kế thẻ ôn tập

## Mặt trước

```text
┌──────────────────────────────────────┐
│ CỤM TỪ HỮU ÍCH                      │
│                                      │
│ in my free time                      │
│                                      │
│ [Hiện nghĩa]                         │
│                                      │
│ ○ Mới gặp  ○ Đang luyện  ○ Khá tự tin│
└──────────────────────────────────────┘
```

Mặt trước gồm:

- Nhãn nhóm.
- Từ hoặc cụm từ tiếng Anh.
- Nút `Hiện nghĩa`.
- Trạng thái tự đánh giá bằng từ, không bằng điểm số.

## Mặt mở rộng

```text
┌──────────────────────────────────────┐
│ in my free time                      │
│ Khi rảnh                             │
│                                      │
│ In my free time, I usually read.     │
│                                      │
│ Thử nói: Khi rảnh, bạn thường làm gì?│
│                                      │
│ [Ẩn nghĩa] [Lưu cụm từ]              │
└──────────────────────────────────────┘
```

Mặt mở rộng có thể gồm:

- Nghĩa tiếng Việt ngắn.
- Một câu ví dụ tự nhiên.
- Một câu hỏi hoặc nhiệm vụ luyện tập.
- Ghi chú sử dụng, chỉ khi thật sự cần.

Không đưa giải thích ngữ pháp dài vào thẻ.

## Thẻ “Cách nói tự nhiên hơn”

```text
┌──────────────────────────────────────┐
│ CÁCH NÓI TỰ NHIÊN HƠN               │
│                                      │
│ Bạn đã diễn đạt:                     │
│ [original wording]                   │
│                                      │
│ Có thể nói:                          │
│ [natural alternative]                │
│                                      │
│ [Thử với câu của bạn]                │
└──────────────────────────────────────┘
```

Chỉ lưu `original wording` khi:

- Không chứa thông tin riêng tư.
- Người học đồng ý ôn lại cách nói đó.
- Cụm từ đủ ngắn để không biến thành bản chép cuộc trò chuyện.

Nếu không phù hợp, chỉ lưu phiên bản tự nhiên.

---

# 4. Luồng ôn tập

## Bước 1 — Chọn một nhóm nhỏ

```text
Hôm nay mình ôn 3 cụm từ nhé.
```

Ưu tiên theo thứ tự:

1. Cụm từ chưa ôn.
2. Cụm từ có trạng thái `Mới gặp`.
3. Cụm từ `Đang luyện`.
4. Cụm từ đã lâu chưa xem.

## Bước 2 — Nhận biết

Hiển thị cụm từ và hỏi:

```text
Bạn còn nhớ cụm từ này dùng khi nào không?
```

Hành động:

```text
[Mình nhớ] [Hiện gợi ý]
```

Không đánh dấu thất bại khi người học mở gợi ý.

## Bước 3 — Xem ví dụ

Hiển thị nghĩa và một câu mẫu:

```text
In my free time, I usually read.
```

## Bước 4 — Tạo một câu mới

```text
Hãy thử dùng cụm từ này với ý của bạn.
Bạn có thể nói, không cần nhập câu trả lời.
```

Nếu cần trường ghi chú:

```text
Ghi vài từ để nhớ (không bắt buộc)
```

## Bước 5 — Tự đánh giá

```text
Bạn cảm thấy thế nào với cụm từ này?
```

Lựa chọn:

```text
Mới gặp
Đang luyện
Khá tự tin
```

## Bước 6 — Hoàn thành lượt ôn

```text
Bạn vừa ôn 3 cụm từ từ buổi đầu tiên.
Chọn một cụm từ để thử dùng trong Bài 1 nhé.
```

Hành động:

```text
[Ôn thêm] [Tiếp tục Bài 1]
```

---

# 5. Cấu trúc mỗi ghi chú

Mỗi mục cần có:

| Trường | Bắt buộc | Mục đích |
|---|---|---|
| `id` | Có | ID ổn định |
| `category` | Có | Nhóm nội dung |
| `phrase` | Có | Từ hoặc cụm từ tiếng Anh |
| `meaningVi` | Có | Nghĩa tiếng Việt ngắn |
| `example` | Có | Một câu ví dụ tự nhiên |
| `practicePromptVi` | Có | Nhiệm vụ luyện tập bằng tiếng Việt |
| `usageNoteVi` | Không | Ghi chú dùng từ ngắn |
| `relatedPhrases` | Không | Tối đa ba cách nói liên quan trên cùng một thẻ |
| `original` | Không | Cách diễn đạt ban đầu đã được làm sạch |
| `sourceStage` | Có | Giai đoạn tạo ra ghi chú |

## JSON đề xuất

```json
{
  "reviewSets": [
    {
      "id": "day-one",
      "title": "Buổi đầu tiên",
      "description": "Những cách nói hữu ích mình đã gặp trong buổi đầu tiên.",
      "items": [
        {
          "id": "day-one-001",
          "category": "useful",
          "phrase": "[English phrase]",
          "meaningVi": "[Nghĩa tiếng Việt ngắn]",
          "example": "[Short natural example]",
          "practicePromptVi": "[Câu hỏi hoặc nhiệm vụ ngắn]",
          "usageNoteVi": "",
          "original": "",
          "sourceStage": "warmup"
        }
      ]
    }
  ]
}
```

`sourceStage` dùng một trong các giá trị:

```text
warmup
goals
blockers
speaking
roleplay
preferences
reflection
```

---

# 6. Các cụm từ ghi lại trong buổi đầu tiên

Các ghi chú gốc đã được:

- Sửa chính tả và ngữ pháp.
- Viết lại thành cách nói tự nhiên, phù hợp với người mới học.
- Nhóm các cụm từ có cùng mục đích.
- Thay tên và tuổi thật bằng placeholder.

## Bộ ưu tiên — ôn trước

Mỗi lượt chọn 3–5 thẻ từ bộ này.

### 1. Hỏi thông tin cơ bản

```yaml
id: day-one-001
category: useful
phrase: "What do you do for a living?"
meaningVi: "Bạn làm nghề gì?"
example: "What do you do for a living? — I work as a freelancer."
practicePromptVi: "Hãy hỏi nghề nghiệp của một người."
usageNoteVi: "Dùng “for a living”, không dùng “for living”."
relatedPhrases:
  - "What is your name?"
  - "How old are you?"
original: "What do you do for living?"
sourceStage: warmup
```

### 2. Giới thiệu công việc

```yaml
id: day-one-002
category: natural
phrase: "I'm currently working as a freelancer."
meaningVi: "Hiện tại mình đang làm việc tự do."
example: "I'm currently working as a freelancer in business."
practicePromptVi: "Hãy nói một câu về công việc hiện tại của bạn."
usageNoteVi: "“Freelancer” tự nhiên hơn “business freelancer”. Có thể thêm lĩnh vực sau đó."
relatedPhrases:
  - "My name is [your name]."
  - "I'm [your age] years old."
original: "I'm currently working as a business freelancer."
sourceStage: warmup
```

### 3. Nói về thời gian rảnh

```yaml
id: day-one-003
category: useful
phrase: "In my free time, I usually..."
meaningVi: "Khi rảnh, mình thường..."
example: "In my free time, I usually practise kendo."
practicePromptVi: "Hãy hoàn thành câu bằng một hoạt động bạn thường làm."
usageNoteVi: "Có thể hỏi: “What do you enjoy doing after work or school?”"
relatedPhrases:
  - "What are your hobbies?"
  - "What do you enjoy doing after work or school?"
original: "What is your hobby? / In my free time, I usually..."
sourceStage: warmup
```

### 4. `enjoy` và `interested in`

```yaml
id: day-one-004
category: useful
phrase: "enjoy + V-ing"
meaningVi: "Thích làm một hoạt động"
example: "I enjoy practising kendo."
practicePromptVi: "Hãy nói một hoạt động bạn thích bằng “I enjoy...”."
usageNoteVi: "Sau “enjoy” dùng động từ thêm -ing."
relatedPhrases:
  - "interested in + noun"
  - "interested in + V-ing"
  - "I'm interested in learning about investing."
original: "enjoy + Ving / interested in + Vin"
sourceStage: warmup
```

### 5. Các hoạt động thường ngày

```yaml
id: day-one-005
category: natural
phrase: "go out for drinks with my friends"
meaningVi: "Đi uống gì đó với bạn bè"
example: "After work, I sometimes go out for drinks with my friends."
practicePromptVi: "Chọn một hoạt động và nói bạn thường làm khi nào."
usageNoteVi: "Dùng “go out for drinks”, “go out for dinner” và “play the guitar”."
relatedPhrases:
  - "go out for dinner with my friends"
  - "play the guitar"
  - "scroll through TikTok"
original: "go for a drinking with friends / play guitars / go for diner / scroll TikTok"
sourceStage: warmup
```

### 6. Nói về điều đang học gần đây

```yaml
id: day-one-006
category: natural
phrase: "What have you been learning recently?"
meaningVi: "Gần đây bạn đang học gì?"
example: "I've been learning Chinese recently."
practicePromptVi: "Hãy nói một điều bạn đang học hoặc luyện tập gần đây."
usageNoteVi: "“What have you been learning recently?” tự nhiên hơn “What are you learning recently?”"
relatedPhrases:
  - "I've been learning Chinese."
  - "Recently, I've been learning Chinese."
original: "What are you learning recently? / Learning Chinese."
sourceStage: speaking
```

### 7. Nói về chụp ảnh và kỷ niệm

```yaml
id: day-one-007
category: natural
phrase: "I take photos to capture memories."
meaningVi: "Mình chụp ảnh để lưu giữ kỷ niệm."
example: "I like visiting art museums and taking photos to capture memories."
practicePromptVi: "Hãy nói bạn thường chụp ảnh ở đâu hoặc khi nào."
usageNoteVi: "“take photos” dùng động từ số nhiều; “photography” là danh từ chỉ hoạt động/nhiếp ảnh."
relatedPhrases:
  - "I'm interested in photography."
  - "I like visiting art museums."
  - "I like visiting pagodas."
original: "Take photograpgy for keep the memories / art museum, pogoda"
sourceStage: speaking
```

### 8. Nêu lợi ích của một sở thích

```yaml
id: day-one-008
category: natural
phrase: "I practise kendo to improve my health."
meaningVi: "Mình tập kendo để cải thiện sức khỏe."
example: "I practise kendo because it helps improve my health and makes me feel better."
practicePromptVi: "Hãy nói một sở thích và lý do hoạt động đó có ích cho bạn."
usageNoteVi: "Dùng “to + verb” hoặc “because” để nêu lý do."
relatedPhrases:
  - "It helps improve my health."
  - "It makes me feel better."
original: "practicing kendo improve my health / it makes my mood better"
sourceStage: speaking
```

### 9. Tiếp tục hoặc kết thúc câu trả lời

```yaml
id: day-one-009
category: repair
phrase: "Anything else?"
meaningVi: "Còn gì nữa không?"
example: "Anything else? — No, that's it. / I also practise kendo."
practicePromptVi: "Hãy chọn cách kết thúc hoặc thêm một ý."
usageNoteVi: "Dùng “No, that's it” để kết thúc; dùng “I also...” để thêm thông tin."
relatedPhrases:
  - "No, that's it."
  - "I also..."
original: "anything else / No that's it / I also do..."
sourceStage: roleplay
```

### 10. Xin người khác nói lại

```yaml
id: day-one-010
category: repair
phrase: "I can't hear you clearly."
meaningVi: "Mình không nghe rõ lời bạn nói."
example: "I can't hear you clearly. Could you say that again?"
practicePromptVi: "Hãy dùng cụm từ này để xin người khác lặp lại."
usageNoteVi: "“Could you say that again?” lịch sự và giúp cuộc trò chuyện tiếp tục."
relatedPhrases:
  - "Could you say that again?"
  - "Could you speak a little more slowly?"
original: "I can not hear you clearly."
sourceStage: roleplay
```

## Bộ bổ sung — dùng trong Bài 1

Ba nhóm sau phù hợp với phần mở đầu hoặc kết thúc `Bài 1`, không cần xuất hiện
trong lượt ôn đầu tiên.

### Yêu cầu giới thiệu bản thân

```yaml
id: day-one-extra-001
category: useful
phrase: "Could you introduce yourself?"
meaningVi: "Bạn có thể giới thiệu về bản thân không?"
example: "Could you introduce yourself in a few sentences?"
practicePromptVi: "Hãy chọn một câu để mời người khác giới thiệu bản thân."
usageNoteVi: "“Tell me about yourself” tự nhiên trong hội thoại hoặc phỏng vấn."
relatedPhrases:
  - "Tell me about yourself."
original: "Can you introduce yourselft?"
sourceStage: roleplay
```

### Khuyên ai đó nghỉ ngơi

```yaml
id: day-one-extra-002
category: useful
phrase: "You should get some rest."
meaningVi: "Bạn nên nghỉ ngơi một chút."
example: "You look tired. You should get some rest."
practicePromptVi: "Hãy đưa lời khuyên cho một người đang mệt."
usageNoteVi: "“Take a nap” là ngủ một giấc ngắn; “get some rest” có nghĩa rộng hơn."
relatedPhrases:
  - "You should take a nap."
original: "You should take a nap/rest."
sourceStage: reflection
```

### Tập trung cải thiện bản thân

```yaml
id: day-one-extra-003
category: natural
phrase: "I'm focusing on improving myself."
meaningVi: "Mình đang tập trung cải thiện bản thân."
example: "I'm focusing on improving myself by learning English and Chinese."
practicePromptVi: "Hãy nói một điều bạn đang học để cải thiện bản thân."
usageNoteVi: "Dùng “focus on + V-ing”. “Focus on yourself” thường là lời khuyên dành cho người khác."
relatedPhrases:
  - "I'm focusing on learning English."
  - "I'm also learning Chinese."
  - "I'm interested in learning languages."
original: "Focus on yourself — learning English and Chinese."
sourceStage: goals
```

## Các quyết định làm sạch nội dung

- `pogoda` đã được sửa thành `pagoda`.
- Khi nói về sở thích, dùng `learning about investing` thay cho
  `financial investment`.
- Khi nói về mục tiêu cá nhân, dùng `I'm focusing on improving myself` thay cho
  câu mệnh lệnh `Focus on yourself`.

---

# 7. Trạng thái lưu trên thiết bị

Nội dung cụm từ chung nằm trong `content.json`. Trạng thái cá nhân chỉ lưu trong
trình duyệt.

```json
{
  "phraseReview": {
    "day-one-001": {
      "confidence": "new",
      "favorite": false,
      "lastReviewedAt": null,
      "reviewCount": 0
    }
  }
}
```

Giá trị `confidence`:

| Value | Nhãn |
|---|---|
| `new` | Mới gặp |
| `practising` | Đang luyện |
| `confident` | Khá tự tin |

Không lưu:

- Bản ghi âm.
- Điểm phát âm tự động.
- Số lần trả lời sai.
- Chuỗi ngày học gây áp lực.

---

# 8. Quy tắc chọn nội dung từ ghi chú thật

Giữ lại một ghi chú khi nó:

- Có thể dùng lại trong một tình huống khác.
- Giúp người học diễn đạt ý rõ hơn.
- Giúp tiếp tục cuộc trò chuyện.
- Xuất hiện nhiều lần trong buổi học.
- Liên quan đến mục tiêu của Bài 1.

Bỏ qua một ghi chú khi nó:

- Chỉ là lỗi đánh máy.
- Chứa thông tin cá nhân.
- Quá dài hoặc phụ thuộc hoàn toàn vào câu chuyện riêng.
- Chỉ xuất hiện một lần và không ảnh hưởng đến giao tiếp.
- Cần một bài giải thích ngữ pháp dài mới có ích.

Khi chuyển một lỗi thành thẻ ôn:

```text
Ưu tiên: cách nói hữu ích
Không ưu tiên: nhắc lại lỗi
```

Ví dụ:

```text
Không nên đặt tiêu đề: Lỗi dùng “very like”
Nên đặt tiêu đề: Cách nói “really like”
```

---

# 9. Kiểm thử chấp nhận

- [ ] Trang có tên `Ôn lại từ & cụm từ`.
- [ ] Bộ `Buổi đầu tiên` chỉ chứa nội dung đã được làm sạch.
- [ ] Mỗi mục có cụm từ, nghĩa ngắn, ví dụ và nhiệm vụ luyện tập.
- [ ] Mỗi lượt mặc định có từ 3 đến 5 mục.
- [ ] Người học có thể mở và ẩn nghĩa tiếng Việt.
- [ ] Trạng thái dùng nhãn `Mới gặp`, `Đang luyện`, `Khá tự tin`.
- [ ] Mở gợi ý không tạo trạng thái thất bại.
- [ ] Người học có thể lưu một cụm từ yêu thích.
- [ ] Tiến độ ôn tồn tại sau khi tải lại trang.
- [ ] Không có tên thật hoặc nội dung riêng tư trong source.
- [ ] Không có điểm số hoặc bộ đếm lỗi hiển thị.
- [ ] Có lối đi tiếp sang `Bài 1 — Giới thiệu bản thân`.
