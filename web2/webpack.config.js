
const path = require('node:path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { VueLoaderPlugin } = require('vue-loader')
const {CssExtractPlugin} = require('mini-css-extract-plugin')

/**
 * @type {import('webpack').Configuration}
 */

const config = {
    mode: 'development',
    entry: './src/main.ts',  // 入口文件
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[chunkhash].js', // 打包之后的文件
        clean: true
    },
    stats:"errors-only",
    plugins: [
        new HtmlWebpackPlugin({
            template: './index.html', // 模板文件（根目录）
        }),
        new VueLoaderPlugin(), // 处理 .vue 文件的插件
        new CssExtractPlugin(),
    ],
    module: {
        rules: [
            {
                test: /\.ts$/, // 匹配 .ts 文件
                use: {
                    loader: 'ts-loader',
                    options: {
                        appendTsSuffixTo: [/\.vue$/], // 处理 .vue 文件中的 TypeScript
                    },
                },
                exclude: /node_modules/, // 排除 node_modules 目录
            },
            {
                test: /\.vue$/, // 匹配 .vue 文件
                use: 'vue-loader', // 使用 vue-loader 处理 Vue 文件
            },
            {
                test: /\.css$/, // 匹配 .css 文件
                use: [CssExtractPlugin.loader, 'css-loader'], // 使用 style-loader 和 css-loader 处理 CSS 文件
            },
            {
                test:/\.less$/, // 匹配 .less 文件
                use:[CssExtractPlugin.loader, 'css-loader','less-loader'] // 使用 style-loader、css-loader 和 less-loader 处理 LESS 文件
            },
            {
                test:/\.sass$/, // 匹配 .sass 文件
                use:[CssExtractPlugin.loader, 'css-loader','sass-loader'] // 使用 style-loader、css-loader 和 sass-loader 处理 SASS 文件
            }
        ],
    },
    //进行拆包，拆除第三方模块
    optimization:{
        splitChunks:{
            cacheGroups:{
                moment:{
                    name:'moment',
                    test:/[\\/]node_modules[\\/]moment[\\/]/,
                    chunks:'all',
                }
            }
        }
    },
    resolve: {
        extensions: ['.ts', '.vue', '.js'], // 解析 .ts, .vue, .js
    },
}
module.exports = config
