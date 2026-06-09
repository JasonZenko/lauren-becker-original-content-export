import type { StructureResolver } from 'sanity/structure';

const sites = [
  { key: 'nancy-shiba', title: 'Nancy Shiba' },
  { key: 'frank-dunlap', title: 'Frank Dunlap' },
  { key: 'lauren-becker', title: 'Lauren Becker' },
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Marketly Content')
    .items([
      ...sites.flatMap((site) => [
        S.listItem()
          .title(`${site.title} Website Settings`)
          .child(
            S.document()
              .schemaType('marketlySite')
              .documentId(`marketly-site-${site.key}`)
              .title(`${site.title} Website Settings`)
          ),
        S.listItem()
          .title(`${site.title} Editable Pages`)
          .child(
            S.documentTypeList('marketlyPage')
              .title(`${site.title} Editable Pages`)
              .filter('_type == "marketlyPage" && siteKey == $siteKey')
              .params({ siteKey: site.key })
          ),
        S.listItem()
          .title(`${site.title} Blog Posts`)
          .child(
            S.documentTypeList('blogPost')
              .title(`${site.title} Blog Posts`)
              .filter('_type == "blogPost" && siteKey == $siteKey')
              .params({ siteKey: site.key })
          ),
        S.divider(),
      ]),
      S.listItem()
        .title('All Marketly Sites')
        .child(S.documentTypeList('marketlySite').title('All Marketly Sites')),
      S.listItem()
        .title('All Editable Pages')
        .child(S.documentTypeList('marketlyPage').title('All Editable Pages')),
      S.listItem()
        .title('Generic Pages')
        .child(S.documentTypeList('page').title('Generic Pages')),
    ]);
