import { createTamagui } from 'tamagui'

const config = createTamagui({
  tokens: {
    size: {
      1: 4,
      2: 8,
      3: 12,
      4: 16
    },
    space: {
      1: 4,
      2: 8,
      3: 12,
      4: 16
    }
  },
  themes: {
    light: {
      background: '#ffffff',
      color: '#000000'
    }
  }
})

export type AppConfig = typeof config

export default config
