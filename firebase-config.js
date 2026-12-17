// פרטי פרויקט Firebase (לא סודיים – ההגנה היא ב-Rules)
export const firebaseConfig = {
  apiKey: "AIzaSyDMr4v1oJ07-rEpic7cjQKDoHhQFZCrT3c",
  authDomain: "yoman-ovdim.firebaseapp.com",
  projectId: "yoman-ovdim",
  storageBucket: "yoman-ovdim.firebasestorage.app",
  messagingSenderId: "237416912867",
  appId: "1:237416912867:web:7795a9fd9bef16765e72d6"
};

// השם שמופיע ב"שלום ..." לפי האימייל (באותיות קטנות). מי שלא ברשימה יראה "שלום סאמר".
export const names = {
  "samer@example.com": "סאמר",
  "salah@example.com": "סלאח",
  "sleman@example.com": "סלימאן",
};

// בעלים: תמיד מנהלים (חייב להתאים לרשימה ב-Firestore Rules)
export const owners = ["sleman@example.com", "samer@example.com"];

// רק החשבון הזה רואה את לשונית "מנהל"
export const superAdmin = "sleman@example.com";

// בהפעלה הראשונה נכנסים לרשימת החשבונות כ"אחראי". אחרי זה מנהלים חשבונות בלשונית "מנהל"
export const foremen = ["salah@example.com"];

// הודעה שמוצגת למי שנכנס עם חשבון לא מורשה
export const allowedNote = "פנה למי שהתקין את האפליקציה.";
