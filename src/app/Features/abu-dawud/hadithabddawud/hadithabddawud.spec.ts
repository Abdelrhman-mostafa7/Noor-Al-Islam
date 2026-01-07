import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hadithabddawud } from './hadithabddawud';

describe('Hadithabddawud', () => {
  let component: Hadithabddawud;
  let fixture: ComponentFixture<Hadithabddawud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hadithabddawud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Hadithabddawud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
