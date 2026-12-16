// Angular
import { Component, OnInit, ViewChild, inject, DestroyRef, signal } from '@angular/core';

// Angular destroy observables
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

// Http
import { HttpErrorResponse } from '@angular/common/http';

// Router
import { ActivatedRoute, ParamMap } from '@angular/router';

// Components
import { BuildChartComponent } from 'src/app/components/build-chart/build-chart.component';

// Service
import { DataService } from 'src/app/services/data.service';

// Models
import { OlympicDataModel } from 'src/app/models/olympic-data.model';
import { HeaderDetails } from 'src/app/models/header-details.model';


@Component({
  selector: 'app-country',
  templateUrl: './countryDetailPage.component.html',
  styleUrls: ['./countryDetailPage.component.scss']
})
export class CountryDetailPage  implements OnInit {
  // Components
  // ...
  // Get BuildChartComponent instance
  @ViewChild(BuildChartComponent) buildChartObj!: BuildChartComponent;

  // Data service
  // ...
  private dataServiceObj = inject(DataService);
  // Destroy observable
  private destroyRef = inject(DestroyRef);

  // Properties
  // ...
  public isLoading = signal(true);
  public titlePage: string | undefined = '';
  public totalEntries= 0;
  public totalMedals: number = 0;
  public totalAthletes: number = 0;
  public error!: string;
  public buttonText: string = 'Retour';
  public details: HeaderDetails = {
    mainTitle: this.titlePage,
    secondaryTitle: []
  };

  // Constructor
  constructor(private route: ActivatedRoute) {
  }

  // Initialization
  ngOnInit() {

    let countryName: string | null = null
    this.route.paramMap.subscribe((param: ParamMap) => countryName = param.get('countryName'));

    // Get data
    this.dataServiceObj.getOlympicData().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(
      (data) => {
        if (data && data.length > 0) {

          // Build the Chart
          const selectedCountry = data.find((element: OlympicDataModel) => element.country === countryName);
          this.titlePage = selectedCountry?.country;
          const participations = selectedCountry?.participations.map((element) => element);
          this.totalEntries = participations?.length ?? 0;
          const years = selectedCountry?.participations.map((element) => element.year) ?? [];
          const medals = selectedCountry?.participations.map((element) => element.medalsCount.toString()) ?? [];
          this.totalMedals = medals.reduce((accumulator, item) => accumulator + parseInt(item), 0);
          const nbAthletes = selectedCountry?.participations.map((element) => element.athleteCount.toString()) ?? []
          this.totalAthletes = nbAthletes.reduce((accumulator, item) => accumulator + parseInt(item), 0);
          this.buildChartObj.buildChart(years, medals);
        }
        this.details = {
          mainTitle: this.titlePage,
          secondaryTitle: [
            {
              title: 'Number of entries',
              value: this.totalEntries
            },
            {
              title: 'Total Number of medals',
              value: this.totalMedals
            },
            {
              title: 'Total Number of athletes',
              value: this.totalAthletes
            }
          ]
        }

        // Stop the loader
        this.isLoading.set(false);
      },

      // Error management
      (error: HttpErrorResponse) => {
        this.error = error.message

        this.isLoading.set(false);
      }
    );
  }
}
