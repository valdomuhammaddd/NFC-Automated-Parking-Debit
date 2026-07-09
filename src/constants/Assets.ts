/**
 * MARKIR - Single source of truth for bundled image & animation assets.
 */

export const Assets = {
  icon: require('../../assets/icon-test.png'),
  iconPrimary: require('../../assets/icon.png'),
  splashIcon: require('../../assets/splash-icon.png'),
  adaptiveIcon: require('../../assets/adaptive-icon.png'),
  favicon: require('../../assets/favicon.png'),
  animations: {
    guardConeIntro: require('../../assets/animations/guard-cone-intro.json'),
  },
} as const;
