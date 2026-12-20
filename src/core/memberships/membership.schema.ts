import { Schema, Types } from 'mongoose';

export interface Membership {
  communityId: Types.ObjectId;
  userId: Types.ObjectId;
  role: 'admin' | 'member';
}

export const MembershipSchema = new Schema<Membership>({
  communityId: { type: Schema.Types.ObjectId, ref: 'Community', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
}, { timestamps: true });

MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true });
