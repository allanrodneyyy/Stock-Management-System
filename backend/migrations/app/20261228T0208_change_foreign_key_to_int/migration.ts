#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract';
import startContract from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract';
import endContract from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract.json' with { type: 'json' };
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
        column: 'productId',
        type: 'int4',
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Notes',
        column: 'productId',
        type: 'int4',
      }),
      this.createIndex({
        schema: 'public',
        table: 'Category',
        index: 'Category_productId_idx_5858600a',
        columns: ['productId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Notes',
        index: 'Notes_productId_idx_5858600a',
        columns: ['productId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Category',
        foreignKey: {
          name: 'Category_productId_fkey',
          columns: ['productId'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Notes',
        foreignKey: {
          name: 'Notes_productId_fkey',
          columns: ['productId'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
