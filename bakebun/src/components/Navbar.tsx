import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, Container, useMediaQuery, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material';
import { ShoppingCart, Menu as MenuIcon, LocalPizza } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { styled, useTheme } from '@mui/material/styles';
import { useState } from 'react';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  boxShadow: 'none',
  backdropFilter: 'blur(10px)',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  color: theme.palette.primary.main,
  transition: 'all 0.3s ease',
}));

const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '0.75rem 0',
});

const NavLinks = styled('div')({
  display: 'flex',
  gap: '1.5rem',
  alignItems: 'center',
});

const Logo = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  color: theme.palette.primary.main,
  textDecoration: 'none',
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: '1.5rem',
  letterSpacing: '-0.5px',
}));

const NavButton = styled(Button)(({ theme }) => ({
  fontWeight: 500,
  borderRadius: '8px',
  padding: '6px 16px',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(63, 81, 181, 0.08)',
    transform: 'translateY(-2px)',
  },
}));

const CartButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: '#fff',
  borderRadius: '50%',
  padding: '8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
    transform: 'scale(1.1)',
  },
}));

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navItems = [
    { name: 'Menu', path: '/menu' },
    { name: 'Offers', path: '/offers' },
    { name: 'About', path: '/about' },
    { name: 'Login', path: '/login' },
  ];

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 2 }}>
        <LocalPizza color="primary" sx={{ mr: 1 }} />
        <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
          BakeBun
        </Typography>
      </Box>
      <Divider sx={{ mb: 2 }} />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.name} component={RouterLink} to={item.path} sx={{ 
            textDecoration: 'none', 
            color: 'inherit',
            borderRadius: '8px',
            mb: 1,
            '&:hover': {
              backgroundColor: 'rgba(63, 81, 181, 0.08)',
            }
          }}>
            <ListItemText primary={item.name} sx={{ textAlign: 'center' }} />
          </ListItem>
        ))}
        <ListItem component={RouterLink} to="/cart" sx={{ 
          textDecoration: 'none', 
          color: 'inherit',
          borderRadius: '8px',
          '&:hover': {
            backgroundColor: 'rgba(63, 81, 181, 0.08)',
          }
        }}>
          <ListItemText primary="Cart" sx={{ textAlign: 'center' }} />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      <StyledAppBar position="sticky">
        <Container maxWidth="lg">
          <StyledToolbar>
            <RouterLink to="/" style={{ textDecoration: 'none' }}>
              <Logo>
                <LocalPizza fontSize="large" />
                <LogoText>BakeBun</LogoText>
              </Logo>
            </RouterLink>
            
            {isMobile ? (
              <IconButton
                color="primary"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            ) : (
              <NavLinks>
                {navItems.map((item) => (
                  <NavButton 
                    key={item.name}
                    color="primary" 
                    component={RouterLink} 
                    to={item.path}
                  >
                    {item.name}
                  </NavButton>
                ))}
                <CartButton component={RouterLink} to="/cart" aria-label="cart">
                  <Badge badgeContent={0} color="secondary">
                    <ShoppingCart />
                  </Badge>
                </CartButton>
              </NavLinks>
            )}
          </StyledToolbar>
        </Container>
      </StyledAppBar>
      
      {isMobile && (
        <Drawer
          anchor="right"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
          }}
        >
          {drawer}
        </Drawer>
      )}
    </>
  );
};

export default Navbar;