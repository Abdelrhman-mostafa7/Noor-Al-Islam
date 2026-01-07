import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithIbnMajah } from './hadith-ibn-majah';

describe('HadithIbnMajah', () => {
  let component: HadithIbnMajah;
  let fixture: ComponentFixture<HadithIbnMajah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithIbnMajah]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithIbnMajah);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
