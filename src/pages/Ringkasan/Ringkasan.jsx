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
import { ArrowBack } from '@mui/icons-material';
import './Ringkasan.css';

const Ringkasan = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { member, nominal, keterangan, type } = location.state || {};

  if (!member || !nominal) {
    navigate('/transfer-bank');
    return null;
  }

  const numericNominal = parseInt(nominal.replace(/\./g, '')) || 0;
  const adminFee = 1000;
  const total = numericNominal - adminFee;

  const transactionDetails = [
    { label: 'Tanggal', value: '16/11/2022 18:17:45' },
    { label: 'Tipe Transaksi', value: type || 'Top Up' },
    { label: 'Nama', value: member.name || 'Riko S' },
    { label: 'ID Member', value: member.account || '1123123' },
    { label: 'Tujuan Saldo', value: 'Saldo Utama' },
    { label: 'Total Nominal', value: `Rp ${nominal}` },
    { label: 'Biaya Admin', value: `Rp ${adminFee.toLocaleString('id-ID')}` },
  ];

  const handleNext = () => {
    navigate('/masukkan-pin', {
      state: {
        member: member,
        nominal: nominal,
        keterangan: keterangan,
        type: type,
        total: total,
        adminFee: adminFee,
      },
    });
  };

  return (
    <Box className="ringkasan-wrapper">
      <Box className="ringkasan-container">
        {/* Header */}
        <Box className="ringkasan-header-nav">
          <IconButton
            onClick={() => navigate('/transfer-isi-saldo', { state: { member } })}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Ringkasan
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
            Selanjutnya - Rp {total.toLocaleString('id-ID')}
          </Button>
        </Box>

        {/* Spacer for fixed footer */}
        <Box sx={{ height: '100px' }} />
      </Box>
    </Box>
  );
};

export default Ringkasan;
