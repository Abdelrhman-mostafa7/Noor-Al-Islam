import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tafsir } from './tafsir';

describe('Tafsir', () => {
  let component: Tafsir;
  let fixture: ComponentFixture<Tafsir>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tafsir]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tafsir);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
