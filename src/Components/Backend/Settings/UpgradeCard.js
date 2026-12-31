import { __ } from "@wordpress/i18n";

import Button from "../../../../../bpl-tools/Components/Button/Button";
import "../../../../../bpl-tools/Components/AdvertiseCard/style.scss";

// Pro pointer at the bottom of the inspector. The free plugin has no "premium" state to show.
const UpgradeCard = ({ planLink }) => (
  <div className="bPlAdvertiseCard">
    <div className="bPlAdvertiseCardBadge">{__("Recommended", "text-typing")}</div>
    <h4>{__("Go for Pro Plan", "text-typing")}</h4>
    <p>{__("See what the Pro version adds.", "text-typing")}</p>
    <Button variant="primary" href={planLink} target="_blank" rel="noopener noreferrer">
      {__("Get Pro Access", "text-typing")}
    </Button>
  </div>
);

export default UpgradeCard;
