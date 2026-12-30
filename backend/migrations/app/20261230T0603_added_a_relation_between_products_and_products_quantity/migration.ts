#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/ee22336e2055b84201e9a7ff96cf2d99b52107ff884873a93c39c8aee9794429/contract';
import endContract from '../../snapshots/ee22336e2055b84201e9a7ff96cf2d99b52107ff884873a93c39c8aee9794429/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/f8d1c361d2ed7d907ee47313b41393e7f3e210a205d0ce1bea1dc1a3719b2e0d/contract';
import startContract from '../../snapshots/f8d1c361d2ed7d907ee47313b41393e7f3e210a205d0ce1bea1dc1a3719b2e0d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Category',
        column: col('createdAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Category',
        column: col('updatedAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Notes',
        column: col('createdAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Notes',
        column: col('updatedAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Product_Quantity',
        column: col('createdAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Product_Quantity',
        column: col('updatedAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product_Quantity',
        column: 'min_threshold',
        type: 'int4',
        temporaryDefault: sql`0`,
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Product_Quantity',
        column: 'productId',
        type: 'int4',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Product_Quantity',
        column: 'reorder_quantity',
        type: 'int4',
        temporaryDefault: sql`0`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'Product_Quantity',
        index: 'Product_Quantity_productId_idx_5858600a',
        columns: ['productId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Product_Quantity',
        foreignKey: {
          name: 'Product_Quantity_productId_fkey',
          columns: ['productId'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
