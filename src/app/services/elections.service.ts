import { inject, Injectable } from '@angular/core';
import { Election } from '../models/election';
import { environment } from '../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateElectionRequest } from '../models/create-election-request';
import { CreateElectionResponse } from '../models/create-election-response';
import { UpdateStartDateRequest } from '../models/update-start-date-request';
import { UpdateEndDateRequest } from '../models/update-end-date-request';
import { UpdateTitleRequest } from '../models/update-title-request';
import { UpdateStatusRequest } from '../models/update-status-request';
import { AddCandidatesRequest } from '../models/add-candidates-request';

@Injectable({
  providedIn: 'root'
})
export class ElectionsService {

  private apiUrl = environment.apiUrl;

  private http = inject(HttpClient);

  constructor() {}

  addNewCandidatesToElection(addCandidatesRequest: AddCandidatesRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/election/add/candidates`, addCandidatesRequest);
  }

  updateElectionStatusById(electionId: number, updateStatusRequest: UpdateStatusRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/election/update/status/` + electionId, updateStatusRequest);
  }

  updateElectionTitleById(electionId: number, updateTitleRequest: UpdateTitleRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/election/update/title/` + electionId, updateTitleRequest);
  }

  updateElectionEndDateById(electionId: number, updateEndDateRequest: UpdateEndDateRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/election/update/date/end/` + electionId, updateEndDateRequest);
  }

  updateElectionStartDateById(electionId: number, updateStartDateRequest: UpdateStartDateRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/election/update/date/start/` + electionId, updateStartDateRequest);
  }

  deleteElectionById(electionId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/election/delete/` + electionId);
  }

  addNewElection(election: CreateElectionRequest): Observable<CreateElectionResponse> {
    return this.http.post<CreateElectionResponse>(`${this.apiUrl}/election/create`, election);
  }

  getAllElections(): Observable<Election[]> {
    return this.http.get<Election[]>(`${this.apiUrl}/election/all`);
  }

  getElectionById(electionId: number): Observable<Election> {
    return this.http.get<Election>(`${this.apiUrl}/election/` + electionId);
  }
}
