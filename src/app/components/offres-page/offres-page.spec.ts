import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffresPage } from './offres-page';

describe('OffresPage', () => {
  let component: OffresPage;
  let fixture: ComponentFixture<OffresPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OffresPage],
    }).compileComponents();

    fixture = TestBed.createComponent(OffresPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
