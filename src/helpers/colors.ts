// Utility function to calculate luminance
const calculateLuminance = (hex: string): number => {
  const rgb = hexToRgb(hex);
  if (!rgb) throw new Error("Invalid HEX color");

  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Utility function to convert HEX to RGB
const hexToRgb = (hex: string): [number, number, number] | null => {
  const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!match) return null;

  return [
    parseInt(match[1], 16),
    parseInt(match[2], 16),
    parseInt(match[3], 16),
  ];
};

// Function to determine a readable text color
const getReadableTextColor = (hex: string): string => {
  const luminance = calculateLuminance(hex);
  return luminance > 0.5 ? "#000000" : "#FFFFFF"; // Black for bright colors, white for dark colors
};

// Function to generate a gradient background
const generateGradientBackground = (hex: string): string => {
  const rgb = hexToRgb(hex);
  if (!rgb) throw new Error("Invalid HEX color");

  const [r, g, b] = rgb;
  const lighter = `rgb(${Math.min(r + 50, 255)}, ${Math.min(g + 50, 255)}, ${Math.min(b + 50, 255)}, 0.2)`;
  const darker = `rgb(${Math.max(r - 50, 0)}, ${Math.max(g - 50, 0)}, ${Math.max(b - 50, 0)}, 0.2)`;

  return `linear-gradient(to bottom right, ${lighter}, ${darker})`;
};

// Function to determine a secondary readable text color
const getSecondaryTextColor = (hex: string): string => {
  const primaryTextColor = getReadableTextColor(hex);
  return primaryTextColor === "#FFFFFF" ? "#CCCCCC" : "#333333"; // Slightly different shade for secondary text
};

// Function to determine a border color
const getBorderColor = (hex: string): string => {
  const rgb = hexToRgb(hex);
  if (!rgb) throw new Error("Invalid HEX color");

  const [r, g, b] = rgb.map((channel) => Math.max(channel - 20, 0)); // Slightly darker shade for border
  return `rgb(${r}, ${g}, ${b}, 0.4)`;
};

// Main function to generate a color scheme
export const generateColorScheme = (baseHex: string) => {
  try {
    const readableTextColor = getReadableTextColor(baseHex);
    const gradientBackground = generateGradientBackground(baseHex);
    const secondaryTextColor = getSecondaryTextColor(baseHex);
    const borderColor = getBorderColor(baseHex);

    return {
      readableTextColor,
      gradientBackground,
      secondaryTextColor,
      borderColor,
    };
  } catch (error) {
    console.error("Error generating color scheme:", error);
    return null;
  }
};
