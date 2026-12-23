import { Component } from "@angular/core";

import { Header } from "./presentation/header/header/header";
import { SwatTabGroup } from "./infrastructure/components/tab-group/swat-tab-group";
import { SwatTab } from "./infrastructure/components/tab-group/tab/swat-tab";

@Component({
  selector: "app-root",
  imports: [Header, SwatTabGroup, SwatTab],
  templateUrl: "app.html",
  styleUrl: "app.scss"
})
export class App {
}
