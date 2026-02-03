import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Divider,
} from '@mui/material';
import {
  ArrowBack,
  Search,
} from '@mui/icons-material';
import './TransferBank.css';

const TransferBank = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);

  const members = [
    { id: 1, name: 'Arif Riko', initials: 'AR', bank: 'Bank Central Asia', account: '12345124' },
    { id: 2, name: 'Bukayo Saka', initials: 'BS', bank: 'Bank Central Asia', account: '12345125' },
    { id: 3, name: 'Cinto Kuya', initials: 'CK', bank: 'Bank Central Asia', account: '12345126' },
    { id: 4, name: 'Daniel Budianto', initials: 'DB', bank: 'Bank Central Asia', account: '12345127' },
    { id: 5, name: 'Edi Tomsi', initials: 'ET', bank: 'Bank Central Asia', account: '12345128' },
    { id: 6, name: 'Full Set', initials: 'FS', bank: 'Bank Central Asia', account: '12345129' },
    { id: 7, name: 'Gibran Rakabuming', initials: 'GR', bank: 'Bank Central Asia', account: '12345130' },
  ];

  const banks = [
    { id: 1, name: 'Bank Central Asia' },
  ];

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.bank.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMemberSelect = (member) => {
    setSelectedMember(member);
    navigate('/transfer-isi-saldo', {
      state: {
        member: member,
      },
    });
  };

  return (
    <Box className="transfer-bank-wrapper">
      <Box className="transfer-bank-container">
        {/* Header */}
        <Box className="transfer-bank-header-nav">
          <IconButton
            onClick={() => navigate('/balance')}
            sx={{ color: '#1a1a1a' }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ fontWeight: 600, flex: 1, textAlign: 'center', mr: 5 }}>
            Transfer Bank
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{ px: 2, pt: 2 }}>
          <TextField
            fullWidth
            placeholder="Cari di Daftar Transfer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Search sx={{ color: '#999999' }} />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                bgcolor: '#f5f5f5',
                '& fieldset': {
                  borderColor: 'transparent',
                },
                '&:hover fieldset': {
                  borderColor: 'transparent',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#4285f4',
                },
              },
            }}
          />
        </Box>

        {/* Member List */}
        <Box sx={{ px: 2, pt: 2, flex: 1, overflowY: 'auto' }}>
          <Typography variant="body2" sx={{ mb: 1, color: '#666666', fontWeight: 500 }}>
            Daftar Transfer
          </Typography>
          <List sx={{ py: 0 }}>
            {banks.map((bank) => (
              <Box key={bank.id}>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      borderRadius: '8px',
                      mb: 0.5,
                      '&:hover': {
                        backgroundColor: '#f5f5f5',
                      },
                    }}
                  >
                    <ListItemText
                      primary={bank.name}
                      primaryTypographyProps={{
                        fontSize: '14px',
                        fontWeight: 500,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
                {filteredMembers.map((member, index) => (
                  <Box key={member.id}>
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() => handleMemberSelect(member)}
                        sx={{
                          borderRadius: '8px',
                          mb: 0.5,
                          '&:hover': {
                            backgroundColor: '#f5f5f5',
                          },
                        }}
                      >
                        <ListItemAvatar>
                          <Avatar
                            sx={{
                              width: 40,
                              height: 40,
                              bgcolor: '#4caf50',
                              color: '#ffffff',
                              fontSize: '14px',
                              fontWeight: 600,
                            }}
                          >
                            {member.initials}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={member.name}
                          secondary={`${member.bank} - ${member.account}`}
                          primaryTypographyProps={{
                            fontSize: '14px',
                            fontWeight: 500,
                          }}
                          secondaryTypographyProps={{
                            fontSize: '12px',
                            color: '#999999',
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                    {index < filteredMembers.length - 1 && <Divider />}
                  </Box>
                ))}
              </Box>
            ))}
          </List>
        </Box>

        {/* Create New Recipient Button */}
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
            onClick={() => navigate('/penerima-baru')}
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
            Buat Penerima Baru
          </Button>
        </Box>

        {/* Spacer for fixed footer */}
        <Box sx={{ height: '100px' }} />
      </Box>
    </Box>
  );
};

export default TransferBank;
