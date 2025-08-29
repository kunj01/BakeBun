
import React from 'react';
import { Box, Typography, Container, Grid, Card, CardMedia, CardContent, Paper, Avatar, Button } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import LocalPizzaIcon from '@mui/icons-material/LocalPizza';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import StarIcon from '@mui/icons-material/Star';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { useCart } from '../CartContext';
import Snackbar from '@mui/material/Snackbar';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Chip from '@mui/material/Chip';
import { StyledButton } from '../components/StyledButton';

// Animations
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

const float = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #3f51b5 0%, #757de8 100%)',
  minHeight: '80vh',
  display: 'flex',
  alignItems: 'center',
  color: '#fff',
  textAlign: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 70%)',
    pointerEvents: 'none',
  },
  '& .hero-content': {
    animation: `${fadeIn} 1s ease-out`,
  },
  '& .hero-icon': {
    animation: `${float} 3s ease-in-out infinite`,
  }
}));

const HowItWorksSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  backgroundColor: '#f8f9fa',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100px',
    background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, #f8f9fa 100%)',
    transform: 'translateY(-100%)',
  }
}));

const WhyChooseSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  backgroundColor: '#ffffff',
  position: 'relative',
  '& .feature-card': {
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-10px)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    }
  }
}));

const TestimonialsSection = styled(Box)(({ theme }) => ({
  padding: theme.spacing(8, 0),
  backgroundColor: '#f0f4ff',
  position: 'relative',
  '& .testimonial-card': {
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.03)',
    }
  }
}));

const Home = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);
  const [snackbarMsg, setSnackbarMsg] = React.useState('');
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [selectedPizza, setSelectedPizza] = React.useState<any>(null);
  const [selectedToppings, setSelectedToppings] = React.useState<string[]>([]);

  const allToppings = [
    'Extra Cheese', 'Extra Basil', 'Extra Tomatoes', 'Extra Olive Oil',
    'Extra Mozzarella', 'Extra Cheddar', 'Extra Parmesan',
    'Extra Onions', 'Extra Capsicum', 'Extra Mushrooms', 'Extra Jalapeno',
    'Extra Paneer', 'Extra Corn', 'Extra Red Pepper', 'Extra Spices',
    'Extra Olives', 'Extra Makhani Sauce', 'Extra Butter', 'Extra BBQ Chicken',
    'Extra Peri-Peri Chicken', 'Extra Chicken Rashers', 'Extra Chicken Tikka',
    'Extra Peppers', 'Extra Herbs', 'Extra Mint Mayo', 'Extra Tandoori Spices',
    'Extra BBQ Sauce', 'Extra Mexican Herbs', 'Extra Tomatoes'
  ];

  const testimonials = [
    {
      name: 'Amit S.',
      text: 'Best pizza delivery in town! Always hot and fresh.',
      avatar: '',
    },
    {
      name: 'Priya K.',
      text: 'Love the variety and the quick service. Highly recommend BakeBun!',
      avatar: '',
    },
    {
      name: 'Rahul D.',
      text: 'The crust is perfect and the toppings are generous. 5 stars!',
      avatar: '',
    },
  ];

  const handlePizzaClick = (pizza: any) => {
    setSelectedPizza(pizza);
    setSelectedToppings([]);
    setDialogOpen(true);
  };

  const handleToppingToggle = (topping: string) => {
    setSelectedToppings(prev =>
      prev.includes(topping)
        ? prev.filter(t => t !== topping)
        : [...prev, topping]
    );
  };

  const handleDialogAddToCart = () => {
    if (selectedPizza) {
      addToCart({
        id: selectedPizza.id,
        name: selectedPizza.name,
        size: 'Medium',
        quantity: 1,
        price: selectedPizza.price,
        toppings: selectedToppings,
      });
      setSnackbarMsg(`${selectedPizza.name} added to cart!`);
      setSnackbarOpen(true);
    }
    setDialogOpen(false);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  return (
    <Box>
      <HeroSection>
        <Container>
          <Box className="hero-content">
            <Typography variant="h2" component="h1" gutterBottom sx={{ 
              fontWeight: 700, 
              color: '#fff',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
              mb: 3
            }}>
              Delicious Pizza Delivered to Your Door
            </Typography>
            <Typography variant="h5" component="p" paragraph sx={{ 
              mb: 5, 
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '800px',
              mx: 'auto',
              lineHeight: 1.6
            }}>
              Fresh, hot, and ready to eat in 30 minutes or less!
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
              <StyledButton 
                variant="primary"
                size="large"
                onClick={() => navigate('/menu')}
                sx={{ 
                  px: 4, 
                  py: 1.5, 
                  fontSize: '1.1rem',
                }}
              >
                Order Now
              </StyledButton>
              
              <StyledButton 
                variant="outlined"
                size="large"
                onClick={() => navigate('/about')}
                sx={{ 
                  px: 4, 
                  py: 1.5, 
                  fontSize: '1.1rem',
                }}
              >
                Learn More
              </StyledButton>
            </Box>
            
            <Box className="hero-icon" sx={{ mt: 6, opacity: 0.9 }}>
              <LocalPizzaIcon sx={{ fontSize: 60, color: 'rgba(255, 255, 255, 0.8)' }} />
            </Box>
          </Box>
        </Container>
      </HeroSection>

      <HowItWorksSection>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom sx={{ 
            textAlign: 'center', 
            mb: 6, 
            fontWeight: 600,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80px',
              height: '4px',
              backgroundColor: 'primary.main',
              borderRadius: '2px'
            }
          }}>
            How It Works
          </Typography>
          <Grid container spacing={6}>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                textAlign: 'center', 
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-10px)'
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '100px', 
                  height: '100px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'scale(1.1)',
                  }
                }}>
                  <LocalPizzaIcon sx={{ fontSize: 50, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Choose Your Pizza
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Browse our menu and select your favorite pizzas, sides, and drinks.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                textAlign: 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-10px)'
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '100px', 
                  height: '100px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'scale(1.1)',
                  }
                }}>
                  <DeliveryDiningIcon sx={{ fontSize: 50, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Fast Delivery
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  We deliver your order hot and fresh in 30 minutes or less.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ 
                textAlign: 'center',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-10px)'
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '100px', 
                  height: '100px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'scale(1.1)',
                  }
                }}>
                  <StarIcon sx={{ fontSize: 50, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Enjoy Your Meal
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Savor the delicious taste of our handcrafted pizzas.
                </Typography>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <StyledButton 
              variant="secondary"
              onClick={() => navigate('/menu')}
              sx={{ px: 4, py: 1.5 }}
            >
              View Our Menu
            </StyledButton>
          </Box>
        </Container>
      </HowItWorksSection>

      <WhyChooseSection>
        <Container>
          <Typography variant="h3" component="h2" gutterBottom sx={{ 
            textAlign: 'center', 
            mb: 6, 
            fontWeight: 600,
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80px',
              height: '4px',
              backgroundColor: 'primary.main',
              borderRadius: '2px'
            }
          }}>
            Why Choose BakeBun
          </Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6} lg={3}>
              <Box sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '12px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '80px', 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'rotate(10deg)',
                  }
                }}>
                  <LocalShippingIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Free Delivery
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Free delivery on all orders over $25.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Box sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '12px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '80px', 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'rotate(10deg)',
                  }
                }}>
                  <AccessTimeIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  30 Min Delivery
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  We deliver your food in 30 minutes or less.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Box sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '12px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '80px', 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'rotate(10deg)',
                  }
                }}>
                  <LocalDiningIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  Fresh Ingredients
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  We use only the freshest ingredients for our pizzas.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <Box sx={{ 
                textAlign: 'center', 
                p: 3, 
                height: '100%',
                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '12px',
                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                }
              }}>
                <Box sx={{ 
                  backgroundColor: 'rgba(63, 81, 181, 0.1)', 
                  borderRadius: '50%', 
                  width: '80px', 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(63, 81, 181, 0.2)',
                    transform: 'rotate(10deg)',
                  }
                }}>
                  <SupportAgentIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                </Box>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                  24/7 Support
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  Our customer support is available 24/7.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </WhyChooseSection>

      <TestimonialsSection>
        <Container>
          <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 600 }}>
            What Our Customers Say
          </Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
            {testimonials.map((t, idx) => (
              <Grid item xs={12} sm={4} key={idx}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
                  <Avatar sx={{ bgcolor: '#ffb347', mx: 'auto', mb: 2 }}>{t.name[0]}</Avatar>
                  <Typography variant="body1" sx={{ fontStyle: 'italic' }}>
                    "{t.text}"
                  </Typography>
                  <Typography variant="subtitle2" sx={{ mt: 2, color: '#888' }}>
                    – {t.name}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </TestimonialsSection>
      <Dialog open={dialogOpen} onClose={handleDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>Select Toppings for {selectedPizza?.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            {allToppings.map((topping) => (
              <Chip
                key={topping}
                label={topping}
                onClick={() => handleToppingToggle(topping)}
                color={selectedToppings.includes(topping) ? "primary" : "default"}
                sx={{ cursor: 'pointer' }}
              />
            ))}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose} variant="outlined">Cancel</Button>
          <Button onClick={handleDialogAddToCart} variant="contained" color="primary">Add to Cart</Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2500}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMsg}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
};

export default Home;