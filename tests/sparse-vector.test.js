import assert from 'node:assert';
import test from 'node:test';
import { SparseVector } from 'pgvector';

test('fromSql', () => {
  const vec = new SparseVector('{1:1,3:2,5:3}/6');
  assert.deepEqual(vec.toArray(), [1, 0, 2, 0, 3, 0]);
  assert.equal(vec.dimensions, 6);
  assert.deepEqual(vec.indices, [0, 2, 4]);
  assert.deepEqual(vec.values, [1, 2, 3]);
});

test('fromSqlZeroElements', () => {
  const vec = new SparseVector('{}/3');
  assert.deepEqual(vec.toArray(), [0, 0, 0]);
  assert.equal(vec.dimensions, 3);
  assert.deepEqual(vec.indices, []);
  assert.deepEqual(vec.values, []);
});

test('fromSqlEmptyString', () => {
  assert.throws(() => new SparseVector(''), {message: 'malformed sparsevec literal'});
});

test('fromSqlOpenBrace', () => {
  assert.throws(() => new SparseVector('[1:1}/3'), {message: 'malformed sparsevec literal'});
});

test('fromSqlCloseBrace', () => {
  assert.throws(() => new SparseVector('{1:1]/3'), {message: 'malformed sparsevec literal'});
});

test('fromSqlNoSeparator', () => {
  assert.throws(() => new SparseVector('{1}/3'), {message: 'malformed sparsevec literal'});
});

test('fromSqlNoIndex', () => {
  assert.throws(() => new SparseVector('{:1}/3'), {message: 'invalid integer'});
});

test('fromSqlNoValue', () => {
  assert.throws(() => new SparseVector('{1:}/3'), {message: 'invalid float'});
});

test('fromSqlNonNumberIndex', () => {
  assert.throws(() => new SparseVector('{a:1}/3'), {message: 'invalid integer'});
  // parseInt not super strict
  assert.deepEqual(new SparseVector([1, 0, 0]), new SparseVector('{1a:1}/3'));
});

test('fromSqlNonNumberValue', () => {
  assert.throws(() => new SparseVector('{1:a}/3'), {message: 'invalid float'});
  // parseFloat not super strict
  assert.deepEqual(new SparseVector([1, 0, 0]), new SparseVector('{1:1a}/3'));
});

test('fromSqlLowIndex', () => {
  assert.throws(() => new SparseVector('{0:0}/3'), {message: 'index out of bounds'});
});

test('fromSqlHighIndex', () => {
  assert.throws(() => new SparseVector('{4:0}/3'), {message: 'index out of bounds'});
});

test('fromSqlDuplicateIndex', () => {
  assert.throws(() => new SparseVector('{1:0,1:0}/3'), {message: 'duplicate index'});
});

test('fromSqlOutOfOrderIndex', () => {
  assert.throws(() => new SparseVector('{2:1,1:1}/3'), {message: 'index out of order'});
});

test('fromSqlZeroValue', () => {
  assert.throws(() => new SparseVector('{1:0}/3'), {message: 'zero value'});
});

test('fromSqlNegativeDimensions', () => {
  assert.throws(() => new SparseVector('{}/-1'), {message: 'negative dimensions'});
});

test('fromSqlNonNumberDimensions', () => {
  assert.throws(() => new SparseVector('{}/a'), {message: 'invalid integer'});
  // parseInt not super strict
  assert.deepEqual(new SparseVector([0]), new SparseVector('{}/1a'));
});

test('fromDense', () => {
  const vec = new SparseVector([1, 0, 2, 0, 3, 0]);
  assert.equal(vec.toPostgres(), '{1:1,3:2,5:3}/6');
  assert.equal(vec.dimensions, 6);
  assert.deepEqual(vec.indices, [0, 2, 4]);
  assert.deepEqual(vec.values, [1, 2, 3]);
});

test('fromMap', () => {
  const map = new Map();
  map.set(2, 2);
  map.set(4, 3);
  map.set(0, 1);
  map.set(3, 0);
  const vec = new SparseVector(map, 6);
  assert.equal(vec.dimensions, 6);
  assert.deepEqual(vec.indices, [0, 2, 4]);
  assert.deepEqual(vec.values, [1, 2, 3]);
});

test('fromMapObject', () => {
  const map = {2: 2, 4: 3, 0: 1, 3: 0};
  const vec = new SparseVector(map, 6);
  assert.equal(vec.dimensions, 6);
  assert.deepEqual(vec.indices, [0, 2, 4]);
  assert.deepEqual(vec.values, [1, 2, 3]);
});

test('fromMapLowIndex', () => {
  assert.throws(() => new SparseVector({'-1': 0}, 3), {message: 'index out of bounds'});
});

test('fromMapHighIndex', () => {
  assert.throws(() => new SparseVector({3: 1}, 3), {message: 'index out of bounds'});
});

test('fromMapNonIntegerIndex', () => {
  assert.throws(() => new SparseVector({1.5: 1}, 3), {message: 'invalid integer'});
});

test('fromMapBlankIndex', () => {
  assert.throws(() => new SparseVector({'': 7}, 3), {message: 'invalid integer'});
  assert.throws(() => new SparseVector({'  ': 7}, 3), {message: 'invalid integer'});
});

test('fromMapNonNumericIndex', () => {
  assert.throws(() => new SparseVector(new Map([[null, 7]]), 3), {message: 'invalid integer'});
  assert.throws(() => new SparseVector(new Map([[false, 7]]), 3), {message: 'invalid integer'});
});

test('fromMapNegativeDimensions', () => {
  assert.throws(() => new SparseVector({}, -1), {message: 'negative dimensions'});
});

test('fromMapNonIntegerDimensions', () => {
  assert.throws(() => new SparseVector({}, 1.5), {message: 'invalid integer'});
});

test('toPostgres', () => {
  const vec = new SparseVector([1.23456789]);
  assert.equal(vec.toPostgres(), '{1:1.23456789}/1');
});
