import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithMuslim } from './hadith-muslim';

describe('HadithMuslim', () => {
  let component: HadithMuslim;
  let fixture: ComponentFixture<HadithMuslim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithMuslim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithMuslim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
