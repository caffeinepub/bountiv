import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { getAllCreditsData } from '../../lib/localCreditsLedger';
import { DollarSign } from 'lucide-react';

export default function CreditsMonitor() {
  const allCreditsData = getAllCreditsData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Credits Monitor</h1>
        <p className="text-muted-foreground">View all skill credits transactions</p>
        <Badge variant="outline" className="mt-2">MVP: Local storage only</Badge>
      </div>

      {allCreditsData.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No credit transactions yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {allCreditsData.map((userData) => (
            <Card key={userData.userId}>
              <CardHeader>
                <CardTitle className="text-lg">User: {userData.userId.slice(0, 20)}...</CardTitle>
                <CardDescription>Balance: {userData.balance} credits</CardDescription>
              </CardHeader>
              <CardContent>
                {userData.transactions.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No transactions</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Reason</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {userData.transactions.map((tx, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="text-sm">{new Date(tx.timestamp).toLocaleDateString()}</TableCell>
                          <TableCell className="text-sm">{tx.reason}</TableCell>
                          <TableCell className={`text-right font-medium ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
