# JLPT Coach - Nền Tảng Luyện Thi JLPT

Ứng dụng web giúp người dùng luyện thi JLPT với các đề thi chính thức, hệ thống chấm điểm tự động và phân tích tiến độ học tập.

## ✨ Tính Năng Chính

- 🎯 **Đề thi chính thức**: Tập hợp đầy đủ các đề thi JLPT từ N5 đến N1
- ⏱️ **Timer thực tế**: Mô phỏng thời gian thi như kỳ thi thật
- 🏆 **Chấm điểm tự động**: Hệ thống chấm điểm theo chuẩn JLPT 180 điểm
- 📚 **Quản lý từ vựng**: Đánh dấu và ôn tập từ vựng khó
- 📊 **Phân tích tiến độ**: Biểu đồ trực quan về lịch sử làm bài
- 📱 **Responsive**: Hỗ trợ mọi thiết bị

## 🛠️ Công Nghệ Sử Dụng

- **React 18** - Framework chính
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **Radix UI** - UI components
- **Recharts** - Data visualization
- **Lucide React** - Icons

## 🚀 Hướng Dẫn Cài Đặt

### Yêu Cầu Hệ Thống

- Node.js 18+ 
- npm hoặc yarn
- Git

### Bước 1: Tải Source Code

#### Cách 1: Tải từ File Manager (Khuyến nghị)

1. **Tạo file ZIP từ toàn bộ project:**
   - Chọn tất cả các file và folder trong project
   - Nhấn chuột phải → "Compress" hoặc "Add to ZIP"
   - Đặt tên: `jlpt-coach-source.zip`

2. **Download file ZIP về máy tính**

3. **Giải nén và mở project:**
   ```bash
   # Giải nén file ZIP
   unzip jlpt-coach-source.zip
   cd jlpt-coach-source
   ```

#### Cách 2: Copy thủ công (Nếu không tạo được ZIP)

1. **Tạo folder mới:**
   ```bash
   mkdir jlpt-coach
   cd jlpt-coach
   ```

2. **Copy từng file theo cấu trúc:**
   ```
   jlpt-coach/
   ├── App.tsx
   ├── main.tsx
   ├── index.html
   ├── package.json
   ├── vite.config.ts
   ├── tsconfig.json
   ├── tsconfig.node.json
   ├── tailwind.config.js
   ├── postcss.config.js
   ├── eslint.config.js
   ├── README.md
   ├── components/
   │   ├── [copy tất cả files trong components/]
   ├── styles/
   │   └── globals.css
   └── guidelines/
       └── Guidelines.md
   ```

### Bước 2: Cài Đặt Dependencies

```bash
# Sử dụng npm
npm install

# Hoặc sử dụng yarn
yarn install

# Hoặc sử dụng pnpm
pnpm install
```

### Bước 3: Chạy Development Server

```bash
# Sử dụng npm
npm run dev

# Hoặc sử dụng yarn  
yarn dev

# Hoặc sử dụng pnpm
pnpm dev
```

Ứng dụng sẽ chạy tại: `http://localhost:5173`

### Bước 4: Build cho Production (Tùy chọn)

```bash
# Build project
npm run build

# Preview build
npm run preview
```

## 📁 Cấu Trúc Project

```
jlpt-coach/
├── public/                 # Static assets
├── components/            # React components
│   ├── ui/               # Reusable UI components (Shadcn/ui)
│   ├── figma/            # Figma imported components
│   ├── Header.tsx        # Navigation header
│   ├── LevelSelection.tsx # Level selection page
│   ├── ExamsByLevel.tsx  # Exams by level page  
│   ├── ExamInterface.tsx # Exam taking interface
│   ├── ExamResults.tsx   # Results display
│   ├── VocabularyReview.tsx # Vocabulary review
│   └── HistoryAnalysis.tsx # Progress analysis
├── styles/
│   └── globals.css       # Global styles + Tailwind config
├── App.tsx               # Main app component
├── main.tsx              # Entry point
└── index.html            # HTML template
```

## 🎮 Sử Dụng Ứng Dụng

1. **Trang chủ**: Xem tổng quan và chọn "Bắt đầu luyện thi"
2. **Chọn cấp độ**: Chọn level từ N5 đến N1 phù hợp với trình độ
3. **Chọn đề thi**: Chọn đề thi cụ thể theo năm và tháng
4. **Làm bài thi**: Hoàn thành bài thi với timer thực tế
5. **Xem kết quả**: Xem điểm số và phân tích chi tiết
6. **Ôn tập từ vựng**: Review các từ vựng đã đánh dấu
7. **Phân tích tiến độ**: Xem lịch sử và biểu đồ tiến bộ

## 🔧 Scripts Có Sẵn

- `npm run dev` - Chạy development server
- `npm run build` - Build project cho production  
- `npm run preview` - Preview production build
- `npm run lint` - Kiểm tra lỗi code với ESLint

## 🎨 Customization

### Thay Đổi Theme Colors

Chỉnh sửa trong `/styles/globals.css`:

```css
:root {
  --primary: #030213;     /* Màu chính */
  --secondary: #ececf0;   /* Màu phụ */  
  --background: #ffffff;  /* Màu nền */
  /* ... */
}
```

### Thêm Đề Thi Mới

Thêm data vào `/components/ExamsByLevel.tsx`:

```typescript
const examData = [
  {
    id: "2025-12-n3",
    year: "2025", 
    month: "Tháng 12",
    level: "N3",
    title: "JLPT N3 - Tháng 12, 2025",
    // ...
  }
];
```

## ❗ Troubleshooting

### Lỗi "Module not found"

```bash
# Xóa node_modules và reinstall
rm -rf node_modules package-lock.json
npm install
```

### Lỗi Tailwind CSS

```bash
# Restart development server
npm run dev
```

### Lỗi TypeScript

```bash
# Check TypeScript errors
npx tsc --noEmit
```

### Port đã được sử dụng

```bash
# Sử dụng port khác
npm run dev -- --port 3000
```

## 📝 Notes

- Project sử dụng **Tailwind CSS v4** (latest)
- UI components từ **Shadcn/ui** 
- Font mặc định từ system fonts
- Responsive design cho mobile và desktop
- Data được mock (chưa có backend thật)

## 🆘 Hỗ Trợ

Nếu gặp vấn đề trong quá trình setup:

1. **Kiểm tra version Node.js**: `node --version` (cần >= 18.0.0)
2. **Clear cache**: `npm cache clean --force`
3. **Reinstall dependencies**: `rm -rf node_modules && npm install`
4. **Check port conflicts**: Thử port khác nếu 5173 đã được sử dụng

## 🔄 Cập Nhật

Để cập nhật dependencies:

```bash
# Update all packages
npm update

# Check outdated packages  
npm outdated
```

---

**🎌 Chúc bạn luyện thi JLPT thành công!**