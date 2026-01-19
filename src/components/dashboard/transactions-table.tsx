import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { transactions } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function TransactionsTable() {
    const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(value);

    const getBadgeVariant = (type: string) => {
        switch(type.toLowerCase()) {
            case 'buy': return 'default';
            case 'sell': return 'destructive';
            case 'dividend': return 'secondary';
            default: return 'outline';
        }
    }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead className="hidden sm:table-cell">Type</TableHead>
          <TableHead>Asset</TableHead>
          <TableHead className="hidden md:table-cell text-right">Shares</TableHead>
          <TableHead className="hidden md:table-cell text-right">Price</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((tx, index) => (
          <TableRow key={index}>
            <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
            <TableCell className="hidden sm:table-cell">
                <Badge variant={getBadgeVariant(tx.type)} className="capitalize">{tx.type}</Badge>
            </TableCell>
            <TableCell>
              <div className="font-medium">{tx.asset}</div>
              <div className="block text-sm text-muted-foreground sm:hidden">
                <Badge variant={getBadgeVariant(tx.type)} className="capitalize">{tx.type}</Badge>
              </div>
            </TableCell>
            <TableCell className="hidden md:table-cell text-right">{tx.shares ?? 'N/A'}</TableCell>
            <TableCell className="hidden md:table-cell text-right">{tx.price ? formatCurrency(tx.price) : 'N/A'}</TableCell>
            <TableCell className={cn("text-right font-medium", tx.type === 'Buy' ? 'text-destructive' : 'text-accent' )}>
                {tx.type === 'Buy' ? '-' : '+'}
                {formatCurrency(tx.total)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
