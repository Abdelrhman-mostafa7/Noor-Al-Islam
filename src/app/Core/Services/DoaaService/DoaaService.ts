import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Doaa } from '../../models/doaa';

@Injectable({
  providedIn: 'root',
})
export class DoaaService {
    private readonly httpClient = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  GetDoaaForAllDeathPeople(): Observable<Doaa> { 
    return this.httpClient.get<Doaa>(`${this.apiUrl}/Azkar/DoaaForAllDeathPeople`);
  }

  GetADoaaForDeathPerson(): Observable<Doaa> {
    return this.httpClient.get<Doaa>(`${this.apiUrl}/Azkar/DoaaForDeathPerson`);
  }
}
