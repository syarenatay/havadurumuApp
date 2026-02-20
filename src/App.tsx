import { useState } from 'react'

import './App.css'
import { Box, Stack } from '@mui/material'
import type { IWeatherData } from './types/WeatherData'
import { SearchBar } from './components/SeachBar';
import { WeatherCard } from './components/WeatherCard';
import axios from 'axios';

const mockWeatherData: IWeatherData = {
  city: "İstanbul",
  date: "20 Şubat Cuma, 14:30",
  temp: 22,
  description: "Parçalı Bulutlu",
  icon: "01d", // API'den gelen ikon kodu örneği
  details: {
    humidity: 45,
    windSpeed: 12,
    feelsLike: 20
  }
};

function App() {

  const api = {

    key: import.meta.env.VITE_WEATHER_API_KEY,
    base: "https://api.openweathermap.org/data/2.5/weather"
  }

  const fetchWeather = async (city: string) => {
    try {
      const response = await axios.get(`${api.base}?q=${city}&appid=${api.key}&units=metric&lang=tr`);

      const data = response.data;
      console.log(data);
      const mappedData: IWeatherData = {
        city: data.name,
        date: new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }),
        temp: Math.round(data.main.temp),
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        details: {
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          feelsLike: Math.round(data.main.feels_like)
        }
      };

      setWeatherData(mappedData);
      setSearchCity("");
    } catch (error) {
      alert("Şehir bulunamadı!");
      console.error(error);
    }
  }

  const [weatherData, setWeatherData] = useState<IWeatherData | null>(mockWeatherData);
  const [searchCity, setSearchCity] = useState<string>("");

  return (
    <>
      <Box sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: 'linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%)',
        padding: 0
      }}>
        <Stack spacing={2} alignItems="center" sx={{ width: '100%', maxWidth: '500px' }}>
          <SearchBar fetchWeather={fetchWeather} searchCity={searchCity} setSearchCity={setSearchCity} />
          {weatherData && <WeatherCard weather={weatherData} />}
        </Stack>
      </Box>
    </>
  )
}

export default App
