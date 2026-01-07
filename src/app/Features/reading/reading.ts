import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { ReadingService } from './Service/readingService';
import { IReading } from '../../Core/models/Ireading';

@Component({
  selector: 'app-reading',
  imports: [CommonModule, RouterModule],
  templateUrl: './reading.html',
  styleUrl: './reading.css',
})
export class Reading implements OnInit {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _ReadingService = inject(ReadingService);
  
  id: number | null = null;
  surah: IReading | null = null;
  isLoading: boolean = false;
  error: string = '';
  
  ngOnInit(): void {
    this.GetSuraId();
    this.GetSuraById();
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

  GetSuraById(): void {
   
    
    this._ReadingService.GetSuraById(this.id!).subscribe({
      next: (res) => {
        this.surah = res;
        
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  // دالة لتنسيق أرقام الآيات
  formatAyahNumber(number: number): string {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return number.toString().split('').map(digit => arabicNumbers[parseInt(digit)]).join('');
  }

  // 🔖 علامات الحفظ
  toggleBookmark(ayahNumber: number): void {
    if (!this.surah) return;
    
    const bookmarkKey = `bookmark_${this.surah.id}`;
    const currentBookmark = localStorage.getItem(bookmarkKey);
    
    if (currentBookmark === ayahNumber.toString()) {
      localStorage.removeItem(bookmarkKey);
    } else {
      localStorage.setItem(bookmarkKey, ayahNumber.toString());
    }
  }

  // التحقق إذا الآية عليها علامة
  isBookmarked(ayahNumber: number): boolean {
    if (!this.surah) return false;
    
    const bookmarkKey = `bookmark_${this.surah.id}`;
    const savedBookmark = localStorage.getItem(bookmarkKey);
    return savedBookmark === ayahNumber.toString();
  }

  // جلب العلامة المحفوظة
  getBookmark(): number | null {
    if (!this.surah) return null;
    
    const bookmarkKey = `bookmark_${this.surah.id}`;
    const savedBookmark = localStorage.getItem(bookmarkKey);
    return savedBookmark ? parseInt(savedBookmark) : null;
  }

  // الذهاب للعلامة المحفوظة - الإصدار المحسن
  goToBookmark(): void {
    const bookmark = this.getBookmark();
    console.log('بحث عن علامة:', bookmark); // للتdebug
    
    if (bookmark && this.surah) {
      // انتظر شوية علشان يتأكد أن كل العناصر اترندرت
      setTimeout(() => {
        // ابحث عن العنصر باستخدام الـ data attribute
        const ayahElement = document.querySelector(`[data-ayah="${bookmark}"]`) as HTMLElement;
        console.log('العنصر الموجود:', ayahElement); // للتdebug
        
        if (ayahElement) {
          // استخدم scrollIntoView مع options
          ayahElement.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
          });
          
          // إضافة تأثير إضاءة قوي
          ayahElement.classList.add('highlight-flash');
          
          setTimeout(() => {
            ayahElement.classList.remove('highlight-flash');
          }, 3000);
          
        } else {
          console.error('لم يتم العثور على الآية:', bookmark);
          // طريقة بديلة - تمرير تقريبي
          this.alternativeScroll(bookmark);
        }
      }, 300);
    }
  }

  // طريقة بديلة إذا فشلت الأولى
  private alternativeScroll(ayahNumber: number): void {
    if (!this.surah) return;
    
    // حساب الموضع التقريبي بناءً على رقم الآية
    const ayatCount = this.surah.ayat.length;
    const progress = (ayahNumber - 1) / ayatCount;
    const scrollPosition = progress * document.documentElement.scrollHeight;
    
    window.scrollTo({
      top: scrollPosition,
      behavior: 'smooth'
    });
    
    // إشعار للمستخدم
    alert(`تم التمرير للآية ${ayahNumber} تقريبياً`);
  }

  // مسح العلامة
  clearBookmark(): void {
    if (!this.surah) return;
    
    const bookmarkKey = `bookmark_${this.surah.id}`;
    localStorage.removeItem(bookmarkKey);
  }
}