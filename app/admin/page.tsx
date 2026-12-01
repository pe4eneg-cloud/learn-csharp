'use client';

import { useState } from 'react';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);

  const handleLogin = () => {
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    } else {
      alert('Неверный пароль');
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center">
        <div className="max-w-md w-full p-8">
          <h1 className="text-2xl font-bold mb-6">Админка</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
            className="w-full px-4 py-2 border border-slate-300 rounded-md mb-4"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-slate-900 text-white px-6 py-3 rounded-md font-medium"
          >
            Войти
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold mb-8">Админка CSharp.Learn</h1>
      <p className="text-slate-600">Здесь будут отображаться сообщения из формы.</p>
      {/* Здесь можно добавить список сообщений из базы данных */}
    </main>
  );
}