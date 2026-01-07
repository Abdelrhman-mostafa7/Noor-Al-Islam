import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithMalik } from './hadith-malik';

describe('HadithMalik', () => {
  let component: HadithMalik;
  let fixture: ComponentFixture<HadithMalik>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithMalik]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithMalik);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
