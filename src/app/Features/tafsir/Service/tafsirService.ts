import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ITafsir } from '../../../Core/models/itafsir';


@Injectable({
  providedIn: 'root',
})
export class TafsirService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  
  GetTafsitById(id: number): Observable<ITafsir> { 
    return this.httpClient.get<ITafsir>(`${this.apiUrl}/Quran/${id}/tafsir`);
  }
}
