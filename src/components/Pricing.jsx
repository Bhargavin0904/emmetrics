import React from 'react'
import { Grid, Card, CardContent, Typography, Button, Box } from '@mui/material'
import './Pricing.css'

const PLANS = [
  {
    id: 'basic',
    title: 'Basic Plan',
    price: '999',
    period: 'Per month · billed quarterly',
    features: [
      'Up to 3 active projects',
      'Basic expense and material tracking',
      'Standard dashboards and reports',
      'Email support during business hours',
    ],
  },
  {
    id: 'pro',
    title: 'Pro Plan',
    price: '1,999',
    period: 'Per month · billed quarterly',
    features: [
      'Up to 10 active projects',
      'Advanced material & measurement logs',
      'Client billing and GST-ready summaries',
      'Role-based access for site, office, and finance teams',
      'Priority email & phone support',
    ],
    best: true,
  },
  {
    id: 'plus',
    title: 'Plus Plan',
    price: '3,499',
    period: 'Per month · billed annually',
    features: [
      'Unlimited projects and sites',
      'Custom approval workflows & integrations',
      'Dedicated onboarding and data migration',
      'Custom reports and export formats',
      'Dedicated account manager',
    ],
  },
]

export default function Pricing() {
  return (
    <Box className="pricing-wrap">
      <Grid container spacing={3} className="pricing-inner">
        {PLANS.map((p) => (
          <Grid item key={p.id} xs={12} md={4}>
            <Card sx={{ position: 'relative' }} className={`plan ${p.best ? 'best' : ''}`}>
              {p.best && <Box className="ribbon" sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'primary.main', color: 'white', px: 1, borderRadius: 1 }}>Most Popular</Box>}
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
                <Typography variant="h4" sx={{ mt: 1 }}>₹<span className="amount">{p.price}</span></Typography>
                <Typography variant="caption" display="block">{p.period}</Typography>
                <Button variant="contained" sx={{ mt: 2 }}>Select</Button>

                <div className="plan-features" style={{ marginTop: 12 }}>
                  <ul>
                    {p.features.map((f) => (<li key={f}>{f}</li>))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
