import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { AppBar, Toolbar, IconButton, Drawer, List, ListItemButton, ListItemText, Box, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import NAV_ITEMS from '../data/navItems'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const [openMenus, setOpenMenus] = useState({})

  function toggleMenu(title) {
    setOpenMenus((p) => ({ ...p, [title]: !p[title] }))
  }

  function handleAnchorClick(e, href) {
    if (!href) return
    if (href.startsWith('#')) {
      e.preventDefault()
      const id = href.slice(1)
      const el = document.getElementById(id)
      const header = document.querySelector('.site-header')
      const headerHeight = header ? header.offsetHeight : 72
      if (el) {
        const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
        window.scrollTo({ top, behavior: 'smooth' })
        setMobileOpen(false)
      } else if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setMobileOpen(false)
      }
    }
  }

  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href).filter(Boolean).map((h) => h.replace(/^#/, ''))
    NAV_ITEMS.forEach((i) => { i.children?.forEach((c) => { if (c.href && c.href.startsWith('#')) ids.push(c.href.replace(/^#/, '')) }) })
    const uniqueIds = Array.from(new Set(ids))
    const observers = []

    uniqueIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveId(id) }) },
        { root: null, threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  function isActive(h) {
    if (!h) return false
    if (!h.startsWith('#')) return false
    return activeId === h.replace(/^#/, '')
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} className="site-header">
      <Toolbar className="nav-inner" sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <a className="brand" href="#home" onClick={(e) => handleAnchorClick(e, '#home')}>
            <Typography component="span" sx={{ fontWeight: 800 }} className="brand-primary">Em</Typography>
            <Typography component="span" sx={{ ml: 0.5 }}>metrics</Typography>
          </a>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' } }} className="main-nav">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.title} className={item.children ? 'has-children' : ''}>
                <a
                  href={item.href || '#'}
                  className={`nav-btn ${isActive(item.href) ? 'active' : ''}`}
                  onClick={(e) => { if (item.children && item.children.length) { e.preventDefault(); toggleMenu(item.title) } else handleAnchorClick(e, item.href) }}
                >
                  {item.title}
                </a>

                {item.children && (
                  <ul className={`submenu ${openMenus[item.title] ? 'open' : ''}`}>
                    {item.children.map((c) => (
                      <li key={c.title}><a href={c.href} onClick={(e) => handleAnchorClick(e, c.href)}>{c.title}</a></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Box>

        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <IconButton edge="end" color="inherit" aria-label="menu" onClick={() => setMobileOpen(true)}>
            <MenuIcon />
          </IconButton>
        </Box>

        <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
          <Box sx={{ width: 260, p: 2 }} role="presentation">
            <List>
              {NAV_ITEMS.map((item) => (
                <ListItemButton key={item.title} onClick={(e) => { if (item.children) { toggleMenu(item.title) } else { handleAnchorClick(e, item.href) } }}>
                  <ListItemText primary={item.title} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  )
}
