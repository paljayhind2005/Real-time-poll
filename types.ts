
export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  createdAt: number;
  expiresAt: number | null; // null means it never expires
  totalVotes: number;
}

export interface VotePayload {
  pollId: string;
  optionId: string;
  voterToken: string;
}

export interface FairnessMechanism {
  name: string;
  prevention: string;
  howItWorks: string;
  limitations: string;
}
