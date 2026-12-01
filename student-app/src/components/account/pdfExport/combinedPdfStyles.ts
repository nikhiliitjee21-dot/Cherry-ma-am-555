/**
 * Print and screen CSS styles for Combined PDF / Lecture Book export.
 */
export const combinedPdfStyles = `
  body {
    font-family: 'Inter', system-ui, sans-serif;
    color: #1e293b; line-height: 1.6;
    margin: 0; padding: 30px;
    background-color: #f8fafc;
  }
  .book-container {
    max-width: 840px; margin: 0 auto;
    background: #ffffff; border: 1px solid #e2e8f0;
    border-radius: 20px; padding: 40px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
  }
  .print-header {
    border-bottom: 2px solid #0f766e;
    padding-bottom: 16px; margin-bottom: 24px;
    display: flex; justify-content: space-between; align-items: center;
  }
  .print-title {
    font-family: 'Space Grotesk', sans-serif;
    color: #0f3c42; font-size: 21px; font-weight: 850;
    letter-spacing: -0.5px; margin: 0; text-transform: uppercase;
  }
  .print-subtitle {
    color: #0d9488; font-size: 11px; font-weight: 700;
    text-transform: uppercase; letter-spacing: 1.5px; margin: 4px 0 0 0;
  }
  .print-brand {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800; font-size: 11px; color: #0f766e;
    border: 2px solid #0f766e; padding: 6px 12px;
    border-radius: 10px; text-transform: uppercase;
    letter-spacing: 1px; background: #f0fdfa;
  }
  .meta-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 12px; background: #f1f5f9; border: 1px solid #e2e8f0;
    border-radius: 12px; padding: 12px 18px; margin-bottom: 30px;
    font-size: 11px;
  }
  .meta-item {
    display: flex; flex-direction: column; text-align: left;
  }
  .meta-label {
    color: #64748b; font-weight: 700;
    text-transform: uppercase; font-size: 9px; letter-spacing: 0.8px;
  }
  .meta-value {
    color: #0f172a; font-weight: 700; margin-top: 2px;
  }
  .instructions-box {
    background-color: #fffbeb; border: 1px solid #fef3c7;
    border-left: 4px solid #f59e0b; border-radius: 8px;
    padding: 12px 16px; margin-bottom: 24px;
    text-align: left; font-size: 11.5px; color: #78350f;
  }
  .pdf-page-wrapper {
    page-break-after: always; border: 1px solid #e2e8f0;
    border-radius: 16px; padding: 24px; margin-bottom: 30px;
    background: #ffffff;
  }
  .pdf-page-wrapper:last-child {
    page-break-after: avoid; margin-bottom: 0;
  }
  .slide-header {
    display: flex; justify-content: space-between; align-items: center;
    border-bottom: 1px solid #f1f5f9; padding-bottom: 10px;
    margin-bottom: 16px; font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px; color: #0d9488; font-weight: bold;
  }
  .slide-number {
    background: rgba(13, 148, 136, 0.1); color: #0f766e;
    padding: 2px 8px; border-radius: 4px;
  }
  .slide-time { color: #64748b; }
  .slide-title {
    font-family: 'Space Grotesk', sans-serif;
    color: #0f3c42; font-size: 16.5px; font-weight: 800;
    margin: 0 0 16px 0; text-align: left;
  }
  .chalkboard-frame-container {
    background: #0c201a; border-radius: 12px; padding: 8px;
    aspect-ratio: 16 / 9; display: flex; align-items: center;
    justify-content: center; border: 3px solid #0a2d24;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    margin-bottom: 16px; overflow: hidden;
  }
  .chalkboard-image {
    width: 100%; height: 105%; object-fit: contain; border-radius: 8px;
  }
  .no-image-placeholder {
    color: #10b981; font-family: 'JetBrains Mono', monospace; font-size: 11px;
  }
  .slide-notes-card {
    background: #f0fdfa; border-left: 4px solid #0d9488;
    border-radius: 4px 12px 12px 4px; padding: 12px 16px; text-align: left;
  }
  .notes-badge {
    font-family: 'JetBrains Mono', monospace; color: #0d9488;
    font-size: 9px; font-weight: bold; letter-spacing: 0.5px; margin-bottom: 4px;
  }
  .notes-text {
    font-size: 11.5px; color: #334155; margin: 0;
    font-weight: 500; line-height: 1.5;
  }
  .parsed-latex-topic-content {
    text-align: left; font-size: 12px; color: #0f172a;
    background: #faf8f5; border: 1px solid #edd1d1;
    padding: 18px; border-radius: 12px;
    font-family: 'Inter', system-ui, sans-serif; line-height: 1.6;
  }
  .parsed-latex-topic-content h1, .parsed-latex-topic-content h2, .parsed-latex-topic-content h3 {
    font-family: 'Space Grotesk', sans-serif; color: #0f3c42; margin-top: 0;
  }
  .parsed-latex-topic-content code {
    font-family: 'JetBrains Mono', monospace; background: #eaebf0;
    padding: 2px 6px; border-radius: 4px; font-size: 11px;
  }
  .vector-diagram-pdf-card {
    margin: 16px auto; padding: 14px;
    background: #061c18 !important;
    border: 1.5px solid rgba(103, 232, 249, 0.4) !important;
    border-radius: 12px; text-align: center;
    page-break-inside: avoid; overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .vector-diagram-pdf-card svg {
    max-height: 280px; max-width: 520px;
    width: 100%; height: auto; margin: 0 auto; display: block;
  }
  .print-footer {
    margin-top: 40px; border-top: 1px solid #e2e8f0;
    padding-top: 16px; text-align: center; font-size: 10px;
    color: #94a3b8; font-weight: bold; text-transform: uppercase;
    letter-spacing: 1px;
  }
  .action-blocks {
    display: flex; gap: 12px; margin-bottom: 24px; justify-content: center;
  }
  .action-btn {
    background: #0f766e; color: white; border: none;
    padding: 12px 24px; border-radius: 8px; font-weight: bold;
    font-family: 'Space Grotesk', sans-serif; cursor: pointer;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05); font-size: 13px;
    text-transform: uppercase; letter-spacing: 0.5px; transition: background 0.2s;
  }
  .action-btn:hover { background: #0d9488; }
  .action-btn-alt { background: #e2e8f0; color: #334155; }
  .action-btn-alt:hover { background: #cbd5e1; }

  @media print {
    body { padding: 0; background-color: #ffffff; }
    .book-container {
      border: none; padding: 0; box-shadow: none; max-width: 100%;
    }
    .instructions-box, .action-blocks { display: none !important; }
    .pdf-page-wrapper {
      border: none; padding: 20px 0; margin-bottom: 0; page-break-after: always;
    }
    .pdf-page-wrapper:last-child { page-break-after: avoid; }
    .vector-diagram-pdf-card {
      background: #061c18 !important; border: 1.5px solid #0284c7 !important;
      -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important;
      page-break-inside: avoid !important;
    }
    .vector-diagram-pdf-card svg {
      display: block !important; max-height: 280px !important;
    }
    @page { size: A4 portrait; margin: 1.5cm; }
  }
`;
