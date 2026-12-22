import { Component, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: "header",
  styleUrl: "header.scss",
  templateUrl: "header.html",
})
export class Header implements OnInit {
  protected readonly title = signal("S.W.A.T");

  public ngOnInit(): void {
    this.changeTitle();
  }

  public changeTitle(): void {
    this.title.set("S.W.A.T - South West Association of Tournaments");
  }
}
