import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  IconButton,
  Button,
  Avatar,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Grid,
} from '@mui/material';
import {
  ArrowBack,
  Visibility,
  VisibilityOff,
  ArrowForward,
  Add,
  SwapHoriz,
  AccountBalance,
  QrCodeScanner,
} from '@mui/icons-material';
import './Balance.css';

const Balance = () => {
  const navigate = useNavigate();
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(0);

  const months = ['Januari', 'Februari', 'Maret', 'April'];

  const transactions = [
    {
      id: 1,
      type: 'Bayar',
      icon: <QrCodeScanner />,
      description: 'Pembayaran QRIS di Merchant A',
      amount: -4000,
      date: '12 Nov 2020',
    },
    {
      id: 2,
      type: 'Transfer',
      icon: <SwapHoriz />,
      description: 'Transfer ke Pengguna B',
      amount: -4000,
      date: '12 Nov 2020',
    },
    {
      id: 3,
      type: 'Top Up',
      icon: <Add />,
      description: 'Top Up saldo dari dwallet',
      amount: 4000,
      date: '12 Nov 2020',
    },
  ];

  const quickAccessItems = [
    { icon: <Add />, label: 'Isi Saldo', color: '#4caf50' },
    { icon: <SwapHoriz />, label: 'TF member', color: '#4caf50' },
    { icon: <AccountBalance />, label: 'Tf Bank', color: '#4caf50' },
    { icon: <QrCodeScanner />, label: 'Bayar', color: '#4caf50' },
  ];

  const handleMonthChange = (event, newValue) => {
    setSelectedMonth(newValue);
  };

  const formatAmount = (amount) => {
    const formatted = Math.abs(amount).toLocaleString('id-ID');
    return amount >= 0 ? `+ Rp ${formatted}` : `-Rp ${formatted}`;
  };

  return (
    <Box className="balance-wrapper">
      <Box className="balance-container">
        {/* Header */}
        <Box className="balance-header-nav">
          <IconButton
            onClick={() => navigate('/')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Saldo
          </Typography>
        </Box>

        {/* Balance Card */}
        <Box sx={{ px: 2, pt: 2 }}>
          <Card
            sx={{
              borderRadius: '16px',
              backgroundImage: 'url(/assets/bg_balance.svg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <CardContent
              sx={{
                p: 2,
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.5,
                  flex: 1,
                  justifyContent: 'center',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: '#ffffff',
                    opacity: 0.9,
                    fontWeight: 500,
                  }}
                >
                  Saldo
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      color: '#ffffff',
                      fontWeight: 700,
                      letterSpacing: '1px',
                    }}
                  >
                    {balanceVisible ? 'Rp 1.500.000' : 'Rp********'}
                  </Typography>
                  <IconButton
                    size="small"
                    onClick={() => setBalanceVisible(!balanceVisible)}
                    sx={{
                      color: '#ffffff',
                      padding: '4px',
                      '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    {balanceVisible ? (
                      <Visibility sx={{ fontSize: '20px' }} />
                    ) : (
                      <VisibilityOff sx={{ fontSize: '20px' }} />
                    )}
                  </IconButton>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Quick Access Buttons */}
        <Box sx={{ px: 2, pt: 2, pb: 1 }}>
          <Grid container spacing={2}>
            {quickAccessItems.map((item, index) => (
              <Grid item xs={3} key={index}>
                <Button
                  fullWidth
                  variant="text"
                  onClick={() => {
                    if (item.label === 'Isi Saldo') {
                      navigate('/isi-saldo');
                    } else if (item.label === 'Tf Bank') {
                      navigate('/transfer-bank');
                    } else if (item.label === 'TF member') {
                      navigate('/transfer-member');
                    }
                  }}
                  sx={{
                    flexDirection: 'column',
                    gap: 1,
                    py: 1,
                    textTransform: 'none',
                    backgroundColor: 'transparent',
                    '&:hover': {
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: item.color,
                      mb: 0.5,
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Typography variant="caption" sx={{ fontSize: '11px', fontWeight: 500, color: '#000000' }}>
                    {item.label}
                  </Typography>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Divider */}
        <Divider sx={{ my: 2, mx: 2 }} />

        {/* Transaction History */}
        <Box sx={{ px: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Riwayat Transaksi
          </Typography>

          {/* Month Tabs */}
          <Tabs
            value={selectedMonth}
            onChange={handleMonthChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              mb: 2,
              '& .MuiTabs-indicator': {
                backgroundColor: '#4caf50',
                height: 2,
              },
              '& .MuiTab-root': {
                color: '#666666',
                fontWeight: 500,
                fontSize: '14px',
                textTransform: 'none',
                minWidth: 'auto',
                px: 2,
                '&.Mui-selected': {
                  color: '#4caf50',
                  fontWeight: 600,
                },
              },
            }}
          >
            {months.map((month) => (
              <Tab key={month} label={month} />
            ))}
          </Tabs>

          {/* Transaction List */}
          <Box>
            <Typography variant="body2" sx={{ color: '#666666', mb: 1, fontWeight: 500 }}>
              12 Nov 2020
            </Typography>
            <List sx={{ py: 0 }}>
              {transactions.map((transaction, index) => (
                <Box key={transaction.id}>
                  <ListItem
                    disablePadding
                    sx={{
                      py: 1.5,
                      px: 0,
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: '#e0e0e0',
                          color: '#666666',
                        }}
                      >
                        {transaction.icon}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={transaction.description}
                      secondary={transaction.type}
                      primaryTypographyProps={{
                        fontSize: '14px',
                        fontWeight: 500,
                        color: '#1a1a1a',
                      }}
                      secondaryTypographyProps={{
                        fontSize: '12px',
                        color: '#999999',
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: transaction.amount >= 0 ? '#4caf50' : '#1a1a1a',
                        fontSize: '14px',
                      }}
                    >
                      {formatAmount(transaction.amount)}
                    </Typography>
                  </ListItem>
                  {index < transactions.length - 1 && <Divider />}
                </Box>
              ))}
            </List>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Balance;
