// Angular
import { Component, OnInit, ViewChild, inject, DestroyRef } from '@angular/core';

// Angular destroy observables
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Http
import { HttpErrorResponse } from '@angular/common/http';

// Components
import { BuildPieChartComponent } from 'src/app/components/build-pie-chart/build-pie-chart.component';

// Services
import { DataService } from 'src/app/services/data.service';

// Models
import { OlympicModel } from 'src/app/models/olympic-data.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // Get BuildPieChartComponent instance
  @ViewChild(BuildPieChartComponent) pieChartObj!: BuildPieChartComponent;

  // Data service
  private dataServiceObj = inject(DataService);
  // Destroy observable
  private destroyRef = inject(DestroyRef);

  // Properties
  public totalCountries: number = 0;
  public totalJOs: number = 0;
  public error!:string;
  public titlePage: string = "Medals per Country";

  // Initialization
  ngOnInit() {

    this.dataServiceObj.getOlympicData().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(
      (data) => {
        if (data && data.length > 0) {
          this.totalJOs = Array.from(new Set(data.map((element: OlympicModel) => element.participations.map((element) => element.year)).flat())).length;
          const countries: string[] = data.map((element) => element.country);
          this.totalCountries = countries.length;
          const medals = data.map((element) => element.participations.map((element) => (element.medalsCount)));
          const sumOfAllMedalsYears = medals.map((element) => element.reduce((acc, i) => acc + i, 0));
          this.pieChartObj.buildPieChart(countries, sumOfAllMedalsYears);
        }
      },
      (error:HttpErrorResponse) => {

        console.log(`erreur : ${error}`);
        this.error = error.message
      }
    );
  }
}
