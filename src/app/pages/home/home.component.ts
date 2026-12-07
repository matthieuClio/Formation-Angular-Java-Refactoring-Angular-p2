// Http
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
// Angular
import { Component, OnInit, ViewChild } from '@angular/core';

// Components
import { BuildPieChartComponent } from 'src/app/components/build-pie-chart/build-pie-chart.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // Get BuildPieChartComponent instance
  @ViewChild(BuildPieChartComponent) pieChartObj!: BuildPieChartComponent;

  // Properties
  private olympicUrl = './assets/mock/olympic.json';
  public totalCountries: number = 0;
  public totalJOs: number = 0;
  public error!:string;
  public titlePage: string = "Medals per Country";

  // Constructor
  constructor(private http:HttpClient) {}

  // Initialization
  ngOnInit() {
    // Get data
    this.http.get<any[]>(this.olympicUrl).pipe().subscribe(
      (data) => {
        console.log(`Liste des données : ${JSON.stringify(data)}`);
        if (data && data.length > 0) {
          this.totalJOs = Array.from(new Set(data.map((i: any) => i.participations.map((f: any) => f.year)).flat())).length;
          const countries: string[] = data.map((i: any) => i.country);
          this.totalCountries = countries.length;
          const medals = data.map((i: any) => i.participations.map((i: any) => (i.medalsCount)));
          const sumOfAllMedalsYears = medals.map((i) => i.reduce((acc: any, i: any) => acc + i, 0));
          this.pieChartObj.buildPieChart(countries, sumOfAllMedalsYears);
        }
      },
      (error:HttpErrorResponse) => {
        console.log(`erreur : ${error}`);
        this.error = error.message
      }
    )
  }
}

