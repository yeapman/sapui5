import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurrentStrainComponent } from './current-strain.component';

describe('CurrentStrainComponent', () => {
  let component: CurrentStrainComponent;
  let fixture: ComponentFixture<CurrentStrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrentStrainComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CurrentStrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
