import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nasai } from './nasai';

describe('Nasai', () => {
  let component: Nasai;
  let fixture: ComponentFixture<Nasai>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nasai]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nasai);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
