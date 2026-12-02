export interface Movie {
  id: number;
  title: string;
  subtitle?: string | null;
  director: string;
  description: string;
  owner?: number | null;
  streaming_channel?: number | null;
}
