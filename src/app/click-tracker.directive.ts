import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { incrementTag } from './store/tracking.actions';

@Directive({
  selector: '[appClickTracker]'
})
export class ClickTrackerDirective {
  @Input('trackingTag') trackingTag!: string;

  constructor(private el: ElementRef, private store: Store) {}

  @HostListener('click')
  handleClick() {
    this.store.dispatch(incrementTag({ tag: this.trackingTag }));
  }
}

