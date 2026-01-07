import { Component, inject, Input, OnChanges } from '@angular/core';
import { ForecastApiItem, ForecastApiResponse } from '../type/weather-type';
import { WeatherService } from '../service/weather.service';
import { MatIconModule } from '@angular/material/icon';
import moment from 'moment';

@Component({
  selector: 'app-hour',
  imports: [MatIconModule],
  templateUrl: './hour.component.html',
  styleUrl: './hour.component.css',
})
export class HourComponent implements OnChanges {
  @Input() city: string = '';
  @Input() timezone: number = 0;
  loading: boolean = false;
  hours: any[] = [];

  private weatherService = inject(WeatherService);

  ngOnChanges() {
    if (this.city) {
      this.loadHourly(this.city);
    }
  }

  loadHourly(city: string) {
    this.loading = true;
    this.weatherService.getToday(city).subscribe({
      next: (res) => {
        this.hours = res.list.map((item) => this.mapForecastItemToView(item));
        this.loading = false;
      },
      error: (err) => {
        console.error('error', err);
        this.loading = false;
      },
    });
  }

  mapForecastItemToView(item: ForecastApiItem) {
    const formatTime = moment.unix(item.dt).utcOffset(this.timezone / 60);

    return {
      day: formatTime.format('ddd'),
      time: formatTime.format('h:mm A'),
      icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
      temp: Math.round(item.main.temp),
      tempmax: Math.round(item.main.temp_max),
      wind: `${Math.round(item.wind.speed)} km/h`,
      rain: `${Math.round((item.pop || 0) * 100)}%`,
      desc: item.weather[0].description,
    };
  }
  scrollLeft() {
    const el = document.querySelector('.hourly-scroll') as HTMLElement;
    el.scrollBy({ left: -150, behavior: 'smooth' });
  }

  scrollRight() {
    const el = document.querySelector('.hourly-scroll') as HTMLElement;
    el.scrollBy({ left: 150, behavior: 'smooth' });
  }
}
