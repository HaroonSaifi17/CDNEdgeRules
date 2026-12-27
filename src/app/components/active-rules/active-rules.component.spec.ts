import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveRulesComponent } from './active-rules.component';

describe('ActiveRulesComponent', () => {
  let component: ActiveRulesComponent;
  let fixture: ComponentFixture<ActiveRulesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideNoopAnimations()],
      imports: [ActiveRulesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActiveRulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
