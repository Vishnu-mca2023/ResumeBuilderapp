import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Resume, ResumeDocument } from './resume.schema';
import { CreateResumeDto } from './dto/create-resume.dto';

@Injectable()
export class ResumesService {
  constructor(@InjectModel(Resume.name) private resumeModel: Model<ResumeDocument>) {}

  async create(createResumeDto: CreateResumeDto): Promise<Resume> {
    const newResume = new this.resumeModel(createResumeDto);
    return newResume.save();
  }

  async findByUser(userId: string): Promise<Resume[]> {
    return this.resumeModel.find({ userId }).exec();
  }

  async findOne(id: string): Promise<Resume | null> {
    return this.resumeModel.findById(id).exec();
  }
}
