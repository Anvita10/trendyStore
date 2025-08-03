import { useEffect, useState } from 'react';
import axios from 'axios';
import { Grid, Card, CardMedia,Box, CardContent, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const serverURL='http://localhost:5000'

  useEffect(() => {
    axios.get(`${serverURL}/api/products`)
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" fontWeight={700}>TrendyStore</Typography>
        <Typography variant="subtitle1" color="text.secondary">Your fashion destination</Typography>
      </Box>
      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: 6
                }
              }}>
              <CardMedia component="img" height="200" image={`${serverURL}${product.image}`} />
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography>₹{product.price}</Typography>
                <Button component={Link} to={`/product/${product.id}`} variant="outlined" fullWidth>View</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
