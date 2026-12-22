import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WellDoneModal } from './well-done-modal';

describe('WellDoneModal', () => {
  let component: WellDoneModal;
  let fixture: ComponentFixture<WellDoneModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WellDoneModal],
    }).compileComponents();

    fixture = TestBed.createComponent(WellDoneModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
