import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

/**
 * Marketplaces accepted by Amazon Scraper API. The `value` is the actual
 * Amazon domain suffix the API expects on the wire (e.g. `co.uk` for the UK
 * marketplace, `com.br` for Brazil). Names are shown in plain English in the
 * dropdown.
 *
 * Keep this list in sync with the canonical list in the public SDK:
 *   https://github.com/ChocoData-com/amazon-scraper-api-sdk-node/blob/main/src/index.ts
 */
export const marketplaceOptions: INodePropertyOptions[] = [
	{ name: 'United States (amazon.com)', value: 'com' },
	{ name: 'United Kingdom (amazon.co.uk)', value: 'co.uk' },
	{ name: 'Germany (amazon.de)', value: 'de' },
	{ name: 'France (amazon.fr)', value: 'fr' },
	{ name: 'Italy (amazon.it)', value: 'it' },
	{ name: 'Spain (amazon.es)', value: 'es' },
	{ name: 'Canada (amazon.ca)', value: 'ca' },
	{ name: 'Japan (amazon.co.jp)', value: 'co.jp' },
	{ name: 'India (amazon.in)', value: 'in' },
	{ name: 'Brazil (amazon.com.br)', value: 'com.br' },
	{ name: 'Mexico (amazon.com.mx)', value: 'com.mx' },
	{ name: 'Australia (amazon.com.au)', value: 'com.au' },
	{ name: 'Netherlands (amazon.nl)', value: 'nl' },
	{ name: 'Poland (amazon.pl)', value: 'pl' },
	{ name: 'Sweden (amazon.se)', value: 'se' },
	{ name: 'Singapore (amazon.sg)', value: 'sg' },
	{ name: 'Turkey (amazon.com.tr)', value: 'com.tr' },
	{ name: 'United Arab Emirates (amazon.ae)', value: 'ae' },
	{ name: 'Saudi Arabia (amazon.sa)', value: 'sa' },
	{ name: 'Egypt (amazon.eg)', value: 'eg' },
];

export const DEFAULT_MARKETPLACE = 'com';

/**
 * Delivery location (`zip_code`), shared by Product, Search and Offer.
 * Supported marketplaces and formats: https://amazonscraperapi.com/docs/guides/delivery-location
 */
export const zipCodeOption: INodeProperties = {
	displayName: 'Zip Code',
	name: 'zip_code',
	type: 'string',
	default: '',
	placeholder: '10001',
	description:
		'Delivery location: price, Buy Box, stock and delivery dates as a shopper at this postal code sees them. US ZIP (<code>10001</code>), UK postcode (<code>SW1A 1AA</code>), DE PLZ (<code>10115</code>); also fr, it, es, ca, com.mx, com.br, co.jp, se, pl, in, sg. No extra credits.',
	routing: {
		send: {
			type: 'query',
			property: 'zip_code',
			value: '={{ $value || undefined }}',
		},
	},
};
