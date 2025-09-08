import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { CaslAbilityFactory } from './casl-ability.factory';
import { CHECK_POLICIES_KEY } from './check-policies.decorator';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(private reflector: Reflector, private caslAbilityFactory: CaslAbilityFactory) {}

  canActivate(context: ExecutionContext): boolean {
    const handler = this.reflector.get(CHECK_POLICIES_KEY, context.getHandler());
    if (!handler) return true;

    const ability = this.caslAbilityFactory.createForUser();
    return handler(ability);
  }
}
