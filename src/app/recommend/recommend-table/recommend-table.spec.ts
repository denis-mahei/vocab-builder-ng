import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RecommendTable } from './recommend-table';

describe('RecommendTable', () => {
  let component: RecommendTable;
  let fixture: ComponentFixture<RecommendTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendTable],
    }).compileComponents();

    fixture = TestBed.createComponent(RecommendTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
