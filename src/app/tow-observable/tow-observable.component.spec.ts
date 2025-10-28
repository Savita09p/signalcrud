import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TowObservableComponent } from './tow-observable.component';

describe('TowObservableComponent', () => {
  let component: TowObservableComponent;
  let fixture: ComponentFixture<TowObservableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TowObservableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TowObservableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
