import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { overview } from '@/lib/data';
import { cn } from '@/lib/utils';
import { CircleDollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function OverviewCards() {
    const formatCurrency = (value: number) =>
        new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(value);
    
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(overview.totalValue)}</div>
          <p className="text-xs text-muted-foreground">
            Total gain of {formatCurrency(overview.totalGain)} ({overview.totalGainPercent}%)
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Today&apos;s Gain/Loss</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className={cn("text-2xl font-bold", overview.todayChange >= 0 ? 'text-accent' : 'text-destructive')}>
            {overview.todayChange >= 0 ? '+' : ''}{formatCurrency(overview.todayChange)}
          </div>
          <p className={cn("text-xs", overview.todayChange >= 0 ? 'text-accent' : 'text-destructive', 'flex items-center')}>
             {overview.todayChange >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
            {overview.todayChangePercent}%
          </p>
        </CardContent>
      </Card>
    </>
  );
}
