export type ProductStatus = 'available' | 'planned';

export type ProductDocsEntry = {
  name: string;
  shortName: string;
  slug: string;
  status: ProductStatus;
  docsPath: string;
  productHost?: string;
  productHostStatus: string;
  download?: {label: string; url: string};

  description: string;
};

export const products: ProductDocsEntry[] = [
  {
    name: 'Layr0 India Market Connector',
    shortName: 'IMC',
    slug: 'imc',
    status: 'available',
    docsPath: '/docs/products/imc',
    productHost: 'https://imc.layr0.org',
    productHostStatus: 'Hosted by Layr0',
    description:
      'Layr0-hosted broker gateway for Indian market automation, REST APIs, WebSocket market data, analyzer mode, and strategy reconciliation.',
  },
  {
    name: 'Vyapar Sanket',
    shortName: 'Vyapar Sanket',
    slug: 'vyapar-sanket',
    status: 'available',
    docsPath: '/docs/products/vyapar-sanket',
    productHost: 'https://vyaparsanket.layr0.org',
    productHostStatus: 'Android app',
    download: {
      label: 'Get it on Google Play',
      url: 'https://play.google.com/store/apps/details?id=app.sales4radii.indiancrossTrader',
    },
    description: 'Find research channels and manage Research360 and partner topics in the Vyapar Sanket Android app.',
  },
  {
    name: 'Registered RA',
    shortName: 'Registered RA',
    slug: 'registered-ra',
    status: 'available',
    docsPath: '/docs/products/registered-ra',
    productHostStatus: 'Windows desktop',
    download: {
      label: 'Find the Windows installer',
      url: 'https://layr0.org/console/getting-started',
    },
    description: 'Set up an analyst terminal, publish strategies, review employee submissions and follow OPEN and CLOSE signals.',
  },
];
