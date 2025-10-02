import type { Log } from "../logs/Log";
import type {SubSegment} from "./SubSegment.ts";

export type SegmentType = "plan" | "apply" | "PLAN" | "APPLY";

export interface Segment {
    Type: string;
    Id: string;
    StartTime: string;
    EndTime: string;
    ErrorOccurred: boolean;
    Logs: {
        Id: string;
        level: string;
        message: string;
        timestamp: string;
        [detaild: string]: string;
    }[];
    SubSegment: SubSegment
}
