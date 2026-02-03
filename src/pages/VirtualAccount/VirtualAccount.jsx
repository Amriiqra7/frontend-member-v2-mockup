import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import {
  ArrowBack,
  ContentCopy,
  ExpandMore,
  AccountBalance,
} from '@mui/icons-material';
import './VirtualAccount.css';

const VirtualAccount = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 56,
    seconds: 3,
  });
  const [expanded, setExpanded] = useState(true);

  const nominal = location.state?.nominal || '200.000';
  const vaNumber = '600 0861 6737 8723';

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              hours = 23;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(vaNumber.replace(/\s/g, ''));
    // You can add a toast notification here
  };

  const instructions = [
    'Masukkan kartu ATM dan PIN Anda.',
    'Pilih menu Pembayaran/Pembelian atau Lainnya lalu Transfer.',
    'Pilih menu Institusi atau Virtual Account Billing.',
    'Masukkan nomor Virtual Account BSI.',
    'Periksa detail transaksi yang muncul di layar (NIM, Nama, dan Total Tagihan).',
    'Jika sudah sesuai, konfirmasi pembayaran dan transaksi selesai.',
  ];

  return (
    <Box className="virtual-account-wrapper">
      <Box className="virtual-account-container">
        {/* Header */}
        <Box className="virtual-account-header-nav">
          <IconButton
            onClick={() => navigate('/isi-saldo')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Virtual Account
          </Typography>
        </Box>

        {/* Top Up Summary */}
        <Card
          sx={{
            mx: 2,
            mt: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2" sx={{ color: '#666666' }}>
                Total Top Up
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Rp {nominal}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ color: '#666666' }}>
                Bayar Sebelum
              </Typography>
              <Box sx={{ textAlign: 'right' }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    color: '#ff4444',
                    mb: 0.5,
                  }}
                >
                  {timeLeft.hours} Jam {timeLeft.minutes} Menit {timeLeft.seconds} detik
                </Typography>
                <Typography variant="caption" sx={{ color: '#999999', fontSize: '11px' }}>
                  Jatuh tempo 15 november 2025, 15.06
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Virtual Account Details */}
        <Card
          sx={{
            mx: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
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
                BSI
              </Box>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Bank Syariah Indonesia
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#666666', mb: 1 }}>
              Virtual Account
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: '#4285f4',
                  letterSpacing: '2px',
                  flex: 1,
                }}
              >
                {vaNumber}
              </Typography>
              <IconButton
                onClick={handleCopy}
                sx={{
                  color: '#4285f4',
                  '&:hover': {
                    backgroundColor: 'rgba(66, 133, 244, 0.1)',
                  },
                }}
              >
                <ContentCopy sx={{ fontSize: '20px' }} />
              </IconButton>
            </Box>
            <Typography variant="caption" sx={{ color: '#999999', fontSize: '11px', mt: 1, display: 'block' }}>
              Hanya menerima dari Bank Syariah Indonesia
            </Typography>
          </CardContent>
        </Card>

        {/* Petunjuk Section */}
        <Box sx={{ px: 2, pb: 4 }}>
          <Accordion
            expanded={expanded}
            onChange={() => setExpanded(!expanded)}
            sx={{
              boxShadow: 'none',
              border: '1px solid #e0e0e0',
              borderRadius: '12px',
              '&:before': {
                display: 'none',
              },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                '& .MuiAccordionSummary-content': {
                  alignItems: 'center',
                },
              }}
            >
              <AccountBalance sx={{ mr: 1, color: '#666666' }} />
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Menggunakan ATM
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <List sx={{ py: 0 }}>
                {instructions.map((instruction, index) => (
                  <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                    <ListItemText
                      primary={`${index + 1}. ${instruction}`}
                      primaryTypographyProps={{
                        fontSize: '13px',
                        color: '#666666',
                        lineHeight: 1.6,
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Box>
    </Box>
  );
};

export default VirtualAccount;
