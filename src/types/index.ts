export interface Response {
  id: string;
  name: string;
  type: 'roast' | 'compliment';
  response: string;
  timestamp: Date;
  rating: number;
}