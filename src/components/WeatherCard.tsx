import { Box, Grid, Paper, Typography } from "@mui/material";
import type { IWeatherData } from "../types/WeatherData";

interface WeatherCardProps {
    weather: IWeatherData
}


export function WeatherCard({ weather }: WeatherCardProps) {
    return (
        <Box sx={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Paper elevation={10}

                sx={{
                    background: 'rgba(255, 255, 255, 0.4)',
                    borderRadius: '25px',
                    padding: '2rem',
                    width: '100%',
                    maxWidth: '500px',
                    mb: 4,

                }}>

                <Box mb={2}>
                    <Typography variant="h4" component="h2">
                        {weather.city}
                    </Typography>
                    <Typography variant="h6" component="h3">
                        {weather.date}
                    </Typography>
                </Box>

                <Box>
                    <Typography variant="h4" component="h2">
                        {weather.temp}°C
                    </Typography>
                    <Typography variant="h6" component="h3">
                        {weather.description}
                    </Typography>
                </Box>


                <Box>
                    <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt={weather.description} />
                </Box>
                <Grid container spacing={2} sx={{ mt: 3, justifyContent: 'space-between' }}>

                    {/* Ortak Stil Objesi (Tekrarı önlemek için) */}
                    {/* Cam efekti ve border burada tanımlanır */}
                    {[
                        { label: 'Nem', value: `%${weather.details.humidity}`, icon: '💧' },
                        { label: 'Rüzgar', value: `${weather.details.windSpeed} km/sa`, icon: '🌬️' },
                        { label: 'Hissedilen', value: `${weather.details.feelsLike}°C`, icon: '🌡️' }
                    ].map((item, index) => (
                        <Grid size={{ xs: 4 }} key={index}>
                            <Box
                                sx={{
                                    padding: '12px 8px',
                                    borderRadius: '16px',
                                    background: 'rgba(255, 255, 255, 0.2)', // Kutucuk içi hafif beyaz
                                    border: '1px solid rgba(255, 255, 255, 0.3)', // Çizimindeki çerçeve
                                    textAlign: 'center',
                                    backdropFilter: 'blur(4px)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 0.5,
                                    width: "100px"
                                }}
                            >
                                {/* İkon (İstersen MUI Icon da koyabilirsin) */}
                                <Typography sx={{ fontSize: '1.2rem' }}>{item.icon}</Typography>

                                <Typography variant="caption" sx={{ fontWeight: 500, opacity: 0.9 }}>
                                    {item.label}
                                </Typography>

                                <Typography variant="body2" fontWeight="bold">
                                    {item.value}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}

                </Grid>


            </Paper>
        </Box>
    )
}