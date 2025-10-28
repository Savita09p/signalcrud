import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutputobservableComponent } from './outputobservable.component';

describe('OutputobservableComponent', () => {
  let component: OutputobservableComponent;
  let fixture: ComponentFixture<OutputobservableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutputobservableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OutputobservableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
