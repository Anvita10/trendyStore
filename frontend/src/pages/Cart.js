import {
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Divider,
  Button,
  CardMedia,
  Grid,
  Paper,
} from '@mui/material';
import { getCart, removeFromCart, clearCart } from '../utils/cart';
import { useEffect, useState } from 'react';

const serverURL = 'http://localhost:5000';

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleRemove = (id) => {
    removeFromCart(id);
    setCart(getCart());
  };

  const handleClear = () => {
    clearCart();
    setCart([]);
  };

  return (
    <Box p={4}>
      <Typography variant="h4" gutterBottom>
        Your Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography>No items in cart.</Typography>
      ) : (
        <>
          <List>
            {cart.map((item, index) => (
              <Paper elevation={2} key={index} sx={{ mb: 2, p: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={4} sm={2}>
                    <CardMedia
                      component="img"
                      height="80"
                      image={`${serverURL}${item.image}`}
                      alt={item.name}
                      sx={{ objectFit: 'contain', borderRadius: 1 }}
                    />
                  </Grid>
                  <Grid item xs={8} sm={7}>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography color="text.secondary">₹{item.price}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={3} display="flex" alignItems="center">
                    <Button
                      color="error"
                      variant="outlined"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </Button>
                  </Grid>
                </Grid>
              </Paper>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Button variant="contained" color="secondary" onClick={handleClear}>
            Clear Cart
          </Button>
        </>
      )}
    </Box>
  );
}
