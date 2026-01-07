import { Component, computed, effect, inject, signal } from '@angular/core';
import { City } from '../../Core/models/City';
import { DailyPrayer } from '../../Core/models/DailyPrayer';
import { PrayerTiming } from '../../Core/models/PrayerTiming';
import { YearlyCalendar } from '../../Core/models/YearlyCalendar';
import { CalendarService } from '../../Core/Services/CalendarService/calendar-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar {
private calendarService = inject(CalendarService);

  // الإشارات الرئيسية
  calendarData = signal<YearlyCalendar | null>(null);
  selectedCity = signal<City>(this.calendarService.worldCities[0]);
  selectedMonth = signal<number>(new Date().getMonth() + 1);
  selectedYear = signal<number>(new Date().getFullYear());
  isLoading = signal<boolean>(false);
  searchQuery = signal<string>('');
  todayInfo = signal<any>(null);
  selectedDay = signal<DailyPrayer | null>(null);

  // الإشارات المحسوبة
  filteredCities = computed(() => {
    return this.calendarService.searchCities(this.searchQuery());
  });

  currentMonthPrayers = computed(() => {
    const data = this.calendarData();
    if (!data?.dailyPrayers) return [];
    
    return data.dailyPrayers.filter(prayer => {
      const prayerDate = new Date(prayer.gregorianDate);
      return prayerDate.getMonth() + 1 === this.selectedMonth() && 
             prayerDate.getFullYear() === this.selectedYear();
    });
  });

  constructor() {
    // effect لفتح اليوم الحالي تلقائياً عند تحميل البيانات
    effect(() => {
      const prayers = this.currentMonthPrayers();
      if (prayers.length > 0 && !this.selectedDay()) {
        const todayPrayer = prayers.find(prayer => 
          this.calendarService.isToday(prayer.gregorianDate)
        );
        if (todayPrayer) {
          this.selectedDay.set(todayPrayer);
        } else if (prayers.length > 0) {
          // إذا لم يكن اليوم الحالي موجوداً في البيانات، نختار أول يوم
          this.selectedDay.set(prayers[0]);
        }
      }
    });
  }

  ngOnInit(): void {
    // تهيئة معلومات اليوم الحالي
    this.todayInfo.set(this.calendarService.getTodayInfo());
    this.selectedMonth.set(this.todayInfo().month);
    this.selectedYear.set(this.todayInfo().year);
    
    // تحميل البيانات الأولية
    this.loadCalendar();
  }

  /**
   * تحميل بيانات التقويم من السيرفر
   */
  async loadCalendar(): Promise<void> {
    this.isLoading.set(true);

    try {
      // استخدام firstValueFrom بدلاً من toPromise
      const data = await this.calendarService.getMonthlyCalendar(
        this.selectedCity().name, 
        this.selectedCity().country, 
        this.selectedMonth()
      ).toPromise();
      
      this.calendarData.set(data || null);
    } catch (error) {
      console.error('Error loading calendar:', error);
      this.calendarData.set(null);
    } finally {
      this.isLoading.set(false);
    }
  }

  /**
   * اختيار مدينة من القائمة
   */
  onCitySelect(city: City): void {
    this.selectedCity.set(city);
    this.searchQuery.set('');
    this.loadCalendar();
  }

  /**
   * معالجة إدخال البحث
   */
  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  /**
   * اختيار يوم محدد من التقويم
   */
  onDaySelect(day: DailyPrayer): void {
    this.selectedDay.set(day);
  }

  /**
   * تغيير الشهر (للأمام أو للخلف)
   */
  onMonthChange(direction: number): void {
    let newMonth = this.selectedMonth() + direction;
    let newYear = this.selectedYear();

    if (newMonth > 12) {
      newMonth = 1;
      newYear++;
    } else if (newMonth < 1) {
      newMonth = 12;
      newYear--;
    }

    this.selectedMonth.set(newMonth);
    this.selectedYear.set(newYear);
    this.loadCalendar();
  }

  /**
   * العودة إلى الشهر الحالي
   */
  goToToday(): void {
    const today = new Date();
    this.selectedMonth.set(today.getMonth() + 1);
    this.selectedYear.set(today.getFullYear());
    this.loadCalendar();
  }

  /**
   * تحويل بيانات الصلوات إلى مصفوفة للعرض
   */
  getPrayerEntries(prayerTiming: PrayerTiming): Array<{ 
    key: string; 
    value: string; 
    name: string; 
    icon: string; 
  }> {
    return [
      { 
        key: 'fajr', 
        value: this.calendarService.formatTime(prayerTiming.fajr), 
        name: 'الفجر', 
        icon: '🌅' 
      },
      { 
        key: 'sunrise', 
        value: this.calendarService.formatTime(prayerTiming.sunrise), 
        name: 'الشروق', 
        icon: '☀️' 
      },
      { 
        key: 'dhuhr', 
        value: this.calendarService.formatTime(prayerTiming.dhuhr), 
        name: 'الظهر', 
        icon: '🕌' 
      },
      { 
        key: 'asr', 
        value: this.calendarService.formatTime(prayerTiming.asr), 
        name: 'العصر', 
        icon: '📿' 
      },
      { 
        key: 'maghrib', 
        value: this.calendarService.formatTime(prayerTiming.maghrib), 
        name: 'المغرب', 
        icon: '🌇' 
      },
      { 
        key: 'isha', 
        value: this.calendarService.formatTime(prayerTiming.isha), 
        name: 'العشاء', 
        icon: '🌙' 
      }
    ];
  }

  /**
   * الحصول على اسم الشهر بالعربية
   */
  getMonthName(month: number): string {
    const months: string[] = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return months[month - 1] || '';
  }

  /**
   * الحصول على اسم اليوم من التاريخ
   */
  getDayOfWeek(dateString: string): string {
    const date = new Date(dateString);
    const days: string[] = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
    return days[date.getDay()] || '';
  }

  /**
   * الحصول على رقم اليوم من التاريخ
   */
  getDayNumber(dateString: string): number {
    return new Date(dateString).getDate();
  }

  /**
   * التحقق إذا كان التاريخ هو اليوم الحالي
   */
  isToday(dateString: string): boolean {
    return this.calendarService.isToday(dateString);
  }

  /**
   * التحقق إذا كان اليوم محدد
   */
  isSelected(day: DailyPrayer): boolean {
    return this.selectedDay()?.gregorianDate === day.gregorianDate;
  }

  /**
   * الحصول على المدن الشائعة للعرض الأولي
   */
  get popularCities(): City[] {
    return this.calendarService.worldCities.slice(0, 8);
  }

  /**
   * الحصول على السنة الحالية
   */
  get currentYear(): number {
    return new Date().getFullYear();
  }

  /**
   * الحصول على معلومات اليوم الحالي
   */
  get todayDateInfo(): any {
    return this.todayInfo();
  }
}
