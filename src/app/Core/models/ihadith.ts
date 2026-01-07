
export interface LanguageInfo {
  title: string;
  author: string;
  introduction: string;
}

export interface Metadata {
  length: number;
  arabic: LanguageInfo;
  english: LanguageInfo;
}

 export interface ResponseData {
  id: number;
  metadata: Metadata;
  totalChapters: number;
  totalHadiths: number;
}

export interface IHadith {
  res: ResponseData;
}