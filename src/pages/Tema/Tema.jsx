import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  ToggleButton,
  ToggleButtonGroup,
  Skeleton,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import './Tema.css';

const Tema = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('Sistem');
  const [darkMode, setDarkMode] = useState(false);

  // Check system theme preference
  useEffect(() => {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (theme === 'Sistem') {
      setDarkMode(systemPrefersDark);
    } else if (theme === 'Cahaya') {
      setDarkMode(false);
    } else if (theme === 'Gelap') {
      setDarkMode(true);
    }

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (theme === 'Sistem') {
        setDarkMode(e.matches);
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const handleThemeChange = (event, newTheme) => {
    if (newTheme !== null) {
      setTheme(newTheme);
    }
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Theme:', theme);
    console.log('Dark mode:', darkMode);
    navigate('/profile');
  };

  return (
    <Box className={`tema-wrapper ${darkMode ? 'dark' : ''}`}>
      <Box className={`tema-container ${darkMode ? 'dark' : ''}`}>
        {/* Header */}
        <Box className="tema-header-nav">
          <IconButton
            onClick={() => navigate('/profile')}
            sx={{ color: darkMode ? '#ffffff' : '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              flex: 1,
              textAlign: 'center',
              mr: 5,
              color: darkMode ? '#ffffff' : '#1a1a1a',
            }}
          >
            Tema
          </Typography>
        </Box>

        {/* Main Content Card */}
        <Card
          sx={{
            mx: 2,
            mt: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            bgcolor: darkMode ? '#2a2a2a' : '#f5f5f5',
            border: darkMode ? '1px solid #444' : '1px solid #e0e0e0',
          }}
        >
          <CardContent sx={{ p: 2 }}>
            {/* Skeleton Toggle Switch */}
            <Box sx={{ mb: 2 }}>
              <Skeleton
                variant="rectangular"
                width="100%"
                height={40}
                sx={{
                  borderRadius: '20px',
                  bgcolor: darkMode ? '#1a1a1a' : '#e0e0e0',
                }}
              />
            </Box>

            {/* Skeleton Input Fields */}
            <Skeleton
              variant="rectangular"
              width="100%"
              height={56}
              sx={{
                borderRadius: '8px',
                mb: 2,
                bgcolor: darkMode ? '#1a1a1a' : '#e0e0e0',
              }}
            />
            <Skeleton
              variant="rectangular"
              width="100%"
              height={56}
              sx={{
                borderRadius: '8px',
                mb: 2,
                bgcolor: darkMode ? '#1a1a1a' : '#e0e0e0',
              }}
            />

            {/* Theme Selection Buttons */}
            <ToggleButtonGroup
              value={theme}
              exclusive
              onChange={handleThemeChange}
              fullWidth
              sx={{
                '& .MuiToggleButton-root': {
                  borderColor: darkMode ? '#444' : '#e0e0e0',
                  color: darkMode ? '#ffffff' : '#1a1a1a',
                  '&.Mui-selected': {
                    backgroundColor: '#4285f4',
                    color: '#ffffff',
                    '&:hover': {
                      backgroundColor: '#357ae8',
                    },
                  },
                },
              }}
            >
              <ToggleButton value="Sistem">Sistem</ToggleButton>
              <ToggleButton value="Cahaya">Cahaya</ToggleButton>
              <ToggleButton value="Gelap">Gelap</ToggleButton>
            </ToggleButtonGroup>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Box sx={{ px: 2, pb: 4, pt: 2 }}>
          <Button
            fullWidth
            variant="contained"
            onClick={handleSave}
            sx={{
              backgroundColor: '#4285f4',
              color: '#ffffff',
              py: 1.5,
              fontSize: '16px',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '12px',
              '&:hover': {
                backgroundColor: '#357ae8',
              },
            }}
          >
            Simpan
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Tema;
