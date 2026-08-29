import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCandidatures } from './admin-candidatures';

describe('AdminCandidatures', () => {
  let component: AdminCandidatures;
  let fixture: ComponentFixture<AdminCandidatures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminCandidatures],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminCandidatures);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
