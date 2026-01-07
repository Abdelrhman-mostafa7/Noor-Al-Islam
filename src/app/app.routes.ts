import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./Features/home/home').then(m => m.Home)
  },
  {
    path: 'quran',
    loadComponent: () => import('./Features/quran/quran').then(m => m.Quran)
  },
  {
    path: 'doaa',
    loadComponent: () => import('./Features/doaa/doaa').then(m => m.Doaa)
  },
  {
    path: 'books',
    loadComponent: () => import('./Features/books/books').then(m => m.BooksComponent)
  },
   {
    path: 'ElBukhari',
    loadComponent: () => import('./Features/el-bukhari/el-bukhari').then(m => m.ElBukhari)
  },
  {
    path: 'Muslim',
    loadComponent: () => import('./Features/muslim/muslim').then(m => m.Muslim)
  },
  {
    path: 'Darimi',
    loadComponent: () => import('./Features/darimi/darimi').then(m => m.Darimi)
  },
   {
    path: 'Tirmidhi',
    loadComponent: () => import('./Features/tirmidhi/tirmidhi').then(m => m.Tirmidhi)
  },
  {
    path: 'IbnMajah',
    loadComponent: () => import('./Features/ibn-majah/ibn-majah').then(m => m.IbnMajah)
  },
  {
    path: 'Malik',
    loadComponent: () => import('./Features/malik/malik').then(m => m.Malik)
  },
   {
    path: 'Nasai',
    loadComponent: () => import('./Features/nasai/nasai').then(m => m.Nasai)
  },
  {
    path: 'IbnHanbal',
    loadComponent: () => import('./Features/ibn-hanbal/ibn-hanbal').then(m=>m.IbnHanbal)
  },
  {
    path: 'AbuDawud',
    loadComponent: () => import('./Features/abu-dawud/abu-dawud').then(m => m.AbuDawud)
  },
     {
    path: 'HadithElBukhari/:id',
    loadComponent: () => import('./Features/el-bukhari/hadith-el-bukhari/hadith-el-bukhari').then(m => m.HadithElBukhari)
  },
  {
    path: 'HadithMuslim/:id',
    loadComponent: () => import('./Features/muslim/hadith-muslim/hadith-muslim').then(m => m.HadithMuslim)
  },
  {
    path: 'HadithDarimi/:id',
    loadComponent: () => import('./Features/darimi/hadith-darimi/hadith-darimi').then(m => m.HadithDarimi)
  },
   {
    path: 'HadithTirmidhi/:id',
    loadComponent: () => import('./Features/tirmidhi/hadith-tirmidhi/hadith-tirmidhi').then(m => m.HadithTirmidhi)
  },
  {
    path: 'HadithIbnMajah/:id',
    loadComponent: () => import('./Features/ibn-majah/hadith-ibn-majah/hadith-ibn-majah').then(m => m.HadithIbnMajah)
  },
  {
    path: 'HadithMalik/:id',
    loadComponent: () => import('./Features/malik/hadith-malik/hadith-malik').then(m => m.HadithMalik)
  },
   {
    path: 'HadithNasai/:id',
    loadComponent: () => import('./Features/nasai/hadith-nasai/hadith-nasai').then(m => m.HadithNasai)
  },
  {
    path: 'HadithIbnHanbal/:id',
    loadComponent: () => import('./Features/ibn-hanbal/hadith-ibn-hanbal/hadith-ibn-hanbal').then(m=>m.HadithIbnHanbal)
  },
  {
    path: 'Hadithabddawud/:id',
    loadComponent: () => import('./Features/abu-dawud/hadithabddawud/hadithabddawud').then(m => m.Hadithabddawud)
  },

  {
    path: 'AzkarSabah',
    loadComponent: () => import('./Features/azkar-sabah/azkar-sabah').then(m => m.AzkarSabah)
  },
    {
    path: 'AzkarMasa',
    loadComponent: () => import('./Features/azkar-masa/azkar-masa').then(m => m.AzkarMasa)
  },
  {
    path: 'DoaaAllDeathPeople',
    loadComponent: () => import('./Features/doaa-all-death-people/doaa-all-death-people').then(m => m.DoaaAllDeathPeople)
  },
    {
    path: 'DoaaDeathPerson',
    loadComponent: () => import('./Features/doaa-death-person/doaa-death-person').then(m => m.DoaaDeathPerson)
  },
    {
    path: 'Reading/:id',
    loadComponent: () => import('./Features/reading/reading').then(m => m.Reading)
  },
  {
    path: 'Tafsir/:id',
    loadComponent: () => import('./Features/tafsir/tafsir').then(m => m.Tafsir)
  },
      {
    path: 'Calendar',
    loadComponent: () => import('./Features/calendar/calendar').then(m => m.Calendar)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];