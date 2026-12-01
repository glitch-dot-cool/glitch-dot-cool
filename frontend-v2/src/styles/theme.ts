export type ThemeColors = {
  scale_0: string;
  scale_1: string;
  scale_2: string;
  scale_3: string;
  scale_4: string;
  scale_5: string;
  scale_6: string;
  invalid: string;
  valid: string;
  footer: string;
  footer_text: string;
  footer_text_hover: string;
  social_icon_hover: string;
  card_overlay: string;
  project_card_overlay: string;
  card_odd: string;
  card_gradient: string;
  box_shadow: string;
  recencyIndicator: {
    red: string;
    yellow: string;
    green: string;
  };
};

export type AppTheme = {
  isDark: boolean;
  colors: ThemeColors;
  measurements: {
    footerHeight: number;
    footerHeightMobile: number;
    breakpointMobileNav: number;
  };
  activeNavStyles: {
    textDecoration: string;
  };
  text: {
    /** Interpolated as a styled-components function so color tracks the active theme. */
    baseMonoMixin: (props: { theme: AppTheme }) => string;
  };
};

export const lightTheme: AppTheme = {
  isDark: false,
  colors: {
    scale_0: "#000",
    scale_1: "#212121",
    scale_2: "#2b2b2b",
    scale_3: "#4b4b4b",
    scale_4: "#c4c4c4",
    scale_5: "#e6e6e6",
    scale_6: "#fff",
    invalid: "#ba1a1a",
    valid: "#0ca3d6",
    footer: "#212121",
    footer_text: "#e6e6e6",
    footer_text_hover: "#c4c4c4",
    social_icon_hover: "#e6e6e6",
    card_overlay: "rgba(255, 255, 255, 0.5)",
    project_card_overlay: "rgba(0, 0, 0, 0.5)",
    card_odd: "#d9d9d9",
    card_gradient: `linear-gradient(
      217deg,
      rgba(200, 200, 200, 0.8),
      rgba(200, 200, 200, 0) 70.71%
    ),
    linear-gradient(
      127deg,
      rgba(127, 127, 127, 0.8),
      rgba(127, 127, 127, 0) 70.71%
    ),
    linear-gradient(336deg, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0) 70.71%);`,
    box_shadow: `rgba(0, 0, 0, 0.25)`,
    recencyIndicator: {
      red: "#FF5F56",
      yellow: "#FFBD2E",
      green: "#27C93F",
    },
  },
  measurements: {
    footerHeight: 7.5,
    footerHeightMobile: 5,
    breakpointMobileNav: 767,
  },
  activeNavStyles: {
    textDecoration: "line-through",
  },
  text: {
    baseMonoMixin: ({ theme }) => `
      font-family: var(--font-roboto-mono), monospace;
      font-weight: 400;
      letter-spacing: -0.5px;
      color: ${theme.colors.scale_2};
      opacity: 0.8;`,
  },
};

export const darkTheme: AppTheme = {
  ...lightTheme,
  isDark: true,
  colors: {
    ...lightTheme.colors,
    scale_6: "#000",
    scale_5: "#212121",
    scale_4: "#2b2b2b",
    scale_3: "#4b4b4b",
    scale_2: "#c4c4c4",
    scale_1: "#e6e6e6",
    scale_0: "#fff",
    footer: "#2b2b2b",
    footer_text: "#e6e6e6",
    footer_text_hover: "#c4c4c4",
    social_icon_hover: "#212121",
    card_overlay: "rgba(0, 0, 0, 0.45)",
    project_card_overlay: "rgba(0, 0, 0, 0.35)",
    card_odd: "#1a1a1a",
    card_gradient: `linear-gradient(
      217deg,
      rgba(25, 25, 25, 0.8),
      rgba(25, 25, 25, 0) 70.71%
    ),
    linear-gradient(
      127deg,
      rgba(75, 75, 75, 0.8),
      rgba(75, 75, 75, 0) 70.71%
    ),
    linear-gradient(336deg, rgba(50, 50, 50, 0.8), rgba(50, 50, 50, 0) 70.71%);`,
    box_shadow: `rgba(255, 255, 255, 0.15)`,
  },
};
