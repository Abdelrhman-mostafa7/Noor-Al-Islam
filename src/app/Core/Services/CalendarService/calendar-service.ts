import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { City } from '../../models/City';
import { YearlyCalendar } from '../../models/YearlyCalendar';

@Injectable({
  providedIn: 'root',
})
export class CalendarService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7285';

  readonly worldCities: City[] = [
    { name: 'Cairo', country: 'Egypt', arabicName: 'القاهرة' },
    { name: 'Riyadh', country: 'Saudi Arabia', arabicName: 'الرياض' },
    { name: 'Dubai', country: 'United Arab Emirates', arabicName: 'دبي' },
    { name: 'Amman', country: 'Jordan', arabicName: 'عمان' },
    { name: 'Mecca', country: 'Saudi Arabia', arabicName: 'مكة' },
    { name: 'Medina', country: 'Saudi Arabia', arabicName: 'المدينة' },
    { name: 'Beirut', country: 'Lebanon', arabicName: 'بيروت' },
    { name: 'Baghdad', country: 'Iraq', arabicName: 'بغداد' },
    { name: 'Doha', country: 'Qatar', arabicName: 'الدوحة' },
    { name: 'Kuwait City', country: 'Kuwait', arabicName: 'الكويت' },
    
    // آسيا
    { name: 'Istanbul', country: 'Turkey', arabicName: 'إسطنبول' },
    { name: 'Jakarta', country: 'Indonesia', arabicName: 'جاكرتا' },
    { name: 'Kuala Lumpur', country: 'Malaysia', arabicName: 'كوالالمبور' },
    { name: 'Singapore', country: 'Singapore', arabicName: 'سنغافورة' },
    { name: 'Islamabad', country: 'Pakistan', arabicName: 'إسلام آباد' },
    { name: 'New Delhi', country: 'India', arabicName: 'نيودلهي' },
    { name: 'Dhaka', country: 'Bangladesh', arabicName: 'داكا' },
    
    // أوروبا
    { name: 'London', country: 'United Kingdom', arabicName: 'لندن' },
    { name: 'Paris', country: 'France', arabicName: 'باريس' },
    { name: 'Berlin', country: 'Germany', arabicName: 'برلين' },
    { name: 'Rome', country: 'Italy', arabicName: 'روما' },
    { name: 'Madrid', country: 'Spain', arabicName: 'مدريد' },
    { name: 'Moscow', country: 'Russia', arabicName: 'موسكو' },
    
    // أمريكا الشمالية
    { name: 'New York', country: 'United States', arabicName: 'نيويورك' },
    { name: 'Los Angeles', country: 'United States', arabicName: 'لوس أنجلوس' },
    { name: 'Toronto', country: 'Canada', arabicName: 'تورونتو' },
    { name: 'Mexico City', country: 'Mexico', arabicName: 'مكسيكو سيتي' },
    
    // أمريكا الجنوبية
    { name: 'São Paulo', country: 'Brazil', arabicName: 'ساو باولو' },
    { name: 'Buenos Aires', country: 'Argentina', arabicName: 'بوينس آيرس' },
    
    // أفريقيا
    { name: 'Casablanca', country: 'Morocco', arabicName: 'الدار البيضاء' },
    { name: 'Lagos', country: 'Nigeria', arabicName: 'لاغوس' },
    { name: 'Nairobi', country: 'Kenya', arabicName: 'نيروبي' },
    { name: 'Johannesburg', country: 'South Africa', arabicName: 'جوهانسبرغ' },
    
    // أوقيانوسيا
    { name: 'Sydney', country: 'Australia', arabicName: 'سيدني' },
    { name: 'Melbourne', country: 'Australia', arabicName: 'ملبورن' },
    { name: 'Auckland', country: 'New Zealand', arabicName: 'أوكلاند' }
  ];

  getYearlyCalendar(city: string = 'Cairo', country: string = 'Egypt', month?: number): Observable<YearlyCalendar> {
    let url = `${this.apiUrl}/Calendar/year/${city}/${country}`;
    if (month) {
      url += `/${month}`;
    }
    return this.http.get<YearlyCalendar>(url);
  }

  getMonthlyCalendar(city: string = 'Cairo', country: string = 'Egypt', month?: number): Observable<YearlyCalendar> {
    let url = `${this.apiUrl}/Calendar/month/${city}/${country}`;
    if (month) {
      url += `/${month}`;
    }
    return this.http.get<YearlyCalendar>(url);
  }

  getTodayInfo(): { date: string; weekday: string; day: number; month: number; year: number; hijriMonth: string; shortDate: string } {
    const today = new Date();
    const hijriMonths = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
    
    return {
      date: today.toLocaleDateString('ar-EG', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      }),
      weekday: today.toLocaleDateString('ar-EG', { weekday: 'long' }),
      day: today.getDate(),
      month: today.getMonth() + 1,
      year: today.getFullYear(),
      hijriMonth: hijriMonths[today.getMonth()] || '',
      shortDate: today.toLocaleDateString('ar-EG')
    };
  }

  searchCities(query: string): City[] {
    if (!query) return this.worldCities.slice(0, 10);
    
    const lowerQuery = query.toLowerCase();
    return this.worldCities.filter(city => 
      city.name.toLowerCase().includes(lowerQuery) ||
      city.arabicName.includes(query) ||
      city.country.toLowerCase().includes(lowerQuery)
    ).slice(0, 10);
  }

  getPrayerIcon(prayerName: string): string {
    const icons: { [key: string]: string } = {
      fajr: '🌅',
      sunrise: '☀️',
      dhuhr: '🕌',
      asr: '📿',
      maghrib: '🌇',
      isha: '🌙'
    };
    return icons[prayerName] || '🕋';
  }

  getPrayerName(prayerName: string): string {
    const names: { [key: string]: string } = {
      fajr: 'الفجر',
      sunrise: 'الشروق',
      dhuhr: 'الظهر',
      asr: 'العصر',
      maghrib: 'المغرب',
      isha: 'العشاء'
    };
    return names[prayerName] || prayerName;
  }

  isToday(dateString: string): boolean {
    const today = new Date();
    const targetDate = new Date(dateString);
    return today.toDateString() === targetDate.toDateString();
  }

  formatTime(time: string): string {
    if (!time) return '--:--';
    
    if (time.includes('ص') || time.includes('م')) {
      return time;
    }
    
    const timeParts = time.split(':');
    if (timeParts.length !== 2) return time;
    
    let hours = parseInt(timeParts[0]);
    const minutes = timeParts[1];
    
    const period = hours >= 12 ? 'م' : 'ص';
    const twelveHour = hours % 12 || 12;
    
    return `${twelveHour}:${minutes} ${period}`;
  }  
}
