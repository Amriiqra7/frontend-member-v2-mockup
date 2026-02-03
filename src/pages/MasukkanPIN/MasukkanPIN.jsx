import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
} from '@mui/material';
import { ArrowBack, Backspace } from '@mui/icons-material';
import './MasukkanPIN.css';

const MasukkanPIN = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pin, setPin] = useState(['', '', '', '', '', '']);

  const handleNumberClick = (number) => {
    const emptyIndex = pin.findIndex((digit) => digit === '');
    if (emptyIndex !== -1) {
      const newPin = [...pin];
      newPin[emptyIndex] = number;
      setPin(newPin);

      // Auto navigate to success if PIN is complete (6 digits)
      if (emptyIndex === 5) {
        setTimeout(() => {
          navigate('/berhasil', {
            state: location.state,
          });
        }, 300);
      }
    }
  };

  const handleBackspace = () => {
    for (let i = pin.length - 1; i >= 0; i--) {
      if (pin[i] !== '') {
        const newPin = [...pin];
        newPin[i] = '';
        setPin(newPin);
        break;
      }
    }
  };

  const keypadNumbers = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  return (
    <Box className="masukkan-pin-wrapper">
      <Box className="masukkan-pin-container">
        {/* Header */}
        <Box className="masukkan-pin-header-nav">
          <IconButton
            onClick={() => navigate('/ringkasan', { state: location.state })}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Masukkan PIN
          </Typography>
        </Box>

        {/* PIN Input Fields */}
        <Box sx={{ px: 2, pt: 4, display: 'flex', justifyContent: 'center', gap: 1 }}>
          {pin.map((digit, index) => (
            <Box
              key={index}
              sx={{
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '2px solid #e0e0e0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: digit ? '#4caf50' : '#ffffff',
                transition: 'all 0.2s',
              }}
            >
              {digit && (
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    bgcolor: '#ffffff',
                  }}
                />
              )}
            </Box>
          ))}
        </Box>

        {/* Forgot PIN Link */}
        <Box sx={{ textAlign: 'center', pt: 2 }}>
          <Button
            variant="text"
            sx={{
              color: '#4285f4',
              fontSize: '14px',
              fontWeight: 500,
              textTransform: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Lupa PIN?
          </Button>
        </Box>

        {/* Keypad */}
        <Box sx={{ px: 2, pt: 4, pb: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {keypadNumbers.map((row, rowIndex) => (
              <Box key={rowIndex} sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                {row.map((number) => (
                  <Button
                    key={number}
                    onClick={() => handleNumberClick(number.toString())}
                    sx={{
                      minWidth: 80,
                      height: 60,
                      fontSize: '24px',
                      fontWeight: 600,
                      color: '#1a1a1a',
                      bgcolor: '#f5f5f5',
                      borderRadius: '12px',
                      '&:hover': {
                        bgcolor: '#e0e0e0',
                      },
                    }}
                  >
                    {number}
                  </Button>
                ))}
              </Box>
            ))}
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
              <Button
                sx={{
                  minWidth: 80,
                  height: 60,
                  fontSize: '16px',
                  color: '#1a1a1a',
                  bgcolor: '#f5f5f5',
                  borderRadius: '12px',
                  '&:hover': {
                    bgcolor: '#e0e0e0',
                  },
                }}
              >
                +*#
              </Button>
              <Button
                onClick={() => handleNumberClick('0')}
                sx={{
                  minWidth: 80,
                  height: 60,
                  fontSize: '24px',
                  fontWeight: 600,
                  color: '#1a1a1a',
                  bgcolor: '#f5f5f5',
                  borderRadius: '12px',
                  '&:hover': {
                    bgcolor: '#e0e0e0',
                  },
                }}
              >
                0
              </Button>
              <Button
                onClick={handleBackspace}
                sx={{
                  minWidth: 80,
                  height: 60,
                  color: '#1a1a1a',
                  bgcolor: '#f5f5f5',
                  borderRadius: '12px',
                  '&:hover': {
                    bgcolor: '#e0e0e0',
                  },
                }}
              >
                <Backspace />
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default MasukkanPIN;
