// azkar-sabah.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AzkarService } from '../../Core/Services/Azkar/azkarService';
import { Zekr } from '../../Core/models/Azkar';

@Component({
  selector: 'app-azkar-sabah',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './azkar-sabah.html',
  styleUrls: ['./azkar-sabah.css']
})
export class AzkarSabah implements OnInit {
  private readonly _azkarService = inject(AzkarService);
  private readonly router = inject(Router);
  
  azkarList: Zekr[] = [];
  zekrCounts: { [key: number]: number } = {};
  bookmarks: Set<number> = new Set();
  isLoading: boolean = true;
  error: string | null = null;

  ngOnInit(): void {
    this.GetAzkarSabah();
  }

  GetAzkarSabah(): void {
    this.isLoading = true;
    this.error = null;
    
    this._azkarService.GetAzkarSabah().subscribe({
      next: (res: any) => {
        if (Array.isArray(res)) {
          this.azkarList = res;
        } else if (res.data) {
          this.azkarList = res.data;
        } else {
          this.azkarList = [res];
        }
        
        this.azkarList.forEach(zekr => {
          this.zekrCounts[zekr.id] = 0;
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error:', err);
        this.error = 'حدث خطأ في تحميل الأذكار';
        this.isLoading = false;
      }
    });
  }



  incrementCount(zekr: Zekr): void {
    if (this.zekrCounts[zekr.id] < zekr.repeat) {
      this.zekrCounts[zekr.id]++;
    }
  }

  decrementCount(zekr: Zekr): void {
    if (this.zekrCounts[zekr.id] > 0) {
      this.zekrCounts[zekr.id]--;
    }
  }

  getCurrentCount(id: number): number {
    return this.zekrCounts[id] || 0;
  }

  toggleBookmark(id: number): void {
    this.bookmarks.has(id) ? this.bookmarks.delete(id) : this.bookmarks.add(id);
  }

  isBookmarked(id: number): boolean {
    return this.bookmarks.has(id);
  }

  getCompletedCount(): number {
    return this.azkarList.filter(zekr => this.zekrCounts[zekr.id] === zekr.repeat).length;
  }

  getTotalCount(): number {
    return this.azkarList.length;
  }

  getProgressPercentage(): number {
    return this.azkarList.length ? Math.round((this.getCompletedCount() / this.getTotalCount()) * 100) : 0;
  }

  isAllCompleted(): boolean {
    return this.getCompletedCount() === this.getTotalCount() && this.getTotalCount() > 0;
  }

  resetAllCounts(): void {
    this.azkarList.forEach(zekr => {
      this.zekrCounts[zekr.id] = 0;
    });
  }
}