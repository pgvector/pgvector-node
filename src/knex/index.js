/// <reference path="./index.d.ts" preserve="true" />

import knex from 'knex';
import { deprecate } from 'node:util';
import { fromSql, toSql } from '../index.js';
import { vectorType, halfvecType, sparsevecType } from '../utils.js';

// @ts-ignore
knex.SchemaBuilder.extend('enableExtension', deprecate(function (name) {
  return this.raw('CREATE EXTENSION IF NOT EXISTS ??', [name]);
}, 'enableExtension() is deprecated. Use createExtensionIfNotExists() instead.'));

/**
 * @param {number | {dimensions?: number} | null | undefined} options
 */
function getDimensions(options) {
  return options && typeof options === 'object' ? options.dimensions : options;
}

knex.TableBuilder.extend('vector', function (name, options) {
  return this.specificType(name, vectorType(getDimensions(options)));
});

knex.TableBuilder.extend('halfvec', function (name, options) {
  return this.specificType(name, halfvecType(getDimensions(options)));
});

knex.TableBuilder.extend('sparsevec', function (name, options) {
  return this.specificType(name, sparsevecType(getDimensions(options)));
});

knex.QueryBuilder.extend('l2Distance', function (column, value) {
  return this.client.raw('?? <-> ?', [column, toSql(value)]);
});

knex.QueryBuilder.extend('maxInnerProduct', function (column, value) {
  return this.client.raw('?? <#> ?', [column, toSql(value)]);
});

knex.QueryBuilder.extend('cosineDistance', function (column, value) {
  return this.client.raw('?? <=> ?', [column, toSql(value)]);
});

knex.QueryBuilder.extend('l1Distance', function (column, value) {
  return this.client.raw('?? <+> ?', [column, toSql(value)]);
});

knex.QueryBuilder.extend('hammingDistance', function (column, value) {
  return this.client.raw('?? <~> ?', [column, value]);
});

knex.QueryBuilder.extend('jaccardDistance', function (column, value) {
  return this.client.raw('?? <%> ?', [column, value]);
});

export { fromSql, toSql };

export default { fromSql, toSql };
