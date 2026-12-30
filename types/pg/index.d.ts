import { toSql } from '../index.js';
import type { ClientBase } from 'pg';
declare function registerTypes(client: ClientBase): Promise<void>;
export { registerTypes, toSql };
declare const _default: {
    registerTypes: typeof registerTypes;
    toSql: typeof toSql;
};
export default _default;
