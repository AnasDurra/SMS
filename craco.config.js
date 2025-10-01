// craco.config.js
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  webpack: {
    configure: (config) => {
      const oneOf = config.module.rules.find((r) =>
        Array.isArray(r.oneOf)
      ).oneOf;
      oneOf.splice(oneOf.length - 1, 0, {
        test: /\.less$/i,
        use: [
          process.env.NODE_ENV === "production"
            ? MiniCssExtractPlugin.loader
            : require.resolve("style-loader"),
          {
            loader: require.resolve("css-loader"),
            options: { importLoaders: 2 },
          },
          {
            loader: require.resolve("less-loader"),
            options: { lessOptions: { javascriptEnabled: true } },
          },
        ],
      });
      // ensure plugin present in production
      if (!config.plugins.find((p) => p instanceof MiniCssExtractPlugin)) {
        config.plugins.push(new MiniCssExtractPlugin());
      }
      return config;
    },
  },
};
