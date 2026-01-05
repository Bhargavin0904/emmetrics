import React from 'react'
import { Box, Container, Typography } from '@mui/material'

const Footer = () => (
  <Box component="footer" sx={{ background: '#0f1724', color: '#c7d2fe', py: 4, mt: 0 }}>
    <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', gap: 3, alignItems: 'center' }}>
      <Box>
        <a className="brand" href="#home">
          <Typography component="span" sx={{ fontWeight: 800 }} className="brand-primary">Em</Typography>
          <Typography component="span" sx={{ ml: 0.5 }}>metrics</Typography>
        </a>
        <Typography sx={{ opacity: 0.85, mt: 1 }}>© {new Date().getFullYear()} Emmetrics — All rights reserved</Typography>
      </Box>
      <Typography sx={{ opacity: 0.85 }}>Terms · Privacy · Contact</Typography>
    </Container>
  </Box>
)

export default Footer
