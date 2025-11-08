'use client';

import { WeatherData } from '@/lib/types';
import { Droplets, Wind, Gauge, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

interface WeatherCardProps {
  data: WeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // ページ読み込み時にlocalStorageから確認
  useEffect(() => {
    try {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      const exists = favorites.some((f: any) => f.name === data.city);
      setIsFavorite(exists);
    } catch (error) {
      console.error('Failed to load favorites:', error);
    }
  }, [data.city]);

  // 気温に応じた背景色
  const getTempGradient = (temp: number) => {
    if (temp >= 30) return 'from-red-400 to-orange-400';
    if (temp >= 20) return 'from-yellow-400 to-orange-400';
    if (temp >= 10) return 'from-green-400 to-blue-400';
    return 'from-blue-400 to-purple-400';
  };

  const handleFavorite = () => {
    try {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      
      if (!isFavorite) {
        favorites.push({
          name: data.city,
          country: data.country,
          addedAt: Date.now()
        });
        setIsFavorite(true);
        setIsAnimating(true);
        setTimeout(() => setIsAnimating(false), 300);
      } else {
        const index = favorites.findIndex((f: any) => f.name === data.city);
        if (index > -1) {
          favorites.splice(index, 1);
          setIsFavorite(false);
        }
      }
      
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to save favorite:', error);
    }
  };

  return (
    <div 
      className="
        animate-fade-in max-w-2xl mx-auto
        bg-white rounded-2xl shadow-2xl overflow-hidden
        transition-all duration-300
      "
    >
      {/* ヘッダー部分（グラデーション背景） */}
      <div className={`
        bg-gradient-to-br ${getTempGradient(data.temp)}
        p-8 text-white relative
      `}>
        
        {/* お気に入りボタン */}
        <button
          onClick={handleFavorite}
          className={`
            absolute top-4 right-4 p-2 rounded-full 
            bg-white/20 hover:bg-white/30 
            transition-all duration-200
            ${isAnimating ? 'scale-125' : 'scale-100'}
          `}
          aria-label={isFavorite ? 'お気に入りから削除' : 'お気に入りに追加'}
        >
          <Heart 
            size={24} 
            fill={isFavorite ? 'white' : 'none'}
            className={`
              transition-all duration-200
              ${isFavorite ? 'text-white' : 'text-white/80'}
            `}
          />
        </button>

        {/* 都市名と国 */}
        <h2 className="text-3xl font-bold mb-2">
          {data.city}, {data.country}
        </h2>

        {/* メイン天気情報 */}
        <div className="flex items-center justify-between mt-4">
          <div>
            {/* 気温 */}
            <div className="text-6xl font-bold mb-2">
              {data.temp}°C
            </div>
            {/* 天気の説明 */}
            <div className="text-xl mt-2 capitalize">
              {data.description}
            </div>
            {/* 体感温度 */}
            <div className="text-sm opacity-90 mt-1">
              体感温度: {data.feelsLike}°C
            </div>
          </div>

          {/* 天気アイコン */}
          <img
            src={`https://openweathermap.org/img/wn/${data.icon}@4x.png`}
            alt={data.description}
            className="w-32 h-32 flex-shrink-0"
            loading="lazy"
          />
        </div>
      </div>

      {/* 詳細情報 */}
      <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50">
        
        {/* 湿度 */}
        <div className="text-center">
          <Droplets 
            className="mx-auto mb-2 text-blue-600" 
            size={24} 
          />
          <div className="text-sm text-gray-600 mb-1">湿度</div>
          <div className="text-xl font-bold text-gray-800">
            {data.humidity}%
          </div>
        </div>

        {/* 風速 */}
        <div className="text-center">
          <Wind 
            className="mx-auto mb-2 text-green-600" 
            size={24} 
          />
          <div className="text-sm text-gray-600 mb-1">風速</div>
          <div className="text-xl font-bold text-gray-800">
            {data.windSpeed} km/h
          </div>
        </div>

        {/* 気圧 */}
        <div className="text-center">
          <Gauge 
            className="mx-auto mb-2 text-purple-600" 
            size={24} 
          />
          <div className="text-sm text-gray-600 mb-1">気圧</div>
          <div className="text-xl font-bold text-gray-800">
            {data.pressure} hPa
          </div>
        </div>
      </div>
    </div>
  );
}
