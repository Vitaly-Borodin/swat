import { Component, contentChildren, Input } from "@angular/core";
import { MatTabsModule } from "@angular/material/tabs";
import { NgTemplateOutlet } from "@angular/common";

import { SwatTab } from "./tab/swat-tab";

@Component({
  imports: [MatTabsModule, NgTemplateOutlet],
  selector: "swat-tab-group",
  styleUrl: "swat-tab-group.scss",
  templateUrl: "swat-tab-group.html"
})
export class SwatTabGroup {

  protected readonly swat_tabs = contentChildren(SwatTab);
}
