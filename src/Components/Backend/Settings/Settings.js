import {
  AlignmentToolbar,
  BlockControls,
  InspectorControls,
} from "@wordpress/block-editor";
import {
  Button,
  Dashicon,
  __experimentalNumberControl as NumberControl,
  PanelBody,
  PanelRow,
  SelectControl,
  TabPanel,
  TextControl,
  ToggleControl,
  ToolbarGroup,
  Tooltip,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";

import {
  Background,
  ColorControl,
  Device,
  HelpPanel,
  InlineMediaUpload,
  Label,
  Typography,
} from "../../../../../bpl-tools/Components";
import {
  BorderControl,
  SpaceControl,
} from "../../../../../bpl-tools/Components/Deprecated";
import UpgradeCard from "./UpgradeCard";
import {
  tabController,
  updateData,
} from "../../../../../bpl-tools/utils/functions";

import { withSelect } from "@wordpress/data";
import { produce } from "immer";
import { THEME_DEFAULTS, themeSwitch } from "../../../utils/function";
import { decodeEntities } from "../../../utils/decodeEntities";
import { knownTheme, pricingUrl } from "../../../utils/data";
import { generalStyleTabs, themePresets } from "../../../utils/options";
import ThemeSwitcher from "../../../utils/panel/ThemeSwitcher";

const Settings = ({ attributes, setAttributes, device }) => {
  const {
    prefixText,
    typingContents,
    suffixText,
    typeSpeed,
    startDelay,
    backSpeed,
    backDelay,
    isShuffle,
    isFadeOut,
    fadeOutDelay,
    isLoop,
    loopCount,
    isCursor,
    cursorChar,
    textAlign,
    background,
    padding,
    prefixTypo,
    prefixColor,
    typingContentsTypo,
    suffixTypo,
    suffixColor,
    themes = {},
    terminal = {},
    animatedSize = {},
    isRandomColor = true,
    color,
    terminalHeadingBg = {},
    terminalHeadingTextColor = "#ccc",
    terminalHeadTypo = {},
    isIcon = true,
    iconList = {},
    isCustomBG = false,
    iconSize = {},
    border = {},
  } = attributes;

  const theme = knownTheme(themes.theme);
  const { headerText } = terminal;
  const { uploadIconUrl } = iconList;

  const updateContents = (index, type, val) => {
    setAttributes({
      typingContents: updateData(typingContents, val, index, type),
    });
  };

  // An emptied field goes back to the block's own default.
  const setNumber = (name, val) => {
    const number = parseInt(val, 10);
    setAttributes({ [name]: Number.isNaN(number) ? undefined : number });
  };

  return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel bpttbInspector"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}>
          {(tab) => (
            <>
              {"general" == tab.name && (
                <>
                  <HelpPanel
                    slug="text-typing"
                    docsLink="https://bplugins.com/docs/typing-text-block/"
                  />

                  <PanelBody
                    className="bPlPanelBody"
                    title={__("Theme", "text-typing")}>
                    <SelectControl
                      className="bPlMT10"
                      label={__("Choose Themes", "text-typing")}
                      value={theme}
                      options={themePresets}
                      onChange={(val) =>
                        setAttributes(themeSwitch(val, attributes))
                      }
                    />
                  </PanelBody>

                  <PanelBody
                    className="bPlPanelBody"
                    title={__("Texts", "text-typing")}>
                    {theme === "terminal" && (
                      <>
                        <Label className="bPlMB5">
                          {__("Terminal Heading Text:", "text-typing")}
                        </Label>
                        <TextControl
                          aria-label={__("Terminal Heading Text:", "text-typing")}
                          value={decodeEntities(headerText)}
                          onChange={(val) =>
                            setAttributes({
                              terminal: {
                                ...attributes.terminal,
                                headerText: val,
                              },
                            })
                          }
                        />
                      </>
                    )}

                    {(theme === "neonGrid" ||
                      theme === "auroraGlow" ||
                      theme === "cyberWave") && (
                      <>
                        <ToggleControl
                          className="bPlMT10"
                          style={{ marginBottom: "10px" }}
                          label={__("Enable Icon", "text-typing")}
                          checked={isIcon}
                          onChange={(val) => setAttributes({ isIcon: val })}
                        />

                        {isIcon && (
                          <>
                            <InlineMediaUpload
                              label={__("Upload Image URL", "text-typing")}
                              className="bPlMB10 bPlMT10"
                              value={uploadIconUrl}
                              onChange={(val) => {
                                const newUploadIcon = produce(
                                  iconList,
                                  (draft) => {
                                    draft.uploadIconUrl = val;
                                  },
                                );
                                setAttributes({ iconList: newUploadIcon });
                              }}
                            />
                          </>
                        )}
                      </>
                    )}

                    <Label className="bPlMB5 bPlMT5">
                      {__("Prefix Text:", "text-typing")}
                    </Label>
                    <TextControl
                      aria-label={__("Prefix Text:", "text-typing")}
                      value={prefixText}
                      onChange={(val) => setAttributes({ prefixText: val })}
                    />

                    {theme === "auroraGlow" && (
                      <>
                        <ToggleControl
                          className="bPlMT20"
                          label={__(
                            "Enable typing Glitch color",
                            "text-typing",
                          )}
                          checked={isRandomColor}
                          onChange={(val) =>
                            setAttributes({ isRandomColor: val })
                          }
                        />
                      </>
                    )}

                    <Label>{__("Typing Contents:", "text-typing")}</Label>
                    {typingContents.map((content, index) => (
                      <PanelRow key={index}>
                        <TextControl
                          aria-label={`${__("Typing Contents:", "text-typing")} ${index + 1}`}
                          value={content.text}
                          onChange={(val) => updateContents(index, "text", val)}
                        />

                        {(theme == "default" ||
                          theme === "terminal" ||
                          theme === "neonGrid" ||
                          theme === "cyberWave") && (
                          <>
                            <ColorControl
                              className="bPlMT0"
                              label=""
                              value={content.color}
                              onChange={(val) =>
                                updateContents(index, "color", val)
                              }
                            />
                          </>
                        )}

                        {theme === "auroraGlow" && isRandomColor == false && (
                          <>
                            <ColorControl
                              className="bPlMT0"
                              label=""
                              value={content.color}
                              onChange={(val) =>
                                updateContents(index, "color", val)
                              }
                            />
                          </>
                        )}

                        {typingContents.length > 1 && (
                          <Tooltip
                            text={__("Remove this text", "text-typing")}
                            placement="top"
                            position="top">
                            <Button
                              aria-label={__("Remove this text", "text-typing")}
                              onClick={(e) => {
                                e.preventDefault();
                                setAttributes({
                                  typingContents: [
                                    ...typingContents.slice(0, index),
                                    ...typingContents.slice(index + 1),
                                  ],
                                });
                              }}>
                              <Dashicon icon="no" />
                            </Button>
                          </Tooltip>
                        )}
                      </PanelRow>
                    ))}

                    <div className="addItem" style={{ marginTop: "10px" }}>
                      <Button
                        label={__("Add Typing Content", "text-typing")}
                        onClick={() =>
                          setAttributes({
                            typingContents: [
                              ...typingContents,
                              { text: "Text Typing", color: "#146ef5" },
                            ],
                          })
                        }>
                        <Dashicon icon="plus" />
                        {__("Add Typing Content", "text-typing")}
                      </Button>
                    </div>

                    {theme === "starFlower" && (
                      <>
                        <ToggleControl
                          className="bPlMT20"
                          label={__("Enable Random Color", "text-typing")}
                          checked={isRandomColor}
                          onChange={(val) =>
                            setAttributes({ isRandomColor: val })
                          }
                        />
                      </>
                    )}

                    {theme === "starFlower" && isRandomColor === false && (
                      <>
                        <ColorControl
                          className="bPlMT0"
                          label={__("Typing Text Color", "text-typing")}
                          value={color}
                          onChange={(val) => {
                            setAttributes({ color: val });
                          }}
                        />
                      </>
                    )}

                    <Label>{__("Suffix Text:", "text-typing")}</Label>
                    <TextControl
                      aria-label={__("Suffix Text:", "text-typing")}
                      value={suffixText}
                      onChange={(val) => setAttributes({ suffixText: val })}
                    />
                  </PanelBody>

                  <PanelBody
                    className="bPlPanelBody"
                    title={__("Typed Settings", "text-typing")}
                    initialOpen={false}>
                    {(theme === "default" ||
                      theme === "terminal" ||
                      theme === "starFlower" ||
                      theme === "neonGrid" ||
                      theme === "auroraGlow" ||
                      theme === "cyberWave") && (
                      <>
                        <PanelRow>
                          <Label className="">
                            {__("Type Speed:", "text-typing")}
                          </Label>
                          <NumberControl
                            min={0}
                            value={typeSpeed}
                            onChange={(val) => setNumber("typeSpeed", val)}
                          />
                        </PanelRow>

                        <PanelRow className="bPlMT20">
                          <Label className="">
                            {__("Start Delay:", "text-typing")}
                          </Label>
                          <NumberControl
                            min={0}
                            value={startDelay}
                            onChange={(val) => setNumber("startDelay", val)}
                          />
                        </PanelRow>

                        <PanelRow className="bPlMT20">
                          <Label className="">
                            {__("Back Delay:", "text-typing")}
                          </Label>
                          <NumberControl
                            min={0}
                            value={backDelay}
                            onChange={(val) => setNumber("backDelay", val)}
                          />
                        </PanelRow>
                      </>
                    )}

                    {(theme === "default" ||
                      theme === "terminal" ||
                      theme === "neonGrid" ||
                      theme === "auroraGlow" ||
                      theme === "cyberWave") && (
                      <>
                        <PanelRow className="bPlMT20">
                          <Label className="">
                            {__("Back Speed:", "text-typing")}
                          </Label>
                          <NumberControl
                            min={0}
                            value={backSpeed}
                            onChange={(val) => setNumber("backSpeed", val)}
                          />
                        </PanelRow>
                      </>
                    )}

                    {theme !== "starFlower" && (
                      <>
                        <ToggleControl
                          className="bPlMT20"
                          label={__("Enable Shuffle", "text-typing")}
                          checked={isShuffle}
                          onChange={(val) => setAttributes({ isShuffle: val })}
                        />

                        <ToggleControl
                          className="bPlMT20"
                          label={__("Enable Fade Out Effect", "text-typing")}
                          checked={isFadeOut}
                          onChange={(val) => setAttributes({ isFadeOut: val })}
                        />
                        <small>
                          {__(
                            "Back speed will not work if Fade Out Effect is enabled!",
                            "text-typing",
                          )}
                        </small>
                        {isFadeOut && (
                          <PanelRow>
                            <Label className="">
                              {__("Fade Out Delay:", "text-typing")}
                            </Label>
                            <NumberControl
                              min={0}
                              value={fadeOutDelay}
                              onChange={(val) => setNumber("fadeOutDelay", val)}
                            />
                          </PanelRow>
                        )}
                      </>
                    )}

                    <ToggleControl
                      className="bPlMT20"
                      label={__("Enable Loop", "text-typing")}
                      checked={isLoop}
                      onChange={(val) => setAttributes({ isLoop: val })}
                    />
                    {isLoop && (
                      <>
                        <PanelRow>
                          <Label className="">
                            {__("Loop Count:", "text-typing")}
                          </Label>
                          <NumberControl
                            min={0}
                            value={loopCount}
                            onChange={(val) => setNumber("loopCount", val)}
                          />
                        </PanelRow>
                        <small>{__("Loop count 0 to infinity", "text-typing")}</small>
                      </>
                    )}

                    {theme !== "starFlower" && (
                      <>
                        <ToggleControl
                          className="bPlMT20"
                          label={__("Enable Cursor", "text-typing")}
                          checked={isCursor}
                          onChange={(val) => setAttributes({ isCursor: val })}
                        />
                        {isCursor && (
                          <PanelRow>
                            <Label className="">
                              {__("Cursor Character:", "text-typing")}
                            </Label>
                            <TextControl
                              value={cursorChar}
                              onChange={(val) =>
                                setAttributes({ cursorChar: val })
                              }
                            />
                          </PanelRow>
                        )}
                      </>
                    )}
                  </PanelBody>
                </>
              )}

              {"style" == tab.name && (
                <>
                  <PanelBody
                    className="bPlPanelBody"
                    title={__("Text Typing", "text-typing")}>
                    {theme === "terminal" && (
                      <>
                        <Background
                          label={__("Heading BG:", "text-typing")}
                          value={terminalHeadingBg}
                          onChange={(val) =>
                            setAttributes({ terminalHeadingBg: val })
                          }
                          defaults={{ color: "#2B2B3C" }}
                        />

                        <ColorControl
                          className="bPlMT0"
                          label={__("Header Color", "text-typing")}
                          value={terminalHeadingTextColor}
                          onChange={(val) => {
                            setAttributes({ terminalHeadingTextColor: val });
                          }}
                        />

                        <Typography
                          label={__(
                            "Header Contents Typography:",
                            "text-typing",
                          )}
                          value={terminalHeadTypo}
                          onChange={(val) =>
                            setAttributes({ terminalHeadTypo: val })
                          }
                          defaults={{
                            fontSize: { desktop: 12, tablet: 12, mobile: 12 },
                          }}
                        />
                      </>
                    )}

                    {(theme === "default" ||
                      theme === "terminal" ||
                      theme === "starFlower" ||
                      theme === "auroraGlow") && (
                      <Background
                        label={__("Background:", "text-typing")}
                        value={background}
                        onChange={(val) => setAttributes({ background: val })}
                        defaults={{ color: "#0000" }}
                      />
                    )}

                    {(theme === "neonGrid" || theme === "cyberWave") && (
                      <>
                        <ToggleControl
                          className="bPlMT10"
                          label={__("Use Custom Background", "text-typing")}
                          checked={isCustomBG}
                          onChange={(val) => setAttributes({ isCustomBG: val })}
                        />

                        {isCustomBG && (
                          <Background
                            label={__("Background:", "text-typing")}
                            value={background}
                            onChange={(val) =>
                              setAttributes({ background: val })
                            }
                          />
                        )}
                      </>
                    )}

                    <BorderControl
                      className="bPlMT10"
                      label={__("Border:", "text-typing")}
                      value={border}
                      onChange={(val) => setAttributes({ border: val })}
                    />

                    {(theme === "default" ||
                      theme === "terminal" ||
                      theme === "starFlower" ||
                      theme === "neonGrid" ||
                      theme === "auroraGlow" ||
                      theme === "cyberWave") && (
                      <>
                        <PanelRow>
                          <Label className="bPlMB5">
                            {__("Width:", "text-typing")}
                          </Label>
                          <Device />
                        </PanelRow>

                        <UnitControl
                          className="bPlMB5"
                          value={animatedSize?.width?.[device]}
                          onChange={(val) =>
                            setAttributes({
                              animatedSize: updateData(
                                animatedSize,
                                val,
                                "width",
                                device,
                              ),
                            })
                          }
                          beforeIcon="grid-view"
                          step={1}
                          max={
                            String(animatedSize?.width?.[device] ?? "").includes("%") ? 100 : ""
                          }
                          min={1}
                        />
                      </>
                    )}

                    {theme === "starFlower" && (
                      <>
                        {/* Height options */}
                        <PanelRow>
                          <Label className="bPlMB5">
                            {__("Height:", "text-typing")}
                          </Label>
                          <Device />
                        </PanelRow>

                        <UnitControl
                          className="bPlMB5"
                          value={animatedSize?.height?.[device]}
                          onChange={(val) =>
                            setAttributes({
                              animatedSize: updateData(
                                animatedSize,
                                val,
                                "height",
                                device,
                              ),
                            })
                          }
                          beforeIcon="grid-view"
                          step={1}
                          min={1}
                        />
                      </>
                    )}

                    <SpaceControl
                      className="bPlMT20"
                      label={__("Padding:", "text-typing")}
                      value={padding}
                      onChange={(val) => setAttributes({ padding: val })}
                      defaults={{ vertical: "10px", horizontal: "15px" }}
                    />

                    {(theme === "neonGrid" ||
                      theme === "auroraGlow" ||
                      theme === "cyberWave") &&
                      isIcon == true && (
                        <>
                          <PanelRow>
                            <Label className="bPlMB5">
                              {__("Icon Size:", "text-typing")}
                            </Label>
                            <Device />
                          </PanelRow>

                          <UnitControl
                            className="bPlMB5"
                            value={iconSize?.width?.[device]}
                            onChange={(val) =>
                              setAttributes({
                                iconSize: updateData(
                                  iconSize,
                                  val,
                                  "width",
                                  device,
                                ),
                              })
                            }
                            beforeIcon="grid-view"
                            step={1}
                            min={1}
                          />
                        </>
                      )}
                  </PanelBody>

                  <PanelBody
                    className="bPlPanelBody"
                    title={__("Text", "text-typing")}
                    initialOpen={false}>
                    <Typography
                      label={__("Prefix Typography:", "text-typing")}
                      value={prefixTypo}
                      onChange={(val) => setAttributes({ prefixTypo: val })}
                      defaults={{
                        fontSize: { desktop: 22, tablet: 20, mobile: 18 },
                        fontWeight: 400,
                      }}
                    />

                    <ColorControl
                      label={__("Prefix Color:", "text-typing")}
                      value={prefixColor}
                      onChange={(val) => setAttributes({ prefixColor: val })}
                      defaultColor={THEME_DEFAULTS[theme].prefixColor}
                    />

                    <Typography
                      label={__("Typing Contents Typography:", "text-typing")}
                      value={typingContentsTypo}
                      onChange={(val) =>
                        setAttributes({ typingContentsTypo: val })
                      }
                      defaults={{
                        fontSize: { desktop: 22, tablet: 20, mobile: 18 },
                        fontWeight: 400,
                      }}
                    />

                    {suffixText && suffixText.trim() !== "" && (
                      <>
                        <Typography
                          label={__("Suffix Typography:", "text-typing")}
                          value={suffixTypo}
                          onChange={(val) => setAttributes({ suffixTypo: val })}
                          defaults={{
                            fontSize: { desktop: 22, tablet: 20, mobile: 18 },
                          }}
                        />

                        <ColorControl
                          label={__("Suffix Color:", "text-typing")}
                          value={suffixColor}
                          onChange={(val) =>
                            setAttributes({ suffixColor: val })
                          }
                          defaultColor={THEME_DEFAULTS[theme].suffixColor}
                        />
                      </>
                    )}
                  </PanelBody>
                </>
              )}
            </>
          )}
        </TabPanel>

        <UpgradeCard planLink={pricingUrl} />
      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          value={textAlign}
          onChange={(val) => setAttributes({ textAlign: val || "center" })}
        />

        <ToolbarGroup>
          <ThemeSwitcher
            themes={themePresets}
            value={theme}
            visibleCount={4}
            buttonLabel={__("More Themes", "text-typing")}
            onChange={(val) =>
              setAttributes(themeSwitch(val, attributes))
            }></ThemeSwitcher>
        </ToolbarGroup>
      </BlockControls>
    </>
  );
};

export default withSelect((select) => {
  // The Widgets screen has no core/editor store, so it always edits the desktop size.
  return {
    device: select("core/editor")?.getDeviceType?.()?.toLowerCase() || "desktop",
  };
})(Settings);
