import * as React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Rating } from '@mui/material';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'DevOps Engineer',
    company: 'TechCorp',
    rating: 5,
    content: 'DevSecOps has transformed our security practices. The automated scanning and real-time alerts have saved us countless hours.',
    avatar: 'SJ',
  },
  {
    name: 'Michael Chen',
    role: 'Security Lead',
    company: 'SecureNet',
    rating: 5,
    content: 'The integration with our CI/CD pipeline is seamless. We catch vulnerabilities before they ever reach production.',
    avatar: 'MC',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Development Manager',
    company: 'InnovateSoft',
    rating: 5,
    content: 'Our team feels much more confident about security. The platform is intuitive and the support is exceptional.',
    avatar: 'ER',
  },
];

export default function TestimonialsPage() {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Testimonials
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          See what our customers say about DevSecOps
        </Typography>
        
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      mx: 'auto',
                      mb: 2,
                      bgcolor: 'primary.main',
                      fontSize: '1.5rem',
                    }}
                  >
                    {testimonial.avatar}
                  </Avatar>
                  <Rating value={testimonial.rating} readOnly sx={{ mb: 2 }} />
                  <Typography variant="body1" paragraph sx={{ fontStyle: 'italic' }}>
                    "{testimonial.content}"
                  </Typography>
                  <Typography variant="h6" component="h3" gutterBottom>
                    {testimonial.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {testimonial.role} at {testimonial.company}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

