export interface ProjectContent {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  intro: {
    en: string;
  };
  description: {
    en: string;
  };
  blocks: {
    type: 'image' | 'text' | 'image-grid' | 'quote';
    content?: {
      en: string;
    };
    images?: string[];
    title?: {
      en: string;
    };
    subtitle?: {
      en: string;
    };
  }[];
}

export const PROJECTS_DATA: ProjectContent[] = [
  {
    id: 'waykout',
    title: 'Waykout',
    category: 'Product Design / MVP',
    year: '2025',
    role: 'Product Designer',
    intro: {
      en: 'Redesigning the way travelers discover authentic destinations in Spain.'
    },
    description: {
      en: 'Waykout is a collaborative tourism platform to discover and book authentic local experiences in the Region of Murcia, Spain. Product design and MVP by Álex Salmerón.'
    },
    blocks: [
      {
        type: 'image',
        images: ['placeholder-hero']
      },
      {
        type: 'text',
        title: { en: 'The Context' },
        content: {
          en: 'In a market saturated with complex and fragmented fleet management tools, the client needed a solution that centralized all operations under a smooth and consistent user experience.'
        }
      },
      {
        type: 'image-grid',
        images: ['placeholder-1', 'placeholder-2']
      },
      {
        type: 'text',
        title: { en: 'Research & Insights' },
        subtitle: { en: 'Understanding the end user' },
        content: {
          en: 'We conducted interviews with logistics managers and drivers to identify friction points. We discovered that 60% of time was wasted interpreting unclear telemetry reports.'
        }
      },
      {
        type: 'quote',
        content: {
          en: '"We need to see the status of our fleet in seconds, not minutes."'
        }
      },
      {
        type: 'text',
        title: { en: 'Design Systems' },
        subtitle: { en: 'Scalability & Consistency' },
        content: {
          en: 'We created a robust component library in Figma, allowing the development team to implement new features 30% faster while maintaining brand integrity.'
        }
      },
      {
        type: 'image',
        images: ['placeholder-ds']
      },
      {
        type: 'text',
        title: { en: 'The Final Solution' },
        content: {
          en: 'The result is a digital ecosystem that not only manages vehicles but dynamically optimizes routes and offers predictive analytics through a clean interface focused on critical data.'
        }
      },
      {
        type: 'image-grid',
        images: ['placeholder-final-1', 'placeholder-final-2']
      }
    ]
  },
  {
    id: 'animal-rescue',
    title: 'Ayuda Incendios Madrid y Ávila 2025',
    category: 'Side Project / AI & Product Design',
    year: '2025',
    role: 'Product Designer & Maker',
    intro: {
      en: 'How to quickly connect an urgent need with available help during an emergency?'
    },
    description: {
      en: 'This project transformed a scattered network of messages into a platform that facilitated connections between those offering and those needing help for animals affected by the Madrid and Ávila wildfires.'
    },
    blocks: [
      {
        type: 'text',
        title: { en: 'The origin: connecting help' },
        content: {
          en: 'In the face of the raging wildfires in Madrid and Ávila, animal aid was initially coordinated mainly through WhatsApp groups. People shared posts offering or requesting food, emergency transport, rescues, or temporary shelter for domestic, wild, and farm animals. Finding help depended on someone in the group noticing a request or manually connecting an offer with a nearby need.\n\nTo streamline this process, a volunteer created a website within hours to publish these listings (incendio.sepv.es). A day later, I joined the initiative to help connect both sides and turn that scattered stream of messages into a more direct system: a "Help Tinder".'
        }
      },
      {
        type: 'text',
        title: { en: 'The flow, AI & solidarity' },
        subtitle: { en: 'Nearly 3,000 aid offers and 140+ cases resolved' },
        content: {
          en: 'One project empowered the other. The flow worked, the AI worked, and community solidarity delivered. The system structured alerts and notified volunteers upon each match.'
        }
      }
    ]
  },
  {
    id: 'gaztelugatxe-tracker',
    title: 'Gaztelugatxe Tickets Tracker',
    category: 'Side Project / Automation & Product Design',
    year: '2025',
    role: 'Product Designer & Developer',
    intro: {
      en: 'Real-time ticket tracking and automated booking for San Juan de Gaztelugatxe cancellations.'
    },
    description: {
      en: 'A web app and automated service monitoring real-time slot releases caused by cancellations at San Juan de Gaztelugatxe, triggering instant notifications and automating booking upon user confirmation.'
    },
    blocks: [
      {
        type: 'text',
        title: { en: 'How it Started' },
        content: {
          en: 'During a trip to the Basque Country, booking tickets for San Juan de Gaztelugatxe was virtually impossible due to limited capacity and high demand. Discovering that the booking engine released slots randomly whenever cancellations occurred, I built an automated watcher to monitor specific dates and time windows unattended.'
        }
      },
      {
        type: 'text',
        title: { en: 'Technical & UX Solution' },
        subtitle: { en: 'From notification to confirmed pass in seconds' },
        content: {
          en: 'The system periodically polls the booking endpoint with polite rate-limiting, emits audio alerts and mobile push notifications via ntfy the moment an opening occurs, and allows single-click user confirmation, injecting visitor credentials and submitting the request before tickets disappear.'
        }
      },
      {
        type: 'quote',
        content: {
          en: '"I secured my tickets, and after sharing the journey on LinkedIn, the tool helped several other travelers secure their passes as well."'
        }
      }
    ]
  }
];

