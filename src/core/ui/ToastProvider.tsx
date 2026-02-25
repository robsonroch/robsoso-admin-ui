import { Alert, Snackbar } from "@mui/material";
import { createContext, useCallback, useMemo, useState } from "react";

type ToastState = {
  open: boolean;
  message: string;
  severity: "success" | "info" | "warning" | "error";
};

export type ToastContextValue = {
  showToast: (message: string, severity?: ToastState["severity"]) => void;
};

export const ToastContext = createContext<ToastContextValue | undefined>(
  undefined,
);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toast, setToast] = useState<ToastState>({
    open: false,
    message: "",
    severity: "info",
  });

  const showToast = useCallback(
    (message: string, severity: ToastState["severity"] = "info") => {
      setToast({ open: true, message, severity });
    },
    [],
  );

  const handleClose = () => {
    setToast((current) => ({ ...current, open: false }));
  };

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Snackbar open={toast.open} autoHideDuration={4000} onClose={handleClose}>
        <Alert onClose={handleClose} severity={toast.severity} variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
};
