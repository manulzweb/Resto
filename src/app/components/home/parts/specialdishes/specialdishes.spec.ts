import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Specialdishes } from './specialdishes';

describe('Specialdishes', () => {
  let component: Specialdishes;
  let fixture: ComponentFixture<Specialdishes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Specialdishes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Specialdishes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
