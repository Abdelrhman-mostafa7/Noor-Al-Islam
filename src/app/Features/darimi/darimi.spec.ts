import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Darimi } from './darimi';

describe('Darimi', () => {
  let component: Darimi;
  let fixture: ComponentFixture<Darimi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Darimi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Darimi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
