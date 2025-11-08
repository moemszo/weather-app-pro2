'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Navigation from '@/components/Navigation';
import SearchForm from '@/components/SearchForm';
import WeatherCard from '@/components/WeatherCard';
import { WeatherData } from '@/lib/types';
import { Loader2, CloudOff } from 'lucide-react';

export default function WeatherPageContent() {
  const searchParams = useSearchParams();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 検索処理関数
  const handleSearch = useCallback(async (city: string) => {
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const response = await fetch(
        `/api/weather?city=${encodeURIComponent(city)}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || '天気情報の取得に失敗しました');
      }

      const data: WeatherData = await response.json();
      setWeather(data);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // URLパラメータから検索実行（お気に入りページから遷移した場合）
  useEffect(() => {
    const searchCity = searchParams.get('search');
    if (searchCity) {
      handleSearch(searchCity);
    }
  }, [searchParams, handleSearch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        
        {/* 検索フォーム */}
        <div className="mb-8">
          <SearchForm onSearch={handleSearch} loading={loading} />
        </div>

        {/* ローディング表示 */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 
              className="animate-spin mx-auto text-blue-600 mb-4" 
              size={48} 
            />
            <p className="text-gray-600 text-lg">
              天気情報を取得中...
            </p>
          </div>
        )}

        {/* エラー表示 */}
        {error && !loading && (
          <div className="max-w-2xl mx-auto bg-red-50 border-2 border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <CloudOff className="text-red-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-bold text-red-900 mb-1">
                  エラーが発生しました
                </h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* 天気カード表示 */}
        {weather && !loading && (
          <WeatherCard data={weather} />
        )}

        {/* 初期メッセージ */}
        {!weather && !loading && !error && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌍</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              世界中の天気を検索
            </h2>
            <p className="text-gray-600 mb-6">
              上の検索ボックスに都市名を入力してください
            </p>
            
            {/* サンプル都市 */}
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {['Tokyo', 'Osaka', 'New York', 'London', 'Paris', 'Sydney'].map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearch(city)}
                  className="
                    px-4 py-2 bg-white rounded-full shadow hover:shadow-md 
                    transition text-sm font-semibold
                    hover:bg-blue-50 active:scale-95
                  "
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

