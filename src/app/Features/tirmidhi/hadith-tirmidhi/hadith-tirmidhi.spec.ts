import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithTirmidhi } from './hadith-tirmidhi';

describe('HadithTirmidhi', () => {
  let component: HadithTirmidhi;
  let fixture: ComponentFixture<HadithTirmidhi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithTirmidhi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithTirmidhi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
