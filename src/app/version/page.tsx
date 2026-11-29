import type { Metadata } from 'next';

import BackendVersionCard from './BackendVersionCard';
import BuiltAt from './BuiltAt';
import VersionCard from './VersionCard';

export const metadata: Metadata = {
  title: 'Version',
  robots: { index: false, follow: false },
};

export default function VersionPage() {
  return (
    <main className='mx-auto my-[10vh] flex w-full max-w-[420px] flex-col gap-6 px-6'>
      <h1 className='text-3xl font-semibold'>Version</h1>
      <VersionCard
        title='Frontend'
        rows={[
          ['Commit', process.env.APP_COMMIT || 'unknown'],
          ['Built', <BuiltAt key='built' value={process.env.APP_BUILT_AT} />],
          ['Environment', process.env.NODE_ENV],
        ]}
      />
      <BackendVersionCard />
    </main>
  );
}
