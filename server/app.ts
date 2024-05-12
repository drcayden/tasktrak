import * as awsCdkLib from "aws-cdk-lib";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as apiGateway from "aws-cdk-lib/aws-apigateway";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import * as path from "path";

// Create a Cloud Formation Stack
// Definition: A stack is a collection of Aws resources that we can manage as a single unit

// Making a class that "extends" off of an existing class is called "inheritance". Meaning that we are inhertiting all the properties and methods of the parent class
class MyStack extends awsCdkLib.Stack {
  // A constructor is a special method that is called when an object is first created: Ex. new MyStack()

  constructor(scope: Construct, id: string, props?: awsCdkLib.StackProps) {
    // Super is a special keyword that is used to call the constructor of the parent class
    super(scope, id, props);

    // Create an api - REST API (POST, GET, PUT, DELETE)
    const api = new apiGateway.RestApi(this, "taskTrakStack", {
      restApiName: "taskTrakApi",
      description: "This is the REST API for c.n. taskTrak",
    });

    const helloWorldFn = new NodejsFunction(this, "helloWorldFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/helloWorld.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "helloWorldFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
    });

    // Create an API Gateway Resource - /hello
    const resource = api.root.addResource("hello");
    // Create a method for the /hello resource
    resource.addMethod("GET", new apiGateway.LambdaIntegration(helloWorldFn));
  }
}

// Create an app that will deploy our stack
// Definition: An app is a collection of stacks that we can deploy together
const app = new awsCdkLib.App();

// Instantiate the stack
new MyStack(app, "taskTrakStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
