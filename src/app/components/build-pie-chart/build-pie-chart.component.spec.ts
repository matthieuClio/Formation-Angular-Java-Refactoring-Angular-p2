import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildPieChartComponent } from './build-pie-chart.component';

describe('BuildPieChartComponent', () => {
  let component: BuildPieChartComponent;
  let fixture: ComponentFixture<BuildPieChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildPieChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuildPieChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
