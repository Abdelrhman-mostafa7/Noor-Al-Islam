import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tirmidhi } from './tirmidhi';

describe('Tirmidhi', () => {
  let component: Tirmidhi;
  let fixture: ComponentFixture<Tirmidhi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tirmidhi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tirmidhi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
