'use client';

import { ErrorPage } from '@/pages/error/error.page';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: VoidFunction;
}) {
  return <ErrorPage error={error} reset={reset} />;
}
