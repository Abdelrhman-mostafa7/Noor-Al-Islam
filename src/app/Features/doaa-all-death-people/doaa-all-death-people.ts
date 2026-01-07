import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { DoaaService } from '../../Core/Services/DoaaService/DoaaService';
import { Doaa } from '../../Core/models/doaa';

@Component({
  selector: 'app-doaa-all-death-people',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './doaa-all-death-people.html',
  styleUrls: ['./doaa-all-death-people.css']
})
export class DoaaAllDeathPeople implements OnInit {
  private readonly _doaaService = inject(DoaaService);

  
  DoaaList: Doaa[] = [];
  isLoading: boolean = true;
  error: string | null = null;
  favorites: Set<number> = new Set();

  ngOnInit(): void {
    this.GeDoaaAllDeathPeople();
  }

  GeDoaaAllDeathPeople(): void {
    this.isLoading = true;
    this.error = null;
    
    this._doaaService.GetDoaaForAllDeathPeople().subscribe({
      next: (res: any) => {
        console.log('Response:', res);
        

       
          this.DoaaList = res;
      
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
     
      }
    });
  }




 
}