import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElBukhari } from './el-bukhari';

describe('ElBukhari', () => {
  let component: ElBukhari;
  let fixture: ComponentFixture<ElBukhari>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElBukhari]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ElBukhari);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
