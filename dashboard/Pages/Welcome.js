import './Welcome.scss';
import Welcome from "../../../bpl-tools/Admin/Welcome";

import { welcomeInfo } from "../utils/data";

const WelcomePage = (props) => <Welcome {...props} {...welcomeInfo(props.adminUrl)} />;

export default WelcomePage;
