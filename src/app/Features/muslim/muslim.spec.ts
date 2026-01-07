import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Muslim } from './muslim';

describe('Muslim', () => {
  let component: Muslim;
  let fixture: ComponentFixture<Muslim>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Muslim]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Muslim);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
