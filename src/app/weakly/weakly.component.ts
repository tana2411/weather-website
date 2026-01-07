import { Component, inject, Input } from '@angular/core';
import { WeatherService } from '../service/weather.service';
import moment from 'moment';

@Component({
  selector: 'app-weakly',
  imports: [],
  templateUrl: './weakly.component.html',
  styleUrl: './weakly.component.css',
})
export class WeaklyComponent {
  @Input() city: string = '';
  @Input() timezone: number = 0;

  loading: boolean = false;
  weekly: any[] = [];

  // Mock data
  private week = [
    {
      day: 'Mon',
      date: '7 Jan',
      temp: 28,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Clear',
    },
    {
      day: 'Tue',
      date: '8 Jan',
      temp: 27,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Clouds',
    },
    {
      day: 'Wed',
      date: '9 Jan',
      temp: 26,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Rain',
    },
    {
      day: 'Thu',
      date: '10 Jan',
      temp: 25,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Clouds',
    },
    {
      day: 'Fri',
      date: '11 Jan',
      temp: 24,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Rain',
    },
    {
      day: 'Sat',
      date: '12 Jan',
      temp: 23,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Rain',
    },
    {
      day: 'Sun',
      date: '13 Jan',
      temp: 22,
      icon: 'https://openweathermap.org/img/wn/01d@2x.png',
      condition: 'Snow',
    },
  ];

  constructor() {
    this.loadWeekly();
  }

  loadWeekly() {
    this.loading = true;
    this.weekly = this.week;
    this.loading = false;
  }
}
