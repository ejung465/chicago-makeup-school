// After any edit, rebuild the cached public pages so the change shows on the next page load.
import { revalidatePath } from 'next/cache';

export function revalidateSite() {
  try {
    revalidatePath('/', 'layout');
  } catch {
    // Outside a Next.js request (seed script, migrations): nothing is cached yet.
  }
}
