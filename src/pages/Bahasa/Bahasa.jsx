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
  Radio,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import './Bahasa.css';

const Bahasa = () => {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState('Indonesia');

  const languages = [
    { id: 'Indonesia', label: 'Indonesia' },
    { id: 'Inggris', label: 'Inggris' },
    { id: 'Thailand', label: 'Thailand' },
    { id: 'Taiwan', label: 'Taiwan' },
  ];

  const handleSave = () => {
    // Handle save logic here
    console.log('Selected language:', selectedLanguage);
    navigate('/profile');
  };

  return (
    <Box className="bahasa-wrapper">
      <Box className="bahasa-container">
        {/* Header */}
        <Box className="bahasa-header-nav">
          <IconButton
            onClick={() => navigate('/profile')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Pilih Bahasa
          </Typography>
        </Box>

        {/* Language List */}
        <List sx={{ px: 2, pt: 2 }}>
          {languages.map((language) => (
            <ListItem key={language.id} disablePadding>
              <ListItemButton
                onClick={() => setSelectedLanguage(language.id)}
                sx={{
                  borderRadius: '8px',
                  mb: 0.5,
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                  },
                }}
              >
                <Radio
                  checked={selectedLanguage === language.id}
                  value={language.id}
                  sx={{
                    color: '#4caf50',
                    '&.Mui-checked': {
                      color: '#4caf50',
                    },
                  }}
                />
                <ListItemText
                  primary={language.label}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        {/* Save Button */}
        <Box sx={{ px: 2, pb: 4, pt: 2 }}>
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
    </Box>
  );
};

export default Bahasa;
