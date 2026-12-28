#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/6e5b570ad65bab6f2b0f6451e90d16112333e638d963bd048e747d782c05743e/contract';
import endContract from '../../snapshots/6e5b570ad65bab6f2b0f6451e90d16112333e638d963bd048e747d782c05743e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract';
import startContract from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropColumn({ schema: 'public', table: 'Product', column: 'product_category' }),
      this.dropColumn({ schema: 'public', table: 'Product', column: 'product_notes' }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Category',
        column: 'product_id',
        type: 'text',
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Notes',
        column: 'product_id',
        type: 'text',
      }),
      this.createIndex({
        schema: 'public',
        table: 'Category',
        index: 'Category_product_id_idx_22a2b7d2',
        columns: ['product_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Notes',
        index: 'Notes_product_id_idx_22a2b7d2',
        columns: ['product_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Category',
        foreignKey: {
          name: 'Category_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Notes',
        foreignKey: {
          name: 'Notes_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
