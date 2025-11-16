import { useState, useRef, useCallback } from 'react'
import axios from 'axios'
import './Detection.css'
import ResultsDisplay from '../components/ResultsDisplay'
import PerformanceStats from '../components/PerformanceStats'

const Detection = ({ onLogout }) => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [batchMode, setBatchMode] = useState(false)
  const [batchFiles, setBatchFiles] = useState([])
  
  const fileInputRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    if (batchMode) {
      setBatchFiles(files)
      setPreview(null)
    } else {
      const file = files[0]
      if (file) {
        setSelectedFile(file)
        setError(null)
        setResults(null)
        
        if (file.type.startsWith('image/')) {
          const reader = new FileReader()
          reader.onloadend = () => setPreview(reader.result)
          reader.readAsDataURL(file)
        } else if (file.type.startsWith('video/')) {
          const video = document.createElement('video')
          video.src = URL.createObjectURL(file)
          video.onloadedmetadata = () => {
            setPreview(video.src)
          }
        }
      }
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        } 
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsCameraActive(true)
      }
    } catch (err) {
      setError('Unable to access camera: ' + err.message)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setIsCameraActive(false)
  }

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current
      const video = videoRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0)
      
      canvas.toBlob((blob) => {
        const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' })
        setSelectedFile(file)
        const reader = new FileReader()
        reader.onloadend = () => setPreview(reader.result)
        reader.readAsDataURL(file)
        stopCamera()
      }, 'image/jpeg', 0.95)
    }
  }

  const processImage = async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    try {
      // Replace with your actual backend API endpoint
      const response = await axios.post('http://localhost:8000/api/detect', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (err) {
      // For demo purposes, generate mock results if backend is not available
      if (err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
        return generateMockResults()
      }
      throw err
    }
  }

  const generateMockResults = () => {
    // Mock detection results for demonstration
    const labels = ['person', 'car', 'bicycle', 'dog', 'cat', 'tree', 'building', 'traffic light']
    const mockDetections = []
    const numDetections = Math.floor(Math.random() * 5) + 3
    
    for (let i = 0; i < numDetections; i++) {
      mockDetections.push({
        label: labels[Math.floor(Math.random() * labels.length)],
        confidence: (Math.random() * 0.4 + 0.6).toFixed(2),
        bbox: [
          Math.random() * 0.6,
          Math.random() * 0.6,
          Math.random() * 0.3 + 0.1,
          Math.random() * 0.3 + 0.1
        ]
      })
    }
    
    return {
      detections: mockDetections,
      processing_time: (Math.random() * 0.5 + 0.1).toFixed(3),
      image_size: { width: 1920, height: 1080 }
    }
  }

  const handleDetect = async () => {
    if (!selectedFile && batchFiles.length === 0) {
      setError('Please select an image or video file')
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      if (batchMode && batchFiles.length > 0) {
        // Process batch files
        const batchResults = []
        for (const file of batchFiles) {
          const result = await processImage(file)
          batchResults.push({ file: file.name, result })
        }
        setResults({ batch: true, results: batchResults })
        setUploadedFiles(batchFiles.map(f => f.name))
      } else if (selectedFile) {
        const result = await processImage(selectedFile)
        setResults({ batch: false, result })
        setUploadedFiles([selectedFile.name])
      }
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to process image')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleReset = () => {
    setSelectedFile(null)
    setPreview(null)
    setResults(null)
    setError(null)
    setBatchFiles([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="detection-container">
      <header className="detection-header">
        <div className="header-content">
          <div className="header-left">
            <div className="logo-small">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7L12 12L22 7L12 2Z"/>
                <path d="M2 17L12 22L22 17"/>
                <path d="M2 12L12 17L22 12"/>
              </svg>
            </div>
            <h1>Object Detection System</h1>
          </div>
          <button onClick={onLogout} className="logout-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main className="detection-main">
        <div className="detection-layout">
          <div className="upload-section">
            <div className="section-card">
              <div className="section-header">
                <h2>Input Source</h2>
                <div className="mode-toggle">
                  <button 
                    className={!batchMode ? 'active' : ''}
                    onClick={() => setBatchMode(false)}
                  >
                    Single
                  </button>
                  <button 
                    className={batchMode ? 'active' : ''}
                    onClick={() => setBatchMode(true)}
                  >
                    Batch
                  </button>
                </div>
              </div>

              {!batchMode ? (
                <>
                  <div className="upload-area">
                    {preview ? (
                      <div className="preview-container">
                        {selectedFile?.type.startsWith('image/') ? (
                          <img src={preview} alt="Preview" className="preview-image" />
                        ) : (
                          <video src={preview} controls className="preview-video" />
                        )}
                        <button onClick={handleReset} className="remove-button">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <div className="upload-placeholder">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                          <polyline points="17 8 12 3 7 8"/>
                          <line x1="12" y1="3" x2="12" y2="15"/>
                        </svg>
                        <p>Upload Image or Video</p>
                        <span>Drag & drop or click to browse</span>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileSelect}
                      className="file-input"
                    />
                  </div>

                  <div className="camera-section">
                    {!isCameraActive ? (
                      <button onClick={startCamera} className="camera-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                          <circle cx="12" cy="13" r="4"/>
                        </svg>
                        Capture from Camera
                      </button>
                    ) : (
                      <div className="camera-preview">
                        <video ref={videoRef} autoPlay playsInline className="camera-video" />
                        <div className="camera-controls">
                          <button onClick={captureImage} className="capture-button">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                              <circle cx="12" cy="12" r="10"/>
                            </svg>
                          </button>
                          <button onClick={stopCamera} className="stop-button">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                              <rect x="6" y="6" width="12" height="12"/>
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                    <canvas ref={canvasRef} style={{ display: 'none' }} />
                  </div>
                </>
              ) : (
                <div className="batch-upload">
                  <div className="upload-placeholder">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                    <p>Upload Multiple Files</p>
                    <span>Select multiple images/videos</span>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    onChange={handleFileSelect}
                    className="file-input"
                  />
                  {batchFiles.length > 0 && (
                    <div className="batch-files">
                      <p className="batch-count">{batchFiles.length} file(s) selected</p>
                      <button onClick={() => {
                        setBatchFiles([])
                        if (fileInputRef.current) fileInputRef.current.value = ''
                      }} className="clear-batch">
                        Clear
                      </button>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <div className="error-banner">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              <button 
                onClick={handleDetect} 
                className={`detect-button ${isProcessing ? 'processing' : ''}`}
                disabled={isProcessing || (!selectedFile && batchFiles.length === 0)}
              >
                {isProcessing ? (
                  <>
                    <span className="spinner"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                    Run Detection
                  </>
                )}
              </button>
            </div>

            {results && <PerformanceStats results={results} />}
          </div>

          <div className="results-section">
            {results && (
              <ResultsDisplay 
                results={results} 
                preview={preview}
                uploadedFiles={uploadedFiles}
              />
            )}
            {!results && (
              <div className="results-placeholder">
                <div className="placeholder-content">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M9 9h6v6H9z"/>
                    <path d="M21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
                  </svg>
                  <h3>Detection Results</h3>
                  <p>Upload an image or video and click "Run Detection" to see results here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Detection

