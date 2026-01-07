import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { quranService } from '../../Core/Services/Quran/quranService';
import { ISurahs } from '../../Core/models/ISurahs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-quran',
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './quran.html',
  styleUrl: './quran.css',
})
export class Quran implements OnInit {
  private readonly _quranService = inject(quranService)
  
  QuranList: ISurahs[] = [];
  filteredSurahs: ISurahs[] = [];
  selectedSurah: ISurahs | null = null;
  showPlayer: boolean = false;
  isRepeating: boolean = false;
  audioElement: HTMLAudioElement | null = null;
  searchTerm: string = ''; 
  
  ngOnInit(): void {
    this.GetAllSurahs();
  }

  GetAllSurahs(): void {
    this._quranService.GetAllSurahs().subscribe({
      next: (res) => {
        this.QuranList = res;
        this.filteredSurahs = [...this.QuranList];
      },
      error: (err) => {
        console.log('Error:', err)
      }
    })
  }

  filterSurahs(): void {
    if (!this.searchTerm.trim()) {
      this.filteredSurahs = [...this.QuranList];
      return;
    }

    const searchText = this.searchTerm.toLowerCase().trim();
    this.filteredSurahs = this.QuranList.filter(surah => 
      surah.name.toLowerCase().includes(searchText) ||
      surah.id.toString().includes(searchText)
    );
  }

  convertToArabicNumbers(num: number): string {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().split('').map(digit => arabicNumbers[parseInt(digit)]).join('');
  }

  openSurahPlayer(surah: ISurahs): void {
    this.selectedSurah = surah;
    this.showPlayer = true;
    
    setTimeout(() => {
      this.audioElement = document.querySelector('audio');
      if (this.audioElement) {
        this.setupAudioEvents();
      }
    }, 100);
  }

  closeSurahPlayer(): void {
    this.showPlayer = false;
    this.selectedSurah = null;
    this.isRepeating = false;
    if (this.audioElement) {
      this.audioElement.loop = false;
      this.audioElement.pause();
    }
  }

  toggleRepeat(): void {
    this.isRepeating = !this.isRepeating;
    if (this.audioElement) {
      this.audioElement.loop = this.isRepeating;
    }
  }

  private setupAudioEvents(): void {
    if (this.audioElement) {
      this.audioElement.addEventListener('ended', () => {
        if (this.isRepeating && this.audioElement) {
          this.audioElement.currentTime = 0;
          this.audioElement.play();
        }
      });
    }
  }
}