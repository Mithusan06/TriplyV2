// Centralized color constants for the Triply Sri Lanka Tourism website
// Change colors here - they will update throughout the entire site
// Theme: Black, White, and Light Yellow

export const colors = {
  // ============================================
  // PRIMARY THEME COLORS
  // ============================================

  // Primary accent color (Light Yellow/Gold)
  primary: "#FFD700",
  primaryLight: "#FFFDE7",      // Light yellow for selected states, backgrounds
  primaryHover: "#FFEC8B",      // Lighter yellow for hover states
  primaryDark: "#DAA520",       // Darker gold for contrast

  // Black variations
  black: "#1A1A1A",             // Main dark color
  blackLight: "#2D2D2D",        // Lighter black for gradients
  blackMuted: "#333333",        // Muted black

  // White variations
  white: "#FFFFFF",             // Pure white
  offWhite: "#F8F9FA",          // Off-white for backgrounds
  cream: "#FFFDE7",             // Cream/light yellow tint

  // ============================================
  // TEXT COLORS
  // ============================================
  text: {
    primary: "#1A1A1A",       // Main text on light backgrounds
    secondary: "#666666",     // Secondary/muted text
    muted: "#999999",         // Very muted text
    light: "#FFFFFF",         // Text on dark backgrounds
    lightMuted: "rgba(255, 255, 255, 0.7)",  // Muted text on dark backgrounds
    accent: "#FFD700",        // Accent colored text
  },

  // ============================================
  // BACKGROUND COLORS
  // ============================================
  background: {
    light: "#FFFFFF",         // Light page background
    dark: "#1A1A1A",          // Dark section backgrounds
    darkGradient: "linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)",
    accent: "#FFD700",        // Accent background
    accentLight: "#FFFDE7",   // Light accent background
    muted: "#F9F9F9",         // Muted/subtle background
    overlay: "rgba(0, 0, 0, 0.7)",  // Dark overlay
  },

  // ============================================
  // BORDER COLORS
  // ============================================
  border: {
    light: "#E5E5E5",         // Light border
    medium: "#E0E0E0",        // Medium border
    dark: "#1A1A1A",          // Dark border
    accent: "#FFD700",        // Accent border
  },

  // ============================================
  // UI ELEMENT COLORS
  // ============================================
  button: {
    primary: {
      bg: "#1A1A1A",
      text: "#FFD700",
      hoverBg: "#2D2D2D",
    },
    secondary: {
      bg: "#FFD700",
      text: "#1A1A1A",
      hoverBg: "#FFEC8B",
    },
    outline: {
      bg: "transparent",
      text: "#1A1A1A",
      border: "#1A1A1A",
      hoverBg: "#1A1A1A",
      hoverText: "#FFD700",
    },
  },

  card: {
    bg: "#FFFFFF",
    border: "#E0E0E0",
    shadow: "rgba(0, 0, 0, 0.1)",
    selectedBg: "#FFFDE7",
    selectedBorder: "#FFD700",
  },

  // ============================================
  // COMPONENT-SPECIFIC COLORS
  // ============================================
  header: {
    transparent: "transparent",
    scrolled: "#FFFDE7",
    text: "#1A1A1A",
    textLight: "#FFFFFF",
  },

  footer: {
    bg: "#1A1A1A",
    text: "#FFFFFF",
    textMuted: "rgba(255, 255, 255, 0.7)",
    accent: "#FFD700",
  },

  // Badge/tag colors (all using theme colors)
  badge: {
    bg: "#1A1A1A",
    text: "#FFD700",
    lightBg: "#FFFDE7",
    lightText: "#1A1A1A",
  },

  // Rating stars
  star: "#FFD700",

  // ============================================
  // SHADOWS
  // ============================================
  shadow: {
    light: "0 5px 20px rgba(0, 0, 0, 0.08)",
    medium: "0 10px 40px rgba(0, 0, 0, 0.1)",
    heavy: "0 20px 60px rgba(0, 0, 0, 0.15)",
    accent: "0 5px 20px rgba(255, 215, 0, 0.4)",
  },
};

// CSS variable string for use in global stylesheets
export const cssVariables = `
:root {
    /* Primary Colors */
    --color-primary: ${colors.primary};
    --color-primary-light: ${colors.primaryLight};
    --color-primary-hover: ${colors.primaryHover};
    --color-primary-dark: ${colors.primaryDark};

    /* Black & White */
    --color-black: ${colors.black};
    --color-black-light: ${colors.blackLight};
    --color-white: ${colors.white};
    --color-off-white: ${colors.offWhite};

    /* Text Colors */
    --color-text-primary: ${colors.text.primary};
    --color-text-secondary: ${colors.text.secondary};
    --color-text-muted: ${colors.text.muted};
    --color-text-light: ${colors.text.light};
    --color-text-accent: ${colors.text.accent};

    /* Background Colors */
    --color-bg-light: ${colors.background.light};
    --color-bg-dark: ${colors.background.dark};
    --color-bg-accent: ${colors.background.accent};
    --color-bg-accent-light: ${colors.background.accentLight};

    /* Border Colors */
    --color-border-light: ${colors.border.light};
    --color-border-accent: ${colors.border.accent};

    /* Star Rating */
    --color-star: ${colors.star};
}
`;

// Helper function to get gradient
export const getGradient = (direction: string = "135deg") =>
  `linear-gradient(${direction}, ${colors.black} 0%, ${colors.blackLight} 100%)`;

// Helper function to get accent gradient
export const getAccentGradient = (direction: string = "135deg") =>
  `linear-gradient(${direction}, ${colors.primary} 0%, ${colors.primaryHover} 100%)`;

export default colors;
