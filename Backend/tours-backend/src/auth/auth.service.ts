import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    // ✅ Cambia findByEmail a findOne (o el método correcto)
    const user = await this.usersService.findOne({ where: { email } });
    
    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    throw new UnauthorizedException('Invalid credentials');
  }

async login(email: string, password: string) {
  const user = await this.validateUser(email, password);
  const payload = { sub: user.id, email: user.email, role: user.role };
  
  // ✅ Esta línea debe generar y devolver los permisos
  const permissions = this.getPermissionsForRole(user.role);
  
  return {
    user,
    token: this.jwtService.sign(payload),
    permissions // ← ¡No olvidar esto!
  };
}
  async register(email: string, password: string, role?: string) {
    return this.usersService.create(email, password, role);
  }

  // ✅ Método para generar permisos basados en el rol
  private getPermissionsForRole(role: string): any[] {
    if (role === 'admin') {
      return [
        { action: 'manage', subject: 'all' } // Admin puede gestionar todo
      ];
    } else if (role === 'editor') {
      return [
        { action: 'create', subject: 'Tour' },
        { action: 'read', subject: 'Tour' },
        { action: 'update', subject: 'Tour' }
      ];
    }
    return []; // Usuario normal sin permisos especiales
  }
}