/**
 * chalkAnnotationStore.ts
 * Reactive store & hook for live teacher chalkboard annotations (circleTermOnBoard).
 * Automatically cleans up expired annotations and updates subscriber components.
 *
 * Strict < 95 LOC, 100% modular.
 */
import { useState, useEffect } from "react";
import { ChalkAnnotationItem, ChalkAnnotationColor, ChalkAnnotationShape } from "../../types/chalkAnnotationTypes";

class ChalkAnnotationStore {
  private items: ChalkAnnotationItem[] = [];
  private listeners = new Set<(items: ChalkAnnotationItem[]) => void>();

  public getAnnotations(): ChalkAnnotationItem[] {
    const now = Date.now();
    return this.items.filter((item) => item.expiresAt > now);
  }

  public addAnnotation(params: {
    term: string;
    color?: ChalkAnnotationColor;
    shape?: ChalkAnnotationShape;
    label?: string;
    durationMs?: number;
  }): void {
    const now = Date.now();
    const duration = params.durationMs || 15000; // 15 seconds focus window for teacher explanations
    const newItem: ChalkAnnotationItem = {
      id: `annot_${now}_${Math.random().toString(36).slice(2, 6)}`,
      term: params.term.trim(),
      color: params.color || "amber",
      shape: params.shape || "circle",
      label: params.label?.trim(),
      createdAt: now,
      expiresAt: now + duration,
    };

    // Filter out duplicate term circles and keep fresh
    this.items = [...this.items.filter((i) => i.term.toLowerCase() !== newItem.term.toLowerCase() && i.expiresAt > now), newItem];
    this.notify();
  }

  public getActiveAnnotationForTerm(term: string): ChalkAnnotationItem | undefined {
    if (!term) return undefined;
    const now = Date.now();
    const cleanTerm = term.trim().toLowerCase();
    return this.items.find((item) => item.expiresAt > now && item.term.toLowerCase() === cleanTerm);
  }

  public clearAll(): void {
    this.items = [];
    this.notify();
  }

  public subscribe(listener: (items: ChalkAnnotationItem[]) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    const current = this.getAnnotations();
    this.listeners.forEach((listener) => listener(current));
  }
}

export const chalkAnnotationStore = new ChalkAnnotationStore();

export function useChalkAnnotations(): ChalkAnnotationItem[] {
  const [annotations, setAnnotations] = useState<ChalkAnnotationItem[]>(() =>
    chalkAnnotationStore.getAnnotations()
  );

  useEffect(() => {
    return chalkAnnotationStore.subscribe(setAnnotations);
  }, []);

  return annotations;
}

export const addChalkAnnotation = (params: {
  term: string;
  color?: ChalkAnnotationColor;
  shape?: ChalkAnnotationShape;
  label?: string;
  durationMs?: number;
}) => chalkAnnotationStore.addAnnotation(params);

export const clearChalkAnnotations = () => chalkAnnotationStore.clearAll();
