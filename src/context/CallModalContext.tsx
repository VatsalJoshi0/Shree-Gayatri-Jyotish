import { createContext, useContext, useState, type ReactNode } from 'react';

interface CallModalContextValue {
  isOpen: boolean;
  openCallModal: () => void;
  closeCallModal: () => void;
}

const CallModalContext = createContext<CallModalContextValue | undefined>(undefined);

export function CallModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <CallModalContext.Provider
      value={{
        isOpen,
        openCallModal: () => setIsOpen(true),
        closeCallModal: () => setIsOpen(false),
      }}
    >
      {children}
    </CallModalContext.Provider>
  );
}

export function useCallModal(): CallModalContextValue {
  const ctx = useContext(CallModalContext);
  if (!ctx) throw new Error('useCallModal must be used inside CallModalProvider');
  return ctx;
}
