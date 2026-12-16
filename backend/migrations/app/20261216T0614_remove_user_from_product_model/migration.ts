#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/822e44e7f9c32bb54f24329f6ad46982c0c30f25cf4568607517021ca6ab9dac/contract';
import endContract from '../../snapshots/822e44e7f9c32bb54f24329f6ad46982c0c30f25cf4568607517021ca6ab9dac/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e045fa7c33661484bd5db5ee7a00d4114ca3ea4c50c7b4d0f62b0de383525020/contract';
import startContract from '../../snapshots/e045fa7c33661484bd5db5ee7a00d4114ca3ea4c50c7b4d0f62b0de383525020/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Product',
        constraint: 'Product_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({ schema: 'public', table: 'User', constraint: 'User_email_key' }),
      this.dropColumn({ schema: 'public', table: 'Product', column: 'date' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'address' }),
      this.dropColumn({ schema: 'public', table: 'User', column: 'email' }),
      this.createTable({
        schema: 'public',
        table: 'Category',
        columns: [
          col('category', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Notes',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('createdAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('product_category', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('product_notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
