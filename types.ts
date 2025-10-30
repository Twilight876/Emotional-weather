
export interface EmotionalForecast {
  mainMood: string;
  secondaryMood: string;
  chance: number;
  summary: string;
  score: number; // A numerical score from -100 (very negative) to 100 (very positive)
}
