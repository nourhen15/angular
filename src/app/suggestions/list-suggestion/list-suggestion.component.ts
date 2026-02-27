import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { SuggestionService } from '../../Core/Services/suggestion.service';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-suggestion.component.html'
})
export class ListSuggestionComponent implements OnInit {

  list: Suggestion[] = [];

  constructor(
    private service: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.service.getSuggestionList()
      .subscribe(data => this.list = data);
  }

  goToDetails(id: number){
    this.router.navigate(['/details', id]);
  }

  goToAdd(){
    this.router.navigate(['/add']);
  }

  delete(id: number) {
    this.service.deleteSuggestion(id)
      .subscribe(() => this.ngOnInit());
  }

  like(s: Suggestion) {
    this.service.updateLikes(s.id, s)
      .subscribe(() => this.ngOnInit());
  }
}