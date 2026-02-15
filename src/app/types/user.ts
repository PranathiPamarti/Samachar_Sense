export type DemographicProfile = 'student' | 'salaried' | 'business' | 'rural' | null;
export type Language = 'english' | 'hindi';

export interface UserPreferences {
  demographic: DemographicProfile;
  language: Language;
  shortMode: boolean;
}
