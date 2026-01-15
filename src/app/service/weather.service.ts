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
  private searchUrl = 'https://api.openweathermap.org/geo/1.0/direct';
  constructor(private http: HttpClient) {}
  // getCurrent(city: string): Observable<WeatherApiResponse> {
  //   return this.http.get<any>(
  //     `${this.url}/weather?q=${city}&units=metric&appid=${this.apiKey}`
  //   );
  // }
  //use for city name

  // getToday(city: string): Observable<ForecastApiResponse> {
  //   return this.http.get<any>(
  //     `${this.url}/forecast?q=${city}&units=metric&appid=${this.apiKey}`
  //   );
  // }

  searchCity(query: string) {
    return this.http.get<any[]>(this.searchUrl, {
      params: {
        q: query,
        limit: 5,
        appid: this.apiKey,
      },
    });
  }

  getCurrentByCoord(lat: number, lon: number) {
    return this.http.get<WeatherApiResponse>(`${this.url}/weather`, {
      params: {
        lat,
        lon,
        units: 'metric',
        appid: this.apiKey,
      },
    });
  }
  getTodayByCoord(lat: number, lon: number): Observable<ForecastApiResponse> {
    return this.http.get<ForecastApiResponse>(
      `${this.url}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${this.apiKey}`
    );
  }
}
