import { Box, TextField } from "@mui/material";

interface SearchBarProps {
    searchCity: string;
    setSearchCity: (city: string) => void;
    fetchWeather: (city: string) => void;
}

export function SearchBar({ searchCity, setSearchCity, fetchWeather }: SearchBarProps) {
    return (
        <Box sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }}>
            <TextField
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        fetchWeather(searchCity);
                    }
                }}
                placeholder="Şehir ara..."
                variant="outlined"
                sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    borderRadius: '25px',
                    width: '100%',
                    maxWidth: '500px',
                    mb: 4,
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' }
                }}
            />
        </Box>
    )
}