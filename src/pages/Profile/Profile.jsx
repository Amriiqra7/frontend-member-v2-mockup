import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Divider,
} from '@mui/material';
import {
  ArrowBack,
  Person,
  Language,
  GridView,
  LightMode,
  Description,
  PrivacyTip,
} from '@mui/icons-material';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Person />, text: 'Edit Profil', path: '/profile/edit' },
    { icon: <Language />, text: 'Bahasa', path: '/profile/bahasa' },
    { icon: <GridView />, text: 'Atur Menu Cepat', path: '/profile/atur-menu-cepat' },
    { icon: <LightMode />, text: 'Tema', path: '/profile/tema' },
    { icon: <Description />, text: 'Syarat dan Ketentuan', path: '#' },
    { icon: <PrivacyTip />, text: 'Kebijakan Privasi', path: '#' },
  ];

  return (
    <Box className="profile-wrapper">
      <Box className="profile-container">
        {/* Header */}
        <Box className="profile-header-nav">
          <IconButton
            onClick={() => navigate('/')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Profile
          </Typography>
        </Box>

        {/* Profile Card */}
        <Card
          sx={{
            mx: 2,
            mt: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <CardContent
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              p: 2,
            }}
          >
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: '#4caf50',
                fontSize: '24px',
              }}
            >
              JW
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                Ir. H. Joko Widodo
              </Typography>
              <Typography variant="body2" sx={{ color: '#666666' }}>
                email mungkin
              </Typography>
            </Box>
          </CardContent>
        </Card>

        {/* Menu List */}
        <List sx={{ px: 2 }}>
          {menuItems.map((item, index) => (
            <Box key={index}>
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => item.path !== '#' && navigate(item.path)}
                  sx={{
                    borderRadius: '8px',
                    mb: 0.5,
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: '#1a1a1a' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: '14px',
                      fontWeight: 500,
                    }}
                  />
                  <ArrowBack
                    sx={{
                      transform: 'rotate(180deg)',
                      fontSize: '20px',
                      color: '#999999',
                    }}
                  />
                </ListItemButton>
              </ListItem>
              {index < menuItems.length - 1 && <Divider sx={{ my: 0.5 }} />}
            </Box>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default Profile;
