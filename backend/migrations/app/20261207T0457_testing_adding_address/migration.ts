#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/299674e698d36dee76015fa114e0a71e654e798d5f62833d6a986cae320865fa/contract';
import endContract from '../../snapshots/299674e698d36dee76015fa114e0a71e654e798d5f62833d6a986cae320865fa/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/42d064015a40c5cf5ed591c2b636d961473d227e912f3b1e373d272520e56b5c/contract';
import startContract from '../../snapshots/42d064015a40c5cf5ed591c2b636d961473d227e912f3b1e373d272520e56b5c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'User', column: 'role' }),
      this.addColumn({
        schema: 'public',
        table: 'User',
        column: col('address', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
