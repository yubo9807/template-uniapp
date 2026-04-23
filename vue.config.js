module.exports = {
  transpileDependencies: ['uview-ui'],
  devServer: {
    proxy: {
      '/trail': {
        target: 'http://trail.hpyyb.cn',
        changeOrigin: true,
        pathRewrite: {},
      }
    }
  }
}