import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IChapterWithHadiths } from '../../../Core/models/ichapter-with-hadiths';
import { HadithService } from '../../../Core/Services/HadithService/hadith-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hadith-el-bukhari',
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './hadith-el-bukhari.html',
  styleUrl: './hadith-el-bukhari.css',
})
export class HadithElBukhari {
  private readonly _hadithService = inject(HadithService)
  private readonly _activatedRoute = inject(ActivatedRoute)
  
  id: number | null = null;
  ChapterWithHadiths: IChapterWithHadiths | null = null;
  filteredHadiths: any[] = [];
  searchTerm: string = '';
  showEnglish: { [key: number]: boolean } = {};
  isLoading: boolean = true;

  pageNumber: number = 1;
  pageSize: number = 50;
  totalPages: number = 1;

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe(params => {
      const idParam = params.get('id');
      this.id = idParam ? Number(idParam) : null;
      if (this.id) this.loadHadiths();
    });
  }

  loadHadiths(): void {
    if (!this.id) return;
    this.isLoading = true;
    this._hadithService.GetHadithEl_BukharichapterId(this.id, this.pageNumber, this.pageSize)
      .subscribe({
        next: (res) => {
          this.ChapterWithHadiths = res;
          this.filteredHadiths = [...res.hadiths.data];
          this.totalPages = Math.ceil(res.hadiths.totalCount / this.pageSize);
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
        }
      });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.pageNumber = page;
    this.loadHadiths();
  }

  nextPage(): void {
    if (this.pageNumber < this.totalPages) {
      this.pageNumber++;
      this.loadHadiths();
    }
  }

  prevPage(): void {
    if (this.pageNumber > 1) {
      this.pageNumber--;
      this.loadHadiths();
    }
  }

  filterHadiths(): void {
    if (!this.searchTerm.trim()) {
      this.filteredHadiths = [...(this.ChapterWithHadiths?.hadiths.data || [])];
      return;
    }
    const searchLower = this.searchTerm.toLowerCase();
    this.filteredHadiths = this.ChapterWithHadiths?.hadiths.data.filter(h =>
      h.arabic.includes(this.searchTerm) ||
      (h.englishText?.toLowerCase().includes(searchLower)) ||
      (h.englishNarrator?.toLowerCase().includes(searchLower)) ||
      h.id.toString().includes(this.searchTerm)
    ) || [];
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredHadiths = [...(this.ChapterWithHadiths?.hadiths.data || [])];
  }

  toggleEnglish(hadithId: number): void {
    this.showEnglish[hadithId] = !this.showEnglish[hadithId];
  }

  getHadithNumber(indexInPage: number): number {
    return (this.pageNumber - 1) * this.pageSize + indexInPage + 1;
  }
}

