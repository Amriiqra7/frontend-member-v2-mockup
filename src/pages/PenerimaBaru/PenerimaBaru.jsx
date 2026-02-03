import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import { ArrowBack, ArrowDropDown } from '@mui/icons-material';
import './PenerimaBaru.css';

const PenerimaBaru = () => {
  const navigate = useNavigate();
  const [selectedBank, setSelectedBank] = useState('bca');
  const [accountNumber, setAccountNumber] = useState('123456789');

  const banks = [
    { id: 'bca', name: 'Bank Central Asia' },
    { id: 'mandiri', name: 'Bank Mandiri' },
    { id: 'bni', name: 'Bank BNI' },
  ];

  const handleCreate = () => {
    // Handle create logic here
    console.log('Create recipient:', { bank: selectedBank, account: accountNumber });
    navigate('/transfer-bank');
  };

  return (
    <Box className="penerima-baru-wrapper">
      <Box className="penerima-baru-container">
        {/* Header */}
        <Box className="penerima-baru-header-nav">
          <IconButton
            onClick={() => navigate('/transfer-bank')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Penerima Baru
          </Typography>
        </Box>

        {/* Form */}
        <Box sx={{ px: 2, pt: 3 }}>
          {/* Bank Selection */}
          <FormControl fullWidth sx={{ mb: 3 }}>
            <InputLabel id="bank-label">Pilih Bank</InputLabel>
            <Select
              labelId="bank-label"
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
              label="Pilih Bank"
              IconComponent={ArrowDropDown}
              sx={{
                borderRadius: '12px',
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#e0e0e0',
                },
              }}
            >
              {banks.map((bank) => (
                <MenuItem key={bank.id} value={bank.id}>
                  {bank.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Account Number Input */}
          <TextField
            fullWidth
            label="Nomor Rekening"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="Masukkan nomor rekening"
            variant="outlined"
            sx={{
              mb: 3,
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
            onClick={handleCreate}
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
            Buat Penerima Baru
          </Button>
        </Box>

        {/* Spacer for fixed footer */}
        <Box sx={{ height: '100px' }} />
      </Box>
    </Box>
  );
};

export default PenerimaBaru;
