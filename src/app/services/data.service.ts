// Angular
import { Injectable } from '@angular/core';

// Http
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

// Models
import { OlympicDataModel } from '../models/olympic-data.model';

// Delay used for test loader
import { delay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Atributes
  private http: HttpClient;
  private olympicUrl = './assets/mock/olympic.json';
  public totalJOs: number = 0;
  public totalCountries: number = 0;
  public error!:string;

  // Constructor
  constructor(http: HttpClient) {
    this.http = http;
  }

  // Get Olympic data
  getOlympicData () {
    // return throwError(() => new HttpErrorResponse({
    //   status: 500,
    //   statusText: 'Internal Server Error',
    //   error: 'Erreur simulé'
    // }));
    return this.http.get<OlympicDataModel[]>(this.olympicUrl);
    // return this.http.get<OlympicDataModel[]>(this.olympicUrl).pipe(delay(2500));
  }

  // getOlympicDataErrorTest () {
  //   return throwError(() => new HttpErrorResponse({
  //     status: 500,
  //     statusText: 'Internal Server Error',
  //     error: 'Erreur simulé'
  //   }));
  //   return this.http.get<OlympicDataModel[]>(this.olympicUrl);
  // }
}
