import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider } from './contexts/ThemeContext';
import { SiteDataProvider } from './contexts/SiteDataContext';
import FavoritesProvider from './components/ui/FavoritesProvider';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <SiteDataProvider>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </SiteDataProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
