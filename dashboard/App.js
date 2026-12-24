import { __ } from "@wordpress/i18n";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Demos from "./Demos";
import Pricing from "../../bpl-tools/Admin/Pricing";
import FeatureCompare from "../../bpl-tools/Admin/FeatureCompare";
import Settings from "../../bpl-tools/Admin/Settings";

import GoogleFontsSetting from "./GoogleFontsSetting";
import Layout from "./Layout/Layout";
import Welcome from "./Pages/Welcome";
import { pricingInfo } from "./utils/data";
import getProduct from "./utils/product";

const product = getProduct();

const App = (props) => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} />} />

          <Route path="welcome" element={<Welcome {...props} />} />

          <Route path="demos" element={<Demos {...props} />} />

          <Route
            path="pricing"
            element={
              <Pricing product={product} pricingInfo={pricingInfo} options={{}} {...props} />
            }
          />

          <Route
            path="feature-comparison"
            element={<FeatureCompare product={product} plans={["free", "pro"]} {...props} />}
          />


          <Route
            path="settings"
            element={
              <Settings
                {...props}
                ajaxAction="bpttbSaveUninstallOption"
                cleanupItems={[
                  __("All Typing Text posts (ShortCode Generator items)", "text-typing"),
                  __("Plugin settings and options", "text-typing")
                ]}
              >
                <GoogleFontsSetting {...props} ajaxAction="bpttbSaveGoogleFonts" />
              </Settings>
            }
          />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;
