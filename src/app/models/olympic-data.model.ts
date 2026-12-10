// Olympic data model
export interface OlympicModel {
  country: string;
  id: number;
  participations: ParticipationsModel[];
}
interface ParticipationsModel {
  athleteCount: number;
  city: string;
  id: number
  medalsCount: number
  year: number;
}