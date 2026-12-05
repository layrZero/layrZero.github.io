export type ProductStatus = 'available' | 'planned';

export type ProductDocsEntry = {
  name: string;
  shortName: string;
  slug: string;
  status: ProductStatus;
  docsPath: string;
  productHost: string;
  productHostStatus: string;
  sourceRepoPath: string;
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
    sourceRepoPath: 'C:\\Users\\adyse\\Documents\\github\\India-marketConnector',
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
    sourceRepoPath: 'Indian-crossTrader',
    description: 'Find research channels and manage Research360 and partner topics in the Vyapar Sanket Android app.',
  },
];
