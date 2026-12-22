import { Component, Input } from "@angular/core";

import { MatTabsModule } from "@angular/material/tabs";

@Component({
  imports: [MatTabsModule],
  selector: "swat-tab",
  styleUrl: "tab.scss",
  templateUrl: "tab.html"
})
export class Tab {
  @Input()
  tabHeaders: string[] = [];
}
