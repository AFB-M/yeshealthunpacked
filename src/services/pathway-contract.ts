import { z } from "zod";
import {
  pathwayCountries,
  pathwayRoles,
  pathwayInterests,
  pathwayContributions,
} from "@/data/pathway";
import { objectives, opportunities } from "@/data/strategy";
import { validateAnswer, type Evidence } from "./grounding-contract";

const choices = (values: string[]) =>
  z
    .array(z.string().refine((v) => values.includes(v)))
    .max(values.length)
    .transform((v) => [...new Set(v)]);
export const pathwayProfileSchema = z
  .object({
    country: z.string().refine((v) => !v || pathwayCountries.includes(v)),
    roles: choices(pathwayRoles),
    interests: choices(pathwayInterests),
    experience: z.string().max(1500),
    aspirations: z.string().max(1500),
    contributions: choices(pathwayContributions),
  })
  .strict();
export type PathwayProfile = z.infer<typeof pathwayProfileSchema>;
export const newPathwayProfile = (): PathwayProfile => ({
  country: "",
  roles: [],
  interests: [],
  experience: "",
  aspirations: "",
  contributions: [],
});
export const pathwayOutputSchema = z
  .object({
    supported: z.boolean(),
    title: z.string(),
    explanation: z.string(),
    alignments: z.array(
      z
        .object({
          objective: z.number(),
          why: z.string(),
          direction: z.string(),
          evidenceIds: z.array(z.string()),
        })
        .strict(),
    ),
    contributions: z.array(z.string()),
    development: z.array(z.object({ area: z.string(), why: z.string() }).strict()),
    actions: z.array(z.string()),
    resourceIds: z.array(z.number()),
    startingPoint: z.string(),
    uncertainty: z.string(),
  })
  .strict();
export type PathwayOutput = z.infer<typeof pathwayOutputSchema>;
export function validatePathway(output: PathwayOutput, evidence: Evidence[]) {
  if (
    !output.supported ||
    !output.title.trim() ||
    output.alignments.length < 1 ||
    output.alignments.length > 3 ||
    new Set(output.alignments.map((a) => a.objective)).size !== output.alignments.length ||
    output.development.length < 2 ||
    output.development.length > 4 ||
    output.actions.length < 3 ||
    output.actions.length > 5 ||
    !output.contributions.length ||
    !output.startingPoint.trim()
  )
    throw new Error(
      "The pathway did not contain a complete grounded starting point. Please generate a fresh pathway.",
    );
  const prose = [
    output.title,
    output.explanation,
    output.startingPoint,
    output.uncertainty,
    ...output.contributions,
    ...output.actions,
    ...output.development.flatMap((d) => [d.area, d.why]),
    ...output.alignments.flatMap((a) => [a.why, a.direction]),
  ];
  if (prose.some((t) => /https?:\/\/|\[\d+\]|\b(?:p\.|pp\.|page\s+\d)/i.test(t)))
    throw new Error(
      "The pathway contained an unsupported reference. Please generate a fresh pathway.",
    );
  const alignments = output.alignments.map((a) => {
    const objective = objectives.find((o) => o.id === a.objective);
    if (
      !objective ||
      !a.evidenceIds.length ||
      a.evidenceIds.some(
        (id) => !evidence.some((p) => p.id === id && p.objective_number === a.objective),
      )
    )
      throw new Error(
        "An objective alignment lacked matching strategy evidence. Please generate a fresh pathway.",
      );
    const checked = validateAnswer(
      {
        supported: true,
        statements: [{ text: a.direction, evidenceIds: a.evidenceIds }],
        responseMode: "informational",
        navigation: {
          fit: "",
          contributions: [],
          recommendation: "",
          actions: [],
          uncertainty: "",
        },
        clarification: "",
      },
      evidence,
    );
    if (!checked.citations.length)
      throw new Error(
        "A strategy reference could not be verified. Please generate a fresh pathway.",
      );
    return {
      objective: a.objective,
      title: objective.title,
      why: a.why,
      direction: a.direction,
      citations: checked.citations,
    };
  });
  // The current directory explicitly marks every entry as an unverified sample.
  // Do not promote sample entries to confirmed resources or open opportunities.
  if (output.resourceIds.some((id) => !opportunities.some((o) => o.id === id)))
    throw new Error("A suggested resource does not exist in the directory.");
  return {
    title: output.title,
    explanation: output.explanation,
    alignments,
    contributions: output.contributions,
    development: output.development,
    actions: output.actions,
    startingPoint: output.startingPoint,
    uncertainty: output.uncertainty,
    resources: [] as { id: number; title: string; url: string }[],
  };
}
export const pathwayResultSchema = z.object({
  title: z.string(),
  explanation: z.string(),
  alignments: z
    .array(
      z.object({
        objective: z.number().int().min(1).max(5),
        title: z.string(),
        why: z.string(),
        direction: z.string(),
        citations: z
          .array(
            z.object({
              id: z.string(),
              title: z.string(),
              section: z.string(),
              page: z.string(),
              url: z.string().url().startsWith("https://"),
            }),
          )
          .min(1),
      }),
    )
    .min(1)
    .max(3),
  contributions: z.array(z.string()).min(1),
  development: z
    .array(z.object({ area: z.string(), why: z.string() }))
    .min(2)
    .max(4),
  actions: z.array(z.string()).min(3).max(5),
  startingPoint: z.string(),
  uncertainty: z.string(),
  resources: z.array(z.object({ id: z.number(), title: z.string(), url: z.string() })).max(0),
});
export type PathwayResult = z.infer<typeof pathwayResultSchema>;
