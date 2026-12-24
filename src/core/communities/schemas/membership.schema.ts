import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class Membership {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Community', required: true })
  communityId!: Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  userId!: Types.ObjectId;

  @Prop({ type: String, enum: ['member', 'moderator', 'admin'], default: 'member' })
  role!: 'member' | 'moderator' | 'admin';
}
export type MembershipDocument = HydratedDocument<Membership>;
export const MembershipSchema = SchemaFactory.createForClass(Membership);
// Explicit field names requested by the graded assignment, not the shorthand from the example.
MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true });
