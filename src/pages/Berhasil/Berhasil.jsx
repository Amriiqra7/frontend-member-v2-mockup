import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import { ArrowBack, CheckCircle } from '@mui/icons-material';
import './Berhasil.css';

const Berhasil = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { member, nominal, type, total, adminFee } = location.state || {};

  const transactionDetails = [
    { label: 'Tanggal', value: '16/11/2022 18:17:45' },
    { label: 'Tipe Transaksi', value: type || 'Top Up' },
    { label: 'Nama', value: member?.name || 'Riko S' },
    { label: 'ID Member', value: member?.account || '1123123' },
    { label: 'Tujuan Saldo', value: 'Saldo Utama' },
    { label: 'Subtotal', value: `Rp ${nominal || '10.000'}` },
    { label: 'Biaya Admin', value: `Rp ${(adminFee || 1000).toLocaleString('id-ID')}` },
    { label: 'Total Nominal', value: `Rp ${(total || 9000).toLocaleString('id-ID')}` },
  ];

  const handleDone = () => {
    navigate('/balance');
  };

  return (
    <Box className="berhasil-wrapper">
      <Box className="berhasil-container">
        {/* Header */}
        <Box className="berhasil-header-nav">
          <IconButton
            onClick={handleDone}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Berhasil
          </Typography>
        </Box>

        {/* Success Icon */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', pt: 4, pb: 2 }}>
          <Box
            sx={{
              width: 120,
              height: 120,
              borderRadius: '50%',
              bgcolor: '#4caf50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <CheckCircle sx={{ fontSize: '60px', color: '#ffffff' }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#4caf50' }}>
            Transaksi Berhasil
          </Typography>
        </Box>

        {/* Transaction Details */}
        <Card
          sx={{
            mx: 2,
            mt: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CardContent sx={{ p: 0 }}>
            <List sx={{ py: 0 }}>
              {transactionDetails.map((detail, index) => (
                <Box key={index}>
                  <ListItem sx={{ py: 1.5, px: 2 }}>
                    <ListItemText
                      primary={detail.label}
                      secondary={detail.value}
                      primaryTypographyProps={{
                        fontSize: '13px',
                        color: '#666666',
                      }}
                      secondaryTypographyProps={{
                        fontSize: '14px',
                        fontWeight: 500,
                        color: '#1a1a1a',
                      }}
                    />
                  </ListItem>
                  {index < transactionDetails.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          </CardContent>
        </Card>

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
            onClick={handleDone}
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
            Selesai
          </Button>
        </Box>

        {/* Spacer for fixed footer */}
        <Box sx={{ height: '100px' }} />
      </Box>
    </Box>
  );
};

export default Berhasil;
