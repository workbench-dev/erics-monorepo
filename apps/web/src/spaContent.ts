export type TreatmentIconName = 'moon' | 'sparkle' | 'soak';

type Treatment = {
  name: string;
  description: string;
  icon: TreatmentIconName;
  tag: string;
};

type VisitAction =
  | { kind: 'preview'; samplePhone: string; sampleEmail: string }
  | { kind: 'booking'; href: `https://${string}` }
  | { kind: 'contact'; href: `https://${string}` | `mailto:${string}` | `tel:${string}` };

export type SpaContent = {
  intro: string;
  treatments: readonly Treatment[];
  action: VisitAction;
};

// Draft only. Replace this content with verified services and a booking or contact destination before release.
export const spaPreview: SpaContent = {
  intro: 'Unwind with a massage, treat yourself to a facial, or sink into a soothing soak.',
  treatments: [
    {
      name: 'Swedish Massage',
      description: 'Long, flowing strokes and gentle kneading help ease everyday muscle tension.',
      icon: 'moon',
      tag: 'Unwind',
    },
    {
      name: 'Hydrating Facial',
      description: 'A gentle cleanse, light exfoliation, and a moisturizing mask leave skin feeling soft and refreshed.',
      icon: 'sparkle',
      tag: 'Refresh',
    },
    {
      name: 'Aromatherapy Soak',
      description: 'Sink into a warm, lightly scented bath and take a quiet moment to unwind.',
      icon: 'soak',
      tag: 'Float',
    },
  ],
  action: {
    kind: 'preview',
    samplePhone: '(202) 555-0142',
    sampleEmail: 'hello@grandespa.example',
  },
};
