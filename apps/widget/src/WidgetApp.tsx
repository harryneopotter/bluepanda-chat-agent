import "./styles/widget.css";
import { widgetBootstrapLabel } from "./bootstrap.js";

export function WidgetApp(): React.ReactElement {
  return (
    <main className="widget-shell" aria-label="Blue Panda chat bootstrap">
      <h1>{widgetBootstrapLabel}</h1>
      <p>Phase 0 workspace foundation is ready.</p>
    </main>
  );
}
