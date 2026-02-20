import type { IWeatherDetails } from "./WeatherDetails";

export interface IWeatherData {
    city: string;
    date: string;
    temp: number;
    description: string;
    icon: string;
    details: IWeatherDetails;
}