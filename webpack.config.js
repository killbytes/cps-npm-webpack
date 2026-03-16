const path = require('path');
const HTMLWebpackPlugin = require('html-webpack-plugin');
// const {CleanWebpackPlugin} = require('clean-webpack-plugin'); не установлен вместо него работает output clean
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const babelOptions = (preset) => {
    const options = {
        presets: ['@babel/preset-env']
    }
    if (preset) {
        options.presets.push(preset)
    }
    return options;
}

module.exports = {
    context: path.resolve(__dirname, 'src'), // где лежат все исходники
    mode: 'development',
    entry: {
        main: './index.js'
    },
    output: {
        filename: '[name].[contenthash].js',
        path: path.resolve(__dirname, 'dist'),
        clean: true
    },
    resolve: {
        extensions: ['.js'],
        alias: {
            '@': path.resolve(__dirname, 'src'),
        }
    },

    devtool: 'source-map',
    plugins: [
        new HTMLWebpackPlugin({
            template: './index.html'
        }),
        new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css'
        }),
 /*       new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, 'src/images'),
                    to: 'images',
                    noErrorOnMissing: true
                },
                {
                    from: path.resolve(__dirname, 'src/favicon.ico'),
                    to: path.resolve(__dirname, 'dist'),
                    toType: 'dir',
                    globOptions: {
                        ignore: ['*.DS_Store', 'Thumbs.db'],
                    },
                },
            ],
        }),
*/
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.resolve(__dirname, 'src/images'),
                    to: 'images',
                    noErrorOnMissing: true,
                    force: true
                },
                {
                    from: path.resolve(__dirname, 'src/favicon.ico'),
                    to: './', // Просто в корень dist
                },
            ],
        }),
    ],

    module: {
        rules: [
            {
                test: /\.s[ac]ss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    {
                        loader: 'sass-loader',
                        options: {
                            api: "modern",
                            sassOptions: {}
                        }
                    }
                ]
            },
            {
                test: /\.(png|gif|jpe?g|svg)$/i,
                type: 'asset/resource',
                generator: {
                    // filename: 'images/[name].[hash:6][ext]',
                    filename: 'images/[name][ext]',
                },
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
                generator: {
                    filename: 'fonts/[name].[hash:6][ext]',
                },
            },
            {
                test: /\.m?js$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: babelOptions()
                }
            },
/*            {
                test: path.resolve(__dirname, './js/script.js'),
                use: 'null-loader',
            }*/
        ]
    },
    devServer: {
        port: 4200,
        hot: true,
        static: {
            directory: path.join(__dirname, 'dist'),
        },
    },
}
