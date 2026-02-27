import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SuggestionService } from '../../Core/Services/suggestion.service';
import { Suggestion } from '../../models/suggestion';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html'
})
export class SuggestionDetailsComponent implements OnInit {

  suggestion!: Suggestion;
  id!: number;
  constructor(
    private actR: ActivatedRoute,
    private service: SuggestionService
  ) {}

  ngOnInit() {
  this.id = Number(this.actR.snapshot.params['id']);

  this.service.getSuggestionById(this.id)
    .subscribe((data: any) => {
      this.suggestion = data.suggestion;
    });
}
}