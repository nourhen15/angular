import { Routes } from '@angular/router';
import { ListSuggestionComponent } from './suggestions/list-suggestion/list-suggestion.component';
import { SuggestionDetailsComponent } from './suggestions/suggestion-details/suggestion-details.component';
import { AddSuggestionComponent } from './suggestions/add-suggestion/add-suggestion.component';

export const routes: Routes = [
  { path: '', component: ListSuggestionComponent },
  { path: 'details/:id', component: SuggestionDetailsComponent },
  { path: 'add', component: AddSuggestionComponent },
  { path: 'edit/:id', component: AddSuggestionComponent }
];