import { queryOptions } from '@tanstack/react-query';
import {getTracker} from './tracker.functions';
export const trackerQuery=()=>queryOptions({queryKey:['tracker'],queryFn:()=>getTracker(),staleTime:60000});
