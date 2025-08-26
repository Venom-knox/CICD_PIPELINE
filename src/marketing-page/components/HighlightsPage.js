import * as React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import {
  AutoFixHighRounded,
  ConstructionRounded,
  QueryStatsRounded,
  SettingsSuggestRounded,
  SupportAgentRounded,
  ThumbUpAltRounded,
} from '@mui/icons-material';

const highlights = [
  {
    icon: <AutoFixHighRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Automated Fixes',
    description: 'Automatically fix common security vulnerabilities with AI-powered suggestions.',
  },
  {
    icon: <ConstructionRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Infrastructure Security',
    description: 'Secure your infrastructure with automated compliance checks and monitoring.',
  },
  {
    icon: <QueryStatsRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Advanced Analytics',
    description: 'Get detailed insights into your security posture with comprehensive reporting.',
  },
  {
    icon: <SettingsSuggestRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Smart Configuration',
    description: 'Intelligent configuration management that adapts to your security needs.',
  },
  {
    icon: <SupportAgentRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: '24/7 Support',
    description: 'Round-the-clock expert support to help you maintain security excellence.',
  },
  {
    icon: <ThumbUpAltRounded sx={{ fontSize: 40, color: 'primary.main' }} />,
    title: 'Proven Results',
    description: 'Trusted by thousands of organizations worldwide for their security needs.',
  },
];

export default function HighlightsPage() {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Highlights
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          Key features that set DevSecOps apart from the competition
        </Typography>
        
        <Grid container spacing={3} sx={{ mt: 4 }}>
          {highlights.map((highlight, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ mb: 2 }}>
                    {highlight.icon}
                  </Box>
                  <Typography gutterBottom variant="h6" component="h3">
                    {highlight.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {highlight.description}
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

