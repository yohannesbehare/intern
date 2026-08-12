import { z } from "zod";

/** Used for Reject and Return-for-Correction — a reason is mandatory (SRS BR-7). Approve needs no reason. */
export const decisionReasonSchema = z.object({
  reason: z.string().min(10, "Please provide at least a brief reason (10+ characters)."),
});

export type DecisionReasonValues = z.infer<typeof decisionReasonSchema>;
