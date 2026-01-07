import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Doaa } from './doaa';

describe('Doaa', () => {
  let component: Doaa;
  let fixture: ComponentFixture<Doaa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Doaa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Doaa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
