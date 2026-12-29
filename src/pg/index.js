import { deprecate } from 'node:util';
import { toSql } from '../index.js';
import { vectorFromSql, halfvecFromSql, sparsevecFromSql } from '../utils.js';

/** @import { ClientBase } from 'pg' */

/**
 * @param {ClientBase} client
 */
async function registerTypes(client) {
  const result = await client.query({
    text: `SELECT to_regtype(extnamespace::regnamespace || '.vector')::oid,
                  to_regtype(extnamespace::regnamespace || '.halfvec')::oid,
                  to_regtype(extnamespace::regnamespace || '.sparsevec')::oid
           FROM pg_extension WHERE extname = 'vector'`,
    rowMode: 'array'
  });
  const [vectorOid, halfvecOid, sparsevecOid] = result.rows[0] ?? [];

  if (!vectorOid) {
    throw new Error('vector type not found in the database');
  }

  client.setTypeParser(vectorOid, 'text', /** @type {(value: any) => any} */ function (value) {
    return vectorFromSql(value);
  });

  if (halfvecOid) {
    client.setTypeParser(halfvecOid, 'text', /** @type {(value: any) => any} */ function (value) {
      return halfvecFromSql(value);
    });
  }

  if (sparsevecOid) {
    client.setTypeParser(sparsevecOid, 'text', /** @type {(value: any) => any} */ function (value) {
      return sparsevecFromSql(value);
    });
  }
}

const registerType = deprecate(registerTypes, 'registerType() is deprecated. Use registerTypes() instead.');

export { registerType, registerTypes, toSql };

export default { registerType, registerTypes, toSql };
