import { Component, OnInit, signal } from "@angular/core";

import { Tab } from "../../../infrastructure/components/tab/tab";
import { TabBody } from "../../../infrastructure/components/tab/models/tabBody.model";

@Component({
  imports: [Tab],
  selector: "header",
  styleUrl: "header.scss",
  templateUrl: "header.html",
})
export class Header implements OnInit {
  protected readonly title = signal("S.W.A.T");

  // todo: look into make this signal ass well.
  public tabs: TabBody[] = [
    { header: "First 1" },
    { header: "Second 2" },
    { header: "Third 3" },
    { header: "Forth 4" }
  ];

  public ngOnInit(): void {
    this.changeTitle();
  }

  public changeTitle(): void {
    this.title.set("S.W.A.T - South West Association of Tournaments");
  }
}
