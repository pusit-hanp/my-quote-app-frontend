// my-quote-app-frontend/src/hooks/useDebounce.ts
import { useState, useEffect } from "react";

function useDebounce<T>(value: T, delay: number): T {
  // State to store debounced value
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(
    () => {
      // Set a timeout to update the debounced value after the specified delay
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      // Cleanup function: Clear the timeout if value changes or component unmounts
      // This ensures that the debounced value is only updated once the delay has passed
      // without any new value changes
      return () => {
        clearTimeout(handler);
      };
    },
    // Only re-run the effect if value or delay changes
    [value, delay]
  );

  return debouncedValue;
}

export default useDebounce;
