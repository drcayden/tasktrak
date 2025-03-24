import { useEffect } from "react";
import UserActions from "../components/UserActions";
import { get } from "@aws-amplify/api";

type Props = {};

async function testApi() {
  console.log("Hello World!!");
  try {
    const res = await get({ apiName: "taskTrakApi", path: "/hello" });
    console.log(res);
  } catch (e) {
    console.log(e);
  }
}

const LandingPage = (props: Props) => {
  useEffect(() => {
    testApi();
  }, []);

  return (
    <div>
      <UserActions />
      <h1>Landing </h1>
    </div>
  );
};

export default LandingPage;
