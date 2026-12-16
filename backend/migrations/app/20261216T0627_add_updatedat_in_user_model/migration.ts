#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/396e74efa011ff54bac56c76db598940dd4f9d91d7d056788a084838a5f20d2b/contract';
import endContract from '../../snapshots/396e74efa011ff54bac56c76db598940dd4f9d91d7d056788a084838a5f20d2b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/822e44e7f9c32bb54f24329f6ad46982c0c30f25cf4568607517021ca6ab9dac/contract';
import startContract from '../../snapshots/822e44e7f9c32bb54f24329f6ad46982c0c30f25cf4568607517021ca6ab9dac/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'Product',
        column: col('updatedAt', 'timestamptz(3)', {
          notNull: true,
          default: fn(sql`now()`),
          codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
