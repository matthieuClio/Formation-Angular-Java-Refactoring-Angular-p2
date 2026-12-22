// Angular
import { Injectable } from '@angular/core';

// Http
import { HttpClient } from '@angular/common/http';

// Models
import { OlympicDataModel } from '../models/olympic-data.model';

// Delay used for test loader
// import { delay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Atributes
  private http: HttpClient;
  private olympicUrl = './assets/mock/olympic.json';

  // Constructor
  constructor(http: HttpClient) {
    this.http = http;
  }

  // Get Olympic data
  getOlympicData () {
    return this.http.get<OlympicDataModel[]>(this.olympicUrl);
    // return this.http.get<OlympicDataModel[]>(this.olympicUrl).pipe(delay(2500));
  }
}
