// Angular
import { Component } from '@angular/core';

// Chart
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-build-chart',
  standalone: true,
  imports: [],
  templateUrl: './build-chart.component.html',
  styleUrl: './build-chart.component.scss'
})
export class BuildChartComponent {
  // Properties
  protected lineChart!: Chart<"line", string[], number>;
  
  // Generate Chart
  buildChart(years: number[], medals: string[]) {
    const lineChart = new Chart("countryChart", {
      type: 'line',
      data: {
        labels: years,
        datasets: [
          {
            label: "medals",
            data: medals,
            backgroundColor: '#0b868f'
          },
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        aspectRatio: 2
      }
    });
    this.lineChart = lineChart;
  }
}
