import * as React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
} from '@mui/material';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of DevSecOps: AI-Powered Security',
    excerpt: 'Discover how artificial intelligence is revolutionizing security practices in modern development pipelines.',
    image: 'https://devops.com/wp-content/uploads/2025/05/AI-DevSecOps-Diagram-040125.png',
    category: 'Technology',
    date: '2024-01-15',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Implementing Zero Trust in Your CI/CD Pipeline',
    excerpt: 'Learn the best practices for implementing zero trust security principles in your continuous integration and deployment workflows.',
    image: 'https://www.softwebsolutions.com/wp-content/uploads/2024/04/genai-kill-devsecops.png',
    category: 'Security',
    date: '2024-01-10',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'Compliance Automation: From Manual to Automated',
    excerpt: 'How to automate compliance checks and reduce the burden of manual security audits in your development process.',
    image: 'https://media.licdn.com/dms/image/v2/D4D12AQH-f7nsjVuamA/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1722785538052?e=2147483647&v=beta&t=Gk4q3n9ZED8c4YXxaBSSEPWhOs_crZWU92NuJQOoAdg',
    category: 'Compliance',
    date: '2024-01-05',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Building a Security-First Development Culture',
    excerpt: 'Practical strategies for fostering a security-conscious mindset across your entire development team.',
    image: 'https://secops.group/wp-content/uploads/2022/11/dev-secops.jpg',
    category: 'Culture',
    date: '2023-12-28',
    readTime: '7 min read',
  },
  {
    id: 5,
    title: 'Vulnerability Management in Modern Applications',
    excerpt: 'Comprehensive guide to identifying, prioritizing, and remediating security vulnerabilities in your applications.',
    image: 'https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/solutions_devsecops_devsecops-in-azure?resMode=sharp2&op_usm=1.5,0.65,15,0&wid=1920&hei=1227&qlt=100&fit=constrain',
    category: 'Security',
    date: '2023-12-20',
    readTime: '10 min read',
  },
  {
    id: 6,
    title: 'Integration Strategies for Security Tools',
    excerpt: 'Best practices for integrating various security tools and creating a unified security monitoring platform.',
    image: 'https://www.xenonstack.com/hubfs/devsecops-pipeline.png',
    category: 'Integration',
    date: '2023-12-15',
    readTime: '6 min read',
  },
];

export default function BlogPage() {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Blog
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          Insights, tips, and best practices from the DevSecOps community
        </Typography>
        
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {blogPosts.map((post) => (
            <Grid item xs={12} md={6} lg={4} key={post.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={post.image}
                  alt={post.title}
                />
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box sx={{ mb: 2 }}>
                    <Chip 
                      label={post.category} 
                      size="small" 
                      color="primary" 
                      sx={{ mr: 1 }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {post.date} • {post.readTime}
                    </Typography>
                  </Box>
                  
                  <Typography gutterBottom variant="h6" component="h3" sx={{ flexGrow: 1 }}>
                    {post.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flexGrow: 1 }}>
                    {post.excerpt}
                  </Typography>
                  
                  <Button 
                    variant="outlined" 
                    size="small"
                    sx={{ mt: 'auto', alignSelf: 'flex-start' }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button variant="contained" size="large">
            Load More Articles
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

