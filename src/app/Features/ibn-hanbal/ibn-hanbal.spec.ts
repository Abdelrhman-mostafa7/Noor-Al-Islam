import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IbnHanbal } from './ibn-hanbal';

describe('IbnHanbal', () => {
  let component: IbnHanbal;
  let fixture: ComponentFixture<IbnHanbal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IbnHanbal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IbnHanbal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
