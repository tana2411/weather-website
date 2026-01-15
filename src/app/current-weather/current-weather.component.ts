import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-current-weather',
  imports: [MatIconModule],
  templateUrl: './current-weather.component.html',
  styleUrl: './current-weather.component.css',
})
export class CurrentWeatherComponent {
  @Input() currentWeather: any;
  getBackgroundGradient(): string {
    const hour = this.currentWeather?.hour ?? 12;
    if (hour >= 5 && hour < 11) {
      return 'linear-gradient(135deg, #7dd3fc, #fef9c3)';
    }
    if (hour >= 11 && hour < 16) {
      return 'linear-gradient(135deg, #38bdf8, #2563eb)';
    }
    if (hour >= 16 && hour < 18) {
      return 'linear-gradient(135deg, #fb923c, #9333ea)';
    }
    return 'linear-gradient(135deg, #0f172a, #312e81)';
  }
}
