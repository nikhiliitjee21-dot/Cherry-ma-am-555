export interface PlotPoint {
  x: number;
  y: number;
  svgX: number;
  svgY: number;
}

export interface CurrentMetrics {
  x: number;
  y: number;
  svgX: number;
  svgY: number;
  integral: number;
}

export interface EquationsHtml {
  eqMain: string;
  eqIntegral: string;
  eqLimits: string;
}
