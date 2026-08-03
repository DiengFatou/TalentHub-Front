import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntreprisePage } from './entreprise-page';

describe('EntreprisePage', () => {
  let component: EntreprisePage;
  let fixture: ComponentFixture<EntreprisePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EntreprisePage],
    }).compileComponents();

    fixture = TestBed.createComponent(EntreprisePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
