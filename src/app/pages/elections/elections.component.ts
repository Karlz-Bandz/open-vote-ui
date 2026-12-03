import { Component, inject } from '@angular/core';
import { Election } from '../../models/election';
import { ElectionsService } from '../../services/elections.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-elections',
  standalone: true,
  imports: [FormsModule, RouterLink, AsyncPipe],
  templateUrl: './elections.component.html',
  styleUrl: './elections.component.scss'
})
export class ElectionsComponent {

  title = 'Available elections';

  elections: Election[] = [];

  private authService = inject(AuthService);

  isAdmin$ = this.authService.idAdmin$;

  constructor(private electionService: ElectionsService) {
    this.getAllElections();
  }

  getAllElections(): void {
    this.electionService.getAllElections().subscribe((resp: Election[]) => {
      this.elections = resp;
    },
      (err: any) => {
        console.error(err);
      });
  }

  deleteElectionById(electionId: number): void {
    this.electionService.deleteElectionById(electionId).subscribe({
      next: () => {
        this.getAllElections();
      },
      error: error => {
        console.error(error);
      }
    });
  }
}
