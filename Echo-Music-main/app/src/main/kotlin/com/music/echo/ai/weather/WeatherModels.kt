package echo.music.iad1tya.ai.weather

import androidx.compose.runtime.Immutable

@Immutable
data class WeatherInfo(
  val temperature: Double,
  val feelsLike: Double,
  val condition: String,
  val conditionCode: Int,
  val humidity: Int,
  val windSpeed: Double,
  val isDay: Boolean,
  val weatherEmoji: String,
) {
  val summaryBadgeText: String
    get() = "$weatherEmoji ${temperature.toInt()}Â°C â€¢ $condition â€¢ $humidity% Humidity"
}

sealed interface WeatherUiState {
  data object Idle : WeatherUiState

  data object Loading : WeatherUiState

  data class Success(val data: WeatherInfo) : WeatherUiState

  data class Error(
    val message: String,
    val isPermissionDenied: Boolean = false,
    val isPermanentlyDenied: Boolean = false,
  ) : WeatherUiState
}

fun mapWmoCodeToCondition(code: Int, isDay: Boolean): Pair<String, String> {
  return when (code) {
    0 -> if (isDay) "Sunny" to "â˜€ï¸" else "Clear Sky" to "ðŸŒ™"
    1 -> if (isDay) "Mostly Sunny" to "ðŸŒ¤ï¸" else "Mostly Clear" to "ðŸŒ™"
    2 -> "Partly Cloudy" to "â›…"
    3 -> "Overcast" to "â˜ï¸"
    45,
    48 -> "Foggy & Mist" to "ðŸŒ«ï¸"
    51,
    53,
    55 -> "Drizzle" to "ðŸŒ¦ï¸"
    56,
    57 -> "Freezing Drizzle" to "ðŸŒ§ï¸"
    61 -> "Light Rain" to "ðŸŒ§ï¸"
    63 -> "Moderate Rain" to "ðŸŒ§ï¸"
    65 -> "Heavy Rain" to "ðŸŒ§ï¸"
    66,
    67 -> "Freezing Rain" to "ðŸŒ§ï¸"
    71 -> "Light Snow" to "ðŸŒ¨ï¸"
    73 -> "Moderate Snow" to "â„ï¸"
    75 -> "Heavy Snow" to "â„ï¸"
    77 -> "Snow Grains" to "â„ï¸"
    80,
    81,
    82 -> "Rain Showers" to "ðŸŒ¦ï¸"
    85,
    86 -> "Snow Showers" to "ðŸŒ¨ï¸"
    95 -> "Thunderstorm" to "â›ˆï¸"
    96,
    99 -> "Heavy Thunderstorm" to "â›ˆï¸"
    else -> "Clear" to if (isDay) "â˜€ï¸" else "ðŸŒ™"
  }
}

fun WeatherInfo.toSnapshotString(): String {
  return "WEATHER_VIBE:${temperature.toInt()}Â°C â€¢ $condition|$weatherEmoji|$condition|$humidity|${temperature.toInt()}"
}

fun parseWeatherSnapshot(params: String?): WeatherInfo? {
  if (params == null || !params.startsWith("WEATHER_VIBE:")) return null
  return try {
    val payload = params.removePrefix("WEATHER_VIBE:")
    val parts = payload.split("|")
    if (parts.size >= 4) {
      val emoji = parts[1]
      val condition = parts[2]
      val humidity = parts[3].toIntOrNull() ?: 50
      val temp =
        parts.getOrNull(4)?.toDoubleOrNull()
          ?: parts[0].substringBefore("Â°").toDoubleOrNull()
          ?: 20.0
      WeatherInfo(
        temperature = temp,
        feelsLike = temp,
        condition = condition,
        conditionCode = 0,
        humidity = humidity,
        windSpeed = 0.0,
        isDay = true,
        weatherEmoji = emoji,
      )
    } else null
  } catch (e: Exception) {
    null
  }
}
