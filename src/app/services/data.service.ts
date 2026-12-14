// Angular
import { Injectable } from '@angular/core';

// Http
import { HttpClient } from '@angular/common/http';

// Models
import { OlympicModel } from '../models/olympic-data.model';

// Delay used for test loader
import { delay } from 'rxjs';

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
    return this.http.get<OlympicModel[]>(this.olympicUrl).pipe(delay(2500));
  }
}
