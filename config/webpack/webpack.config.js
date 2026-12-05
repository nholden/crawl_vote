const webpack = require('webpack')
const { generateWebpackConfig } = require('shakapacker')
const { VueLoaderPlugin } = require('vue-loader')

const config = generateWebpackConfig()

config.module.rules.unshift({
  test: /\.vue(\.erb)?$/,
  loader: 'vue-loader'
})

config.module.rules.push({
  test: /\.pug$/,
  oneOf: [
    {
      resourceQuery: /^\?vue/,
      loader: 'pug-plain-loader'
    },
    {
      loader: 'pug-plain-loader'
    }
  ]
})

config.resolve.extensions.push('.vue')
config.resolve.alias = {
  ...(config.resolve.alias || {}),
  vue$: 'vue/dist/vue.esm-bundler.js'
}

config.plugins.push(new VueLoaderPlugin())
config.plugins.push(new webpack.DefinePlugin({
  __VUE_OPTIONS_API__: 'true',
  __VUE_PROD_DEVTOOLS__: 'false',
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
}))

config.output.hashFunction = 'xxhash64'

config.ignoreWarnings = [
  ...(config.ignoreWarnings || []),
  /export 'default' \(imported as 'style\d+'\) was not found/
]

module.exports = config
