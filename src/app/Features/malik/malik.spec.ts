import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Malik } from './malik';

describe('Malik', () => {
  let component: Malik;
  let fixture: ComponentFixture<Malik>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Malik]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Malik);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
