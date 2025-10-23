import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagePop } from './image-pop';

describe('ImagePop', () => {
  let component: ImagePop;
  let fixture: ComponentFixture<ImagePop>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagePop]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagePop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
