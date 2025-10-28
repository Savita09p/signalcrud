import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContentqueryComponent } from './contentquery.component';

describe('ContentqueryComponent', () => {
  let component: ContentqueryComponent;
  let fixture: ComponentFixture<ContentqueryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContentqueryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContentqueryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
