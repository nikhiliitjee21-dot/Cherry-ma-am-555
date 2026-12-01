import {
  UkelTutorAction,
  UkelWriteContentAction,
  UkelAddVisualImageAction,
  UkelAddVisualLoadingAction,
} from '../types/ukelBoard';
import { formatNotebookContent, formatNotebookLine } from './notebookTextFormatter';
import { svgToDataUrl, convertParametricDiagramToSvg } from './notebookSvgAdapter';

export interface ConvertContentOptions {
  baseSeq?: number;
  initialQuestionImage?: string;
  lectureTitle?: string;
}

/**
 * Universal Content Adapter:
 * Converts raw study content from any mode (Voice Doubt, Question Photo, 7-Day Plan, Text Chat)
 * into a structured sequence of Ukel Tutor Actions.
 */
export function convertToTutorActions(
  rawContent: string,
  options: ConvertContentOptions = {}
): UkelTutorAction[] {
  const actions: UkelTutorAction[] = [];
  let currentSeq = options.baseSeq ?? 1;

  // 1. Initial Title / Header
  // Only prepend explicit options.lectureTitle if rawContent does NOT already begin with a markdown header
  const rawStartsNearHeader = rawContent ? /^\s*#+\s+/m.test(rawContent.slice(0, 150)) : false;
  if (options.lectureTitle && !rawStartsNearHeader) {
    actions.push({
      type: 'write_content',
      seq: currentSeq++,
      text: formatNotebookLine(options.lectureTitle),
      style: 'explanation_title',
    });
  }

  // 2. Initial Question Photo (Photo Doubt Mode)
  if (options.initialQuestionImage) {
    actions.push({
      type: 'add_visual_image',
      seq: currentSeq++,
      image_url: options.initialQuestionImage,
      frame: true,
      caption: 'Student Question',
    });
  }

  if (!rawContent || rawContent.trim() === '') {
    return actions;
  }

  // 3. Parse Markdown & Structural Blocks
  const lines = rawContent.split('\n');
  let currentParagraph: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length === 0) return;
    const rawText = currentParagraph.join('\n').trim();
    if (rawText) {
      const cleanText = formatNotebookContent(rawText);
      if (cleanText) {
        // Check if it's a practice question
        const isQuestion =
          cleanText.toLowerCase().startsWith('q:') ||
          cleanText.toLowerCase().startsWith('question:') ||
          cleanText.toLowerCase().startsWith('practice:') ||
          cleanText.includes('?');

        actions.push({
          type: 'write_content',
          seq: currentSeq++,
          text: cleanText,
          style: isQuestion ? 'practice_question' : 'written_explanation',
        });
      }
    }
    currentParagraph = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Check for Markdown code block containing SVG (e.g. ```xml ... ``` or ```svg ... ```)
    if (
      trimmed.startsWith('```') &&
      (trimmed.toLowerCase().includes('xml') ||
        trimmed.toLowerCase().includes('svg') ||
        (i + 1 < lines.length && lines[i + 1].includes('<svg')))
    ) {
      flushParagraph();
      const svgLines: string[] = [];
      i++;
      while (i < lines.length) {
        if (lines[i].trim().startsWith('```')) {
          break;
        }
        svgLines.push(lines[i]);
        i++;
      }
      const rawSvg = svgLines.join('\n');
      const dataUrl = svgToDataUrl(rawSvg);
      if (dataUrl) {
        actions.push({
          type: 'add_visual_image',
          seq: currentSeq++,
          image_url: dataUrl,
          caption: '📐 Geometric Diagram',
          frame: false,
          width: 380,
          height: 200,
        });
      }
      continue;
    }

    // Check for bare <svg ...> ... </svg> vector diagram block
    if (trimmed.includes('<svg')) {
      const svgStartIndex = line.indexOf('<svg');
      if (svgStartIndex > 0) {
        const preSvgText = line.substring(0, svgStartIndex).trim();
        if (preSvgText) {
          currentParagraph.push(preSvgText);
        }
      }
      flushParagraph();

      const svgLines: string[] = [line.substring(svgStartIndex)];
      let postSvgText = '';

      if (!line.includes('</svg>')) {
        while (i + 1 < lines.length) {
          i++;
          const curLine = lines[i];
          if (curLine.includes('</svg>')) {
            const svgCloseIndex = curLine.indexOf('</svg>') + 6;
            svgLines.push(curLine.substring(0, svgCloseIndex));
            postSvgText = curLine.substring(svgCloseIndex).trim();
            break;
          } else {
            svgLines.push(curLine);
          }
        }
      } else {
        const svgCloseIndex = line.indexOf('</svg>', svgStartIndex) + 6;
        svgLines[0] = line.substring(svgStartIndex, svgCloseIndex);
        postSvgText = line.substring(svgCloseIndex).trim();
      }

      const rawSvg = svgLines.join('\n');
      const dataUrl = svgToDataUrl(rawSvg);
      if (dataUrl) {
        let caption = '📐 Geometric Diagram';
        // Extract caption if previous action had a label
        const lastAction = actions[actions.length - 1];
        if (lastAction && lastAction.type === 'write_content') {
          const lastTxt = lastAction.text.trim();
          if (
            lastTxt.toLowerCase().includes('diagram') ||
            lastTxt.startsWith('🔺') ||
            lastTxt.startsWith('📐') ||
            lastTxt.startsWith('📊')
          ) {
            caption = lastTxt.replace(/^[#*`_\s🔺📐📊:]+/, '').trim() || caption;
          }
        }

        actions.push({
          type: 'add_visual_image',
          seq: currentSeq++,
          image_url: dataUrl,
          caption,
          frame: false,
          width: 380,
          height: 200,
        });
      }

      if (postSvgText) {
        currentParagraph.push(postSvgText);
      }
      continue;
    }

    // Check for parametric <diagram ...> or <primitive ...> block
    if (trimmed.includes('<diagram') || trimmed.includes('<primitive')) {
      const matchTag = trimmed.includes('<diagram') ? '<diagram' : '<primitive';
      const tagStartIndex = line.indexOf(matchTag);
      if (tagStartIndex > 0) {
        const preText = line.substring(0, tagStartIndex).trim();
        if (preText) currentParagraph.push(preText);
      }
      flushParagraph();

      const diagramLines: string[] = [line.substring(tagStartIndex)];
      let postDiagramText = '';

      const isClosingTag = (str: string) =>
        str.includes('</diagram>') || str.includes('</primitive>') || str.includes('/>');

      if (!isClosingTag(line)) {
        while (i + 1 < lines.length) {
          i++;
          const curLine = lines[i];
          diagramLines.push(curLine);
          if (isClosingTag(curLine)) {
            const closeMatch = curLine.match(/<\/(?:diagram|primitive)>|\/>/);
            if (closeMatch && closeMatch.index !== undefined) {
              const postIdx = closeMatch.index + closeMatch[0].length;
              postDiagramText = curLine.substring(postIdx).trim();
            }
            break;
          }
        }
      } else {
        const closeMatch = line.substring(tagStartIndex).match(/<\/(?:diagram|primitive)>|\/>/);
        if (closeMatch && closeMatch.index !== undefined) {
          const postIdx = tagStartIndex + closeMatch.index + closeMatch[0].length;
          postDiagramText = line.substring(postIdx).trim();
        }
      }

      const rawDiagram = diagramLines.join('\n');
      const generatedSvg = convertParametricDiagramToSvg(rawDiagram);
      if (generatedSvg) {
        const dataUrl = svgToDataUrl(generatedSvg);
        if (dataUrl) {
          let caption = '📐 Interactive Diagram';
          if (rawDiagram.toLowerCase().includes('ramp') || rawDiagram.toLowerCase().includes('force')) {
            caption = '⚛️ Physics: Free Body Forces';
          } else if (rawDiagram.toLowerCase().includes('trig') || rawDiagram.toLowerCase().includes('triangle')) {
            caption = '📐 Math: Right Triangle Trigonometry';
          } else if (rawDiagram.toLowerCase().includes('wave')) {
            caption = '⚛️ Physics: Wave Harmonics';
          } else if (rawDiagram.toLowerCase().includes('bohr') || rawDiagram.toLowerCase().includes('atom')) {
            caption = '🧬 Science: Bohr Atomic Model';
          } else if (rawDiagram.toLowerCase().includes('cell') || rawDiagram.toLowerCase().includes('organelle')) {
            caption = '🌿 Biology: Cellular Structure';
          } else if (rawDiagram.toLowerCase().includes('dna') || rawDiagram.toLowerCase().includes('helix')) {
            caption = '🧬 Biology: DNA Double Helix Structure';
          } else if (rawDiagram.toLowerCase().includes('neuron') || rawDiagram.toLowerCase().includes('nerve')) {
            caption = '🧠 Biology: Neuron & Nervous System';
          } else if (rawDiagram.toLowerCase().includes('photo') || rawDiagram.toLowerCase().includes('chloroplast')) {
            caption = '🌿 Biology: Photosynthesis & Chloroplast';
          }

          actions.push({
            type: 'add_visual_image',
            seq: currentSeq++,
            image_url: dataUrl,
            caption,
            frame: false,
            width: 380,
            height: 220,
          });
        }
      }

      if (postDiagramText) {
        currentParagraph.push(postDiagramText);
      }
      continue;
    }

    // Check for Markdown Images: ![alt](url)
    const imgMatch = trimmed.match(/!\[(.*?)\]\((.*?)\)/);
    if (imgMatch) {
      flushParagraph();
      const alt = imgMatch[1] || 'Diagram';
      const url = imgMatch[2];

      // Add loading skeleton placeholder first, then the actual image
      actions.push({
        type: 'add_visual_loading',
        seq: currentSeq,
        message: `Drawing ${alt}`,
        height: 120,
      });

      actions.push({
        type: 'add_visual_image',
        seq: currentSeq++,
        image_url: url,
        caption: alt,
        frame: false,
      });
      continue;
    }

    // Standalone LaTeX Display Math Block: $$...$$ or Formula equation
    if (
      (trimmed.startsWith('$$') && trimmed.endsWith('$$')) ||
      (trimmed.startsWith('$$') && trimmed.length > 4)
    ) {
      flushParagraph();
      const formulaText = formatNotebookLine(trimmed);
      if (formulaText) {
        actions.push({
          type: 'write_content',
          seq: currentSeq++,
          text: formulaText,
          style: 'formula_box',
        });
      }
      continue;
    }

    // Markdown H1 / H2 Header
    if (trimmed.startsWith('# ') || trimmed.startsWith('## ')) {
      flushParagraph();
      const headerText = formatNotebookLine(trimmed.replace(/^#+\s*/, ''));
      if (headerText) {
        const alreadyHasTitle = actions.some(
          (a) =>
            a.type === 'write_content' &&
            a.style === 'explanation_title' &&
            a.text.toLowerCase().trim() === headerText.toLowerCase().trim()
        );
        if (!alreadyHasTitle) {
          actions.push({
            type: 'write_content',
            seq: currentSeq++,
            text: headerText,
            style: 'explanation_title',
          });
        }
      }
      continue;
    }

    // Markdown H3 / Subtitle / Key Concept
    if (
      trimmed.startsWith('### ') ||
      trimmed.toLowerCase().startsWith('step ') ||
      trimmed.startsWith('**Step')
    ) {
      flushParagraph();
      const subText = formatNotebookLine(trimmed.replace(/^#+\s*/, '').replace(/\*\*/g, ''));
      if (subText) {
        actions.push({
          type: 'write_content',
          seq: currentSeq++,
          text: subText,
          style: 'explanation_subtitle',
        });
      }
      continue;
    }

    // Empty line separates paragraphs
    if (trimmed === '') {
      flushParagraph();
      continue;
    }

    currentParagraph.push(line);
  }

  flushParagraph();

  return actions;
}
