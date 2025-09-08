import { SetMetadata } from '@nestjs/common';
import { AppAbility } from './casl-ability.factory';

export const CHECK_POLICIES_KEY = 'check_policy';
export const CheckPolicies = (handler: (ability: AppAbility) => boolean) =>
  SetMetadata(CHECK_POLICIES_KEY, handler);
