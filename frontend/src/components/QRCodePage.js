/**
 * QR Code Component
 * 
 * This component generates a QR code that links to the visitor registration form.
 * When scanned, it opens the registration page.
 */

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './QRCodePage.css';

function QRCodePage() {
  // The URL that will be encoded in the QR code
  // Change this to match your deployment URL
  const registrationUrl = window.location.origin + '/visitor/register';

  /**
   * Download QR code as image
   */
  const downloadQRCode = () => {
    const svg = document.getElementById('qr-code-svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL('image/png');

      const downloadLink = document.createElement('a');
      downloadLink.download = 'visitor-registration-qr.png';
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="qr-page-container">
      <div className="qr-card">
        <h1>Visitor Registration QR Code</h1>
        <p className="qr-subtitle">
          Scan this QR code to register as a visitor
        </p>

        {/* QR Code Display */}
        <div className="qr-code-display">
          <QRCodeSVG
            id="qr-code-svg"
            value={registrationUrl}
            size={300}
            level="H"
            includeMargin={true}
          />
        </div>

        {/* URL Display */}
        <div className="url-display">
          <strong>Registration URL:</strong>
          <a href={registrationUrl} target="_blank" rel="noopener noreferrer">
            {registrationUrl}
          </a>
        </div>

        {/* Instructions */}
        <div className="instructions">
          <h3>Instructions:</h3>
          <ol>
            <li>Open your phone's camera app</li>
            <li>Point it at the QR code</li>
            <li>Tap the notification to open the registration form</li>
            <li>Fill in all required details</li>
            <li>Wait for approval from the admin</li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="qr-actions">
          <button onClick={downloadQRCode} className="btn-download">
            Download QR Code
          </button>
          <button onClick={() => window.print()} className="btn-print">
            Print QR Code
          </button>
        </div>

        {/* Additional Info */}
        <div className="qr-info">
          <p>
            <strong>Note:</strong> This QR code can be printed and placed at the hotel 
            entrance for visitors to scan and register themselves.
          </p>
        </div>
      </div>
    </div>
  );
}

export default QRCodePage;
