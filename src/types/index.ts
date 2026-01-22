// Transport Data Types
export interface TransportData {
  fromHub: string;
  toHub: string;
  volume: number;
  configSla: number;      // Master Data / MDM SLA (in days)
  p95: number;            // Actual 95th percentile (in days)
  p99: number;            // Actual 99th percentile (in days)
  bufferGap: number;      // configSla - p95 (positive = overestimation)
  suggestedSla: number;   // p95 + safety buffer (0.1 days)
  impactScore: number;    // (bufferGap × volume) - business priority
  status: string;
}

// MH (Mother Hub) Data Types
export interface MHData {
  hubCode: string;
  processStep: string;    // Resortation or Crossdocking
  volume: number;
  configSla: number;      // Master Data SLA (in days)
  p95: number;            // Actual 95th percentile (in days)
  p99: number;            // Actual 99th percentile (in days)
  bufferGap: number;      // configSla - p95
  suggestedSla: number;   // p95 + safety buffer
  impactScore: number;    // Business priority score
  status: string;
}

// FM (First Mile) Data Types
export interface FMData {
  hubCode: string;
  sellerCluster: string;  // Seller cluster or region
  volume: number;
  configSla: number;      // Master Data SLA (in days)
  p95: number;            // Actual 95th percentile (in days)
  p99: number;            // Actual 99th percentile (in days)
  bufferGap: number;      // configSla - p95
  suggestedSla: number;   // p95 + safety buffer
  impactScore: number;    // Business priority score
  status: string;
}

// DH (Delivery Hub) Data Types
export interface DHData {
  hubCode: string;
  timeSlot: string;       // Delivery slot (Morning/Evening)
  volume: number;
  configSla: number;      // Master Data SLA (in days)
  p95: number;            // Actual 95th percentile (in days)
  p99: number;            // Actual 99th percentile (in days)
  bufferGap: number;      // configSla - p95
  suggestedSla: number;   // p95 + safety buffer
  impactScore: number;    // Business priority score
  capacity: number;
  currentLoad: number;
  utilizationPercentage: number;
  status: string;
}

// Insights Types
export interface Insight {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  category: 'overestimation' | 'underestimation' | 'capacity' | 'performance';
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  affectedEntity: string;
  metric: string;
  value: number | string;
  recommendation?: string;
}

// Data Upload Types
export interface UploadedData {
  transport?: TransportData[];
  mh?: MHData[];
  fm?: FMData[];
  dh?: DHData[];
}

// Tab Configuration
export interface TabConfig {
  id: string;
  name: string;
  icon: string;
  component: React.ComponentType<any>;
  enabled: boolean;
}

// Filter and Sort Types
export type SortDirection = 'asc' | 'desc' | null;

export interface FilterConfig {
  searchTerm: string;
  fromHub?: string;
  toHub?: string;
}

export interface SortConfig {
  key: string;
  direction: SortDirection;
}

