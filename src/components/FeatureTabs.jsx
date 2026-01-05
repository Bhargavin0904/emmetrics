import React, { useState } from 'react'
import './FeatureTabs.css'
import { Box, Typography } from '@mui/material'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

// Feature Icons
import DashboardIcon from '@mui/icons-material/Dashboard'
import GroupsIcon from '@mui/icons-material/Groups'
import InventoryIcon from '@mui/icons-material/Inventory'
import StraightenIcon from '@mui/icons-material/Straighten'
import AssessmentIcon from '@mui/icons-material/Assessment'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'

// images
import dash1 from '../assets/dashboard 1.jpg'
import dash2 from '../assets/dashboard 2.jpg'
import dash3 from '../assets/dashboard 3.jpg'
import dash4 from '../assets/dashboard 4.jpg'
import dash5 from '../assets/dashboard 5.jpg'
import dash6 from '../assets/dashboard 6.jpg'
import material1 from '../assets/material1.jpg'
import material2 from '../assets/material2.jpg'
import manpower1 from '../assets/manpower1.jpg'
import manpower2 from '../assets/manpower2.jpg'
import manpower3 from '../assets/manpower3.jpg'
import manpower4 from '../assets/manpower4.jpg'
import po1 from '../assets/po1.jpg'
import po2 from '../assets/po2.jpg'
import po3 from '../assets/po3.jpg'
import po4 from '../assets/po4.jpg'
import po5 from '../assets/po5.jpg'
import po6 from '../assets/po6.jpg'
import measurement1 from '../assets/measurement1.jpg'
import measurement2 from '../assets/measurement2.jpg'
import report1 from '../assets/report1.jpg'
import report2 from '../assets/report2.jpg'
import report3 from '../assets/report3.jpg'
import report4 from '../assets/report4.jpg'
import report5 from '../assets/report5.jpg'
import vendor1 from '../assets/vendor1.jpg'
import vendor2 from '../assets/vendor2.jpg'
import vendor3 from '../assets/vendor3.jpg'
import vendor4 from '../assets/vendor4.jpg'
import vendor5 from '../assets/vendor5.jpg'
import vendor6 from '../assets/vendor6.jpg'
import vendor7 from '../assets/vendor7.jpg'

const FEATURES = [
  { 
    id: 'dashboard', 
    Icon: <DashboardIcon className="dashboard-icon" />, 
    title: 'Dashboard', 
    description: 'Real-time visualizations and quick metrics to keep track of operations and expenses in one glance.', 
    images: [dash1, dash2, dash3, dash4, dash5, dash6] 
  },
  { 
    id: 'man-power', 
    Icon: <GroupsIcon className="manpower-icon" />, 
    title: 'Man Power', 
    description: 'Plan and monitor labour deployment across sites, log attendance, and track daily productivity and costs by crew.', 
    images: [manpower1, manpower2, manpower3, manpower4] 
  },
  { 
    id: 'material', 
    Icon: <InventoryIcon className="material-icon" />, 
    title: 'Material Management', 
    description: 'Track inventory levels, orders, and deliveries with barcode and batch control for accuracy.', 
    images: [material1, material2] 
  },
  { 
    id: 'measurements', 
    Icon: <StraightenIcon className="measurements-icon" />, 
    title: 'Measurements', 
    description: 'Log and monitor measurement data to ensure materials and work meet specifications.', 
    images: [measurement1, measurement2] 
  },
  { 
    id: 'reporting', 
    Icon: <AssessmentIcon className="reporting-icon" />, 
    title: 'Customisable Reports', 
    description: 'Generate actionable reports and export data to make faster, data-driven decisions.', 
    images: [report1, report2, report3, report4, report5] 
  },
  { 
    id: 'vendor-expense-tracking', 
    Icon: <ReceiptLongIcon className="vendor-icon" />, 
    title: 'Vendor Expense Tracking', 
    description: 'Record and predict daily expenses to keep budgets under control and spot trends early.', 
    images: [vendor1, vendor2, vendor3, vendor4, vendor5, vendor6, vendor7] 
  },
  { 
    id: 'purchase-orders', 
    Icon: <ShoppingCartIcon className="purchase-orders-icon" />, 
    title: 'Purchase Orders', 
    description: 'Manage vendor orders effectively to streamline procurement processes.', 
    images: [po1, po2, po3, po4, po5, po6] 
  },
]

export default function FeatureTabs() {
  const [activeTab, setActiveTab] = useState(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleTabChange = (e, value) => {
    setActiveTab(value)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    const totalImages = FEATURES[activeTab].images.length
    setCurrentImageIndex((prev) => (prev + 1) % totalImages)
  }

  const prevImage = () => {
    const totalImages = FEATURES[activeTab].images.length
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages)
  }

  const currentFeature = FEATURES[activeTab]
  const hasMultipleImages = currentFeature.images.length > 1

  return (
    <Box className="features-panel">
      <div className="feature-list" role="tablist" aria-label="Feature topics">
        {FEATURES.map((f, i) => (
          <button
            key={f.id}
            className={`feature-item ${i === activeTab ? 'active' : ''}`}
            onClick={(e) => handleTabChange(e, i)}
            aria-pressed={i === activeTab}
          >
            {/* --- CHANGE HERE: Icon is now rendered directly --- */}
            <span className="feature-icon-wrapper">{f.Icon}</span>
            <span className="feature-title">{f.title}</span>
          </button>
        ))}
      </div>

      <div className="feature-content">
        <div className="feature-copy">
          <h3>{currentFeature.title}</h3>
          <p className="lead">{currentFeature.description}</p>
        </div>

        <div className="feature-image-wrap">
          {hasMultipleImages && (
            <button className="slider-btn prev" onClick={prevImage} aria-label="Previous image">
              <ChevronLeftIcon />
            </button>
          )}

          <img className="feature-image" src={currentFeature.images[currentImageIndex]} alt={currentFeature.title} />

          {hasMultipleImages && (
            <button className="slider-btn next" onClick={nextImage} aria-label="Next image">
              <ChevronRightIcon />
            </button>
          )}

          {hasMultipleImages && (
            <div className="slider-dots" role="tablist" aria-label="Image pages">
              {currentFeature.images.map((_, idx) => (
                <button 
                  key={idx} 
                  className={`dot ${idx === currentImageIndex ? 'active' : ''}`} 
                  onClick={() => setCurrentImageIndex(idx)} 
                  aria-pressed={idx === currentImageIndex} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Box>
  )
}
