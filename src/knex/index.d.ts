import 'knex';

declare module 'knex' {
  namespace Knex {
    // https://knexjs.org/guide/extending.html
    interface TableBuilder {
      vector(name: string, options?: any): Knex.ColumnBuilder;
      halfvec(name: string, options?: any): Knex.ColumnBuilder;
      sparsevec(name: string, options?: any): Knex.ColumnBuilder;
    }

    // https://knexjs.org/guide/query-builder.html#extending-query-builder
    interface QueryInterface<TRecord extends {} = any, TResult = any> {
      l2Distance(column: any, value: any): Knex.Raw;
      maxInnerProduct(column: any, value: any): Knex.Raw;
      cosineDistance(column: any, value: any): Knex.Raw;
      l1Distance(column: any, value: any): Knex.Raw;
      hammingDistance(column: any, value: any): Knex.Raw;
      jaccardDistance(column: any, value: any): Knex.Raw;
    }
  }
}
