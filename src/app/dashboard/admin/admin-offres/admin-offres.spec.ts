import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminOffres } from './admin-offres';

describe('AdminOffres', () => {
  let component: AdminOffres;
  let fixture: ComponentFixture<AdminOffres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminOffres],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOffres);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
