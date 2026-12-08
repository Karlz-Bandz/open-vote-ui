import { CandidateResponse } from "./candidate-response";

export interface Election {
    id: number;
    title: string;
    status: string;
    startDate: string;
    endDate: string;
    candidates: CandidateResponse[];
}
