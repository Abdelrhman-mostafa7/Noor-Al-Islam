import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HadithElBukhari } from './hadith-el-bukhari';

describe('HadithElBukhari', () => {
  let component: HadithElBukhari;
  let fixture: ComponentFixture<HadithElBukhari>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HadithElBukhari]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HadithElBukhari);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
