import { useState, useCallback } from "react";
import { LabToastData } from "./LabSimToast";

export function useLabToastState() {
  const [toast, setToast] = useState<LabToastData | null>(null);

  const showToast = useCallback((data: LabToastData) => {
    setToast(data);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  return { toast, showToast, dismissToast };
}

export default useLabToastState;
