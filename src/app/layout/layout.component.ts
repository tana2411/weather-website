import { Component, inject } from '@angular/core';
import { HourComponent } from '../hour/hour.component';
import { WeatherService } from '../service/weather.service';
import { WeatherApiResponse } from '../type/weather-type';
import { FormsModule } from '@angular/forms';
import moment from 'moment';
import { CurrentWeatherComponent } from '../current-weather/current-weather.component';
import { WeaklyComponent } from '../weakly/weakly.component';

@Component({
  selector: 'app-layout',
  imports: [
    HourComponent,
    FormsModule,
    CurrentWeatherComponent,
    WeaklyComponent,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent {
  private weatherService = inject(WeatherService);

  loading: boolean = false;
  currentWeather: any;
  currentCity: string = '';
  activeTab: 'today' | 'weekly' = 'today';
  ngOnInit() {
    this.loadCurrent();
  }

  mapWeatherDataToViewData(data: WeatherApiResponse) {
    const formatTime = moment.unix(data.dt).utcOffset(data.timezone / 60);

    return {
      city: data.name,
      updatedAt: formatTime.format('dddd, MMMM D'),
      temp: Math.round(data.main.temp),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      wind: Math.round(data.wind.speed),
      rain: data.rain?.['1h']
        ? Math.round(data.rain['1h'] * 100)
        : data.clouds.all,
      condition: data.weather[0].main,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
    };
  }

  loadCurrent(city: string = 'Ha Noi') {
    this.loading = true;
    this.weatherService.getCurrent(city).subscribe({
      next: (res) => {
        this.currentWeather = this.mapWeatherDataToViewData(res);
        this.loading = false;
      },
      error: (err) => {
        console.error('error', err);
        this.loading = false;
      },
    });
  }

  onSearch(city: string) {
    if (!city.trim()) return;
    this.currentCity = city;
    this.loadCurrent(city);
  }
}
