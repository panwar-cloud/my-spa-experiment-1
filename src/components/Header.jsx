import { useState } from 'react';

export default function Header() {
  const [theme, setTheme] = useState('light');

  return (
    <header className="header">
      <div className="container">
        <h1>My First SPA</h1>
        <p>Created with React & Vite</p>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Toggle Theme
        </button>
      </div>
    </header>
  );
}
