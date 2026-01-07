import { TestBed } from '@angular/core/testing';

import { Doaa } from './DoaaService';

describe('Doaa', () => {
  let service: Doaa;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Doaa);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
