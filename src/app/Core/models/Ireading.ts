export interface Ayah {
  ayahNumber: number;
  text: string;
  
}

export interface IReading {
  id: number;
  name: string;
  audioUrl: string;
  ayat: Ayah[];
}