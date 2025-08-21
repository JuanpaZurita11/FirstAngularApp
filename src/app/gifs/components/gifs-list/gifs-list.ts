import { Component, input } from '@angular/core';
import { ListItem } from './gif-list-item/gif-list-item';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'gifs-component-gif-list',
  imports: [ListItem],
  templateUrl: './gifs-list.html',
})
export class GifList {
  gifs = input.required<Gif[]>();
}
