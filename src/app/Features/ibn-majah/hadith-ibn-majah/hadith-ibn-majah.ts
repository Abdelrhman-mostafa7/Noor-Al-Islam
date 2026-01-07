import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IChapterWithHadiths } from '../../../Core/models/ichapter-with-hadiths';
import { HadithService } from '../../../Core/Services/HadithService/hadith-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hadith-ibn-majah',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './hadith-ibn-majah.html',
  styleUrl: './hadith-ibn-majah.css',
})
export class HadithIbnMajah {
  private readonly _hadithService = inject(HadithService)
  private readonly _activatedRoute = inject(ActivatedRoute)
  
  id: any = null
  ChapterWithHadiths: IChapterWithHadiths | null = null
  searchTerm: string = '';
  filteredHadiths: any[] = [];
  showEnglish: { [key: number]: boolean } = {};
  isLoading: boolean = true; 

  // Pagination
  pageNumber: number = 1;
  pageSize: number = 50;
  totalPages: number = 1;

  ngOnInit(): void {
    this.GetHadithById();
  }

  GetHadithById(): void {
    this._activatedRoute.paramMap.subscribe({
      next: (UrlPram) => {
        const idParam = UrlPram.get('id');
        this.id = idParam ? Number(idParam) : null;
        if (this.id) {
          this.GetHadithByid();
        }
      },
      error: (err) => {
        console.error('Route error:', err);
        this.isLoading = false; 
      }
    })
  }

  GetHadithByid(): void {
    this.isLoading = true; 
    this._hadithService.GetHadithIbnMajahchapterId(this.id, this.pageNumber, this.pageSize).subscribe({
      next: (res) => {
        this.ChapterWithHadiths = res;
        this.filteredHadiths = this.ChapterWithHadiths?.hadiths?.data ? [...this.ChapterWithHadiths.hadiths.data] : [];
        this.totalPages = Math.ceil((this.ChapterWithHadiths?.hadiths?.totalCount || 0) / this.pageSize);
        this.isLoading = false;
        console.log(res);
      },
      error: (err) => {
        console.log(err);
        this.isLoading = false;
      }
    })
  }

  // Pagination Methods
  nextPage(): void {
    if (this.pageNumber < this.totalPages) {
      this.pageNumber++;
      this.GetHadithByid();
    }
  }

  prevPage(): void {
    if (this.pageNumber > 1) {
      this.pageNumber--;
      this.GetHadithByid();
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.pageNumber = page;
      this.GetHadithByid();
    }
  }

  // دالة البحث والتصفية
  filterHadiths(): void {
    if (!this.searchTerm.trim()) {
      this.filteredHadiths = this.ChapterWithHadiths?.hadiths?.data ? [...this.ChapterWithHadiths.hadiths.data] : [];
      return;
    }

    const searchLower = this.searchTerm.toLowerCase().trim();
    this.filteredHadiths = this.ChapterWithHadiths?.hadiths?.data?.filter(hadith => 
      hadith.arabic.includes(this.searchTerm) ||
      (hadith.englishText && hadith.englishText.toLowerCase().includes(searchLower)) ||
      (hadith.englishNarrator && hadith.englishNarrator.toLowerCase().includes(searchLower)) ||
      (hadith.chapterArabic && hadith.chapterArabic.includes(this.searchTerm)) ||
      hadith.id.toString().includes(this.searchTerm)
    ) || [];
  }

  // مسح البحث
  clearSearch(): void {
    this.searchTerm = '';
    this.filteredHadiths = this.ChapterWithHadiths?.hadiths?.data ? [...this.ChapterWithHadiths.hadiths.data] : [];
  }

  // دالة لعرض/إخفاء الترجمة الإنجليزية
  toggleEnglish(hadithId: number): void {
    this.showEnglish[hadithId] = !this.showEnglish[hadithId];
  }
}