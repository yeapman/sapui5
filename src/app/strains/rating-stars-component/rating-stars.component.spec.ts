import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RatingStarsComponentComponent } from './rating-stars.component';

describe('RatingStarsComponentComponent', () => {
  let component: RatingStarsComponentComponent;
  let fixture: ComponentFixture<RatingStarsComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RatingStarsComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RatingStarsComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
