// Angular
import { Component } from '@angular/core';

// Router
import { Router } from '@angular/router';

// Chart
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-build-pie-chart',
  standalone: true,
  imports: [],
  templateUrl: './build-pie-chart.component.html',
  styleUrl: './build-pie-chart.component.scss'
})
export class BuildPieChartComponent {

  constructor (private router: Router) {}

  public pieChart!: Chart<"pie", number[], string>;

  // Test
  // ngOnInit () {
  //   this.buildPieChart( ['paris', 'londre', 'test'], [30, 50, 60]);
  // }

  buildPieChart(countries: string[], sumOfAllMedalsYears: number[]) {
    const pieChart = new Chart("DashboardPieChart", {
      type: 'pie',
      data: {
        labels: countries,
        datasets: [{
          label: 'Medals',
          data: sumOfAllMedalsYears,
          backgroundColor: ['#0b868f', '#adc3de', '#7a3c53', '#8f6263', 'orange', '#94819d'],
          hoverOffset: 4
        }],
      },
      options: {
        aspectRatio: 2.5,
        onClick: (e) => {
          if (e.native) {
            const points = pieChart.getElementsAtEventForMode(e.native, 'point', { intersect: true }, true)
            if (points.length) {
              const firstPoint = points[0];
              const countryName = pieChart.data.labels ? pieChart.data.labels[firstPoint.index] : '';
              this.router.navigate(['country', countryName]);
            }
          }
        }
      }
    });
    this.pieChart = pieChart;
  }
}
