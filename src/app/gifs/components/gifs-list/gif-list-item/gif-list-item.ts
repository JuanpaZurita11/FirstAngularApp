import { Component, input } from '@angular/core';

@Component({
  selector: 'gifs-component-gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.html',
})
export class ListItem {
  imageUrl = input.required<string>();
}
