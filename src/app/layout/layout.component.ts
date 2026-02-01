import { Component, inject } from '@angular/core';
import { HourComponent } from '../hour/hour.component';
import { WeatherService } from '../service/weather.service';
import { WeatherApiResponse } from '../type/weather-type';
import { FormsModule } from '@angular/forms';
import moment from 'moment';
import { CurrentWeatherComponent } from '../current-weather/current-weather.component';
import { WeaklyComponent } from '../weakly/weakly.component';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
@Component({
  selector: 'app-layout',
  imports: [
    HourComponent,
    FormsModule,
    CurrentWeatherComponent,
    WeaklyComponent,
    MatSnackBarModule,
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css',
})
export class LayoutComponent {
  private weatherService = inject(WeatherService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  loading: boolean = false;
  currentWeather: any;
  currentCity: string = '';
  citySuggestions: any[] = [];
  isSuggestLoading = false;
  displayCity = '';
  currentCoord?: { lat: number; lon: number };

  private snackBar = inject(MatSnackBar);
  activeTab: 'today' | 'weekly' = 'today';

  DEFAULT_LOCATION = {
    lat: 21.0285,
    lon: 105.8542,
    name: 'Ha Noi',
  };
  ngOnInit() {
    this.route.queryParamMap.subscribe((params) => {
      const lat = params.get('lat');
      const lon = params.get('lon');
      const name = params.get('name');

      if (lat && lon) {
        this.displayCity = name || '';
        this.currentCity = name || '';
        this.loadCurrentByCoord(+lat, +lon);
      } else {
        this.displayCity = this.DEFAULT_LOCATION.name;
        this.currentCity = this.DEFAULT_LOCATION.name;
        this.loadCurrentByCoord(
          this.DEFAULT_LOCATION.lat,
          this.DEFAULT_LOCATION.lon,
        );
      }
    });
  }
  mapWeatherDataToViewData(data: WeatherApiResponse) {
    const localTime = moment.unix(data.dt).utcOffset(data.timezone / 60);

    return {
      city: this.displayCity || data.name,
      updatedAt: localTime.format('dddd, MMMM D'),
      hour: localTime.hour(),
      decs: data.weather[0].description,
      temp: Math.round(data.main.temp),
      tempMin: Math.round(data.main.temp_min),
      tempMax: Math.round(data.main.temp_max),
      wind: Math.round(data.wind.speed),
      rain: data.rain?.['1h']
        ? Math.round(data.rain['1h'] * 100)
        : data.clouds.all,
      condition: data.weather[0].main,
      icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      visibility: Math.round(data.visibility / 1000),
    };
  }
  loadCurrentByCoord(lat: number, lon: number) {
    this.loading = true;
    this.currentCoord = { lat, lon };
    this.weatherService.getCurrentByCoord(lat, lon).subscribe({
      next: (res) => {
        this.currentWeather = this.mapWeatherDataToViewData(res);

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.snackBar.open(`Cannot found "${this.currentCity}"`);
        this.loading = false;
      },
    });
  }
  // loadCurrent(city: string = 'Ha Noi') {
  //   this.loading = true;
  //   this.weatherService.getCurrent(city).subscribe({
  //     next: (res) => {
  //       this.currentWeather = this.mapWeatherDataToViewData(res);
  //       this.loading = false;
  //     },
  //     error: (err) => {
  //       console.error('error', err);
  //       this.loading = false;
  //     },
  //   });
  // }

  onSearch() {
    if (!this.currentCity.trim()) return;

    this.weatherService.searchCity(this.currentCity).subscribe({
      next: (cities) => {
        if (!cities.length) {
          this.snackBar.open('Cannot found this city', 'Close', {
            duration: 3000,
          });
          return;
        }

        const city = cities[0];
        const displayName =
          city.local_names?.en || city.local_names?.vi || city.name;

        this.router.navigate([], {
          queryParams: {
            lat: city.lat,
            lon: city.lon,
            name: displayName,
          },
        });
      },
      error: () => {
        this.snackBar.open('Error', 'Close', { duration: 3000 });
      },
    });
  }
}
