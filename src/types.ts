export interface TimedCodingQuestion {
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  sampleTestCase?: string;
}

export interface DaySchedule {
  day: number;
  title: string;
  pillarId: string;
  technicalTopic: string;
  technicalDetails: string[];
  timedPracticeQuestion: TimedCodingQuestion;
  aptitudeTopic: string;
  aptitudeChallenge: string;
  softSkillTopic: string;
  softSkillTask: string;
  estimatedHours: number;
}

export interface Pillar {
  id: string;
  num: number;
  name: string;
  daysRange: string;
  description: string;
  bgColor: string;
  textColor: string;
}

export interface UserProgress {
  completedDays: number[];
  studyNotes: Record<number, string>;
  skillsUpgradeLevels: Record<string, number>;
  activeTimer: {
    isRunning: boolean;
    durationSeconds: number;
    initialSeconds: number;
    mode: 'Technical' | 'Aptitude' | 'SoftSkills';
  } | null;
}
