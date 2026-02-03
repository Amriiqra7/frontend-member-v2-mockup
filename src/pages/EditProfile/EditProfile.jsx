import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  ArrowBack,
  CameraAlt,
  Person,
} from '@mui/icons-material';
import './EditProfile.css';

const EditProfile = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: 'Zakkitampan@gmail.com',
    nama: 'Ilham Tarore',
    noTelepon: '0892132731',
    alamat: 'Bener, kec tengaran, kab semarang',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle save logic here
    console.log('Save profile:', formData);
    navigate('/profile');
  };

  return (
    <Box className="edit-profile-wrapper">
      <Box className="edit-profile-container">
        {/* Header */}
        <Box className="edit-profile-header-nav">
          <IconButton
            onClick={() => navigate('/profile')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Edit Profile
          </Typography>
        </Box>

        {/* Profile Picture Section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 4 }}>
          <Avatar
            sx={{
              width: 120,
              height: 120,
              bgcolor: '#e0e0e0',
              mb: 2,
            }}
          >
            <Person sx={{ fontSize: '60px', color: '#999999' }} />
          </Avatar>
          <Button
            variant="text"
            startIcon={<CameraAlt />}
            sx={{
              color: '#4285f4',
              textTransform: 'none',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            Ubah Foto
          </Button>
        </Box>

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit} sx={{ px: 2, pb: 4 }}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            sx={{ mb: 2 }}
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Nama"
            name="nama"
            value={formData.nama}
            onChange={handleInputChange}
            sx={{ mb: 2 }}
            variant="outlined"
          />
          <TextField
            fullWidth
            label="No Telepon"
            name="noTelepon"
            value={formData.noTelepon}
            onChange={handleInputChange}
            sx={{ mb: 2 }}
            variant="outlined"
          />
          <TextField
            fullWidth
            label="Alamat"
            name="alamat"
            value={formData.alamat}
            onChange={handleInputChange}
            sx={{ mb: 3 }}
            variant="outlined"
            multiline
            rows={3}
          />

          {/* Save Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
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

export default EditProfile;
