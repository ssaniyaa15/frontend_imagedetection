import { useRef, useEffect } from 'react'
import './ResultsDisplay.css'

const ResultsDisplay = ({ results, preview, uploadedFiles }) => {
  const canvasRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    if (results && preview && !results.batch && imageRef.current) {
      drawBoundingBoxes()
    }
  }, [results, preview])

  const drawBoundingBoxes = () => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image || !results?.result) return

    const ctx = canvas.getContext('2d')
    const rect = image.getBoundingClientRect()
    
    canvas.width = rect.width
    canvas.height = rect.height

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw bounding boxes
    if (results.result.detections) {
      results.result.detections.forEach((detection, index) => {
        const [x, y, width, height] = detection.bbox
        const scaleX = canvas.width / (results.result.image_size?.width || 1920)
        const scaleY = canvas.height / (results.result.image_size?.height || 1080)

        const boxX = x * scaleX
        const boxY = y * scaleY
        const boxWidth = width * scaleX
        const boxHeight = height * scaleY

        // Draw bounding box
        ctx.strokeStyle = getColorForLabel(detection.label, index)
        ctx.lineWidth = 3
        ctx.strokeRect(boxX, boxY, boxWidth, boxHeight)

        // Draw label background
        const labelText = `${detection.label} ${(parseFloat(detection.confidence) * 100).toFixed(1)}%`
        ctx.font = 'bold 14px Inter, sans-serif'
        const textMetrics = ctx.measureText(labelText)
        const textWidth = textMetrics.width
        const textHeight = 20

        ctx.fillStyle = getColorForLabel(detection.label, index)
        ctx.fillRect(boxX, boxY - textHeight, textWidth + 10, textHeight)

        // Draw label text
        ctx.fillStyle = '#ffffff'
        ctx.fillText(labelText, boxX + 5, boxY - 5)
      })
    }
  }

  const getColorForLabel = (label, index) => {
    const colors = [
      '#00d4ff',
      '#7b2cbf',
      '#ff006e',
      '#00ff88',
      '#ffb800',
      '#ff3366',
      '#00ffff',
      '#ff00ff'
    ]
    return colors[index % colors.length]
  }

  if (results.batch) {
    return (
      <div className="results-display">
        <div className="results-header">
          <h2>Batch Detection Results</h2>
          <span className="batch-badge">{results.results.length} files</span>
        </div>
        <div className="batch-results">
          {results.results.map((item, idx) => (
            <div key={idx} className="batch-result-item">
              <div className="batch-item-header">
                <h3>{item.file}</h3>
                <span className="detection-count">
                  {item.result.detections?.length || 0} detections
                </span>
              </div>
              <div className="detections-list">
                {item.result.detections?.map((detection, detIdx) => (
                  <div key={detIdx} className="detection-item">
                    <div className="detection-label">
                      <span 
                        className="label-color" 
                        style={{ backgroundColor: getColorForLabel(detection.label, detIdx) }}
                      ></span>
                      <span className="label-name">{detection.label}</span>
                    </div>
                    <div className="detection-confidence">
                      {(parseFloat(detection.confidence) * 100).toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
              {item.result.processing_time && (
                <div className="processing-time">
                  Processed in {item.result.processing_time}s
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="results-display">
      <div className="results-header">
        <h2>Detection Results</h2>
        {results.result.detections && (
          <span className="detection-badge">
            {results.result.detections.length} object(s) detected
          </span>
        )}
      </div>

      {preview && results.result && (
        <div className="image-results">
          <div className="image-container">
            <img 
              ref={imageRef}
              src={preview} 
              alt="Detection result" 
              className="result-image"
              onLoad={drawBoundingBoxes}
            />
            <canvas 
              ref={canvasRef}
              className="bounding-box-canvas"
            />
          </div>
        </div>
      )}

      <div className="detections-list">
        {results.result.detections?.map((detection, index) => (
          <div key={index} className="detection-item">
            <div className="detection-label">
              <span 
                className="label-color" 
                style={{ backgroundColor: getColorForLabel(detection.label, index) }}
              ></span>
              <span className="label-name">{detection.label}</span>
            </div>
            <div className="detection-info">
              <div className="detection-confidence">
                <span className="confidence-label">Confidence:</span>
                <span className="confidence-value">
                  {(parseFloat(detection.confidence) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="detection-bbox">
                <span className="bbox-label">BBox:</span>
                <span className="bbox-value">
                  [{detection.bbox.map(v => v.toFixed(2)).join(', ')}]
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {results.result.processing_time && (
        <div className="processing-info">
          <div className="info-item">
            <span className="info-label">Processing Time:</span>
            <span className="info-value">{results.result.processing_time}s</span>
          </div>
          {results.result.image_size && (
            <div className="info-item">
              <span className="info-label">Image Size:</span>
              <span className="info-value">
                {results.result.image_size.width} × {results.result.image_size.height}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ResultsDisplay

