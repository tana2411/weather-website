import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ForecastApiResponse, WeatherApiResponse } from '../type/weather-type';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiKey = '40b67989fedce72342de9466d711d3ec';
  private url = 'https://api.openweathermap.org/data/2.5';

  constructor(private http: HttpClient) {}
  getCurrent(city: string): Observable<WeatherApiResponse> {
    return this.http.get<any>(
      `${this.url}/weather?q=${city}&units=metric&appid=${this.apiKey}`
    );
  }
  getToday(city: string): Observable<ForecastApiResponse> {
    return this.http.get<any>(
      `${this.url}/forecast?q=${city}&units=metric&appid=${this.apiKey}`
    );
  }
}
