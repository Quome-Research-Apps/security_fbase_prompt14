import { Header } from '@/components/dashboard/header';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { PerformanceChart } from '@/components/dashboard/performance-chart';
import { PortfolioTabs } from '@/components/dashboard/portfolio-tabs';
import AllocationChart from '@/components/dashboard/allocation-chart';
import DriftAnalysis from '@/components/dashboard/drift-analysis';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <OverviewCards />
        </div>
        <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <PerformanceChart />
            </CardContent>
          </Card>
          <div className="grid gap-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Asset Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                    <AllocationChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">AI Drift Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                    <DriftAnalysis />
                </CardContent>
            </Card>
          </div>
        </div>
        <div>
          <PortfolioTabs />
        </div>
      </main>
    </div>
  );
}
