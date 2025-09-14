import React, { useEffect } from 'react';
import HomePage from './pages/HomePage/HomePage';
import { useTheme } from './hooks/useTheme';
import './App.css';

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;
