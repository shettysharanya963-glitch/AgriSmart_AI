import requests


def get_weather(location):

    if not location or not location.strip():
        raise ValueError("Please enter a location.")

    # Find the location's latitude and longitude
    geo_url = "https://geocoding-api.open-meteo.com/v1/search"

    geo_params = {
        "name": location.strip(),
        "count": 1,
        "language": "en",
        "format": "json"
    }

    geo_response = requests.get(
        geo_url,
        params=geo_params,
        timeout=15
    )

    geo_response.raise_for_status()

    geo_data = geo_response.json()

    if not geo_data.get("results"):
        raise ValueError("Location not found.")

    place = geo_data["results"][0]

    latitude = place["latitude"]
    longitude = place["longitude"]

    # Get current weather and 7-day forecast
    weather_url = "https://api.open-meteo.com/v1/forecast"

    weather_params = {
        "latitude": latitude,
        "longitude": longitude,
        "current": (
            "temperature_2m,"
            "relative_humidity_2m,"
            "apparent_temperature,"
            "precipitation,"
            "weather_code,"
            "wind_speed_10m"
        ),
        "daily": (
            "temperature_2m_max,"
            "temperature_2m_min,"
            "precipitation_sum,"
            "precipitation_probability_max"
        ),
        "forecast_days": 7,
        "timezone": "auto"
    }

    response = requests.get(
        weather_url,
        params=weather_params,
        timeout=15
    )

    response.raise_for_status()

    data = response.json()

    return {
        "location": place["name"],
        "country": place.get("country", ""),
        "current": data.get("current", {}),
        "daily": data.get("daily", {}),
        "status": "success"
    }