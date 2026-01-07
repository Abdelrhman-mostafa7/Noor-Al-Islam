import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
   showBooks = false;

  books = [
    { name: 'البخاري', arabicName: 'صحيح البخاري' },
    { name: 'مسلم', arabicName: 'صحيح مسلم' },
    { name: 'الترمذي', arabicName: 'سنن الترمذي' },
    { name: 'النسائي', arabicName: 'سنن النسائي' },
    { name: 'أبو داود', arabicName: 'سنن أبي داود' },
    { name: 'ابن ماجة', arabicName: 'سنن ابن ماجة' },
    { name: 'أحمد', arabicName: 'مسند أحمد' },
    { name: 'مالك', arabicName: 'موطأ مالك' },
    { name: 'الدارمي', arabicName: 'سنن الدارمي' }
  ];

  toggleBooks() {
    this.showBooks = !this.showBooks;
  }
}
