// Angular
import { Injectable } from '@angular/core';

// Http
import { HttpClient, HttpErrorResponse } from '@angular/common/http';

// Models
import { Olympic } from '../models/olympic-data.model';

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
    return this.http.get<Olympic[]>(this.olympicUrl);
  }
}
