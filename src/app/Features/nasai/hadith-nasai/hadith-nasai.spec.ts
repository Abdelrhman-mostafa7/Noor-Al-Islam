import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithNasai } from './hadith-nasai';

describe('HadithNasai', () => {
  let component: HadithNasai;
  let fixture: ComponentFixture<HadithNasai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithNasai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithNasai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
