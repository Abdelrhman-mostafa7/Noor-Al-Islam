import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AzkarService } from '../../Core/Services/Azkar/azkarService';
import { Zekr } from '../../Core/models/Azkar';

@Component({
  selector: 'app-azkar-masa',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './azkar-masa.html',
  styleUrls: ['./azkar-masa.css']
})
export class AzkarMasa implements OnInit {
  private readonly _azkarService = inject(AzkarService);

  
  azkarList: Zekr[] = [];
  zekrCounts: { [key: number]: number } = {};
  bookmarks: Set<number> = new Set();
  isLoading: boolean = true;
  error: string | null = null;

  ngOnInit(): void {
    this.GetAzkarMasa();
  }

  GetAzkarMasa(): void {
    this.isLoading = true;
    this.error = null;
    
    this._azkarService.GetAzkarMasa().subscribe({
      next: (res: any) => {
        console.log('Response:', res);
        
        if (Array.isArray(res)) {
          this.azkarList = res;
        } else if (res.data && Array.isArray(res.data)) {
          this.azkarList = res.data;
        } else if (res.data) {
          this.azkarList = [res.data];
        } else {
          this.azkarList = [res];
        }
        
   
        this.azkarList.forEach(zekr => {
          this.zekrCounts[zekr.id] = 0;
        });
        
        this.isLoading = false;
        console.log('Processed azkar list:', this.azkarList);
      },
      error: (err) => {
        console.error('Error:', err);
        this.error = 'حدث خطأ في تحميل أذكار المساء';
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
    if (this.bookmarks.has(id)) {
      this.bookmarks.delete(id);
    } else {
      this.bookmarks.add(id);
    }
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
    if (this.azkarList.length === 0) return 0;
    return Math.round((this.getCompletedCount() / this.getTotalCount()) * 100);
  }

  getBookmarkedCount(): number {
    return this.bookmarks.size;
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