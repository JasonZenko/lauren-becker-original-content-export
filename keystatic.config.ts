import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  singletons: {
    practiceInfo: singleton({
      label: 'Practice Info',
      path: 'src/content/practice/info',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Practice Name' }),
        tagline: fields.text({ label: 'Tagline' }),
        phone: fields.text({ label: 'Phone' }),
        fax: fields.text({ label: 'Fax' }),
        email: fields.text({ label: 'Email' }),
        address: fields.text({ label: 'Address' }),
        city: fields.text({ label: 'City' }),
        state: fields.text({ label: 'State' }),
        zip: fields.text({ label: 'ZIP Code' }),
        bookingUrl: fields.url({ label: 'Booking URL' }),
        hours: fields.array(
          fields.object({
            days: fields.text({ label: 'Days' }),
            hours: fields.text({ label: 'Hours' }),
          }),
          { label: 'Office Hours', itemLabel: (props) => props.fields.days.value }
        ),
        socialLinks: fields.object({
          facebook: fields.url({ label: 'Facebook' }),
          google: fields.url({ label: 'Google Maps' }),
          yelp: fields.url({ label: 'Yelp' }),
          healthgrades: fields.url({ label: 'Healthgrades' }),
        }, { label: 'Social Links' }),
      },
    }),
  },
  collections: {
    team: collection({
      label: 'Team Members',
      path: 'src/content/team/*',
      slugField: 'name',
      format: { contentField: 'bio' },
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        title: fields.text({ label: 'Title' }),
        image: fields.text({ label: 'Image Path' }),
        credentials: fields.text({ label: 'Credentials', multiline: true }),
        shortBio: fields.text({ label: 'Short Bio', multiline: true }),
        bio: fields.mdx({ label: 'Full Bio' }),
      },
    }),
    services: collection({
      label: 'Services',
      path: 'src/content/services/*',
      slugField: 'title',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Service Title' } }),
        description: fields.text({ label: 'Short Description', multiline: true }),
        icon: fields.text({ label: 'Icon Key' }),
        image: fields.text({ label: 'Image Path' }),
        order: fields.integer({ label: 'Display Order' }),
        content: fields.mdx({ label: 'Full Content' }),
      },
    }),
    testimonials: collection({
      label: 'Testimonials',
      path: 'src/content/testimonials/*',
      slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Patient Name' } }),
        quote: fields.text({ label: 'Quote', multiline: true }),
        rating: fields.integer({ label: 'Rating (1-5)', defaultValue: 5 }),
        featured: fields.checkbox({ label: 'Featured on Homepage' }),
      },
    }),
    specials: collection({
      label: 'Specials & Plans',
      path: 'src/content/specials/*',
      slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Plan Name' } }),
        price: fields.text({ label: 'Price' }),
        period: fields.text({ label: 'Period', defaultValue: '/year' }),
        featured: fields.checkbox({ label: 'Featured' }),
        features: fields.array(
          fields.text({ label: 'Feature' }),
          { label: 'Included Features', itemLabel: (props) => props.value }
        ),
      },
    }),
  },
});
