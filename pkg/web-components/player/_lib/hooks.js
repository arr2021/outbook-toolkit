import { useEffect } from 'haunted';

export function useDocumentEvent(eventName, handler, condition) {
  useEffect(() => {
    if (condition) {
      document.addEventListener(eventName, handler);
      return () => {
        document.removeEventListener(eventName, handler);
      };
    }
  }, [eventName, handler, condition]);
}

export function useWindowEvent(eventName, handler, condition = true) {
  useEffect(() => {
    if (condition) {
      window.addEventListener(eventName, handler);
      return () => {
        window.removeEventListener(eventName, handler);
      };
    }
  }, [eventName, handler, condition]);
}
