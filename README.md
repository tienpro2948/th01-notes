# TH01 — Ứng dụng ghi chú (React Native + Expo)

https://snack.expo.dev/@tienprosieucap/th01-notes

Bài tập TH01: xây dựng ứng dụng ghi chú trên React Native (Expo), có lưu dữ liệu cục bộ bằng AsyncStorage và điều hướng bằng React Navigation.

## Chức năng

- Danh sách ghi chú (FlatList), hiển thị tiêu đề + nội dung rút gọn + thời gian cập nhật
- Thêm ghi chú mới bằng nút `+` ở góc dưới bên phải
- Xem chi tiết ghi chú
- Sửa ghi chú
- Xóa ghi chú (có hộp thoại xác nhận)
- Dữ liệu lưu bằng AsyncStorage, key `notes` — tắt app mở lại vẫn còn

## Công nghệ

- React Native + Expo
- React Navigation (`@react-navigation/native`, `@react-navigation/native-stack`)
- `@react-native-async-storage/async-storage`

## Cấu trúc thư mục

```
th01-notes/
├─ App.js                        # Stack Navigator: NoteList → NoteDetail → NoteForm
├─ package.json
├─ app.json
└─ src/
   ├─ screens/
   │  ├─ NoteListScreen.js       # Danh sách ghi chú
   │  ├─ NoteDetailScreen.js     # Chi tiết + nút Sửa / Xóa
   │  └─ NoteFormScreen.js       # Thêm mới / chỉnh sửa ghi chú
   ├─ storage/
   │  └─ notesStorage.js         # loadNotes / saveNotes / addNote / updateNote / deleteNote
   └─ theme/
      └─ colors.js               # Bảng màu dùng chung
```

## Cài đặt và chạy

```bash
npm install
npx expo start
```

Quét mã QR bằng ứng dụng **Expo Go** trên điện thoại (hoặc bấm `a` để mở trên Android Emulator).

Nếu điện thoại khác mạng với máy tính:

```bash
npx expo start --tunnel
```

## Kiểm thử

1. Mở app → màn hình "Ghi chú" hiện danh sách trống (lần đầu)
2. Bấm nút `+` → nhập tiêu đề + nội dung → bấm "Lưu ghi chú"
3. Ghi chú mới xuất hiện đầu danh sách
4. Bấm vào ghi chú → xem chi tiết
5. Bấm "Sửa" → đổi nội dung → "Lưu thay đổi" → nội dung được cập nhật
6. Bấm "Xóa" → xác nhận → ghi chú bị xóa khỏi danh sách
7. Tắt app rồi mở lại → dữ liệu vẫn còn

## Tác giả

Sinh viên thực hiện bài tập TH01 — React Native + Expo.
