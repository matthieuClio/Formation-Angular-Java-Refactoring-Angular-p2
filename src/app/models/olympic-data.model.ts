// Olympic data model
export interface OlympicDataModel {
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