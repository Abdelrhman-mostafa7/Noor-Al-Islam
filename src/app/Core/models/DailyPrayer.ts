import { HijriDayInfo } from "./HijriDayInfo";
import { PrayerTiming } from "./PrayerTiming";

export interface DailyPrayer {
  gregorianDate: string;
  hijriDate: string;
  weekday: string;
  prayerTiming: PrayerTiming;
  hijriDay: HijriDayInfo;
}
