import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IChapterWithHadiths } from '../../models/ichapter-with-hadiths';

@Injectable({
  providedIn: 'root',
})
export class HadithService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';
  

  //#region AbuDawud

  GetHadithAbuDawud(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/AbuDawud/book/AbuDawud`);
  }
  GetHadithAbuDawudchapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/AbuDawud/chapters`);
  }
// في الـ HadithService
GetHadithAbuDawudchapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<IChapterWithHadiths> {
  return this.httpClient.get<IChapterWithHadiths>(
    `${this.apiUrl}/AbuDawud/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}

  //#endregion
  //#region Tirmidhi
  GetHadithTirmidhi(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Tirmidhi/book/Tirmidhi`);
  }
    GetHadithTirmidhichapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Tirmidhi/chapters`);
  }
GetHadithTirmidhichapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<any> {
  return this.httpClient.get(`${this.apiUrl}/Tirmidhi/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}
  //#endregion
  //#region Muslim
  GetHadithMuslim(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Muslim/book/Muslim`);
  }
    GetHadithMuslimchapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Muslim/chapters`);
  }
GetHadithMuslimchapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<any> {
  return this.httpClient.get(`${this.apiUrl}/Muslim/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}
  //#endregion
  //#region Nasai
  GetHadithNasai(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Nasai/book/Nasai`);
  }
   GetHadithNasaichapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Nasai/chapters`);
  }
 GetHadithNasaichapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<any> {
  return this.httpClient.get(`${this.apiUrl}/Nasai/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}
  //#endregion
  //#region Malik
  GetHadithMalik(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Malik/book/Malik`);
  }
    GetHadithMalikchapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Malik/chapters`);
  }
GetHadithMalikchapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<any> {
  return this.httpClient.get(`${this.apiUrl}/Malik/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}
  //#endregion
  //#region IbnMajah
  GetHadithIbnMajah(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/IbnMajah/book/IbnMajah`);
  }
    GetHadithIbnMajahchapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/IbnMajah/chapters`);
  }
GetHadithIbnMajahchapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<any> {
  return this.httpClient.get(`${this.apiUrl}/IbnMajah/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}
  //#endregion
  //#region IbnHanbal
  GetHadithIbnHanbal(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/IbnHanbal/book/IbnHanbal`);
  }
    GetHadithIbnHanbalchapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/IbnHanbal/chapters`);
  }
GetHadithIbnHanbalchapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<IChapterWithHadiths> {
  return this.httpClient.get<IChapterWithHadiths>(
    `${this.apiUrl}/IbnHanbal/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}

  //#endregion
  //#region El-Bukhari
  GetHadithEl_Bukhari(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/ElBukhari/book/El-Bukhari`);
  }
    GetHadithEl_Bukharichapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/ElBukhari/chapters`);
  }
GetHadithEl_BukharichapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<IChapterWithHadiths> {
  return this.httpClient.get<IChapterWithHadiths>(
    `${this.apiUrl}/ElBukhari/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}


  //#endregion
  //#region Darimi
  GetHadithDarimi(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Darimi/book/Darimi`);
  }
    GetHadithDarimichapters(): Observable<any> {
    return this.httpClient.get(`${this.apiUrl}/Darimi/chapters`);
  }
GetHadithDarimichapterId(chapterId: number, pageNumber: number = 1, pageSize: number = 50): Observable<IChapterWithHadiths> {
  return this.httpClient.get<IChapterWithHadiths>(
    `${this.apiUrl}/Darimi/chapter/${chapterId}/hadiths?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );
}

  //#endregion
}
