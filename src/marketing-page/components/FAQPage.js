import * as React from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';

const faqs = [
  {
    question: 'What is DevSecOps?',
    answer: 'DevSecOps is a security-first approach to software development that integrates security practices throughout the entire development lifecycle, from planning to deployment and maintenance.',
  },
  {
    question: 'How does DevSecOps improve security?',
    answer: 'By integrating security early in the development process, DevSecOps helps identify and fix vulnerabilities before they reach production, reducing security risks and compliance issues.',
  },
  {
    question: 'What tools and integrations does DevSecOps support?',
    answer: 'DevSecOps supports popular CI/CD tools like Jenkins, GitLab CI, GitHub Actions, and integrates with security scanning tools, compliance checkers, and monitoring platforms.',
  },
  {
    question: 'Is DevSecOps suitable for small teams?',
    answer: 'Yes! DevSecOps scales from small teams to enterprise organizations. Our Starter plan is perfect for small teams getting started with security automation.',
  },
  {
    question: 'How quickly can I implement DevSecOps?',
    answer: 'Implementation can begin immediately with our pre-built templates and integrations. Most teams see results within the first week of deployment.',
  },
  {
    question: 'What kind of support do you provide?',
    answer: 'We provide comprehensive support including documentation, tutorials, community forums, and direct support channels depending on your plan. Enterprise customers get dedicated support.',
  },
  {
    question: 'Can I use DevSecOps with existing security tools?',
    answer: 'Absolutely! DevSecOps is designed to work alongside your existing security infrastructure and can integrate with most popular security tools and platforms.',
  },
  {
    question: 'What compliance standards does DevSecOps support?',
    answer: 'We support major compliance standards including SOC 2, ISO 27001, GDPR, HIPAA, and many others. Our platform helps automate compliance checks and reporting.',
  },
];

export default function FAQPage() {
  const [expanded, setExpanded] = React.useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="md">
        <Typography variant="h2" component="h1" align="center" gutterBottom>
          Frequently Asked Questions
        </Typography>
        <Typography variant="h5" component="h2" align="center" color="text.secondary" paragraph>
          Find answers to common questions about DevSecOps
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          {faqs.map((faq, index) => (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleChange(`panel${index}`)}
              sx={{ mb: 2 }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls={`panel${index}bh-content`}
                id={`panel${index}bh-header`}
              >
                <Typography variant="h6" component="h3">
                  {faq.question}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body1" color="text.secondary">
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
        
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="h6" gutterBottom>
            Still have questions?
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Contact our support team for personalized assistance
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

