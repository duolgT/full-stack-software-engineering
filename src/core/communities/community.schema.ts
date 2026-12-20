import { Schema, Types } from 'mongoose';

export interface Community {
  name: string;
  description: string;
  type: string;
  slug: string;
  createdBy: Types.ObjectId;
}

export const CommunitySchema = new Schema<Community>({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

CommunitySchema.index({ name: 'text', description: 'text' });
