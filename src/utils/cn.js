/**
 * Utility function to conditionalize tailwind class merges smoothly.
 * Keeps standard props clean and custom styles interactive.
 */
export function cn(...classes) {
  const result = [];
  
  for (const item of classes) {
    if (!item) continue;
    
    if (typeof item === 'string') {
      result.push(item);
    } else if (typeof item === 'object') {
      for (const [key, value] of Object.entries(item)) {
        if (value) {
          result.push(key);
        }
      }
    }
  }
  
  return result.join(' ');
}
