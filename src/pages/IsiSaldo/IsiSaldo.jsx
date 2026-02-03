import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Divider,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import './IsiSaldo.css';

const IsiSaldo = () => {
  const navigate = useNavigate();
  const [nominal, setNominal] = useState('200.000');
  const [selectedBank, setSelectedBank] = useState('bsi1');

  const banks = [
    { id: 'bsi1', name: 'Bank Syariah Indonesia', logo: 'BSI' },
    { id: 'bsi2', name: 'Bank Syariah Indonesia', logo: 'BSI' },
    { id: 'bsi3', name: 'Bank Syariah Indonesia', logo: 'BSI' },
  ];

  const handleNominalChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value) {
      const formatted = parseInt(value).toLocaleString('id-ID');
      setNominal(formatted);
    } else {
      setNominal('');
    }
  };

  const handleNext = () => {
    navigate('/virtual-account', {
      state: {
        nominal: nominal,
        bank: selectedBank,
      },
    });
  };

  const getTotal = () => {
    const numericValue = nominal.replace(/\./g, '');
    return numericValue || '0';
  };

  return (
    <Box className="isi-saldo-wrapper">
      <Box className="isi-saldo-container">
        {/* Header */}
        <Box className="isi-saldo-header-nav">
          <IconButton
            onClick={() => navigate('/balance')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Isi Saldo
          </Typography>
        </Box>

        {/* Nominal Section */}
        <Box sx={{ px: 2, pt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1, color: '#666666', fontWeight: 500 }}>
            Nominal
          </Typography>
          <TextField
            fullWidth
            value={nominal ? `Rp ${nominal}` : 'Rp '}
            onChange={handleNominalChange}
            placeholder="Rp 0"
            variant="standard"
            InputProps={{
              disableUnderline: false,
              sx: {
                fontSize: '18px',
                fontWeight: 500,
                '&::before': {
                  borderBottom: '2px solid #4285f4',
                },
                '&::after': {
                  borderBottom: '2px solid #4285f4',
                },
              },
            }}
            sx={{
              '& .MuiInput-underline:before': {
                borderBottomColor: '#4285f4',
              },
              '& .MuiInput-underline:after': {
                borderBottomColor: '#4285f4',
              },
            }}
          />
        </Box>

        {/* Pilih Pembayaran Section */}
        <Box sx={{ px: 2, pt: 4 }}>
          <Typography variant="body2" sx={{ mb: 2, color: '#666666', fontWeight: 500 }}>
            Pilih Pembayaran
          </Typography>
          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
            >
              {banks.map((bank) => (
                <FormControlLabel
                  key={bank.id}
                  value={bank.id}
                  control={
                    <Radio
                      sx={{
                        color: '#4285f4',
                        '&.Mui-checked': {
                          color: '#4285f4',
                        },
                      }}
                    />
                  }
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '8px',
                          bgcolor: '#e0e0e0',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#666666',
                        }}
                      >
                        {bank.logo}
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {bank.name}
                      </Typography>
                    </Box>
                  }
                  sx={{
                    mb: 1,
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                      borderRadius: '8px',
                    },
                  }}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: '#ffffff',
            borderTop: '1px solid #e0e0e0',
            px: 2,
            py: 2,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 100,
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ color: '#666666', mb: 0.5 }}>
              Total
            </Typography>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {getTotal()}
            </Typography>
          </Box>
          <Button
            variant="contained"
            onClick={handleNext}
            sx={{
              backgroundColor: '#4285f4',
              color: '#ffffff',
              px: 4,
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
            Selanjutnya
          </Button>
        </Box>

        {/* Spacer for fixed footer */}
        <Box sx={{ height: '100px' }} />
      </Box>
    </Box>
  );
};

export default IsiSaldo;
