import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { DoaaService } from '../../Core/Services/DoaaService/DoaaService';
import { Doaa } from '../../Core/models/doaa';

@Component({
  selector: 'app-doaa-death-person',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './doaa-death-person.html',
  styleUrls: ['./doaa-death-person.css']
})
export class DoaaDeathPerson implements OnInit {
  private readonly _doaaService = inject(DoaaService);
  private readonly router = inject(Router);
  
  DoaaList: Doaa[] = [];
  isLoading: boolean = true;
  error: string | null = null;
  favorites: Set<number> = new Set();

  ngOnInit(): void {
    this.GetDoaaForDeathPerson();
  }

  GetDoaaForDeathPerson(): void {
    this.isLoading = true;
    this.error = null;
    
    this._doaaService.GetADoaaForDeathPerson().subscribe({
      next: (res: any) => {
        console.log('Response:', res);
        
        if (Array.isArray(res)) {
          this.DoaaList = res;
        } else if (res.data && Array.isArray(res.data)) {
          this.DoaaList = res.data;
        } else if (res.data) {
          this.DoaaList = [res.data];
        } else {
          this.DoaaList = [res];
        }
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.error = 'حدث خطأ في تحميل الأدعية';
        this.isLoading = false;
      }
    });
  }


 

}