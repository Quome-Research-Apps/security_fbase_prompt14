import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HoldingsTable } from './holdings-table';
import { TransactionsTable } from './transactions-table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export function PortfolioTabs() {
  return (
    <Tabs defaultValue="holdings">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="holdings">Holdings</TabsTrigger>
        <TabsTrigger value="transactions">Transactions</TabsTrigger>
      </TabsList>
      <TabsContent value="holdings">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Current Holdings</CardTitle>
                <CardDescription>An overview of your current investments.</CardDescription>
            </CardHeader>
            <CardContent>
                <HoldingsTable />
            </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="transactions">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Transaction History</CardTitle>
                <CardDescription>A log of all your buy, sell, and dividend activities.</CardDescription>
            </CardHeader>
            <CardContent>
                <TransactionsTable />
            </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
