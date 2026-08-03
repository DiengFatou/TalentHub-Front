import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AProposPage } from './a-propos-page';

describe('AProposPage', () => {
  let component: AProposPage;
  let fixture: ComponentFixture<AProposPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AProposPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AProposPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
