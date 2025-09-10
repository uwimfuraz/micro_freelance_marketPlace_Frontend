import { Milestone } from './index';

export interface MilestonesState {
  items: Milestone[];
  loading: boolean;
  error: string | null;
}