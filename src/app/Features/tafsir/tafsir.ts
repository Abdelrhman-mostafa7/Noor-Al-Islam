import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { TafsirService } from './Service/tafsirService';
import { ITafsir } from '../../Core/models/itafsir';

@Component({
  selector: 'app-tafsir',
  imports: [CommonModule, RouterModule], 
  templateUrl: './tafsir.html',
  styleUrl: './tafsir.css',
})
export class Tafsir implements OnInit {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _tafsirService = inject(TafsirService);
  
  id: number | null = null;
  tafsir: ITafsir[] | null = null;
  
  ngOnInit(): void {
    this.GetSuraId();
     window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    this.GetTafsir();
  }

  GetSuraId(): void {
    this._activatedRoute.paramMap.subscribe({
      next: (UrlPram) => {
        const idParam = UrlPram.get('id');
        this.id = idParam ? Number(idParam) : null;
        
        
      },
      error: (err) => {
        console.error('Route error:', err);
      }
    });
  }

  GetTafsir(): void {
    if (!this.id) return;
    
    this._tafsirService.GetTafsitById(this.id).subscribe({
      next: (res) => {
        console.log('Tafsir Response:', res);
        this.tafsir = Array.isArray(res) ? res : [res];
      },
      error: (err) => {
        console.log('Tafsir Error:', err);
        this.tafsir = [];
      }
    });
  }
}