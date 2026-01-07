export interface IHadith {
  id: number;
  idInBook: number;
  chapterId: number;
  bookId: number;
  arabic: string;
  englishNarrator: string;
  englishText: string;
  additionalInfo: string;
  chapterArabic: string;
  chapterEnglish: string;
}

export interface IHadithsData {
  data: IHadith[];
  pageNumber: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface IChapterWithHadiths {
  bookArabicTitle: string;
  bookEnglishTitle: string;
  chapterArabic: string;
  chapterEnglish: string;
  totalHadiths: number;
  hadiths: IHadithsData;
}
