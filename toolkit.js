// 1. Deep clone an object
export const deepClone = (obj) => structuredClone(obj);

// 2. Debounce function using closures
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// 3. Fetch wrapper with error handling using async/await
export const fetchData = async (url, options = {}) => {
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Fetch Error:", error?.message?? error);
    return null;
  }
};

// 4. Array groupBy function using rest/spread
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const group = item[key];
    return {...result, [group]: [...(result[group]?? []), item] };
  }, {});
};

// Using Destructuring, Optional chaining, Nullish coalescing
const user = { name: "Alishbah", details: { city: "Sialkot" } };
const { name } = user;
const city = user?.details?.city?? "Unknown";
console.log("JS Toolkit Ready:", name, city);