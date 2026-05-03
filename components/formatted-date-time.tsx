'use client';

import { useEffect, useState } from 'react';

interface FormattedDateTimeProps {
  date: string | number | Date;
  options?: Intl.DateTimeFormatOptions;
  mode?: 'time' | 'date' | 'datetime';
}

export function FormattedDateTime({ date, options, mode = 'datetime' }: FormattedDateTimeProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return <span className="opacity-0">--:--</span>;

  const d = new Date(date);
  let str = '';
  
  if (mode === 'time') {
    str = d.toLocaleTimeString([], options || { hour: '2-digit', minute: '2-digit' });
  } else if (mode === 'date') {
    str = d.toLocaleDateString([], options || { dateStyle: 'medium' });
  } else {
    str = d.toLocaleString([], options || { dateStyle: 'medium', timeStyle: 'short' });
  }

  return <span>{str}</span>;
}
