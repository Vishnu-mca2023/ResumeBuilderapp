// // src/resumes/schemas/resume.schema.ts
// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document } from 'mongoose';

// @Schema({ timestamps: true })
// export class Resume extends Document {
//   @Prop({ required: true })
//   name: string;

//   @Prop({ required: true })
//   email: string;

//   @Prop({ required: true })
//   phone: string;

//   @Prop()
//   address: string;

//   @Prop()
//   summary: string;

//   @Prop([String])
//   skills: string[];

//   @Prop({
//     type: [
//       {
//         degree: String,
//         institution: String,
//         year: String,
//       },
//     ],
//   })
//   education: {
//     degree: string;
//     institution: string;
//     year: string;
//   }[];

//   @Prop({
//     type: [
//       {
//         company: String,
//         role: String,
//         duration: String,
//         description: String,
//       },
//     ],
//   })
//   experience: {
//     company: string;
//     role: string;
//     duration: string;
//     description: string;
//   }[];

//   @Prop([String])
//   certifications: string[];

//   @Prop({ required: true })
//   userId: string; // link resume to user
// }

// export const ResumeSchema = SchemaFactory.createForClass(Resume);


import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ResumeDocument = Resume & Document;

@Schema({ timestamps: true })
export class Resume {
  @Prop({ required: true }) name: string;
  @Prop({ required: true }) email: string;
  @Prop({ required: true }) phone: string;
  @Prop({ required: true }) address: string;
  @Prop() portfolio?: string;
  @Prop() summary?: string;
  @Prop([String]) skills: string[];

  @Prop([
    {
      degree: String,
      institution: String,
      year: String,
      percentage: Number,
    },
  ])
  education: { degree: string; institution: string; year: string; percentage?: number }[];

  @Prop({
    type: {
      school: String,
      year: String,
      percentage: Number,
    },
  })
  hsc?: { school: string; year: string; percentage: number };

  @Prop([
    {
      company: String,
      role: String,
      duration: String,
      description: String,
    },
  ])
  experience: { company: string; role: string; duration: string; description: string }[];

  @Prop() certification?: string;

  @Prop() userId?: string;
}

export const ResumeSchema = SchemaFactory.createForClass(Resume);
