const old = require('./app/javascript/tailwind/tailwind.js')

function withDefault(obj) {
  if (!obj || !Object.prototype.hasOwnProperty.call(obj, 'default')) return obj
  const { default: value, ...rest } = obj
  return { ...rest, DEFAULT: value }
}

module.exports = {
  content: [
    './app/javascript/**/*.{js,vue,scss}',
    './app/views/**/*.haml'
  ],
  corePlugins: {
    preflight: false
  },
  theme: {
    colors: old.colors,
    screens: old.screens,
    fontFamily: old.fonts,
    fontSize: old.textSizes,
    fontWeight: old.fontWeights,
    lineHeight: old.leading,
    letterSpacing: old.tracking,
    backgroundSize: old.backgroundSize,
    borderWidth: withDefault(old.borderWidths),
    borderColor: withDefault(old.borderColors),
    borderRadius: withDefault(old.borderRadius),
    width: old.width,
    height: old.height,
    minWidth: old.minWidth,
    minHeight: old.minHeight,
    maxWidth: old.maxWidth,
    maxHeight: old.maxHeight,
    padding: old.padding,
    margin: old.margin,
    boxShadow: withDefault(old.shadows),
    zIndex: old.zIndex,
    opacity: old.opacity,
    fill: { current: 'currentColor' },
    stroke: { current: 'currentColor' }
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.list-reset': { listStyle: 'none', padding: '0' },
        '.flex-no-grow': { flexGrow: '0' },
        '.flex-no-shrink': { flexShrink: '0' }
      })
    }
  ]
}
