export interface LocationState {
  latitude: number;
  longitude: number;
  error?: string;
  loading: boolean;
}

export interface ReviewSnippet {
  content?: string;
  author?: string;
  sourceUri?: string; // Sometimes available
  rating?: number; // Added to support user ratings
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
  maps?: {
    sourceId?: string;
    displayName?: string; // Sometimes returned as displayName
    title?: string; // Often returned as title
    uri: string;
    placeId?: string;
    placeAnswerSources?: {
        reviewSnippets?: ReviewSnippet[]
    };
    address?: string;
    rating?: number;
    userRatingCount?: number;
  };
}

export interface SearchResult {
  text: string;
  groundingChunks: GroundingChunk[];
}

export enum ViewState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}
