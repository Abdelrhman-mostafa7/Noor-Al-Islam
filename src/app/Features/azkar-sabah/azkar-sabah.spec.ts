import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AzkarSabah } from './azkar-sabah';

describe('AzkarSabah', () => {
  let component: AzkarSabah;
  let fixture: ComponentFixture<AzkarSabah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AzkarSabah]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AzkarSabah);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
