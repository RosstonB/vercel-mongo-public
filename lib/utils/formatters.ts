/**
 * Utility functions for formatting MongoDB decimal values
 */

// Helper function to extract price from MongoDB decimal format
export const formatPrice = (price: any): string => {
  if (typeof price === "object" && price?.$numberDecimal) {
    return parseFloat(price.$numberDecimal).toFixed(0);
  }
  if (typeof price === "number") {
    return price.toFixed(0);
  }
  if (typeof price === "string") {
    return parseFloat(price).toFixed(0);
  }
  return "0";
};

// Helper function to extract numeric values from MongoDB decimal format
export const formatDecimal = (value: any, decimals: number = 1): string => {
  if (typeof value === "object" && value?.$numberDecimal) {
    return parseFloat(value.$numberDecimal).toFixed(decimals);
  }
  if (typeof value === "number") {
    return value.toFixed(decimals);
  }
  if (typeof value === "string") {
    return parseFloat(value).toFixed(decimals);
  }
  return "N/A";
};

// Helper function to extract integer values from MongoDB decimal format
export const formatInteger = (value: any): string => {
  if (typeof value === "object" && value?.$numberDecimal) {
    return Math.round(parseFloat(value.$numberDecimal)).toString();
  }
  if (typeof value === "number") {
    return Math.round(value).toString();
  }
  if (typeof value === "string") {
    return Math.round(parseFloat(value)).toString();
  }
  if (value === null || value === undefined) {
    return "N/A";
  }
  return value.toString();
};
