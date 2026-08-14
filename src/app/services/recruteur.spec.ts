import { TestBed } from '@angular/core/testing';

import { Recruteur } from './recruteur';

describe('Recruteur', () => {
  let service: Recruteur;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Recruteur);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
