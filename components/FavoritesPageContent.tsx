'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navigation from '@/components/Navigation';
import { FavoriteCity } from '@/lib/types';
import { Heart, Trash2, Search } from 'lucide-react';

export default function FavoritesPageContent() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [loading, setLoading] = useState(true);

  // ページ読み込み時にlocalStorageから取得
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        // localStorageの読み込みを非同期で処理
        await new Promise(resolve => setTimeout(resolve, 0)); // 次のティックで実行
        
        const stored = localStorage.getItem('favorites');
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  // お気に入りから削除
  const handleRemove = async (cityName: string) => {
    try {
      const updated = favorites.filter(f => f.name !== cityName);
      setFavorites(updated);
      
      // localStorageへの保存を非同期で処理
      await new Promise(resolve => setTimeout(resolve, 0));
      localStorage.setItem('favorites', JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  // 都市をクリックしてホームで検索
  const handleCityClick = (cityName: string) => {
    router.push(`/?search=${encodeURIComponent(cityName)}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
        <Navigation />
        <main className="container mx-auto px-4 py-8">
          <div className="text-center py-12">
            <div className="text-4xl mb-4">⏳</div>
            <p className="text-gray-600">読み込み中...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          
          {/* ヘッダー */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <Heart className="text-red-500" size={32} />
              お気に入りの都市
            </h1>
            <p className="text-gray-600 mt-2">
              {favorites.length}件の都市が登録されています
            </p>
          </div>

          {/* お気に入りリスト */}
          {favorites.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {favorites.map((city) => (
                <div
                  key={city.name}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
                >
                  {/* カード本体（クリック可能） */}
                  <button
                    onClick={() => handleCityClick(city.name)}
                    className="w-full p-6 text-left hover:bg-blue-50 transition"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition">
                          {city.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {city.country}
                        </p>
                      </div>
                      <Search className="text-blue-600 opacity-0 group-hover:opacity-100 transition" size={20} />
                    </div>
                    
                    <p className="text-xs text-gray-400 mt-3">
                      追加日: {new Date(city.addedAt).toLocaleDateString('ja-JP')}
                    </p>
                  </button>

                  {/* 削除ボタン */}
                  <div className="px-6 pb-4">
                    <button
                      onClick={() => handleRemove(city.name)}
                      className="
                        w-full flex items-center justify-center gap-2
                        px-4 py-2 bg-red-50 text-red-600 rounded-lg
                        hover:bg-red-100 transition text-sm font-medium
                      "
                    >
                      <Trash2 size={16} />
                      削除
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // 空の状態
            <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
              <Heart className="mx-auto text-gray-300 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                お気に入りがありません
              </h2>
              <p className="text-gray-600 mb-6">
                天気を検索して、お気に入りに追加してみましょう
              </p>
              <button
                onClick={() => router.push('/')}
                className="
                  px-6 py-3 bg-blue-600 text-white rounded-lg
                  font-semibold hover:bg-blue-700 transition
                "
              >
                検索ページへ
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

