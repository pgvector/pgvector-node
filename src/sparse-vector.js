import { format } from 'node:util';

/**
 * @param {unknown} value
 * @returns {number}
 */
function intStrict(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
    throw new Error('invalid integer');
  }
  const num = Number(value);
  if (!Number.isSafeInteger(num)) {
    throw new Error('invalid integer');
  }
  return num;
}

/**
 * @param {string} value
 * @returns {number}
 */
function parseIntStrict(value) {
  const num = parseInt(value, 10);
  if (!Number.isSafeInteger(num)) {
    throw new Error('invalid integer');
  }
  return num;
}

/**
 * @param {string} value
 * @returns {number}
 */
export function parseFloatStrict(value) {
  const num = parseFloat(value);
  if (Number.isNaN(num)) {
    throw new Error('invalid float');
  }
  return num;
}

export class SparseVector {
  /** @type {number} */
  dimensions = 0;

  /** @type {number[]} */
  indices = [];

  /** @type {number[]} */
  values = [];

  /**
   * @overload
   * @param {string | number[]} value
   */

  /**
   * @overload
   * @param {Map<number, number> | object} value
   * @param {number} dimensions
   */

  /**
   * @param {string | number[] | Map<number, number> | object} value
   * @param {number} [dimensions]
   */
  constructor(value, dimensions) {
    if (typeof dimensions !== 'undefined') {
      // @ts-ignore
      this.#fromMap(value, dimensions);
    } else if (typeof value === 'string') {
      this.#fromSql(value);
    } else {
      // @ts-ignore
      this.#fromDense(value);
    }
  }

  /**
   * @returns {string}
   */
  toPostgres() {
    const values = this.values;
    const elements = this.indices.map((index, i) => format('%i:%f', index + 1, values[i])).join(',');
    return format('{%s}/%d', elements, this.dimensions);
  }

  /**
   * @returns {string}
   */
  toString() {
    return this.toPostgres();
  }

  /**
   * @returns {number[]}
   */
  toArray() {
    const arr = Array(this.dimensions).fill(0.0);
    for (const [i, index] of this.indices.entries()) {
      arr[index] = this.values[i];
    }
    return arr;
  }

  /**
   * @param {string} value
   */
  #fromSql(value) {
    const parts = value.split('/', 2);
    if (parts.length != 2 || !parts[0].startsWith('{') || !parts[0].endsWith('}')) {
      throw new Error('malformed sparsevec literal');
    }

    this.dimensions = parseIntStrict(parts[1]);

    if (parts[0].length > 2) {
      const elements = parts[0].slice(1, -1).split(',');
      for (const element of elements) {
        const ep = element.split(':', 2);
        if (ep.length != 2) {
          throw new Error('malformed sparsevec literal');
        }
        this.indices.push(parseIntStrict(ep[0]) - 1);
        this.values.push(parseFloatStrict(ep[1]));
      }
    }

    this.#validate();
  }

  /**
   * @param {number[]} value
   */
  #fromDense(value) {
    this.dimensions = value.length;

    for (const [i, v] of value.entries()) {
      const f = Number(v);
      if (f != 0) {
        this.indices.push(Number(i));
        this.values.push(f);
      }
    }
  }

  /**
   * @param {Map<number, number>} map
   * @param {number} dimensions
   */
  #fromMap(map, dimensions) {
    this.dimensions = intStrict(dimensions);
    if (this.dimensions < 0) {
      throw new Error('negative dimensions');
    }

    let entries = [...(map instanceof Map ? map.entries() : Object.entries(map)).map(v => [intStrict(v[0]), Number(v[1])])];
    entries.sort((a, b) => a[0] - b[0]);
    let prevIndex = null;
    for (const [i, v] of entries) {
      if (i < 0 || i >= this.dimensions) {
        throw new Error('index out of bounds');
      }

      if (i == prevIndex) {
        throw new Error('duplicate index');
      }

      if (v != 0) {
        this.indices.push(i);
        this.values.push(v);
      }

      prevIndex = i;
    }
  }

  #validate() {
    if (this.dimensions < 0) {
      throw new Error('negative dimensions');
    }

    if (this.indices.some(i => i < 0 || i >= this.dimensions)) {
      throw new Error('index out of bounds');
    }

    for (let i = 0; i < this.indices.length - 1; i++) {
      if (this.indices[i] >= this.indices[i + 1]) {
        if (this.indices[i] == this.indices[i + 1]) {
          throw new Error('duplicate index');
        } else {
          throw new Error('index out of order');
        }
      }
    }

    if (this.values.includes(0)) {
      throw new Error('zero value');
    }
  }
}
