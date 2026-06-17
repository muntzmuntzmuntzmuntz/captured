export type AppHealth = {
  name: string;
  status: 'ok' | 'pending';
};

export type RoutePlaceholder = {
  feature: string;
  ready: boolean;
};
