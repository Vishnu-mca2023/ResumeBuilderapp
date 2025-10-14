// import { Test, TestingModule } from '@nestjs/testing';
// import { AuthController } from './auth.controller';
// import { AuthService } from './auth.service';

// describe('AuthController', () => {
//   let controller: AuthController;
//   let service: AuthService;

//   // ✅ Mock AuthService
//   const mockAuthService = {
//     register: jest.fn().mockImplementation(dto => Promise.resolve({ message: `User ${dto.name} registered successfully` })),
//     login: jest.fn().mockImplementation(dto => Promise.resolve({ access_token: `token-for-${dto.email}` })),
//   };

//   beforeEach(async () => {
//     const module: TestingModule = await Test.createTestingModule({
//       controllers: [AuthController],
//       providers: [
//         {
//           provide: AuthService,
//           useValue: mockAuthService,
//         },
//       ],
//     }).compile();

//     controller = module.get<AuthController>(AuthController);
//     service = module.get<AuthService>(AuthService);
//   });

//   it('should be defined', () => {
//     expect(controller).toBeDefined();
//   });

//   describe('register', () => {
//     it('should call AuthService.register and return a dynamic success message', async () => {
//       const name = 'Alice';
//       const email = 'alice@test.com';
//       const password = '123456';
//       const dto = { name, email, password };
      
//       const result = await controller.register(dto as any);

//       expect(service.register).toHaveBeenCalledWith(dto);
//       expect(result).toEqual({ message: `User ${name} registered successfully` });
//     });
//   });

//   describe('login', () => {
//     it('should call AuthService.login and return a dynamic token', async () => {
//       const email = 'bob@test.com';
//       const password = 'abcdef';
//       const dto = { email, password };

//       const result = await controller.login(dto as any);

//       expect(service.login).toHaveBeenCalledWith(dto);
//       expect(result).toEqual({ access_token: `token-for-${email}` });
//     });
//   });
// });




import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  const mockAuthService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should call AuthService.register and return its result', async () => {
      const dto = { name: 'Test User', email: 'test@test.com', password: '123456' };
      const result = { message: 'User registered successfully' };

      mockAuthService.register.mockResolvedValue(result);

      expect(await controller.register(dto as any)).toEqual(result);
      expect(mockAuthService.register).toHaveBeenCalledWith(dto);
    });
  });

  describe('login', () => {
    it('should call AuthService.login and return token', async () => {
      const dto = { email: 'test@test.com', password: '123456' };
      const result = { access_token: 'dynamicToken' };

      mockAuthService.login.mockResolvedValue(result);

      expect(await controller.login(dto as any)).toEqual(result);
      expect(mockAuthService.login).toHaveBeenCalledWith(dto);
    });
  });
});
