import { Component } from '@angular/core';
import { ElectionsService } from '../../services/elections.service';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CreateElectionRequest } from '../../models/create-election-request';
import { CreateElectionResponse } from '../../models/create-election-response';

@Component({
  selector: 'app-create-election',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './create-election.component.html',
  styleUrl: './create-election.component.scss'
})
export class CreateElectionComponent {

  constructor(
    private electionService: ElectionsService,
    private router: Router
  ) { }

  newElection: CreateElectionRequest = {
    title: '',
    startDate: '',
    endDate: ''
  };

  addNewElection() {

    if (!this.newElection.title.trim()) {
      return;
    }

    if (!this.newElection.startDate || !this.newElection.endDate) {
      return;
    }

    if (new Date(this.newElection.startDate) > new Date(this.newElection.endDate)) {
      alert('Start date must be earlier than end date!')
      return;
    }

    const election: CreateElectionRequest = {
      title: this.newElection.title.trim(),
      startDate: this.newElection.startDate,
      endDate: this.newElection.endDate
    };

    this.electionService.addNewElection(election).subscribe((resp: CreateElectionResponse) => {
      console.log(resp);
      this.router.navigate(['/elections']);
    },
      (err: any) => {
        console.error(err);
      });
  }
}
