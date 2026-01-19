'use server';

/**
 * @fileOverview A portfolio drift detection AI agent.
 *
 * - portfolioDriftDetection - A function that handles the portfolio drift detection process.
 * - PortfolioDriftDetectionInput - The input type for the portfolioDriftDetection function.
 * - PortfolioDriftDetectionOutput - The return type for the portfolioDriftDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioDriftDetectionInputSchema = z.object({
  currentAllocation: z.record(z.number()).describe('The current asset allocation of the portfolio, as a map of asset name to percentage.'),
  previousAllocation: z.record(z.number()).describe('The previous asset allocation of the portfolio, as a map of asset name to percentage.'),
  driftThreshold: z.number().describe('The threshold for drift detection, as a percentage. For example, 0.05 for 5%.'),
});
export type PortfolioDriftDetectionInput = z.infer<typeof PortfolioDriftDetectionInputSchema>;

const PortfolioDriftDetectionOutputSchema = z.object({
  driftDetected: z.boolean().describe('Whether or not drift is detected.'),
  driftSummary: z.string().describe('A summary of the drift detected, if any.'),
});
export type PortfolioDriftDetectionOutput = z.infer<typeof PortfolioDriftDetectionOutputSchema>;

export async function portfolioDriftDetection(input: PortfolioDriftDetectionInput): Promise<PortfolioDriftDetectionOutput> {
  return portfolioDriftDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioDriftDetectionPrompt',
  input: {schema: PortfolioDriftDetectionInputSchema},
  output: {schema: PortfolioDriftDetectionOutputSchema},
  prompt: `You are an expert financial advisor specializing in portfolio drift detection.

You will use the current and previous asset allocations to determine if the portfolio has drifted significantly from its intended allocation.

A significant drift is defined as any asset class deviating by more than the drift threshold.

Current Allocation: {{{currentAllocation}}}
Previous Allocation: {{{previousAllocation}}}
Drift Threshold: {{{driftThreshold}}}

Determine whether drift has occurred, and provide a summary of the drift, including which asset classes have drifted by more than the threshold.
Set driftDetected to true if drift is detected, and false otherwise.
`,
});

const portfolioDriftDetectionFlow = ai.defineFlow(
  {
    name: 'portfolioDriftDetectionFlow',
    inputSchema: PortfolioDriftDetectionInputSchema,
    outputSchema: PortfolioDriftDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
