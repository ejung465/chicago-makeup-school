'use client';
// Inside the editor's live-preview pane: refresh the page whenever Nini or Lauren presses Save.
import { RefreshRouteOnSave } from '@payloadcms/live-preview-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function LiveRefresh() {
  const router = useRouter();
  const [origin, setOrigin] = useState('');
  useEffect(() => {
    if (window.self !== window.top) setOrigin(window.location.origin);
  }, []);
  if (!origin) return null;
  return <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={origin} />;
}
