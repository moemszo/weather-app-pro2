import { Suspense } from 'react';
import FavoritesPageContent from '@/components/FavoritesPageContent';
import { Heart } from 'lucide-react';

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
      <div className="text-center">
        <Heart className="mx-auto text-gray-300 mb-4 animate-pulse" size={64} />
        <p className="text-gray-600">お気に入りを読み込み中...</p>
      </div>
    </div>
  );
}

export default async function FavoritesPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <FavoritesPageContent />
    </Suspense>
  );
}
