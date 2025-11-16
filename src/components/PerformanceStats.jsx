import './PerformanceStats.css'

const PerformanceStats = ({ results }) => {
  const calculateStats = () => {
    if (results.batch && results.results) {
      const totalFiles = results.results.length
      const totalDetections = results.results.reduce((sum, item) => 
        sum + (item.result.detections?.length || 0), 0
      )
      const avgProcessingTime = results.results.reduce((sum, item) => 
        sum + parseFloat(item.result.processing_time || 0), 0
      ) / totalFiles
      const successfulDetections = results.results.filter(item => 
        item.result.detections && item.result.detections.length > 0
      ).length
      const accuracy = (successfulDetections / totalFiles) * 100

      return {
        totalFiles,
        totalDetections,
        avgProcessingTime: avgProcessingTime.toFixed(3),
        accuracy: accuracy.toFixed(1),
        successfulDetections
      }
    } else if (results.result) {
      const detections = results.result.detections || []
      return {
        totalDetections: detections.length,
        processingTime: results.result.processing_time || 'N/A',
        accuracy: detections.length > 0 ? '100.0' : '0.0'
      }
    }
    return null
  }

  const stats = calculateStats()

  if (!stats) return null

  return (
    <div className="performance-stats">
      <div className="stats-header">
        <h3>Performance Statistics</h3>
      </div>
      <div className="stats-grid">
        {results.batch ? (
          <>
            <div className="stat-card">
              <div className="stat-icon files">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.totalFiles}</div>
                <div className="stat-label">Files Processed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon detections">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 9h6v6H9z"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.totalDetections}</div>
                <div className="stat-label">Total Detections</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon accuracy">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.accuracy}%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon time">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.avgProcessingTime}s</div>
                <div className="stat-label">Avg Processing Time</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="stat-card">
              <div className="stat-icon detections">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <path d="M9 9h6v6H9z"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.totalDetections}</div>
                <div className="stat-label">Objects Detected</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon time">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{stats.processingTime}s</div>
                <div className="stat-label">Processing Time</div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default PerformanceStats

