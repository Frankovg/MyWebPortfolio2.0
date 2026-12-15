import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const numberFormatter = new Intl.NumberFormat('en');

export function AnalyticsStatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number;
  description: string;
}) {
  return (
    <Card className='border-darkPrimary border-2 rounded-md w-full h-full'>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className='text-4xl text-primary'>{numberFormatter.format(value)}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

export function AnalyticsUnavailableCard({ reason }: { reason: 'not-configured' | 'error' }) {
  return (
    <Card className='border-darkPrimary border-2 rounded-md w-full h-full'>
      <CardHeader>
        <CardTitle className='text-xl'>Vercel Web Analytics</CardTitle>
        <CardDescription className={reason === 'error' ? 'text-secondary' : undefined}>
          {reason === 'not-configured'
            ? 'Set VERCEL_ANALYTICS_TOKEN and VERCEL_PROJECT_ID (and VERCEL_TEAM_ID for team projects) to show traffic data.'
            : 'Traffic data could not be loaded from Vercel. Try again later.'}
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
