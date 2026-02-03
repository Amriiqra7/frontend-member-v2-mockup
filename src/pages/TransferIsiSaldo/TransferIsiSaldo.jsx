import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Avatar,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
} from '@mui/icons-material';
import './TransferIsiSaldo.css';

const TransferIsiSaldo = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const member = location.state?.member;
  const [nominal, setNominal] = useState('200.000');
  const [keterangan, setKeterangan] = useState('');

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
    navigate('/ringkasan', {
      state: {
        member: member,
        nominal: nominal,
        keterangan: keterangan,
        type: 'Top Up',
      },
    });
  };

  if (!member) {
    navigate('/transfer-bank');
    return null;
  }

  return (
    <Box className="transfer-isi-saldo-wrapper">
      <Box className="transfer-isi-saldo-container">
        {/* Header */}
        <Box className="transfer-isi-saldo-header-nav">
          <IconButton
            onClick={() => navigate('/transfer-bank')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Isi Saldo
          </Typography>
        </Box>

        {/* Member Details */}
        <Box sx={{ px: 2, pt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: '#4caf50',
              color: '#ffffff',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            {member.initials}
          </Avatar>
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
              {member.name}
            </Typography>
            <Typography variant="body2" sx={{ color: '#666666' }}>
              {member.bank} - {member.account}
            </Typography>
          </Box>
        </Box>

        {/* Nominal Input */}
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

        {/* Keterangan Input */}
        <Box sx={{ px: 2, pt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1, color: '#666666', fontWeight: 500 }}>
            Masukkan Keterangan
          </Typography>
          <TextField
            fullWidth
            value={keterangan}
            onChange={(e) => setKeterangan(e.target.value)}
            placeholder="Masukkan keterangan"
            variant="outlined"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Edit sx={{ color: '#999999', fontSize: '18px' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
              },
            }}
          />
        </Box>

        {/* Footer Button */}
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
            zIndex: 100,
          }}
        >
          <Button
            fullWidth
            variant="contained"
            onClick={handleNext}
            sx={{
              backgroundColor: '#4caf50',
              color: '#ffffff',
              py: 1.5,
              fontSize: '16px',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '12px',
              '&:hover': {
                backgroundColor: '#45a049',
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

export default TransferIsiSaldo;
