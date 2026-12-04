// Angular
import { Injectable } from '@angular/core';

// Http
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DataServicesTsService {

  // Atributes
  private http: HttpClient;
  private olympicUrl = './assets/mock/olympic.json';
  public totalJOs: number = 0;
  public totalCountries: number = 0;
  public error!:string;

  // Custom attributes added
  public sumOfAllMedalsYears:any;
  public countries:any;

  constructor(http: HttpClient) {
    this.http = http;
  }

  getData () {
    // Request http
    return this.http.get<any[]>(this.olympicUrl).pipe().subscribe(
      (data) => {
        // console.log(`Liste des données : ${JSON.stringify(data)}`);

        if (data && data.length > 0) {
          this.totalJOs = Array.from(new Set(data.map((i: any) => i.participations.map((f: any) => f.year)).flat())).length;
          const countries: string[] = data.map((i: any) => i.country);
          this.totalCountries = countries.length;
          const medals = data.map((i: any) => i.participations.map((i: any) => (i.medalsCount)));
          const sumOfAllMedalsYears = medals.map((i) => i.reduce((acc: any, i: any) => acc + i, 0));
          // this.buildPieChart(countries, sumOfAllMedalsYears);
          this.sumOfAllMedalsYears = sumOfAllMedalsYears;
          this.countries = countries;
        }
      },
      (error:HttpErrorResponse) => {

        console.log(`erreur : ${error}`);
        this.error = error.message
      }
    );

  //   return {
  //     sumOfAllMedalsYears: this.sumOfAllMedalsYears,
  //     countries: this.countries
  //   };
  }
}
