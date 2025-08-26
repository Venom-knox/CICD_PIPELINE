import * as React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, Chip } from '@mui/material';
import { AutoAwesome, CheckCircleRounded } from '@mui/icons-material';

const plans = [
  {
    title: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for small teams getting started with DevSecOps',
    features: [
      'Up to 5 team members',
      'Basic security scanning',
      'Email support',
      'Standard integrations',
      'Monthly reports',
    ],
    popular: false,
  },
  {
    title: 'Professional',
    price: '$99',
    period: '/month',
    description: 'Ideal for growing development teams',
    features: [
      'Up to 25 team members',
      'Advanced security scanning',
      'Priority support',
      'Custom integrations',
      'Real-time alerts',
      'Compliance reporting',
      'API access',
    ],
    popular: true,
  },
  {
    title: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For large organizations with complex security needs',
    features: [
      'Unlimited team members',
      'Full security suite',
      'Dedicated support',
      'Custom integrations',
      'Advanced analytics',
      'Compliance automation',
      'SLA guarantees',
      'On-premise options',
    ],
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Pricing
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          Choose the plan that fits your security needs
        </Typography>
        
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {plans.map((plan, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  ...(plan.popular && {
                    border: '2px solid',
                    borderColor: 'primary.main',
                    transform: 'scale(1.05)',
                  }),
                }}
              >
                {plan.popular && (
                  <Chip
                    icon={<AutoAwesome />}
                    label="Most Popular"
                    color="primary"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                    }}
                  />
                )}
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: plan.popular ? 4 : 2 }}>
                  <Typography variant="h4" component="h3" gutterBottom>
                    {plan.title}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="h3" component="span" color="primary">
                      {plan.price}
                    </Typography>
                    <Typography variant="h6" component="span" color="text.secondary">
                      {plan.period}
                    </Typography>
                  </Box>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {plan.description}
                  </Typography>
                  
                  <Box sx={{ mb: 3 }}>
                    {plan.features.map((feature, featureIndex) => (
                      <Box key={featureIndex} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <CheckCircleRounded sx={{ color: 'success.main', mr: 1, fontSize: 20 }} />
                        <Typography variant="body2">{feature}</Typography>
                      </Box>
                    ))}
                  </Box>
                  
                  <Button
                    variant={plan.popular ? 'contained' : 'outlined'}
                    size="large"
                    fullWidth
                    sx={{ mt: 'auto' }}
                  >
                    {plan.title === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

