import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuildChartComponent } from './build-chart.component';

describe('BuildChartComponent', () => {
  let component: BuildChartComponent;
  let fixture: ComponentFixture<BuildChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuildChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
