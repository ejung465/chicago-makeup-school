import type { CollectionConfig } from 'payload';
import { revalidateSite } from '../lib/revalidate';

// Photos. Stored in Cloudflare R2 when the R2_* variables are set.
// Set the focal point (the dot in the editor) and every crop keeps that spot in frame.
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo', plural: 'Photos' },
  admin: { group: 'Content', description: 'Upload a photo, then drag the focal point onto the part that must stay in frame.' },
  access: { read: () => true },
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    crop: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
    imageSizes: [
      { name: 'portrait', width: 960, height: 1200, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'landscape', width: 1440, height: 960, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'wide', width: 1200, height: 900, formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'square', width: 480, height: 480, formatOptions: { format: 'webp', options: { quality: 80 } } },
    ],
    adminThumbnail: 'square',
  },
  fields: [
    {
      name: 'alt',
      label: 'Describe the photo',
      type: 'text',
      required: true,
      admin: { description: 'One sentence for people using screen readers, e.g. “A student blends eyeshadow on a classmate.”' },
    },
  ],
  hooks: { afterChange: [() => revalidateSite()], afterDelete: [() => revalidateSite()] },
};
