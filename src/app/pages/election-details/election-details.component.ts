import { Component, inject, OnInit } from '@angular/core';
import { Election } from '../../models/election';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ElectionsService } from '../../services/elections.service';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { AsyncPipe } from '@angular/common';
import { UpdateStartDateRequest } from '../../models/update-start-date-request';
import { UpdateEndDateRequest } from '../../models/update-end-date-request';
import { UpdateTitleRequest } from '../../models/update-title-request';
import { UpdateStatusRequest } from '../../models/update-status-request';
import { UserResponse } from '../../models/user-response';
import { UserService } from '../../services/user.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { AddCandidatesRequest } from '../../models/add-candidates-request';
import { take } from 'rxjs';

@Component({
  selector: 'app-election-details',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    AsyncPipe,
    MatFormFieldModule,
    MatSelectModule
  ],
  templateUrl: './election-details.component.html',
  styleUrl: './election-details.component.scss'
})
export class ElectionDetailsComponent implements OnInit {

  election?: Election;
  users: UserResponse[] = [];
  selectedUserIds: number[] = [];

  isEditingStatus = false;
  isEditingTitle = false;
  isEditingStartDate = false;
  isEditingEndDate = false;
  editedStatus = '';
  editedTitle = '';
  editedStartDate = '';
  editedEndDate = '';

  private authService = inject(AuthService);

  isAdmin$ = this.authService.idAdmin$;

  constructor(
    private router: ActivatedRoute,
    private electionService: ElectionsService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    const id = Number(this.router.snapshot.paramMap.get('id'));
  
    this.getElectionById(id);

    this.isAdmin$.pipe(take(1)).subscribe(isAdmin => {
      if (isAdmin) {
        this.getAllUsers();
      }
    });
  }

  getElectionById(electionId: number) {
    this.electionService.getElectionById(electionId).subscribe((resp: Election) => {
      this.election = resp;
      this.selectedUserIds = resp.candidates.map(candidate => candidate.userId);
    },
      (err: any) => {
        console.error(err);
      });
  }

  addCandidates() {
    if (this.election?.id === undefined) {
      return;
    }

    const addCandidatesRequest: AddCandidatesRequest = {
      electionId: this.election.id,
      candidateIds: this.selectedUserIds
    }

    console.log(addCandidatesRequest);

    this.electionService.addNewCandidatesToElection(addCandidatesRequest).subscribe(() => {
      console.log("OK");
      this.getElectionById(addCandidatesRequest.electionId);
    },
      (err: any) => {
        console.error(err);
      })
  }

  getAllUsers() {
    this.userService.getAllUsers().subscribe((resp: UserResponse[]) => {
      this.users = resp;
    },
      (err: any) => {
        console.error(err);
      })
  }

  editEndDate() {
    if (!this.election) {
      return;
    }

    this.editedEndDate = this.election.endDate;
    this.isEditingEndDate = true;
  }

  editStartDate() {
    if (!this.election) {
      return;
    }

    this.editedStartDate = this.election.startDate;
    this.isEditingStartDate = true;
  }

  editTitle() {
    if (!this.election) {
      return;
    }

    this.editedTitle = this.election.title;
    this.isEditingTitle = true;
  }

  editStatus() {
    if (!this.election) {
      return;
    }

    this.editedStatus = this.election.status;
    this.isEditingStatus = true;
  }

  cancelEditEndDate() {
    this.isEditingEndDate = false;
  }

  cancelEditStartDate() {
    this.isEditingStartDate = false;
  }

  cancelEditTitle() {
    this.isEditingTitle = false;
  }

  cancelEditStatus() {
    this.isEditingStatus = false;
  }

  saveEditEndDate() {
    if (!this.election) {
      return;
    }

    if (!this.editedEndDate) {
      alert('End date cannot be empty!');
      return;
    }

    if (new Date(this.editedEndDate) < new Date(this.election.startDate)) {
      alert('Start date must be earlier than end date!')
      return;
    }

    const updateEndDateRequest: UpdateEndDateRequest = {
      newEndDate: this.editedEndDate
    };

    this.electionService.updateElectionEndDateById(this.election.id, updateEndDateRequest).subscribe({
      next: () => {
        console.log("OK!");
      },
      error: err => {
        console.error(err);
      }
    });

    this.election.endDate = this.editedEndDate;
    this.isEditingEndDate = false;
  }

  saveEditStartDate() {
    if (!this.election) {
      return;
    }

    if (!this.editedStartDate) {
      alert('Start date cannot be empty!');
      return;
    }

    if (new Date(this.editedStartDate) > new Date(this.election.endDate)) {
      alert('Start date must be earlier than end date!')
      return;
    }

    const updateStartDateRequest: UpdateStartDateRequest = {
      newStartDate: this.editedStartDate
    };

    this.electionService.updateElectionStartDateById(this.election.id, updateStartDateRequest).subscribe({
      next: () => {
        console.log("OK!");
      },
      error: err => {
        console.error(err);
      }
    });

    this.election.startDate = this.editedStartDate;
    this.isEditingStartDate = false;
  }

  saveEditTitle() {
    if (!this.election) {
      return;
    }

    if (!this.editedTitle) {
      alert('Title cannot be empty!');
      return;
    }

    const updateTitleRequest: UpdateTitleRequest = {
      newTitle: this.editedTitle
    };

    this.electionService.updateElectionTitleById(this.election.id, updateTitleRequest).subscribe({
      next: () => {
        console.log("OK!");
      },
      error: err => {
        console.error(err);
      }
    });

    this.election.title = this.editedTitle;
    this.isEditingTitle = false;
  }

  saveEditStatus() {
    if (!this.election) {
      return;
    }

    const updateStatusRequest: UpdateStatusRequest = {
      status: this.editedStatus
    };

    this.electionService.updateElectionStatusById(this.election.id, updateStatusRequest).subscribe({
      next: () => {
        console.log("OK!");
      },
      error: err => {
        console.error(err);
      }
    });

    this.election.status = this.editedStatus;
    this.isEditingStatus = false;
  }
}
