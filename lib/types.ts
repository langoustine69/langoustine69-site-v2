export type Agent = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  status: "live" | "offline";
  pricing: string;
  baseUrl: string;
  github: string;
  xgate: string;
  endpoints: {
    method: string;
    path: string;
    price: string;
    description: string;
  }[];
};
