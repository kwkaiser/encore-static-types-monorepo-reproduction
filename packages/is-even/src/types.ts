import { z } from "zod";

const EvenResponseSchema = z.object({
  isEven: z.boolean(),
  message: z.string(),
});

/**
 * Does not work when embedded in encore generic
 */
export type EvenResponse = z.infer<typeof EvenResponseSchema>;

/**
 * Works when embedded in encore generic
 */
export type EvenResponse2 = {
  isEven: boolean;
  message: string;
};
