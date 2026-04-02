import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Backtohome } from './backtohome';

describe('Backtohome', () => {
  let component: Backtohome;
  let fixture: ComponentFixture<Backtohome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Backtohome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Backtohome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
