import assert from 'node:assert';
import test from 'node:test';
import pgvector from 'pgvector';
import { SparseVector } from 'pgvector';

test('fromSql', () => {
  assert.deepEqual(pgvector.fromSql('[1,2,3]'), [1, 2, 3]);
  assert.deepEqual(pgvector.fromSql('{1:1,2:2,3:3}/3'), new SparseVector([1, 2, 3]));
  assert.equal(pgvector.fromSql(null), null);
  assert.throws(() => pgvector.fromSql(''), {message: 'invalid text representation'});
});

test('fromSqlZeroDimensions', () => {
  assert.deepEqual(pgvector.fromSql('[]'), []);
});

test('fromSqlNonNumber', () => {
  assert.throws(() => pgvector.fromSql('[a]'), {message: 'invalid float'});
  // parseFloat not super strict
  assert.deepEqual(pgvector.fromSql('[1a]'), [1]);
});

test('fromSqlCloseBrace', () => {
  assert.throws(() => pgvector.fromSql('[1}'), {message: 'malformed vector literal'});
});

test('toSql', () => {
  /** @type {string} */
  const dense = pgvector.toSql([1, 2, 3]);
  /** @type {string} */
  const sparse = pgvector.toSql(new SparseVector([1, 2, 3]));
  /** @type {null} */
  const missing = pgvector.toSql(null);
  assert.equal(dense, '[1,2,3]');
  assert.equal(sparse, '{1:1,2:2,3:3}/3');
  assert.equal(missing, null);
  // @ts-ignore
  assert.throws(() => pgvector.toSql({}), {message: 'expected array or sparse vector'});
});
