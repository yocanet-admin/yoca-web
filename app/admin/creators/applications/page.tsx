import { Suspense } from 'react';
import Requests from '@/components/admin/creators/Requests';

export default function Page() {
  return <Suspense><Requests kind="creator" /></Suspense>;
}
