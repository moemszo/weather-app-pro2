'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Heart } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'ホーム', icon: Home },
    { href: '/favorites', label: 'お気に入り', icon: Heart }
  ];

  return (
    <nav className="bg-white shadow-md mb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* ロゴ */}
          <Link href="/" className="text-2xl font-bold text-blue-600">
            🌤️ 天気予報アプリ
          </Link>

          {/* ナビゲーションリンク */}
          <div className="flex space-x-4">
            {links.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              
              return (
                <Link
                  key={href}
                  href={href}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition
                    ${isActive 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon size={20} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

