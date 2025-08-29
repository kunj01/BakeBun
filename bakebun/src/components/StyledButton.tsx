import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

interface StyledButtonProps extends ButtonProps {
  variant?: 'primary' | 'secondary' | 'outlined' | 'text';
}

export const StyledButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== 'variant',
})<StyledButtonProps>(({ theme, variant }) => ({
  borderRadius: '10px',
  padding: '10px 20px',
  fontWeight: 600,
  textTransform: 'none',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: variant === 'text' ? 'none' : '0 4px 10px rgba(0, 0, 0, 0.1)',
  
  ...(variant === 'primary' && {
    backgroundColor: theme.palette.primary.main,
    color: '#fff',
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)',
    },
  }),
  
  ...(variant === 'secondary' && {
    backgroundColor: theme.palette.secondary.main,
    color: '#fff',
    '&:hover': {
      backgroundColor: theme.palette.secondary.dark,
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.15)',
    },
  }),
  
  ...(variant === 'outlined' && {
    backgroundColor: 'transparent',
    border: `2px solid ${theme.palette.primary.main}`,
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.05)',
      transform: 'translateY(-3px)',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.08)',
    },
  }),
  
  ...(variant === 'text' && {
    backgroundColor: 'transparent',
    color: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.05)',
      transform: 'translateY(-2px)',
    },
  }),
  
  '&::after': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
    pointerEvents: 'none',
    backgroundImage: 'radial-gradient(circle, #fff 10%, transparent 10.01%)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: '50%',
    transform: 'scale(10, 10)',
    opacity: 0,
    transition: 'transform .4s, opacity 1s',
  },
  
  '&:active::after': {
    transform: 'scale(0, 0)',
    opacity: 0.3,
    transition: '0s',
  },
}));

// No need for a wrapper component since we're exporting the styled component directly