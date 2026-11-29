import { ReactNode } from 'react';

export default function VersionCard({
  title,
  rows,
}: {
  title: string;
  rows: [string, ReactNode][];
}) {
  return (
    <section className='rounded-2xl border p-6'>
      <h2 className='mb-4 text-lg font-semibold'>{title}</h2>
      <dl className='flex flex-col gap-3'>
        {rows.map(([label, value]) => (
          <div key={label} className='flex justify-between gap-4 text-sm'>
            <dt className='text-muted-foreground'>{label}</dt>
            <dd className='font-mono'>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
