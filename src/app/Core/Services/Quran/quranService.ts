import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ISurahs } from '../../models/ISurahs';


@Injectable({
  providedIn: 'root',
})
export class quranService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  GetAllSurahs(): Observable<ISurahs[]> { 
    return this.httpClient.get<ISurahs[]>(`${this.apiUrl}/Quran`);
  }
}