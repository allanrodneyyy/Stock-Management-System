#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/396e74efa011ff54bac56c76db598940dd4f9d91d7d056788a084838a5f20d2b/contract';
import startContract from '../../snapshots/396e74efa011ff54bac56c76db598940dd4f9d91d7d056788a084838a5f20d2b/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract';
import endContract from '../../snapshots/a7a7348039b66e2a9274304954f3a608ec5334b323c9b35b934c79cf7e8944ce/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Product_Quantity',
        constraint: 'Product_Quantity_id_fkey',
        kind: 'foreignKey',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
