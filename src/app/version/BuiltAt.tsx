'use client';

import { useEffect, useState } from 'react';

import { formatBuiltAt } from './formatBuiltAt';

// Formatted after mount so server and client markup match.
export default function BuiltAt({ value }: { value?: string | null }) {
  const [text, setText] = useState('');

  useEffect(() => {
    setText(formatBuiltAt(value));
  }, [value]);

  return <span suppressHydrationWarning>{text || '\u00a0'}</span>;
}
