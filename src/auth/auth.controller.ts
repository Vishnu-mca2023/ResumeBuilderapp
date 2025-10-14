import { Controller, Post, Body, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from '@nestjs/passport';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // =======================
  // JWT routes
  // =======================
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  // =======================
  // LinkedIn OAuth
  // =======================
  @Get('linkedin')
  @UseGuards(AuthGuard('linkedin'))
  linkedinLogin() {
    // This route triggers the LinkedIn OAuth login flow.
    // Passport automatically redirects to LinkedIn.
  }

  @Get('linkedin/callback')
  @UseGuards(AuthGuard('linkedin'))
  linkedinCallback(@Req() req: Request, @Res() res: Response) {
    // Passport puts the LinkedIn profile info in req.user
    const user = (req as any).user;

    // Prepare a safe string to pass to frontend
    const userData = encodeURIComponent(JSON.stringify({
      fullName: user.displayName || '',
      email: user.emails?.[0]?.value || '',
      headline: user.headline || '',
      profilePicture: user.photos?.[0]?.value || '',
      skills: user.skills || [],
    }));

    // Redirect to frontend page that handles auto-fill
    res.redirect(`http://localhost:5173/fill-linkedin?user=${userData}`);
  }
}



