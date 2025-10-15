// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { Strategy, Profile } from 'passport-linkedin-oauth2';

// @Injectable()
// export class LinkedInStrategy extends PassportStrategy(Strategy, 'linkedin') {
//   constructor() {
//     super({
//       clientID: process.env.LINKEDIN_CLIENT_ID!,       // Your LinkedIn app client ID
//       clientSecret: process.env.LINKEDIN_CLIENT_SECRET!, // Your LinkedIn app secret
//       callbackURL:
//         process.env.LINKEDIN_CALLBACK_URL ||
//         'http://localhost:3000/auth/linkedin/callback',
//       scope: ['r_liteprofile', 'r_emailaddress'],
//       // Remove passReqToCallback to satisfy TypeScript
//     });
//   }

//   async validate(
//     accessToken: string,
//     refreshToken: string,
//     profile: Profile,
//     done: (err: any, user?: any) => void,
//   ): Promise<any> {
//     // Build a user object from LinkedIn profile
//     const user = {
//       linkedinId: profile.id,
//       firstName: profile.name?.givenName || '',
//       lastName: profile.name?.familyName || '',
//       fullName: profile.displayName || '',
//       email: profile.emails?.[0]?.value || '',
//       profilePicture: profile.photos?.[0]?.value || '',
//       accessToken,
//     };

//     done(null, user); // Pass to req.user
//   }
// }


import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-linkedin-oauth2';

@Injectable()
export class LinkedInStrategy extends PassportStrategy(Strategy, 'linkedin') {
  constructor() {
    super({
      clientID: process.env.LINKEDIN_CLIENT_ID!,
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
      callbackURL: process.env.LINKEDIN_CALLBACK_URL!,
      scope: ['r_liteprofile', 'r_emailaddress'],
      state: true, // ✅ allow it by casting below
    } as any); // <-- cast as any to bypass TS type error
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: Function,
  ) {
    const user = {
      linkedinId: profile.id,
      fullName: profile.displayName || '',
      email: profile.emails?.[0]?.value || '',
      profilePicture: profile.photos?.[0]?.value || '',
      headline: profile._json.headline || '',
      skills: profile._json.skills?.values?.map(s => s.skill.name) || [],
    };
    done(null, user);
  }
}
