// packages/shared/src/schemas.ts
import { z } from "zod";


export const ClipReq = z.object({
  videoUrl: z.string().url(),
  start: z.string(), // "HH:MM:SS.s"
  end: z.string(),
  w: z.number().optional(),
  fps: z.number().optional(),
  headers: z.record(z.string()).optional()
});


export const Annotation = z.object({
  eventId: z.string(),
  half: z.enum(["1H","2H"]),
  team: z.string().optional(),
  shot_px: z.tuple([z.number(), z.number()]),
  target_px: z.tuple([z.number(), z.number()]),
  shot_m: z.tuple([z.number(), z.number()]),
  target_m: z.tuple([z.number(), z.number()]),
  distance: z.number(),
  angle: z.number(),
  phase: z.enum(["open","CK","FK","TH"]).optional(),
  onTarget: z.boolean().optional(),
  homographyId: z.string()
});

export const Event = z.object({
    id: z.string(),
    kind: z.enum(["shot", "goal"]),
    start: z.string(),
    end: z.string(),
    team: z.string().optional(),
    player: z.string().optional(),
});

export type Event = z.infer<typeof Event>;
