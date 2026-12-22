// Angular
import { Component } from '@angular/core';
// Router
import { Router, RouterLink } from '@angular/router';

// Chart
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-build-pie-chart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './build-pie-chart.component.html',
  styleUrl: './build-pie-chart.component.scss'
})
export class BuildPieChartComponent {
  // Properties
  protected pieChart!: Chart<"pie", number[], string>;
  protected chartData: { country: string, medals: number }[] = [];

  // Constructor
  constructor (private router: Router) {}

  // Generate Pie Chart
  buildPieChart(countries: string[], sumOfAllMedalsYears: number[]) {
    
    // Define datas, associate countries and sumOfAllMedalsYears
    this.chartData = countries.map((element, index) => (
      {
        country: element,
        medals: sumOfAllMedalsYears[index]
      }
    ));

    // Build the Pie Chart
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
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 1,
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