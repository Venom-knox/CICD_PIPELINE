import * as React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, CardMedia } from '@mui/material';
import { DevicesRounded, EdgesensorHighRounded, ViewQuiltRounded } from '@mui/icons-material';

const features = [
  {
    icon: <DevicesRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Multi-Platform Security',
    description: 'Secure your applications across all platforms with our comprehensive DevSecOps solution.',
  },
  {
    icon: <EdgesensorHighRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Real-time Monitoring',
    description: 'Monitor security threats and vulnerabilities in real-time with advanced analytics.',
  },
  {
    icon: <ViewQuiltRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Automated Security',
    description: 'Automate security checks and compliance validation throughout your CI/CD pipeline.',
  },
];

export default function FeaturesPage() {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Features
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          Discover what makes DevSecOps the leading security platform for modern development teams
        </Typography>
        
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography gutterBottom variant="h5" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondaf ry">
                    {feature.description}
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

