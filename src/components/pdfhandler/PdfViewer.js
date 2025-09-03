import React from 'react';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { toolbarPlugin } from '@react-pdf-viewer/toolbar';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/toolbar/lib/styles/index.css';
 
function PdfViewer({ fileUrl }) {
  // Use toolbar plugin to customize controls
  const toolbarPluginInstance = toolbarPlugin({
    // Customize toolbar buttons
    toolbarPluginProps: {
      layout: {
        switchThemeButton: false,
        openButton: false,
        fullScreenButton: false,
        downloadButton: true,
        zoomPopover: true,
        searchPopover: true,
      },
    },
  });

  const { Toolbar } = toolbarPluginInstance;

  return (
  <div className="flex-1 bg-white p-5 rounded-xl shadow-md">
    <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b border-gray-200 pb-2">
      Document Preview
    </h2>

    {/* Custom Toolbar */}
    <div className="mb-2">
      <Toolbar />
    </div>

    {/* PDF Viewer */}
    <div className="h-[80vh] overflow-auto border border-gray-300 rounded-lg">
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
        <Viewer fileUrl={fileUrl} plugins={[toolbarPluginInstance]} />
      </Worker>
    </div>
  </div>
);

}

export default PdfViewer;
