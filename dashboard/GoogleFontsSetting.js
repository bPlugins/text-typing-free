import { useState } from "react";
import { __ } from "@wordpress/i18n";
import "./GoogleFontsSetting.scss";

// Opt-in switch for loading Google Fonts. Saved through admin-ajax.
const GoogleFontsSetting = ({ googleFonts = false, googleFontsNonce, ajaxAction }) => {
  const [enabled, setEnabled] = useState(!!googleFonts);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  const onChange = async (e) => {
    const next = e.target.checked;
    const body = new FormData();
    body.append("action", ajaxAction);
    body.append("nonce", googleFontsNonce);
    body.append("enabled", String(next));

    setBusy(true);
    setNotice("");
    try {
      const res = await fetch(window.ajaxurl, { method: "POST", body, credentials: "same-origin" });
      const json = await res.json();
      if (!json.success) throw new Error("save failed");
      setEnabled(!!json.data.enabled);
      setNotice(__("Saved.", "text-typing"));
    } catch (err) {
      setNotice(__("Could not save the setting.", "text-typing"));
    }
    setBusy(false);
  };

  return (
    <section className="settingsCard fontsCard">
      <header className="settingsCardHead">
        <div>
          <h2>{__("Google Fonts", "text-typing")}</h2>
          <p>{__("Loads a Google font you pick in the block's typography settings. Visitors' browsers then connect to Google, which sees their IP address. When off, the block uses the visitor's system fonts.", "text-typing")}</p>
        </div>
      </header>

      <footer className="settingsCardFoot">
        <div className="toggleRow">
          <label className="settingsToggle">
            <input type="checkbox" checked={enabled} onChange={onChange} disabled={busy} aria-label={__("Load Google Fonts", "text-typing")} />
            <span className="toggleSlider" />
          </label>

          <div className="toggleLabel">
            <strong>{enabled ? __("Google Fonts are ON", "text-typing") : __("Google Fonts are OFF", "text-typing")}</strong>
            <span>{enabled ? __("Fonts load from Google", "text-typing") : __("System fonts are used", "text-typing")}</span>
          </div>
        </div>

        {busy ? <span className="settingsSaving">{__("Saving...", "text-typing")}</span> : notice && <span className="settingsSaving" role="status">{notice}</span>}
      </footer>
    </section>
  );
};

export default GoogleFontsSetting;
