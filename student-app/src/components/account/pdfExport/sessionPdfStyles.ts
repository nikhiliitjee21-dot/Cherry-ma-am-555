/**
 * Dark blackboard print and screen CSS styles for Session PDF export.
 */
export const sessionPdfStyles = `
  body {
    font-family: 'Inter', system-ui, sans-serif;
    color: #f1f5f9;
    line-height: 1.6;
    margin: 0;
    padding: 30px;
    background-color: #041411;
  }
  .book-container {
    max-width: 860px;
    margin: 0 auto;
    background: #061c18;
    border: 1.5px solid rgba(245, 158, 11, 0.25);
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.4);
  }
  .print-header {
    border-bottom: 2px solid #f59e0b;
    padding-bottom: 16px;
    margin-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .print-title {
    font-family: 'Space Grotesk', sans-serif;
    color: #ffffff;
    font-size: 20px;
    font-weight: 850;
    letter-spacing: -0.5px;
    margin: 0;
    text-transform: uppercase;
  }
  .print-subtitle {
    color: #fbbf24;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin: 4px 0 0 0;
  }
  .print-brand {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    font-size: 11px;
    color: #061c18;
    background-color: #f59e0b;
    padding: 6px 14px;
    border-radius: 8px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .meta-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    background-color: rgba(245, 158, 11, 0.05);
    padding: 18px;
    border-radius: 12px;
    margin-bottom: 30px;
    border: 1px solid rgba(245, 158, 11, 0.15);
  }
  .meta-item {
    display: flex;
    flex-direction: column;
  }
  .meta-label {
    font-size: 9px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    color: #94a3b8;
    font-weight: 700;
    letter-spacing: 0.5px;
  }
  .meta-value {
    font-size: 12px;
    font-weight: 700;
    color: #ffffff;
    margin-top: 2px;
  }
  .block-math-pdf-container {
    background: rgba(255,255,255,0.04);
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
    overflow-x: auto;
    border-left: 3.5px solid #f59e0b;
    text-align: center;
    box-shadow: inset 0 1px 4px rgba(0,0,0,0.2);
  }
  .block-math-pdf-container .katex-display {
    margin: 0;
  }
  .def-pdf-card {
    border-left: 4px solid #f59e0b;
    background-color: rgba(255,255,255,0.03);
    padding: 12px;
    border-radius: 0 8px 8px 0;
    margin: 12px 0;
  }
  .def-pdf-label {
    display: block;
    font-weight: 800;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 11px;
    color: #fbbf24;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 2px;
  }
  .def-pdf-detail {
    font-size: 12px;
    color: #e2e8f0;
  }
  .heading-pdf {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 13px;
    color: #fbbf24;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    padding-bottom: 4px;
    margin-top: 20px;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .vector-diagram-pdf-card {
    margin: 16px auto;
    padding: 14px;
    background: #061c18 !important;
    border: 1.5px solid rgba(103, 232, 249, 0.4) !important;
    border-radius: 12px;
    text-align: center;
    page-break-inside: avoid;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .vector-diagram-pdf-card svg {
    max-height: 280px;
    max-width: 520px;
    width: 100%;
    height: auto;
    margin: 0 auto;
    display: block;
  }
  .print-footer {
    margin-top: 40px;
    border-top: 1px solid rgba(245, 158, 11, 0.2);
    padding-top: 16px;
    font-size: 10.5px;
    color: #cbd5e1;
    font-weight: 600;
    text-transform: uppercase;
    text-align: center;
    letter-spacing: 1px;
  }
  .action-panel {
    background: #082621;
    border: 1.5px dashed rgba(245, 158, 11, 0.3);
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: white;
  }
  .action-btn {
    background-color: #f59e0b;
    color: #061c18;
    border: none;
    padding: 10px 20px;
    font-size: 12px;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    border-radius: 8px;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: all 0.2s;
  }
  .action-btn:hover {
    background-color: #d97706;
    transform: translateY(-1px);
  }
  @media print {
    .no-print {
      display: none !important;
    }
    body {
      padding: 0;
      background-color: transparent;
      color: #000000 !important;
    }
    .book-container {
      border: none;
      padding: 0;
      box-shadow: none;
      background: transparent !important;
    }
    .print-header {
      border-bottom: 2px solid #0f766e !important;
    }
    .print-title {
      color: #1e293b !important;
    }
    .print-subtitle {
      color: #0f766e !important;
      font-weight: 800 !important;
    }
    .print-brand {
      border: 1.5px solid #0f766e !important;
      background-color: transparent !important;
      color: #0f766e !important;
    }
    .slide-header {
      color: #0f766e !important;
      border-bottom-color: #e2e8f0 !important;
    }
    .slide-title {
      color: #0f172a !important;
    }
    .meta-grid {
      background-color: #f1f5f9 !important;
      border: 1px solid #cbd5e1 !important;
    }
    .meta-value {
      color: #1e293b !important;
    }
    .meta-label {
      color: #64748b !important;
    }
    .parsed-latex-topic-content {
      background-color: #f8fafc !important;
      border: 1.5px solid #e2e8f0 !important;
      color: #1e293b !important;
      box-shadow: none !important;
    }
    .block-math-pdf-container {
      background: #f1f5f9 !important;
      border-left-color: #0f766e !important;
    }
    .heading-pdf {
      color: #0f766e !important;
      border-bottom-color: #cbd5e1 !important;
      font-weight: 800 !important;
    }
    .subheading-pdf {
      color: #0369a1 !important;
      font-weight: 700 !important;
    }
    .def-pdf-card {
      border-left-color: #0f766e !important;
    }
    .def-pdf-label {
      color: #0f766e !important;
    }
    .def-pdf-detail {
      color: #334155 !important;
    }
    .empty-topic-compact {
      background-color: #f8fafc !important;
      border-color: #cbd5e1 !important;
    }
    .empty-topic-compact .empty-topic-title {
      color: #475569 !important;
    }
    .empty-topic-compact .empty-topic-badge {
      color: #94a3b8 !important;
    }
    .vector-diagram-pdf-card {
      background: #061c18 !important;
      border: 1.5px solid #0284c7 !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
      page-break-inside: avoid !important;
    }
    .vector-diagram-pdf-card svg {
      display: block !important;
      max-height: 280px !important;
    }
    .print-footer {
      border-top-color: #cbd5e1 !important;
      color: #64748b !important;
    }
    body {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
  }
`;
