#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract';
import startContract from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bc8dd485af88f35d08524d1c3dab29c3e22daba4afa116b290622f68ff5eea46/contract';
import endContract from '../../snapshots/bc8dd485af88f35d08524d1c3dab29c3e22daba4afa116b290622f68ff5eea46/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'Category', column: 'category' }),
      this.dropColumn({ schema: 'public', table: 'Notes', column: 'notes' }),
      this.addColumn({
        schema: 'public',
        table: 'Category',
        column: col('product_category', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'Notes',
        column: col('product_notes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
