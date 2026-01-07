import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithIbnHanbal } from './hadith-ibn-hanbal';

describe('HadithIbnHanbal', () => {
  let component: HadithIbnHanbal;
  let fixture: ComponentFixture<HadithIbnHanbal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithIbnHanbal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithIbnHanbal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
