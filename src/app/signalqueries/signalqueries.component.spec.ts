import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalqueriesComponent } from './signalqueries.component';

describe('SignalqueriesComponent', () => {
  let component: SignalqueriesComponent;
  let fixture: ComponentFixture<SignalqueriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SignalqueriesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalqueriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
