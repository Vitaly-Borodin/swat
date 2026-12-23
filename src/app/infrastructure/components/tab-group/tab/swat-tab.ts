import { Component, input, TemplateRef, viewChild } from "@angular/core";

@Component({
  imports: [],
  selector: "swat-tab",
  styleUrl: "swat-tab.scss",
  templateUrl: "swat-tab.html"
})
export class SwatTab {
  public readonly label = input<string>();
  public readonly body = viewChild.required<TemplateRef<unknown>>("body");
}
