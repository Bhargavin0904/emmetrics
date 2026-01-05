import React from 'react'
import './GetStartedForm.css'
import { Box, TextField, Button, MenuItem, Select, InputLabel, FormControl } from '@mui/material'

const SERVICES = [
  'Free Consultation',
  'Project Management',
  'Operational Consulting',
  'Corporate Strategy',
]

export default function GetStartedForm() {
  const [service, setService] = React.useState(SERVICES[0])

  return (
    <Box sx={{ py: 4 }} className="getstarted-panel">
      <Box sx={{ maxWidth: 900, mx: 'auto', p: 2 }} className="getstarted-inner container">
        <h2 className="gs-heading">Get a Free Consultation</h2>
        <Box component="form" onSubmit={(e) => { e.preventDefault(); alert('Thanks — form submitted (demo).') }} sx={{ display: 'grid', gap: 2 }}>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="First name" name="first" required fullWidth />
            <TextField label="Last name" name="last" required fullWidth />
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="Email" name="email" type="email" required fullWidth />
            <TextField label="Subject" name="subject" fullWidth />
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField label="Company Name" name="company" fullWidth />
            <TextField label="Phone Number" name="phone" type="tel" fullWidth />
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <FormControl fullWidth>
              <InputLabel id="service-label">Services</InputLabel>
              <Select labelId="service-label" value={service} label="Services" onChange={(e) => setService(e.target.value)}>
                {SERVICES.map((s) => (<MenuItem key={s} value={s}>{s}</MenuItem>))}
              </Select>
            </FormControl>
            <TextField label="Subject" name="subject2" fullWidth />
          </Box>

          <TextField label="Message" name="message" multiline rows={4} fullWidth />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="contained">Request Consultation</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
