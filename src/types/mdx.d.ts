declare global {
  namespace JSX {
    interface IntrinsicElements {
      Section: {
        children: React.ReactNode;
      };
      Alert: {
        children: React.ReactNode;
        type?: 'warning' | 'info' | 'error';
      };
      BackLink: Record<string, never>;
      DocsNavigation: {
        previous?: {
          href: string;
          title: string;
          description?: string;
        };
        next?: {
          href: string;
          title: string;
          description?: string;
        };
      };
    }
  }
}

export {};
