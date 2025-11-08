import { NextRequest, NextResponse } from 'next/server';
import { WeatherData } from '@/lib/types';

/**
 * OpenWeatherMap APIから天気データを取得するAPIルート
 * GET /api/weather?city={city}
 */
export async function GET(request: NextRequest) {
  try {
    // クエリパラメータからcityを取得
    const searchParams = request.nextUrl.searchParams;
    const cityParam = searchParams.get('city');

    // 1. city入力の検証
    if (!cityParam) {
      console.error('[Weather API] Error: City parameter is missing');
      return NextResponse.json(
        { error: 'City parameter is required' },
        { status: 400 }
      );
    }

    // 空白をトリム
    const city = cityParam.trim();

    // トリム後の検証
    if (city.length === 0) {
      console.error('[Weather API] Error: City parameter is empty after trimming');
      return NextResponse.json(
        { error: 'City parameter cannot be empty' },
        { status: 400 }
      );
    }

    // APIキーの検証
    const apiKey = process.env.OPENWEATHERMAP_API_KEY;
    if (!apiKey) {
      console.error('[Weather API] Error: OPENWEATHERMAP_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // 2. OpenWeatherMap APIから天気データを取得
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&lang=ja&appid=${apiKey}`;
    
    console.log(`[Weather API] Fetching weather data for city: ${city}`);
    
    const weatherResponse = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    // 3. APIレスポンスの検証
    if (!weatherResponse.ok) {
      const errorData = await weatherResponse.json().catch(() => ({}));
      
      if (weatherResponse.status === 404) {
        console.error(`[Weather API] Error: City not found - ${city}`, errorData);
        return NextResponse.json(
          { error: `City "${city}" not found` },
          { status: 404 }
        );
      }

      console.error(`[Weather API] Error: OpenWeatherMap API returned ${weatherResponse.status}`, {
        city,
        status: weatherResponse.status,
        errorData,
      });
      
      return NextResponse.json(
        { error: 'Failed to fetch weather data from external API' },
        { status: 500 }
      );
    }

    const weatherData = await weatherResponse.json();

    // 4. レスポンスデータの変換
    const formattedData: WeatherData = {
      city: weatherData.name,
      country: weatherData.sys.country,
      temp: Math.round(weatherData.main.temp),
      feelsLike: Math.round(weatherData.main.feels_like),
      description: weatherData.weather[0].description,
      humidity: weatherData.main.humidity,
      windSpeed: Math.round(weatherData.wind.speed * 3.6), // m/s to km/h
      pressure: weatherData.main.pressure,
      icon: weatherData.weather[0].icon,
      timestamp: Date.now(),
    };

    console.log(`[Weather API] Successfully fetched weather data for ${city}, ${formattedData.country}`);
    
    return NextResponse.json(formattedData, { status: 200 });

  } catch (error) {
    // 5. 予期しないエラーのハンドリング
    console.error('[Weather API] Unexpected error:', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

