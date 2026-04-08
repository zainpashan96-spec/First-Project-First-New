import React from 'react'
import './Analytics_Main.css';

const AnalyticsMain = () => {
  let analytics = [
    ['245K', 'Total Views'],
    ['3.2K', 'Subscribers'],
    ['9.1%', 'Avg CTR'],
    ['€456', 'Revenue'],
  ]
  return (
    <div className='analytics'>
      <div className='analytics_section_header'>
        <h1>Analytics</h1>
        <p>Track your channel performance</p>
      </div>

      <div className='analytics_container'>
        {analytics.map((item, index) => (
          <div className='analytics_item' key={index}>
            <h2>{item[0]}</h2>
            <p>{item[1]}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AnalyticsMain;
