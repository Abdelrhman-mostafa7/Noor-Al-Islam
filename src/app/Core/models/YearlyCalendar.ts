import { DailyPrayer } from "./DailyPrayer";
import { HijriMonthInfo } from "./HijriMonthInfo";

export interface YearlyCalendar {
  year: number;
  month: number;
  city: string;
  country: string;
  dailyPrayers: DailyPrayer[];
  hijriInfo: HijriMonthInfo;
}
