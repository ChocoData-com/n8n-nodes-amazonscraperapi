import type { INodeProperties } from 'n8n-workflow';
import { DEFAULT_MARKETPLACE, marketplaceOptions, zipCodeOption } from './SharedOptions';

/**
 * "Offer → Get Many" operation - wraps GET /api/v1/amazon/offers.
 *
 * Every seller's offer for one ASIN (10 per page): price, shipping,
 * condition, seller name and rating, FBA, delivery dates, plus the Buy Box
 * winner in `buybox`. 5 credits per page returned.
 *
 * "Simplify" returns one n8n item per offer (from `offers`, which excludes
 * the Buy Box offer) with the most useful fields. Off, the full response is
 * one item.
 */

const showOnlyForOfferGet = {
	resource: ['offer'],
	operation: ['getAll'],
};

export const offerOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['offer'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many offers for a product',
				description:
					"Get every seller's offer for one ASIN: price, shipping, condition, seller rating, FBA and the Buy Box winner. 5 credits per page returned.",
				routing: {
					request: {
						method: 'GET',
						url: '/api/v1/amazon/offers',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								enabled: '={{ $parameter.simplify }}',
								properties: {
									property: 'offers',
								},
							},
							{
								type: 'set',
								enabled: '={{ $parameter.simplify }}',
								properties: {
									value:
										'={{ { position: $responseItem.position, seller_name: $responseItem.seller_name, price: $responseItem.price, currency: $responseItem.currency, shipping_price: $responseItem.shipping_price, condition: $responseItem.condition_code, fulfilled_by_amazon: $responseItem.fulfilled_by_amazon, seller_rating: $responseItem.seller_rating, delivery_date: $responseItem.delivery_date } }}',
								},
							},
						],
					},
				},
			},
		],
		default: 'getAll',
	},
];

export const offerFields: INodeProperties[] = [
	{
		displayName: 'ASIN',
		name: 'query',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'B09HN3Q81F',
		description: 'The 10-character Amazon ASIN, for example <code>B09HN3Q81F</code>',
		displayOptions: { show: showOnlyForOfferGet },
		routing: {
			send: {
				type: 'query',
				property: 'query',
			},
		},
	},
	{
		displayName: 'Marketplace',
		name: 'domain',
		type: 'options',
		options: marketplaceOptions,
		default: DEFAULT_MARKETPLACE,
		description: 'Which Amazon marketplace to read offers from. Defaults to amazon.com (US).',
		displayOptions: { show: showOnlyForOfferGet },
		routing: {
			send: {
				type: 'query',
				property: 'domain',
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: false,
		description:
			'Whether to return one item per offer with the most useful fields (position, seller, price, shipping, condition, FBA, seller rating, delivery date). The Buy Box offer is only in the full response.',
		displayOptions: { show: showOnlyForOfferGet },
	},
	{
		displayName: 'Additional Options',
		name: 'additionalOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showOnlyForOfferGet },
		options: [
			{
				displayName: 'All Pages',
				name: 'all_pages',
				type: 'boolean',
				default: false,
				description:
					'Whether to fetch every page of offers in one request, up to Max Pages. Charged 5 credits per page returned. Do not combine with Page.',
				routing: {
					send: {
						type: 'query',
						property: 'all_pages',
					},
				},
			},
			{
				displayName: 'Condition',
				name: 'condition',
				type: 'options',
				default: 'new',
				options: [
					{ name: 'New', value: 'new' },
					{ name: 'Used', value: 'used' },
				],
				description: 'Only offers in this condition',
				routing: {
					send: {
						type: 'query',
						property: 'condition',
					},
				},
			},
			{
				displayName: 'Max Pages',
				name: 'max_pages',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 10 },
				default: 10,
				description: 'Most pages All Pages fetches (1-10). Also caps the credits reserved.',
				routing: {
					send: {
						type: 'query',
						property: 'max_pages',
					},
				},
			},
			{
				displayName: 'Page',
				name: 'page',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 100 },
				default: 1,
				description: 'Offers page to fetch, 1-based (10 offers per page). The Buy Box and total come with page 1.',
				routing: {
					send: {
						type: 'query',
						property: 'page',
					},
				},
			},
			{
				displayName: 'Prime Only',
				name: 'prime_only',
				type: 'boolean',
				default: false,
				description: 'Whether to return only Prime-eligible offers',
				routing: {
					send: {
						type: 'query',
						property: 'prime_only',
					},
				},
			},
			zipCodeOption,
		],
	},
];
