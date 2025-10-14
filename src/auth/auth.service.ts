// // src/auth/auth.service.ts
// import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
// import { UsersService } from '../users/users.service';
// import { JwtService } from '@nestjs/jwt';
// import * as bcrypt from 'bcrypt';
// import { RegisterDto } from './dto/register.dto';
// import { LoginDto } from './dto/login.dto';
// import { UserDocument } from '../users/users.schema';

// @Injectable()
// export class AuthService {
//   constructor(
//     private usersService: UsersService, // For DB operations
//     private jwtService: JwtService,     // For JWT operations
//   ) {}

//   /**
//    * Register a new user
//    */
//   async register(registerDto: RegisterDto) {
//     // 1. Check if user already exists
//     const existingUser: UserDocument | null = await this.usersService.findByEmail(registerDto.email);
//     if (existingUser) {
//       throw new BadRequestException('User with this email already exists');
//     }

//     // 2. Hash password
//     const hashedPassword = await bcrypt.hash(registerDto.password, 10);

//     // 3. Create new user
//     const newUser: UserDocument = await this.usersService.create({
//       ...registerDto,
//       password: hashedPassword,
//     });

//     // 4. Create JWT payload
//     const payload = { sub: newUser._id.toHexString(), email: newUser.email };

//     // 5. Return access token
//     return {
//       access_token: this.jwtService.sign(payload),
//     };
//   }

//   /**
//    * Login existing user
//    */
//   async login(dto: LoginDto) {
//     // 1. Find user by email
//     const user: UserDocument | null = await this.usersService.findByEmail(dto.email);
//     if (!user) throw new UnauthorizedException('Invalid credentials');

//     // 2. Check if password is valid
//     const validPassword = await bcrypt.compare(dto.password, user.password);
//     if (!validPassword) throw new UnauthorizedException('Invalid credentials');

//     // 3. Create JWT payload
//     const payload = { sub: user._id.toHexString(), email: user.email };

//     // 4. Return access token
//     return {
//       access_token: this.jwtService.sign(payload),
//     };
//   }
// }




import { Injectable, UnauthorizedException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { UserDocument } from '../users/users.schema';
import { Types } from 'mongoose';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) throw new BadRequestException('User with this email already exists');

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const newUser = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const payload = { userId: (newUser._id as Types.ObjectId).toHexString(), email: newUser.email };

    try {
      return { access_token: this.jwtService.sign(payload) };
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException('Failed to generate JWT token');
    }
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);
    if (!user) throw new UnauthorizedException('Invalid email or password');

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid email or password');

    const payload = { userId: (user._id as Types.ObjectId).toHexString(), email: user.email };

    try {
      return { access_token: this.jwtService.sign(payload) };
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException('Failed to generate JWT token');
    }
  }

  async validateUser(userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    return user;
  }
}
