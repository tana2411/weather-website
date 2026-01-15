import {
  Component,
  inject,
  Input,
  OnChanges,
  CUSTOM_ELEMENTS_SCHEMA,
} from '@angular/core';
import { ForecastApiItem, ForecastApiResponse } from '../type/weather-type';
import { WeatherService } from '../service/weather.service';
import { MatIconModule } from '@angular/material/icon';
import moment from 'moment';

@Component({
  selector: 'app-hour',
  imports: [MatIconModule],
  templateUrl: './hour.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './hour.component.css',
})
export class HourComponent implements OnChanges {
  @Input() city: string = '';
  @Input() lat!: number;
  @Input() lon!: number;

  @Input() timezone: number = 0;
  loading: boolean = false;
  hours: any[] = [];

  private weatherService = inject(WeatherService);

  ngOnChanges() {
    if (this.lat && this.lon) {
      this.loadHourly();
    }
  }
  loadHourly() {
    this.loading = true;
    this.weatherService.getTodayByCoord(this.lat, this.lon).subscribe({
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
      dt: item.dt,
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
}
