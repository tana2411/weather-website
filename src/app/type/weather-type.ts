export type WeatherApiResponse = {
  name: string;
  dt: number;

  weather: WeatherApiCondition[];

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };

  wind: {
    speed: number;
    deg: number;
  };

  clouds: {
    all: number;
  };
  rain?: { '1h'?: number };
  visibility: number;
  timezone: number;
};
export type WeatherApiCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

export type ForecastApiResponse = {
  cod: number;
  message: string;
  cnt: number;
  list: ForecastApiItem[];
};

export type ForecastApiItem = {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    feels_like: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
  };
  weather: WeatherApiCondition[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility: number;
  pop: number;
  sys: {
    pod: 'd' | 'n';
  };
};
