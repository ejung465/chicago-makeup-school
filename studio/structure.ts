import type { StructureResolver, DefaultDocumentNodeResolver } from 'sanity/structure';
import { PreviewPane } from './PreviewPane';
import { SETTINGS_ID } from '../sanity.env';

// A single, fixed document: no lists to search, nothing to create or delete by accident.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Chicago Makeup School')
    .items([
      S.listItem()
        .title('Dates, prices & photos')
        .child(
          S.document()
            .schemaType('programSettings')
            .documentId(SETTINGS_ID)
            .title('Dates, prices & photos')
            .views([
              S.view.form().title('Edit'),
              S.view.component(PreviewPane).title('Live site'),
            ]),
        ),
    ]);

export const defaultDocumentNode: DefaultDocumentNodeResolver = (S) => S.document();
