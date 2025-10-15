

// export class CreateResumeDto {
//   readonly name: string;
//   readonly email: string;
//   readonly phone: string;
//   readonly address: string;
//   readonly portfolio?: string; // New field
//   readonly summary?: string;
//   readonly skills: string[];
//   readonly education: {
//     degree: string;
//     institution: string;
//     year: string;
//     percentage?: number; // Added percentage
//   }[];
//   readonly hsc?: { school: string; year: string; percentage: number }; // HSC field
//   readonly experience: {
//     company: string;
//     role: string;
//     duration: string;
//     description: string;
//   }[];
//   readonly certification?: string; // Already present
//   readonly userId?: string;
// }


// src/resumes/dto/create-resume.dto.ts
export class CreateResumeDto {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly address: string;
  readonly portfolio?: string;
  readonly summary?: string;
  readonly skills: string[];
  readonly education: {
    degree: string;
    institution: string;
    year: string;
    percentage?: number;
  }[];
  readonly hsc?: {
    school: string;
    year: string;
    percentage?: number;
  };
  readonly experience?: {
    company: string;
    role?: string;  // ← added role here
    duration: string;
    description?: string;
  }[];
  readonly certification?: string;
  readonly role?: string; // ← new general role field
  readonly userId?: string; // for logged-in user
}
