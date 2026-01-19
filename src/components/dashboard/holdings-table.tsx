import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { holdings } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function HoldingsTable() {
    const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(value);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Asset</TableHead>
          <TableHead className="hidden sm:table-cell">Shares</TableHead>
          <TableHead className="hidden md:table-cell">Price</TableHead>
          <TableHead className="text-right">Value</TableHead>
          <TableHead className="text-right hidden sm:table-cell">Today's Change</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {holdings.map((holding) => (
          <TableRow key={holding.symbol}>
            <TableCell>
              <div className="font-medium">{holding.symbol}</div>
              <div className="hidden text-sm text-muted-foreground md:inline">
                {holding.name}
              </div>
            </TableCell>
            <TableCell className="hidden sm:table-cell">{holding.shares}</TableCell>
            <TableCell className="hidden md:table-cell">{formatCurrency(holding.price)}</TableCell>
            <TableCell className="text-right">{formatCurrency(holding.value)}</TableCell>
            <TableCell className={cn("text-right hidden sm:table-cell", holding.change >= 0 ? 'text-accent' : 'text-destructive')}>
                <div className="flex items-center justify-end">
                    {holding.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                    <span>{holding.changePercent}%</span>
                </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
