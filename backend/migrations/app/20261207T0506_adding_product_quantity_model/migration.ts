#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/299674e698d36dee76015fa114e0a71e654e798d5f62833d6a986cae320865fa/contract';
import startContract from '../../snapshots/299674e698d36dee76015fa114e0a71e654e798d5f62833d6a986cae320865fa/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e045fa7c33661484bd5db5ee7a00d4114ca3ea4c50c7b4d0f62b0de383525020/contract';
import endContract from '../../snapshots/e045fa7c33661484bd5db5ee7a00d4114ca3ea4c50c7b4d0f62b0de383525020/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Product_Quantity',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('quantity', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product',
        column: 'product_sku',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Product_Quantity',
        foreignKey: {
          name: 'Product_Quantity_id_fkey',
          columns: ['id'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
