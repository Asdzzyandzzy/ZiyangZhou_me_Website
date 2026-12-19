import type { LocalizedText } from "@/lib/i18n";

type Honor = {
  name: LocalizedText;
  session: LocalizedText;
  amount?: LocalizedText;
};

export const honors: Honor[] = [
  {
    name: {
      en: "Faculty of Science International Student Scholarship",
      zh: "理学院国际学生奖学金"
    },
    session: { en: "2026 Winter Session", zh: "2026 冬季学年" },
    amount: { en: "CAD 8,000", zh: "8,000 加元" }
  },
  {
    name: { en: "Dean's List", zh: "院长荣誉榜（Dean's List）" },
    session: { en: "2023–24 Winter Session", zh: "2023–24 冬季学年" }
  }
];
