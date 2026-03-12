import { LocaleProvider } from "./i18n/LocaleContext";
import PluginDocs from "./components/PluginDocs";

export default function App() {
  return (
    <LocaleProvider>
      <PluginDocs />
    </LocaleProvider>
  );
}
