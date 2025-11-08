'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchFormProps {
  onSearch: (city: string) => void;
  loading: boolean;
}

export default function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // バリデーション
    if (city.trim() === '') {
      setError('都市名を入力してください');
      return;
    }

    setError('');
    onSearch(city.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col gap-2">
        
        {/* 検索ボックス */}
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setError('');
              }}
              placeholder="都市名を入力 (例: Tokyo, Osaka, New York)"
              disabled={loading}
              className={`
                w-full px-4 py-3 pr-10 border-2 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500
                disabled:bg-gray-100 disabled:cursor-not-allowed
                ${error ? 'border-red-500' : 'border-gray-300'}
              `}
            />
            <Search 
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" 
              size={20} 
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="
              px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold
              hover:bg-blue-700 active:scale-95
              disabled:bg-gray-400 disabled:cursor-not-allowed
              transition-all flex items-center gap-2
            "
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                検索中...
              </>
            ) : (
              '検索'
            )}
          </button>
        </div>

        {/* エラーメッセージ */}
        {error && (
          <p className="text-red-600 text-sm pl-2">
            ⚠️ {error}
          </p>
        )}
      </div>
    </form>
  );
}

