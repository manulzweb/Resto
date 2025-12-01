import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeTo } from './welcome-to';

describe('WelcomeTo', () => {
  let component: WelcomeTo;
  let fixture: ComponentFixture<WelcomeTo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WelcomeTo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WelcomeTo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
