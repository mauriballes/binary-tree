module.exports = {
  entry: './app/main.js',
  output: {
    path: __dirname + '/public',
    filename: 'bundle.min.js'
  },
  devServer: {
    static: 'public'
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
