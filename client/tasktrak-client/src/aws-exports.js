// import { Amplify } from "aws-amplify";

// Amplify.configure({
//   API: {
//     endpoints: [
//       {
//         name: "taskTrakApi",
//         endpoint: "https://nm5nnmb1vl.execute-api.us-east-1.amazonaws.com/prod",
//         region: "us-east-1",
//       },
//     ],
//   },
// });

import { Amplify } from "aws-amplify";
import { parseAmplifyConfig } from "aws-amplify/utils";
import outputs from "../amplify_outputs.json";

const amplifyConfig = parseAmplifyConfig(outputs);

// Add existing resource to the existing configuration.
Amplify.configure({
  ...amplifyConfig,
  API: {
    ...amplifyConfig.API,
    REST: {
      ...amplifyConfig.API?.REST,
      taskTrakApi: {
        endpoint: "https://nm5nnmb1vl.execute-api.us-east-1.amazonaws.com/prod",
        region: "us-east-1", // Optional
      },
    },
  },
});
