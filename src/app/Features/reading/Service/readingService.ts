import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IReading } from '../../../Core/models/Ireading';

@Injectable({
  providedIn: 'root',
})
export class ReadingService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  GetSuraById(id: number): Observable<IReading> { 
    return this.httpClient.get<IReading>(`${this.apiUrl}/Quran/${id}`);
  }
}