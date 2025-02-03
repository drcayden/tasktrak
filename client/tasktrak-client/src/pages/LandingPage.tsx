import { DateTime } from "luxon";
import { Progress } from "../components/shadcn/ui/progress";

type Props = {};

const LandingPage = (props: Props) => {
  return (
    <div>
      <h1>Landing </h1>

      <div className="timelineContainer">
        <Progress value={25} />
      </div>
    </div>
  );
};

export default LandingPage;
