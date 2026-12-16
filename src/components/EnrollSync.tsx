'use client';
// Keeps the Day/Evening picker and the form's Program choice in step, and handles the preview-only form.
import { useEffect } from 'react';

const times: Record<string, string> = { day: '10:00 AM', evening: '6:00 PM' };

export default function EnrollSync({ startLong }: { startLong: string }) {
  useEffect(() => {
    const summary = document.querySelector<HTMLElement>('[data-pick-summary]');
    const radios = Array.from(document.querySelectorAll<HTMLInputElement>('[data-pick] input, [data-form-cohort]'));
    const sync = (val: string) => {
      if (summary) summary.textContent = `Your first class: ${startLong}, ${times[val]}.`;
      radios.forEach((r) => (r.checked = r.value === val));
    };
    const onChange = (e: Event) => {
      const r = e.currentTarget as HTMLInputElement;
      if (r.checked) sync(r.value);
    };
    radios.forEach((r) => r.addEventListener('change', onChange));
    const form = document.querySelector<HTMLFormElement>('[data-preview-form]');
    const onSubmit = (e: Event) => {
      e.preventDefault();
      const done = form?.querySelector<HTMLElement>('[data-preview-done]');
      if (done) done.hidden = false;
    };
    form?.addEventListener('submit', onSubmit);
    return () => {
      radios.forEach((r) => r.removeEventListener('change', onChange));
      form?.removeEventListener('submit', onSubmit);
    };
  }, [startLong]);
  return null;
}
