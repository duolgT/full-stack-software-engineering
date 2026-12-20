import { Schema } from 'mongoose';

export interface User {
  name: string;
  email: string;
  profile: { bio?: string; location?: string };
  skills: string[];
}

const ProfileSchema = new Schema<User['profile']>({
  bio: { type: String, trim: true },
  location: { type: String, trim: true },
}, { _id: false });

export const UserSchema = new Schema<User>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  profile: { type: ProfileSchema, default: () => ({}) },
  skills: { type: [String], default: [] },
}, { timestamps: true, minimize: false });
