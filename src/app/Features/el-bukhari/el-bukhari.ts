import { Component, inject, OnInit } from '@angular/core';
import { HadithService } from '../../Core/Services/HadithService/hadith-service';
import { IChapter } from '../../Core/models/ichapter';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-el-bukhari',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './el-bukhari.html',
  styleUrl: './el-bukhari.css',
})
export class ElBukhari implements OnInit {
   private readonly _hadithService = inject(HadithService);
  Chapter: IChapter[] = [];
  filteredChapters: IChapter[] = [];
  searchTerm: string = '';
  currentLanguage: 'arabic' | 'english' = 'arabic';

  ngOnInit(): void {
    this.Getchapters();
  }

  Getchapters(): void {
    this._hadithService.GetHadithEl_Bukharichapters().subscribe({
      next: (res) => {
        this.Chapter = res;
        this.filteredChapters = res; 
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

    private readonly _activatedRoute=inject(ActivatedRoute)
id: number | null = null;
    GetHadithById():void{
    this._activatedRoute.paramMap.subscribe({
        next: (UrlPram) => {
        const idParam = UrlPram.get('id');
        this.id = idParam ? Number(idParam) : null;
        
        
      },
      error: (err) => {
        console.error('Route error:', err);
      }
    })
  }


  removeDiacritics(text: string): string {
    return text
      .replace(/[ًٌٍَُِّ~ّْ]/g, '') 
      .replace(/[إأآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي') 
      .replace(/ئ/g, 'ء')
      .replace(/ؤ/g, 'ء') 
      .replace(/[^\u0600-\u06FF\s]/g, '');
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredChapters = this.Chapter;
      return;
    }

    const term = this.removeDiacritics(this.searchTerm.toLowerCase().trim());
    
    this.filteredChapters = this.Chapter.filter(chapter => {
      const arabicText = this.removeDiacritics(chapter.arabic.toLowerCase());
      const englishText = chapter.english.toLowerCase();
      
      return arabicText.includes(term) || englishText.includes(term);
    });
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredChapters = this.Chapter;
  }

  getTotalHadiths(): number {
    return this.Chapter.reduce((total, chapter) => total + chapter.hadithsCount, 0);
  }

  getProgressWidth(hadithsCount: number): number {
    if (this.Chapter.length === 0) return 0;
    const maxHadiths = Math.max(...this.Chapter.map(c => c.hadithsCount));
    return maxHadiths > 0 ? (hadithsCount / maxHadiths) * 100 : 0;
  }
}

