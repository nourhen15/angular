import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  
 constructor(private http: HttpClient) {}
 suggestionUrl = 'http://localhost:3000/suggestions';
  getSuggestionList() {
  return this.http.get<Suggestion[]>(this.suggestionUrl);
}
  getSuggestionById(id: number) {
  return this.http.get<Suggestion>(`${this.suggestionUrl}/${id}`);
}
deleteSuggestion(id: number) {
  return this.http.delete(`${this.suggestionUrl}/${id}`);
}
addSuggestion(suggestion: Suggestion) {
  return this.http.post(this.suggestionUrl, suggestion);
}
updateSuggestion(id: number, suggestion: Suggestion) {
  return this.http.put(`${this.suggestionUrl}/${id}`, suggestion);
}
updateLikes(id: number, suggestion: Suggestion) {
  suggestion.nbLikes++;
  return this.http.put(`${this.suggestionUrl}/${id}`, suggestion);
}
}