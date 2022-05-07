const CracoLessPlugin = require('craco-less');

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessLoaderOptions: {
          lessOptions: {
            modifyVars: { '@primary-color': '#7595a8' }, //7595a8
            javascriptEnabled: true,
          },
        },
      },
    },
  ],
};