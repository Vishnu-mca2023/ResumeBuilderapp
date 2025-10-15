import { Test, TestingModule } from '@nestjs/testing';
import { ResumesService } from './resumes.service';
import { getModelToken } from '@nestjs/mongoose';
import { Resume } from './resume.schema';

describe('ResumesService', () => {
  let service: ResumesService;
  let model: any;

  const mockResumeData = {
    name: 'John Doe',
    email: 'john@test.com',
    phone: '1234567890',
    address: '123 Street',
    skills: ['JS', 'Node.js'],
    education: [],
    experience: [],
    userId: 'user123',
  };

  beforeEach(async () => {
    // ✅ Correct way: mock Mongoose model as class
    class MockResumeModel {
      constructor(private dto: any) {
        Object.assign(this, dto);
      }
      save = jest.fn().mockResolvedValue(this);
    }

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ResumesService,
        {
          provide: getModelToken(Resume.name),
          useValue: MockResumeModel, // provide the "constructor"
        },
      ],
    }).compile();

    service = module.get<ResumesService>(ResumesService);
    model = module.get(getModelToken(Resume.name));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new resume', async () => {
    const result = await service.create(mockResumeData as any);
    expect(result).toMatchObject(mockResumeData);
  });

  it('should find resumes by user', async () => {
    const mockExec = jest.fn().mockResolvedValue([mockResumeData]);
    model.find = jest.fn().mockReturnValue({ exec: mockExec });

    const result = await service.findByUser('user123');
    expect(result).toEqual([mockResumeData]);
    expect(model.find).toHaveBeenCalledWith({ userId: 'user123' });
  });

  it('should find one resume by ID', async () => {
    const mockExec = jest.fn().mockResolvedValue(mockResumeData);
    model.findById = jest.fn().mockReturnValue({ exec: mockExec });

    const result = await service.findOne('resume123');
    expect(result).toEqual(mockResumeData);
    expect(model.findById).toHaveBeenCalledWith('resume123');
  });
});
