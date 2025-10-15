import { Test, TestingModule } from '@nestjs/testing';
import { ResumesController } from './resumes.controller';
import { ResumesService } from './resumes.service';

describe('ResumesController', () => {
  let controller: ResumesController;
  let service: ResumesService;

  const mockResume = {
    name: 'John Doe',
    email: 'john@test.com',
    phone: '1234567890',
    address: '123 Street',
    skills: ['JS', 'Node.js'],
    education: [],
    experience: [],
    userId: 'user123',
  };

  const mockService = {
    create: jest.fn().mockResolvedValue(mockResume),
    findByUser: jest.fn().mockResolvedValue([mockResume]),
    findOne: jest.fn().mockResolvedValue(mockResume),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ResumesController],
      providers: [{ provide: ResumesService, useValue: mockService }],
    }).compile();

    controller = module.get<ResumesController>(ResumesController);
    service = module.get<ResumesService>(ResumesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a resume', async () => {
    const req = { user: { userId: 'user123' } };
    const dto = { ...mockResume };
    const result = await controller.create(dto as any, req as any);
    expect(service.create).toHaveBeenCalledWith({ ...dto, userId: 'user123' });
    expect(result).toEqual(mockResume);
  });

  it('should return my resumes', async () => {
    const req = { user: { userId: 'user123' } };
    const result = await controller.findMyResumes(req as any);
    expect(service.findByUser).toHaveBeenCalledWith('user123');
    expect(result).toEqual([mockResume]);
  });

  it('should return a single resume by ID', async () => {
    const req = { user: { userId: 'user123' } };
    const result = await controller.findOne('resume123', req as any);
    expect(service.findOne).toHaveBeenCalledWith('resume123');
    expect(result).toEqual(mockResume);
  });

  it('should return "Resume not found" if resume does not exist', async () => {
    jest.spyOn(service, 'findOne').mockResolvedValueOnce(null);
    const req = { user: { userId: 'user123' } };
    const result = await controller.findOne('notfound', req as any);
    expect(result).toEqual({ message: 'Resume not found' });
  });

  it('should return "Access denied" if userId does not match', async () => {
    const otherResume = { ...mockResume, userId: 'otherUser' };
    jest.spyOn(service, 'findOne').mockResolvedValueOnce(otherResume);
    const req = { user: { userId: 'user123' } };
    const result = await controller.findOne('resume123', req as any);
    expect(result).toEqual({ message: 'Access denied' });
  });
});
