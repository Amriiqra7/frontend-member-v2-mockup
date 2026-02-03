import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Check,
} from '@mui/icons-material';
import './TransferMember.css';

const TransferMember = () => {
  const navigate = useNavigate();
  const [memberId, setMemberId] = useState('123456789');
  const [nominal, setNominal] = useState('200.000');
  const [keterangan, setKeterangan] = useState('');
  const [memberData, setMemberData] = useState(null);

  const handleCheck = () => {
    // Simulate checking member ID
    setMemberData({
      name: 'Riko Siahaan',
      id: '1234213124',
    });
  };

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
    if (!memberData) {
      alert('Silakan check ID Member terlebih dahulu');
      return;
    }
    navigate('/ringkasan', {
      state: {
        member: memberData,
        nominal: nominal,
        keterangan: keterangan,
        type: 'Top Up',
      },
    });
  };

  return (
    <Box className="transfer-member-wrapper">
      <Box className="transfer-member-container">
        {/* Header */}
        <Box className="transfer-member-header-nav">
          <IconButton
            onClick={() => navigate('/balance')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Transfer Member
          </Typography>
        </Box>

        {/* Member ID Input */}
        <Box sx={{ px: 2, pt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1, color: '#666666', fontWeight: 500 }}>
            Nomer ID Member
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              placeholder="Masukkan ID Member"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleCheck}
              sx={{
                backgroundColor: '#4caf50',
                color: '#ffffff',
                px: 3,
                borderRadius: '12px',
                textTransform: 'none',
                fontWeight: 600,
                minWidth: '100px',
                '&:hover': {
                  backgroundColor: '#45a049',
                },
              }}
            >
              Check
            </Button>
          </Box>
        </Box>

        {/* Member Data Display */}
        {memberData && (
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
              {memberData.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                {memberData.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666666' }}>
                {memberData.id}
              </Typography>
            </Box>
          </Box>
        )}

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
                color: '#4caf50',
                '&::before': {
                  borderBottom: '2px solid #4caf50',
                },
                '&::after': {
                  borderBottom: '2px solid #4caf50',
                },
              },
            }}
            sx={{
              '& .MuiInput-underline:before': {
                borderBottomColor: '#4caf50',
              },
              '& .MuiInput-underline:after': {
                borderBottomColor: '#4caf50',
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

export default TransferMember;
