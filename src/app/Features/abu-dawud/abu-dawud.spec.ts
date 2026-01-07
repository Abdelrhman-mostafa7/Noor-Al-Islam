import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbuDawud } from './abu-dawud';

describe('AbuDawud', () => {
  let component: AbuDawud;
  let fixture: ComponentFixture<AbuDawud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbuDawud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbuDawud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
