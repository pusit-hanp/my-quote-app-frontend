export interface Quote {
  id: string;
  content: string;
  author?: string;
  votes: number;
  createdAt: string; // ISO 8601 string (Date objects are converted to string in JSON)
  updatedAt: string; // ISO 8601 string
  hasVoted?: boolean;
}

export interface AuthResponse {
  access_token: string;
  userId: string;
  username: string;
}
