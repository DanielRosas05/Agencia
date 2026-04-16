module.exports = {
    devServer: {
        proxy: {
            '/api-inegi': {
                target: 'https://gaia.inegi.org.mx',
                changeOrigin: true,
                secure: true,
                pathRewrite: { '^/api-inegi': '' }
            }
        }
    }
}