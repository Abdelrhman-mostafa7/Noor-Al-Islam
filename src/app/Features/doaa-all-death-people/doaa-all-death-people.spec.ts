import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoaaAllDeathPeople } from './doaa-all-death-people';

describe('DoaaAllDeathPeople', () => {
  let component: DoaaAllDeathPeople;
  let fixture: ComponentFixture<DoaaAllDeathPeople>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoaaAllDeathPeople]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoaaAllDeathPeople);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
