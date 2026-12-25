module.exports = {
  entry: './app/main.js',
  output: {
    path: __dirname + '/public',
    filename: 'bundle.min.js'
  },
  devServer: {
    static: 'public'
  },
  optimization: {
    // webpack 5.114's built-in minifier turns the core-js splice polyfill bundled in
    // vis-network >= 10.3.0 into invalid code (`void 0=...`) when dead_code is on.
    // Remove once a webpack release minifies the bundle correctly by default.
    minimizeOptions: {
      javascript: { compress: { dead_code: false } }
    }
  },
  resolve: {
    extensions: [ '.tsx', '.ts', '.js' ]
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          {
            loader: 'style-loader'
          }, {
            loader: 'css-loader'
          }
        ]
      }, {
        test: /\.(svg|gif|png|eot|woff|ttf)$/,
        type: 'asset/inline'
      }, {
        test: /\.(js|tsx?)$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-typescript']
          }
        }
      }
    ]
  }
}
