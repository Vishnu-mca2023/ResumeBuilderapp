


import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { ResumesService } from './resumes.service';
import { CreateResumeDto } from './dto/create-resume.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('resumes')
export class ResumesController {
  constructor(private readonly resumesService: ResumesService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createResumeDto: CreateResumeDto, @Request() req) {
    const resumeData = {
      ...createResumeDto,
      userId: req.user.userId,
    };
    return this.resumesService.create(resumeData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  async findMyResumes(@Request() req) {
    return this.resumesService.findByUser(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req) {
    const resume = await this.resumesService.findOne(id);
    if (!resume) return { message: 'Resume not found' };
    if (resume.userId !== req.user.userId) return { message: 'Access denied' };
    return resume;
  }
}


