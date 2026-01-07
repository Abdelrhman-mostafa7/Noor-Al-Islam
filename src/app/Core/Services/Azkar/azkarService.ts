import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Zekr } from '../../models/Azkar';




@Injectable({
  providedIn: 'root',
})
export class AzkarService {
  private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  GetAzkarSabah(): Observable<Zekr> { 
    return this.httpClient.get<Zekr>(`${this.apiUrl}/Azkar/AzkarSabah`);
  }

  GetAzkarMasa(): Observable<Zekr> {
    return this.httpClient.get<Zekr>(`${this.apiUrl}/Azkar/AzkarMasaa`);
  }
}