import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoaaDeathPerson } from './doaa-death-person';

describe('DoaaDeathPerson', () => {
  let component: DoaaDeathPerson;
  let fixture: ComponentFixture<DoaaDeathPerson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoaaDeathPerson]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoaaDeathPerson);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
