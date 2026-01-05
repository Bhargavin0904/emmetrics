import React from 'react'
import './WhyChooseUs.css'
import { Grid, Paper, Typography, Box } from '@mui/material'

const ITEMS = [
  {
    title: 'Built for Construction',
    desc: 'Workflows, terminology, and reports designed specifically for project and material-driven businesses.',
  },
  {
    title: 'Real‑Time Cost Visibility',
    desc: 'Track expenses, measurements, and material usage live so you catch overruns before they become problems.',
  },
  {
    title: 'Faster, Cleaner Billing',
    desc: 'Generate site-wise bills, client invoices, and summaries in a few clicks with accurate, auditable data.',
  },
  {
    title: 'Secure, Role‑Based Access',
    desc: 'Give owners, site engineers, and accountants only the access they need with detailed activity history.',
  },
]

export default function WhyChooseUs() {
  return (
    <Grid container spacing={3} className="why-grid">
      {ITEMS.map((it) => (
        <Grid item xs={12} md={3} key={it.title}>
          <Paper elevation={1} sx={{ p: 2 }} className="why-item">
            <Typography variant="h6">{it.title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>{it.desc}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  )
}
