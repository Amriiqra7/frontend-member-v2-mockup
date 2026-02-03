import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  Button,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  Card,
  CardContent,
  Grid,
  Avatar,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import './AturMenuCepat.css';

const AturMenuCepat = () => {
  const navigate = useNavigate();
  const [menuStates, setMenuStates] = useState({
    menu1: false,
    menu2: true,
    menu3: true,
    menu4: true,
    menu5: false,
    menu6: false,
  });
  const [previewOpen, setPreviewOpen] = useState(false);

  const menuItems = [
    { id: 'menu1', label: 'Menu 1' },
    { id: 'menu2', label: 'Menu 1' },
    { id: 'menu3', label: 'Menu 1' },
    { id: 'menu4', label: 'Menu 1' },
    { id: 'menu5', label: 'Menu 1' },
    { id: 'menu6', label: 'Menu 1' },
  ];

  const handleToggle = (menuId) => {
    setMenuStates((prev) => ({
      ...prev,
      [menuId]: !prev[menuId],
    }));
  };

  const handleSave = () => {
    // Handle save logic here
    console.log('Menu states:', menuStates);
    navigate('/profile');
  };

  const previewItems = [
    { icon: '📄', label: 'Bayar IPL', color: '#81d4fa' },
    { icon: '📞', label: 'Dorurat', color: '#ffb74d' },
    { icon: '👥', label: 'Tamu', color: '#a5d6a7' },
    { icon: '📦', label: 'PPOB', color: '#ba68c8' },
  ];

  return (
    <Box className="atur-menu-wrapper">
      <Box className="atur-menu-container">
        {/* Header */}
        <Box className="atur-menu-header-nav">
          <IconButton
            onClick={() => navigate('/profile')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Atur Menu Cepat
          </Typography>
        </Box>

        {/* Menu List */}
        <Card
          sx={{
            mx: 2,
            mt: 2,
            mb: 2,
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <List sx={{ py: 0 }}>
            {menuItems.map((item, index) => (
              <ListItem
                key={item.id}
                disablePadding
                sx={{
                  borderBottom: index < menuItems.length - 1 ? '1px solid #e0e0e0' : 'none',
                }}
              >
                <ListItemButton
                  sx={{
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '14px',
                      fontWeight: 500,
                    }}
                  />
                  <Switch
                    checked={menuStates[item.id]}
                    onChange={() => handleToggle(item.id)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#4caf50',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#4caf50',
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Card>

        {/* Footer Buttons */}
        <Box sx={{ px: 2, pb: 4, pt: 2, display: 'flex', gap: 2 }}>
          <Button
            fullWidth
            variant="text"
            onClick={() => setPreviewOpen(true)}
            sx={{
              color: '#4285f4',
              fontSize: '16px',
              fontWeight: 600,
              textTransform: 'none',
              '&:hover': {
                backgroundColor: 'rgba(66, 133, 244, 0.1)',
              },
            }}
          >
            Preview
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={handleSave}
            sx={{
              backgroundColor: '#4285f4',
              color: '#ffffff',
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
            Simpan
          </Button>
        </Box>
      </Box>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            maxWidth: '420px',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 1 }}>
          <IconButton
            size="small"
            onClick={() => setPreviewOpen(false)}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
            Preview Homepage
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ p: 2 }}>
          <Box sx={{ mb: 2 }}>
            <Box
              sx={{
                height: 80,
                bgcolor: '#e0e0e0',
                borderRadius: '8px',
                mb: 1,
                position: 'relative',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  width: 40,
                  height: 20,
                  bgcolor: '#4285f4',
                  borderRadius: '4px',
                }}
              />
            </Box>
            <Box
              sx={{
                height: 80,
                bgcolor: '#e0e0e0',
                borderRadius: '8px',
              }}
            />
          </Box>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
            Akses Cepat
          </Typography>
          <Grid container spacing={2}>
            {previewItems.map((item, index) => (
              <Grid item xs={6} key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: item.color,
                      fontSize: '24px',
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Typography variant="caption" sx={{ fontSize: '12px', fontWeight: 500 }}>
                    {item.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AturMenuCepat;
