module.exports = {
  siteMetadata: {
    title: `FeedExt`,
    description: `Consultanță, concept și realizare de produse tipografice și publicitare: ambalaje, cutii, broșuri, cataloage, pliante, etichete, flyere.`,
    siteUrl: `https://feedextro.github.io`,
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaults: {
          quality: 95,
          formats: [`auto`, `webp`],
        },
      },
    },
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    `gatsby-plugin-sitemap`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `FeedExt - Calea spre tiparul potrivit`,
        short_name: `FeedExt`,
        start_url: `/`,
        background_color: `#ffffff`,
        theme_color: `#1a365d`,
        display: `minimal-ui`,
        icon: `src/images/logo.png`,
      },
    },
  ],
}
