import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostulerModal } from './postuler-modal';

describe('PostulerModal', () => {
  let component: PostulerModal;
  let fixture: ComponentFixture<PostulerModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostulerModal],
    }).compileComponents();

    fixture = TestBed.createComponent(PostulerModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
