'use server';

import { portfolioDriftDetection, PortfolioDriftDetectionInput, PortfolioDriftDetectionOutput } from "@/ai/flows/portfolio-drift-detection";

export type DriftAnalysisState = {
    result?: PortfolioDriftDetectionOutput;
    error?: string;
}

export async function runDriftAnalysis(
    prevState: DriftAnalysisState,
    formData: FormData
): Promise<DriftAnalysisState> {
    const input: PortfolioDriftDetectionInput = {
        currentAllocation: JSON.parse(formData.get('currentAllocation') as string),
        previousAllocation: JSON.parse(formData.get('previousAllocation') as string),
        driftThreshold: parseFloat(formData.get('driftThreshold') as string),
    }

    try {
        const result = await portfolioDriftDetection(input);
        return { result };
    } catch (e: any) {
        console.error(e);
        return { error: e.message || "An unknown error occurred." };
    }
}
