import { TestBed } from '@angular/core/testing';

import { Azkar } from './azkar';

describe('Azkar', () => {
  let service: Azkar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Azkar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
