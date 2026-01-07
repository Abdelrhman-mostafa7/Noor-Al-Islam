import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithDarimi } from './hadith-darimi';

describe('HadithDarimi', () => {
  let component: HadithDarimi;
  let fixture: ComponentFixture<HadithDarimi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithDarimi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithDarimi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
