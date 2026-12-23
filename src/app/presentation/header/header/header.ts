import { Component, OnInit, signal } from "@angular/core";

import { SwatTabGroup } from "../../../infrastructure/components/tab-group/swat-tab-group";
import { SwatTab } from "../../../infrastructure/components/tab-group/tab/swat-tab";

@Component({
  imports: [SwatTabGroup, SwatTab],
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
