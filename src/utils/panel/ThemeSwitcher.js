import { Dashicon, Popover, ToolbarButton, Tooltip } from "@wordpress/components";
import { useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import "./style.scss";
const ThemeSwitcher = ({
  themes = [],
  isTooltip = false,
  visibleCount = 5,
  value = "default",
  buttonLabel = __("More Themes", "text-typing"),
  onChange = () => {},
}) => {
  const [open, setOpen] = useState(false);
  const visibleThemes = themes?.slice(0, visibleCount);
  const existingThemes = themes?.slice(visibleCount);

  const handleSelect = (themeValue) => {
    onChange(themeValue);
  };
  const ThemeButton = ({ theme }) => {
    const isActive = value === theme?.value;

    return (
      <Tooltip text={isTooltip ? theme?.tooltip : null}>
        <ToolbarButton
          className={`bpttb_theme_picker-btn ${isActive ? "bpttb-active" : ""}`}
          onClick={() => handleSelect(theme?.value)}>
          <span>{theme?.label}</span>
        </ToolbarButton>
      </Tooltip>
    );
  };

  return (
    <div className="bpttb_theme_picker" style={{ display: "flex" }}>
      {visibleThemes?.length > 0 &&
        visibleThemes?.map((theme) => (
          <ThemeButton key={theme?.value} theme={theme} />
        ))}

      {existingThemes?.length > 0 && (
        <>
          <ToolbarButton
            icon={<Dashicon icon="admin-appearance" />}
            className="bpttb-theme-trigger"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            style={{ marginLeft: "1em" }}>
            {buttonLabel}
          </ToolbarButton>

          {open && (
            <Popover
              position="bottom left"
              className="bpttb_theme_picker_popover"
              onClose={() => setOpen(false)}
              onFocusOutside={() => setOpen(false)}
              focusOnMount="firstElement">
              <div className="bpttb_theme_picker_popover-grid">
                {existingThemes?.map((theme) => {
                  const isActive = value === theme?.value;

                  return (
                    <button
                      type="button"
                      key={theme?.value}
                      aria-pressed={isActive}
                      className={`bpttb-theme-card ${isActive ? "bpttb-active" : ""}`}
                      onClick={() => {
                        handleSelect(theme?.value);
                        setOpen(false);
                      }}>
                      <div
                        className="bpttb-theme-preview"
                        style={
                          theme?.preview
                            ? { background: theme.preview.bg }
                            : undefined
                        }>
                        <span
                          className="bpttb-preview-sample"
                          style={
                            theme?.preview
                              ? { color: theme.preview.color }
                              : undefined
                          }>
                          Aa
                        </span>
                      </div>

                      <span className="bpttb-theme-name">{theme?.label}</span>
                    </button>
                  );
                })}
              </div>
            </Popover>
          )}
        </>
      )}
    </div>
  );
};

export default ThemeSwitcher;
