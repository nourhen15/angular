import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SuggestionService } from '../../Core/Services/suggestion.service';

@Component({
  selector: 'app-add-suggestion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-suggestion.component.html'
})
export class AddSuggestionComponent implements OnInit {

  suggestionForm!: FormGroup;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private service: SuggestionService,
    private router: Router,
    private actR: ActivatedRoute
  ) {}

  ngOnInit(): void {

    // Création du formulaire
    this.suggestionForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      nbLikes: [0]
    });

    // Vérifier si on est en mode UPDATE
    this.id = this.actR.snapshot.params['id'];

    if (this.id) {
      this.service.getSuggestionById(this.id)
        .subscribe(data => {
          this.suggestionForm.patchValue(data);
        });
    }
  }

  save() {

    if (this.id) {
      // UPDATE
      this.service.updateSuggestion(this.id, this.suggestionForm.value)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      // ADD
      this.service.addSuggestion(this.suggestionForm.value)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}