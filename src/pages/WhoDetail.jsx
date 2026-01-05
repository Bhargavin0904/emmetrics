import React from 'react'
import { useParams } from 'react-router-dom'

const WhoDetail = () => {
  const { role } = useParams()
  return (
    <main style={{ padding: '80px 20px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1>{role?.replace(/-/g, ' ')}</h1>
        <p>Information for <strong>{role}</strong> users. Replace with real content.</p>
      </div>
    </main>
  )
}

export default WhoDetail
