# AI Object Detection System - Frontend

A modern, high-tech frontend application for image and video object detection with real-time camera capture capabilities.

## Features

- 🔐 **Secure Login System** - Beautiful login page with authentication flow
- 📸 **Image/Video Upload** - Drag & drop or click to upload files
- 📷 **Camera Capture** - Real-time camera access for instant image capture
- 🎯 **Object Detection** - Display detection results with bounding boxes and labels
- 📊 **Performance Statistics** - View processing time, accuracy, and detection counts
- 📦 **Batch Processing** - Upload and process multiple files at once
- 🎨 **Modern UI** - High-tech design with animations and glassmorphism effects

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with animations

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
src/
├── pages/
│   ├── Login.jsx          # Login page component
│   ├── Login.css          # Login page styles
│   ├── Detection.jsx      # Main detection page
│   └── Detection.css      # Detection page styles
├── components/
│   ├── ResultsDisplay.jsx # Results visualization component
│   ├── ResultsDisplay.css
│   ├── PerformanceStats.jsx # Performance statistics component
│   └── PerformanceStats.css
├── App.jsx                # Main app component with routing
├── App.css                # App-level styles
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Usage

### Login
- Enter any username and password (demo mode)
- Click "Access System" to proceed

### Detection Page
1. **Single Mode:**
   - Upload an image or video file
   - Or use the camera to capture an image
   - Click "Run Detection" to process

2. **Batch Mode:**
   - Toggle to "Batch" mode
   - Select multiple files
   - Click "Run Detection" to process all files

### Results
- View detected objects with bounding boxes
- See confidence scores and labels
- Check performance statistics
- Review processing times

## Backend Integration

The frontend is configured to connect to a backend API at `http://localhost:8000/api/detect`.

**Expected API Endpoint:**
- **URL:** `POST /api/detect`
- **Body:** `FormData` with `file` field
- **Response:**
```json
{
  "detections": [
    {
      "label": "person",
    "confidence": 0.95,
      "bbox": [0.1, 0.2, 0.3, 0.4]
    }
  ],
  "processing_time": "0.123",
  "image_size": {
    "width": 1920,
    "height": 1080
  }
}
```

**Note:** If the backend is not available, the app will generate mock results for demonstration purposes.

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Colors
Edit CSS variables in `src/index.css`:
```css
:root {
  --primary: #00d4ff;
  --secondary: #7b2cbf;
  --accent: #ff006e;
  /* ... */
}
```

### API Endpoint
Update the API URL in `src/pages/Detection.jsx`:
```javascript
const response = await axios.post('YOUR_API_URL', formData, {
  // ...
})
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

