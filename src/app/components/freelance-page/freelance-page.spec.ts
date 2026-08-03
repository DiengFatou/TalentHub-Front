import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FreelancePage } from './freelance-page';

describe('FreelancePage', () => {
  let component: FreelancePage;
  let fixture: ComponentFixture<FreelancePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FreelancePage],
    }).compileComponents();

    fixture = TestBed.createComponent(FreelancePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
