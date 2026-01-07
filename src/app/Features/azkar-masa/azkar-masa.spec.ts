import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AzkarMasa } from './azkar-masa';

describe('AzkarMasa', () => {
  let component: AzkarMasa;
  let fixture: ComponentFixture<AzkarMasa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AzkarMasa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AzkarMasa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
