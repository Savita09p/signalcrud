import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModelinputComponent } from './modelinput.component';

describe('ModelinputComponent', () => {
  let component: ModelinputComponent;
  let fixture: ComponentFixture<ModelinputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModelinputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModelinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
