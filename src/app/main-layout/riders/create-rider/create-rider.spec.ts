import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateRider } from './create-rider';

describe('CreateRider', () => {
  let component: CreateRider;
  let fixture: ComponentFixture<CreateRider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateRider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateRider);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
