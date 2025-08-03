import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { addToCart } from '../utils/cart';
import {
  Typography,
  Button,
  CardMedia,
  Box,
  Grid,
  Paper,
  Divider,
} from '@mui/material';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();
  const serverURL = 'http://localhost:5000';

  useEffect(() => {
    axios.get(`${serverURL}/api/products`)
      .then(res => {
        const found = res.data.find(p => p.id === parseInt(id));
        setProduct(found);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    navigate('/cart');
  };

  return product ? (
    <Grid container justifyContent="center" mt={4}>
      <Grid item xs={11} md={8}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <CardMedia
                component="img"
                height="350"
                image={`${serverURL}${product.image}`}
                alt={product.name}
                sx={{ objectFit: 'contain', borderRadius: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h4" gutterBottom>
                {product.name}
              </Typography>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                ₹{product.price}
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body1" sx={{ mb: 3 }}>
                {product.description}
              </Typography>
              <Button variant="contained" size="large" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  ) : <Typography textAlign="center" mt={4}>Loading...</Typography>;
}

