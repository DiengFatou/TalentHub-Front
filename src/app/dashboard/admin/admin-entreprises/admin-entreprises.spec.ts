import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEntreprises } from './admin-entreprises';

describe('AdminEntreprises', () => {
  let component: AdminEntreprises;
  let fixture: ComponentFixture<AdminEntreprises>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminEntreprises],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminEntreprises);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
