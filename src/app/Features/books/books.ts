import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HadithService } from '../../Core/Services/HadithService/hadith-service';
import { IHadith } from '../../Core/models/ihadith';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-books',
  imports: [RouterLink],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class BooksComponent implements OnInit {
  hadiths: IHadith[] = [];
  isLoading = true;
  currentLanguage: 'arabic' | 'english' = 'arabic';

  allBooksData: any = {
    abuDawud: null,
    darimi: null,
    bukhari: null,
    ibnHanbal: null,
    ibnMajah: null,
    malik: null,
    muslim: null,
    nasai: null,
    tirmidhi: null
  };

  private readonly _hadithService = inject(HadithService);

  ngOnInit(): void {
    this.loadAllHadithBooks();
  }

  loadAllHadithBooks(): void {
    this.isLoading = true;
    
    this._hadithService.GetHadithAbuDawud().subscribe({
      next: (res) => {
        this.allBooksData.abuDawud = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading AbuDawud:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithDarimi().subscribe({
      next: (res) => {
        this.allBooksData.darimi = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Darimi:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithEl_Bukhari().subscribe({
      next: (res) => {
        this.allBooksData.bukhari = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Bukhari:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithIbnHanbal().subscribe({
      next: (res) => {
        this.allBooksData.ibnHanbal = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading IbnHanbal:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithIbnMajah().subscribe({
      next: (res) => {
        this.allBooksData.ibnMajah = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading IbnMajah:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithMalik().subscribe({
      next: (res) => {
        this.allBooksData.malik = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Malik:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithMuslim().subscribe({
      next: (res) => {
        this.allBooksData.muslim = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Muslim:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithNasai().subscribe({
      next: (res) => {
        this.allBooksData.nasai = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Nasai:', err);
        this.checkLoadingComplete();
      }
    });

    this._hadithService.GetHadithTirmidhi().subscribe({
      next: (res) => {
        this.allBooksData.tirmidhi = res;
        this.checkLoadingComplete();
      },
      error: (err) => {
        console.error('Error loading Tirmidhi:', err);
        this.checkLoadingComplete();
      }
    });
  }

  checkLoadingComplete(): void {
    const allLoaded = Object.values(this.allBooksData).every(book => book !== null);
    if (allLoaded) {
      this.isLoading = false;
    }
  }

  toggleLanguage(): void {
    this.currentLanguage = this.currentLanguage === 'arabic' ? 'english' : 'arabic';
  }

  getBookTitle(book: any): string {
    if (!book) return '';
    return this.currentLanguage === 'arabic' 
      ? book.metadata.arabic.title 
      : book.metadata.english.title;
  }

  getBookAuthor(book: any): string {
    if (!book) return '';
    return this.currentLanguage === 'arabic' 
      ? book.metadata.arabic.author 
      : book.metadata.english.author;
  }
}