import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IbnMajah } from './ibn-majah';

describe('IbnMajah', () => {
  let component: IbnMajah;
  let fixture: ComponentFixture<IbnMajah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IbnMajah]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IbnMajah);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
