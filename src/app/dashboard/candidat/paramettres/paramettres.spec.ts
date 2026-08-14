import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Paramettres } from './paramettres';

describe('Paramettres', () => {
  let component: Paramettres;
  let fixture: ComponentFixture<Paramettres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Paramettres],
    }).compileComponents();

    fixture = TestBed.createComponent(Paramettres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
