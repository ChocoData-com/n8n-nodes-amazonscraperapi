import type { INodeProperties } from 'n8n-workflow';
import { DEFAULT_MARKETPLACE, marketplaceOptions } from './SharedOptions';

/**
 * "Best Seller" operations:
 *
 *   1. "Get Chart"      - GET /api/v1/amazon/bestsellers. One page (50 ranks)
 *                         of a Best Sellers or New Releases chart. 5 credits
 *                         per page; a partial page is free.
 *   2. "Get Categories" - GET /api/v1/amazon/bestsellers/categories. The
 *                         department slugs and subcategory node ids to use
 *                         as Category. Free, cached 24 h.
 *
 * "Simplify" on Get Chart returns one n8n item per ranked product.
 */

const showOnlyForChart = {
	resource: ['bestSeller'],
	operation: ['getChart'],
};

const showForBoth = {
	resource: ['bestSeller'],
	operation: ['getChart', 'getCategories'],
};

export const bestSellerOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['bestSeller'] } },
		options: [
			{
				name: 'Get Categories',
				value: 'getCategories',
				action: 'Get best seller categories',
				description:
					'List departments and subcategories with their slugs and node IDs, to use as Category. Free.',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/amazon/bestsellers/categories',
					},
				},
			},
			{
				name: 'Get Chart',
				value: 'getChart',
				action: 'Get a best sellers chart page',
				description:
					'Get one Best Sellers or New Releases chart page: 50 ranked products with ASIN, title, price, rating and reviews. 5 credits per page.',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/amazon/bestsellers',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								enabled: '={{ $parameter.simplify }}',
								properties: {
									property: 'items',
								},
							},
						],
					},
				},
			},
		],
		default: 'getChart',
	},
];

export const bestSellerFields: INodeProperties[] = [
	{
		displayName: 'Marketplace',
		name: 'domain',
		type: 'options',
		options: marketplaceOptions,
		default: DEFAULT_MARKETPLACE,
		description: 'Which Amazon marketplace chart to read. Defaults to amazon.com (US).',
		displayOptions: { show: showForBoth },
		routing: {
			send: {
				type: 'query',
				property: 'domain',
			},
		},
	},
	{
		displayName: 'List',
		name: 'list',
		type: 'options',
		options: [
			{ name: 'Best Sellers', value: 'best_sellers' },
			{ name: 'New Releases', value: 'new_releases' },
		],
		default: 'best_sellers',
		description: 'Which chart: Best Sellers or Hot New Releases',
		displayOptions: { show: showForBoth },
		routing: {
			send: {
				type: 'query',
				property: 'list',
			},
		},
	},
	{
		displayName: 'Category',
		name: 'category',
		type: 'string',
		default: '',
		placeholder: 'electronics',
		description:
			'A browse node ID (<code>281407</code>), a department slug (<code>electronics</code>), <code>slug/node</code>, or an Amazon Best Sellers URL. Leave empty for the all-departments page. Get IDs with Get Categories.',
		displayOptions: { show: showForBoth },
		routing: {
			send: {
				type: 'query',
				property: 'category',
				value: '={{ $value || undefined }}',
			},
		},
	},
	{
		displayName: 'Page',
		name: 'page',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 2 },
		default: 1,
		description: 'Chart page: 1 for ranks 1-50, 2 for ranks 51-100',
		displayOptions: { show: showOnlyForChart },
		routing: {
			send: {
				type: 'query',
				property: 'page',
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: false,
		description:
			'Whether to return one item per ranked product instead of the full chart response (category, breadcrumbs, subcategories, items)',
		displayOptions: { show: showOnlyForChart },
	},
	{
		displayName: 'Additional Options',
		name: 'additionalOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showForBoth },
		options: [
			{
				displayName: 'Residential IP Country',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'US',
				description:
					'ISO-2 country code for the exit IP (e.g. <code>US</code>). Does not change the marketplace or currency.',
				routing: {
					send: {
						type: 'query',
						property: 'country',
					},
				},
			},
		],
	},
];
