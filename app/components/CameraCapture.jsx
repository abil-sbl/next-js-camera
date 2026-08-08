'use client';

import { useRef, useState } from 'react';
import stlye from './CameraCapture.css';

export default function CameraCapture() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const stopCamera = () => {
    videoRef.current.srcObject.getTracks().forEach(track => track.stop());
  };

  const capturePhoto = () => {
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    canvasRef.current.getContext('2d').drawImage(videoRef.current, 0, 0);
    setCapturedImage(canvasRef.current.toDataURL('image/png'));
  };

  const downloadPhoto = () => {
    const link = document.createElement('a');
    link.href = capturedImage;
    link.download = `photo-${Date.now()}.png`;
    link.click();
  };

  return (
    <div id="camera-container">
      <video id="camera-video" ref={videoRef} autoPlay muted playsInline />
      <canvas id="camera-canvas" ref={canvasRef} style={{ display: 'none' }} />
      {capturedImage && <img id="camera-captured" src={capturedImage} />}
      
      <button id="btn-start" onClick={startCamera}>Start Camera</button>
      <button id="btn-stop" onClick={stopCamera}>Stop Camera</button>
      <button id="btn-capture" onClick={capturePhoto}>Capture</button>
      {capturedImage && <button id="btn-download" onClick={downloadPhoto}>Download</button>}
    </div>
  );
}