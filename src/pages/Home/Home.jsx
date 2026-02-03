import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Button,
  Tabs,
  Tab,
  Avatar,
  Badge,
  IconButton,
  Typography,
  Grid,
  Paper,
  Stack,
} from '@mui/material';
import {
  NotificationsOutlined,
  Menu as MenuIcon,
  Visibility,
  VisibilityOff,
  ArrowForward,
  ArrowUpward,
  AccountBalanceWallet,
  QrCodeScanner,
} from '@mui/icons-material';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(1); // Beranda is index 1
  const [balanceVisible, setBalanceVisible] = useState(false);

  const tabs = ['Aktivitas', 'Beranda', 'Analitik'];

  const newsItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
      title: 'Pembukaan Gedung Baru Kampus 1',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400',
      title: 'Works',
    },
  ];

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box className="home-wrapper">
      <Box className="home-container">
        {/* Header */}
        <Box className="home-header">
          <Box className="header-left">
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#20b2aa',
                fontSize: '18px',
                fontWeight: 'bold',
              }}
            >
              P
            </Avatar>
            <Typography variant="body2" className="header-greeting">
              Selamat Datang, TKIFTP
            </Typography>
          </Box>
          <Box className="header-right">
            <IconButton
              size="small"
              sx={{
                position: 'relative',
                color: '#1a1a1a',
              }}
            >
              <Badge badgeContent={30} color="error">
                <NotificationsOutlined />
              </Badge>
            </IconButton>
            <IconButton
              size="small"
              sx={{ color: '#1a1a1a' }}
              onClick={() => navigate('/profile')}
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Navigation Tabs */}
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{
            borderBottom: '1px solid #e0e0e0',
            '& .MuiTabs-indicator': {
              display: 'none',
            },
            '& .MuiTab-root': {
              color: '#666666',
              fontWeight: 500,
              fontSize: '14px',
              textTransform: 'none',
              borderBottom: '2px solid transparent',
              '&.Mui-selected': {
                color: '#ffffff',
                backgroundColor: '#4caf50',
                borderRadius: '8px 8px 0 0',
                borderBottom: '2px solid #4caf50',
              },
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab key={tab} label={tab} />
          ))}
        </Tabs>

        {/* Main Content */}
        <Box className="home-main">
          {/* Balance Card */}
          <Card
            sx={{
              mb: 3,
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
                '&:last-child': {
                  pb: 2,
                },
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
              <Button
                variant="contained"
                endIcon={
                  <Box
                    component="span"
                    sx={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      backgroundColor: '#000000',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ArrowForward sx={{ fontSize: '12px', color: '#ffffff' }} />
                  </Box>
                }
                sx={{
                  backgroundColor: '#ffffff',
                  color: '#000000',
                  fontSize: '14px',
                  fontWeight: 500,
                  textTransform: 'none',
                  borderRadius: '8px',
                  px: 2,
                  py: 1,
                  boxShadow: 'none',
                  alignSelf: 'center',
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    boxShadow: 'none',
                  },
                }}
              >
                Detail
              </Button>
            </CardContent>
          </Card>

          {/* Quick Access */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" className="section-title">
              Akses Cepat
            </Typography>
            <Grid container spacing={1.5} sx={{ mt: 0 }}>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="text"
                  sx={{
                    flexDirection: 'column',
                    gap: 1,
                    py: 2,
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
                      bgcolor: '#ffffff',
                      border: '1px solid #e0e0e0',
                      mb: 1,
                    }}
                  >
                    <AccountBalanceWallet sx={{ color: '#2a6a3a', fontSize: '24px' }} />
                  </Avatar>
                  <Typography variant="caption" sx={{ fontSize: '12px', fontWeight: 500, color: '#000000' }}>
                    Top Up Balance
                  </Typography>
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant="text"
                  sx={{
                    flexDirection: 'column',
                    gap: 1,
                    py: 2,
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
                      bgcolor: '#a5d6a7',
                      mb: 1,
                    }}
                  >
                    <ArrowUpward sx={{ color: '#2a6a3a', fontSize: '24px' }} />
                  </Avatar>
                  <Typography variant="caption" sx={{ fontSize: '12px', fontWeight: 500, color: '#000000' }}>
                    Top Up Saldo Member
                  </Typography>
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Recent Transactions */}
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="h6" className="section-title">
                Transaksi Terbaru
              </Typography>
              <Button
                variant="text"
                size="small"
                onClick={() => navigate('/balance')}
                sx={{
                  color: '#4285f4',
                  fontSize: '14px',
                  fontWeight: 500,
                  textTransform: 'none',
                  minWidth: 'auto',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Lihat Semua &gt;
              </Button>
            </Box>
            <Box className="no-transactions">
              <Typography variant="body2" sx={{ color: '#999999' }}>
                Tidak ada transaksi
              </Typography>
            </Box>
          </Box>

          {/* News Feed */}
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 2,
              }}
            >
              <Typography variant="h6" className="section-title">
                Info Berita
              </Typography>
              <Button
                variant="text"
                size="small"
                sx={{
                  color: '#4285f4',
                  fontSize: '14px',
                  fontWeight: 500,
                  textTransform: 'none',
                  minWidth: 'auto',
                  '&:hover': {
                    textDecoration: 'underline',
                  },
                }}
              >
                Lihat Semua &gt;
              </Button>
            </Box>
            <Box className="news-cards">
              {newsItems.map((news) => (
                <Card
                  key={news.id}
                  sx={{
                    minWidth: 200,
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      width: 200,
                      height: 120,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component="img"
                      src={news.image}
                      alt={news.title}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                    />
                  </Box>
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '12px',
                        fontWeight: 500,
                        lineHeight: 1.4,
                      }}
                    >
                      {news.title}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>
        
        {/* Fixed QR Scan Button */}
        <IconButton
          sx={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 56,
            height: 56,
            bgcolor: '#4caf50',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 1000,
            '&:hover': {
              bgcolor: '#45a049',
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.2)',
            },
          }}
          aria-label="Scan QR Code"
        >
          <QrCodeScanner sx={{ fontSize: '28px' }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default Home;
