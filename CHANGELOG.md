## 0.4.0 (unreleased)

- Improved validation for `SparseVector`
- Fixed types for Knex.js
- Removed deprecated functions

## 0.3.1 (2026-11-04)

- Added `postgres` module
- Fixed parsing for zero sparse vectors

## 0.3.0 (2026-05-31)

- Switched to ESM
- Improved types
- Deprecated `registerType` function for node-postgres (use `registerTypes` instead)
- Deprecated `registerType` and `registerTypes` functions for Sequelize (use `import 'pgvector/sequelize'` instead)
- Deprecated `enableExtension` function for Knex.js and Objection.js (use `createExtensionIfNotExists` instead)
- Removed `utils` module (use main module instead)
- Dropped support for Node < 22
- Dropped support for TypeScript < 4.7
- Dropped support for MikroORM < 6

## 0.2.1 (2025-05-20)

- Improved support for migrations with Sequelize

## 0.2.0 (2024-06-27)

- Added support for `halfvec` and `sparsevec` types to node-postgres
- Added support for `halfvec` and `sparsevec` types to Knex.js
- Added support for `halfvec` and `sparsevec` types to Sequelize
- Added support for `halfvec` and `sparsevec` types to pg-promise
- Added support for `halfvec`, `bit`, and `sparsevec` types to MikroORM
- Added `l1Distance`, `hammingDistance`, and `jaccardDistance` functions for Knex.js
- Added `l1Distance`, `hammingDistance`, and `jaccardDistance` functions for Objection.js
- Added `l1Distance`, `hammingDistance`, and `jaccardDistance` functions for Kysely
- Added `l1Distance`, `hammingDistance`, and `jaccardDistance` functions for Sequelize
- Added `l1Distance`, `hammingDistance`, and `jaccardDistance` functions for MikroORM
- Added support for passing literals to distance functions with Sequelize
- Removed experimental `drizzle-orm` module (no longer needed)
- Dropped support for Node < 18

## 0.1.8 (2024-02-11)

- Added support for MikroORM 6

## 0.1.7 (2023-12-18)

- Added main module
- Added `kysely` module
- Added `mikro-orm` module
- Added `objection` module
- Added `pg-promise` module
- Added distance functions for Sequelize

## 0.1.6 (2023-12-12)

- Added `knex` module

## 0.1.5 (2023-08-19)

- Added experimental `drizzle-orm` module
- Improved TypeScript support

## 0.1.4 (2023-05-02)

- Fixed error with `import`

## 0.1.3 (2023-04-25)

- Added `utils` module

## 0.1.2 (2023-04-09)

- Added types to published package

## 0.1.1 (2023-03-30)

- Added types

## 0.1.0 (2021-06-18)

- First release
