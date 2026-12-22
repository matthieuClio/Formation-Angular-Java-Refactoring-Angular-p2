// Angular
import { Component, OnInit, ViewChild, inject, DestroyRef, signal } from '@angular/core';

// Angular destroy observables
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Http
import { HttpErrorResponse } from '@angular/common/http';

// Components
import { BuildPieChartComponent } from 'src/app/components/build-pie-chart/build-pie-chart.component';

// Services
import { DataService } from 'src/app/services/data.service';

// Models
import { OlympicDataModel } from 'src/app/models/olympic-data.model';
import { HeaderDetails } from 'src/app/models/header-details.model';

@Component({
  selector: 'app-home',
  templateUrl: './dashboardPage.component.html',
  styleUrls: ['./dashboardPage.component.scss']
})
export class DashboardPage implements OnInit {
  // Components
  // ...
  // BuildPieChartCompoenet - Get BuildPieChartComponent instance
  @ViewChild(BuildPieChartComponent) pieChartObj!: BuildPieChartComponent;

  // Data service
  // ...
  private dataServiceObj = inject(DataService);
  // Destroy observable
  private destroyRef = inject(DestroyRef);

  // Properties
  // ...
  public isLoading = signal(true); // For control the loader
  public totalCountries: number = 0;
  public totalJOs: number = 0;
  public error!:string;
  public titlePage: string = "Medals per Country";
  public details: HeaderDetails = {
    mainTitle: this.titlePage,
    secondaryTitle: []
  };

  // Initialization
  ngOnInit() {

    // Get data
    this.dataServiceObj.getOlympicData().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(
      (data) => {
        if (data && data.length > 0) {

          // Build the pieChart
          // ...
          console.log(data);
          // Define totalJos
          this.totalJOs = Array.from(new Set(data.map((element: OlympicDataModel) => element.participations.map((participation) => participation.year)).flat())).length;

          // Define countries
          const countries: string[] = data.map((element) => element.country);
          
          // Define country number
          this.totalCountries = countries.length;
          
          // Define medals
          const medals = data.map((element) => element.participations.map((participation) => (participation.medalsCount)));
          
          // Define the number of all medals
          const sumOfAllMedalsYears = medals.map((medal) => medal.reduce((acc, i) => acc + i, 0));
          
          // Build the pie chart
          this.pieChartObj.buildPieChart(countries, sumOfAllMedalsYears);

          // Errors management
          // ...

          // No totalJOs found
          if (this.totalJOs === 0) {
            this.error = 'No "Total JOs" given (Datas missing)';

          // No totalCountries found
          } else if (this.totalCountries === 0) {
            this.error = 'No "Total Countries" given (Datas missing)';
            
          // No Countries found
          } else if (countries.length === 0) {
            this.error = 'No "Countries" given (Datas missing)';
          
          // No Sum Of All Medals Years found
          } else if (!sumOfAllMedalsYears) {
            this.error = 'No "Sum Of All Medals Years" given (Datas missing)';
          }
        }

        // Defined the details
        this.details = {
          mainTitle: this.titlePage,
          secondaryTitle: [
            {
              title: "Number of countries",
              value: this.totalCountries
            },
            {
              title: "Number of JOs",
              value: this.totalJOs
            }
          ]
        }

        // Stop the loader
        this.isLoading.set(false);
      },

      // Error management
      (error:HttpErrorResponse) => {

        this.error = error.message;

        // this.router.navigate(['/not-found'], {
        //  state: {
        //   errorMessageUser: 'Text',
        //   errorMessage: error
        //  } 
        // });
        // this.router.navigate(['not-found']);

        // Stop the loader
        this.isLoading.set(false);
      }
    );
  }
}
