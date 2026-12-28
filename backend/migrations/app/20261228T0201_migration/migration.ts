#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/6e5b570ad65bab6f2b0f6451e90d16112333e638d963bd048e747d782c05743e/contract';
import startContract from '../../snapshots/6e5b570ad65bab6f2b0f6451e90d16112333e638d963bd048e747d782c05743e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract';
import endContract from '../../snapshots/adcb89a0ce015178b9f0fe6c0d63b011fc12125fcda4131a1628716053972dfe/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Category',
        constraint: 'Category_product_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Notes',
        constraint: 'Notes_product_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'Category',
        index: 'Category_product_id_idx_22a2b7d2',
      }),
      this.dropColumn({ schema: 'public', table: 'Category', column: 'product_id' }),
      this.dropIndex({ schema: 'public', table: 'Notes', index: 'Notes_product_id_idx_22a2b7d2' }),
      this.dropColumn({ schema: 'public', table: 'Notes', column: 'product_id' }),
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
