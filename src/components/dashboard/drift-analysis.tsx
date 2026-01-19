'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { runDriftAnalysis } from '@/lib/actions';
import { driftAnalysisData } from '@/lib/data';
import { Lightbulb, TriangleAlert, Bot } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full">
            {pending ? 'Analyzing...' : 'Analyze Drift'}
        </Button>
    );
}

export default function DriftAnalysis() {
    const initialState = {};
    const [state, formAction] = useFormState(runDriftAnalysis, initialState);

    return (
        <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
                Use our AI to detect significant shifts from your target asset allocation.
            </p>
            <form action={formAction}>
                 <input type="hidden" name="currentAllocation" value={JSON.stringify(driftAnalysisData.currentAllocation)} />
                <input type="hidden" name="previousAllocation" value={JSON.stringify(driftAnalysisData.previousAllocation)} />
                <input type="hidden" name="driftThreshold" value={driftAnalysisData.driftThreshold} />
                <SubmitButton />
            </form>

            {useFormStatus().pending && (
                <div className="space-y-2 pt-2">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            )}

            {state.error && (
                <Alert variant="destructive">
                    <TriangleAlert className="h-4 w-4" />
                    <AlertTitle>Analysis Failed</AlertTitle>
                    <AlertDescription>{state.error}</AlertDescription>
                </Alert>
            )}

            {state.result && (
                 <Alert variant={state.result.driftDetected ? "default" : "default"} className={state.result.driftDetected ? 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800' : 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'}>
                    {state.result.driftDetected ? <Lightbulb className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    <AlertTitle className="font-headline">
                        {state.result.driftDetected ? "Drift Detected" : "No Significant Drift Detected"}
                    </AlertTitle>
                    <AlertDescription>
                        {state.result.driftSummary}
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
