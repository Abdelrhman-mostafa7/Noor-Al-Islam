import { TestBed } from '@angular/core/testing';

import { Tafsir } from './tafsir';

describe('Tafsir', () => {
  let service: Tafsir;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Tafsir);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
