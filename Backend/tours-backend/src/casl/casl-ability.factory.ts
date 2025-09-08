import { Injectable } from '@nestjs/common';
import { AbilityBuilder, Ability } from '@casl/ability';

// 🔹 Enum para usar como valor
export enum Actions {
  Create = 'create',
  Read = 'read',
  Update = 'update',
  Delete = 'delete',
  Manage = 'manage',
}

// Subjects posibles
export type Subjects = 'Tour' | 'all';

// Tipo de Ability
export type AppAbility = Ability<[Actions, Subjects]>;

@Injectable()
export class CaslAbilityFactory {
  createForUser() {
    const { can, cannot, build } = new AbilityBuilder<AppAbility>(Ability);

    can(Actions.Manage, 'all'); // permisos globales

    return build({
      detectSubjectType: (item: any) => item.constructor, // 🔹 usar any
    });
  }
}
