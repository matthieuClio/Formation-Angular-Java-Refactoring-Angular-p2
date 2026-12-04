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
  public lineChart!: Chart<"line", string[], number>;

  // TEST
  // ngOnInit() {
  //   this.buildChart([50, 40, 30], ['Fr', 'en', 'af']);
  // }
  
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
        aspectRatio: 2.5
      }
    });
    this.lineChart = lineChart;
  }
}
