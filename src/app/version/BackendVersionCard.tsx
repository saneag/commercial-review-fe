'use client';

import { useEffect, useState } from 'react';

import BuiltAt from './BuiltAt';
import VersionCard from './VersionCard';

interface BackendVersion {
  commit?: string;
  builtAt?: string | null;
  environment?: string;
}

export default function BackendVersionCard() {
  const [version, setVersion] = useState<BackendVersion | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${process.env.NEXT_PUBLIC_API_URL ?? ''}/version`, {
      signal: controller.signal,
      cache: 'no-store',
    })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then(setVersion)
      .catch((error) => {
        if (error?.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const placeholder = failed ? 'unavailable' : 'loading…';

  return (
    <VersionCard
      title='Backend'
      rows={[
        ['Commit', version ? version.commit || 'unknown' : placeholder],
        ['Built', version ? <BuiltAt value={version.builtAt} /> : placeholder],
        [
          'Environment',
          version ? version.environment || 'unknown' : placeholder,
        ],
      ]}
    />
  );
}
