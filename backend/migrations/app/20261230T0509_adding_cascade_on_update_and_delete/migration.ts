#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/bc8dd485af88f35d08524d1c3dab29c3e22daba4afa116b290622f68ff5eea46/contract';
import startContract from '../../snapshots/bc8dd485af88f35d08524d1c3dab29c3e22daba4afa116b290622f68ff5eea46/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/f8d1c361d2ed7d907ee47313b41393e7f3e210a205d0ce1bea1dc1a3719b2e0d/contract';
import endContract from '../../snapshots/f8d1c361d2ed7d907ee47313b41393e7f3e210a205d0ce1bea1dc1a3719b2e0d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Category',
        constraint: 'Category_productId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Notes',
        constraint: 'Notes_productId_fkey',
        kind: 'foreignKey',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Category',
        foreignKey: {
          name: 'Category_productId_fkey',
          columns: ['productId'],
          references: { schema: 'public', table: 'Product', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Notes',
        foreignKey: {
          name: 'Notes_productId_fkey',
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
