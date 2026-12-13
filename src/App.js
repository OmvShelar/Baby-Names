import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box, CircularProgress } from '@mui/material';
import AppLayout from './AppLayout';
import { useTheme } from './contexts/ThemeContext';
import { lightTheme, darkTheme } from './themes/theme';

const AdminPanel = lazy(() => import('./components/AdminPanel'));

function App() {
  const { isDarkMode } = useTheme();
  const muiTheme = isDarkMode ? darkTheme : lightTheme;

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Suspense
        fallback={
          <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
            <CircularProgress size={32} />
          </Box>
        }
      >
        <Routes>
          <Route path="/admin/*" element={<AdminPanel />} />
          <Route path="/*" element={<AppLayout />} />
        </Routes>
      </Suspense>
    </MuiThemeProvider>
  );
}

export default App;
