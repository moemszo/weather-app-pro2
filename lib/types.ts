export interface WeatherData {
    city: string;           // 都市名
    country: string;        // 国コード
    temp: number;           // 気温
    feelsLike: number;      // 体感温度
    description: string;    // 天気の説明
    humidity: number;       // 湿度
    windSpeed: number;      // 風速
    pressure: number;       // 気圧
    icon: string;           // 天気アイコンコード
    timestamp: number;      // タイムスタンプ
  }
  
  // APIエラーレスポンスの型
  export interface ApiError {
    error: string;
    status?: number;
  }
  
  // お気に入り都市の型
  export interface FavoriteCity {
    name: string;
    country: string;
    addedAt: number;
  }