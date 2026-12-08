// Olympic data model
export interface Olympic {
  country: string;
  id: number;
  participations: Participations[];
}
interface Participations {
  athleteCount: number;
  city: string;
  id: number
  medalsCount: number
  year: number;
}