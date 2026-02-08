# מערכת ניהול מתנדבות | Volunteer Management System

מערכת לניהול והצגה בזמן אמת של הצטרפות מתנדבות, כולל סיווג לפי תחומי עניין וחישוב נתונים סטטיסטיים.

## תכונות עיקריות

### 📋 טופס הזנת מתנדבת
- שדה שם המתנדבת
- בחירת תחומי עניין מרובים (checkbox)
- ולידציה לפני שמירה

### 📊 תצוגה בזמן אמת
- מונה מתנדבות שמתעדכן אוטומטית
- אחוז התקדמות מתוך יעד של 100 מתנדבות
- רשימה כרונולוגית של מצטרפות חדשות
- סיווג לפי תחומי עניין

### 🎨 עיצוב מקצועי
- ממשק נקי וקריא
- תמיכה במצב כהה ובהיר
- תמיכה מלאה בעברית (RTL)
- אנימציות ומעברים חלקים

## מבנה הפרויקט

```
├── app/
│   ├── page.tsx          # דף ראשי - מרכיב הדשבורד
│   ├── layout.tsx        # תבנית ראשית עם תמיכה בעברית
│   └── globals.css       # עיצוב גלובלי ונושא צבעים
├── components/ui/        # רכיבי UI מ-shadcn
└── README.md            # תיעוד
```

### ארכיטקטורה

**הפרדת אחריות:**
- **Logic**: ניהול state ב-React hooks (useState)
- **UI**: רכיבים מודולריים עם shadcn/ui
- **Data**: מבנה נתונים ברור עם TypeScript types

**תחומי עניין:**
1. מועדוניות שבת
2. מועדוניות אמצע שבוע
3. התנדבות פרטית אחה"צ
4. פעילויות טיולים וימי כיף

## הוראות הרצה

### התקנה מקומית

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### פרסום לייצור

```bash
npm run build
npm start
```

## הרחבות עתידיות

המערכת מוכנה להרחבה קלה:
- ✅ שמירת נתונים ב-LocalStorage
- ✅ התחברות למסד נתונים (Supabase/Neon)
- ✅ ייצוא דוחות לאקסל
- ✅ שליחת התראות למתנדבות
- ✅ מערכת אישורים והרשאות
- ✅ ניתוח נתונים מתקדם

## טכנולוגיות

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

---

Created with ❤️ by v0
