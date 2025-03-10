import * as awsCdkLib from "aws-cdk-lib";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as apiGateway from "aws-cdk-lib/aws-apigateway";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import * as path from "path";
import * as amplify from "@aws-cdk/aws-amplify-alpha";
import * as ssm from "aws-cdk-lib/aws-ssm";
require("dotenv").config();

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
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /hello
    const helloResource = api.root.addResource("hello");
    // Create a method for the /hello resource
    helloResource.addMethod(
      "GET",
      new apiGateway.LambdaIntegration(helloWorldFn),
    );

    const createTaskFn = new NodejsFunction(this, "createTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/createTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "createTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task
    const taskResource = api.root.addResource("task");

    // Create a method for the /task resource
    taskResource.addMethod(
      "POST",
      new apiGateway.LambdaIntegration(createTaskFn),
    );

    const getTaskFn = new NodejsFunction(this, "getTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/getTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "getTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task/{id}
    const taskResourceWithId = taskResource.addResource("{id}");

    // Create a method for the /task/{id} resource
    taskResourceWithId.addMethod(
      "GET",
      new apiGateway.LambdaIntegration(getTaskFn),
    );

    const cancelTaskFn = new NodejsFunction(this, "cancelTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/cancelTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "cancelTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task/cancel
    const taskResourceWithCancel = taskResourceWithId.addResource("cancel");

    // Create a method for the /task/{id}/cancel resource
    taskResourceWithCancel.addMethod(
      "POST",
      new apiGateway.LambdaIntegration(cancelTaskFn),
    );

    const finishTaskFn = new NodejsFunction(this, "finishTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/finishTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "finishTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task/cancel
    const taskResourceWithFinish = taskResourceWithId.addResource("finish");

    // Create a method for the /task/{id}/finish resource
    taskResourceWithFinish.addMethod(
      "POST",
      new apiGateway.LambdaIntegration(finishTaskFn),
    );

    const startTaskFn = new NodejsFunction(this, "startTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/startTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "startTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU ;DEFAULT=128
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task/start
    const taskResourceWithStart = taskResourceWithId.addResource("start");

    // Create a method for the /task/{id}/finish resource
    taskResourceWithStart.addMethod(
      "POST",
      new apiGateway.LambdaIntegration(startTaskFn),
    );

    const updateTaskFn = new NodejsFunction(this, "updateTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/updateTask.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "updateTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU ;DEFAULT=128
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create a method for the /task/{id}/ resource
    taskResourceWithId.addMethod(
      "PATCH",
      new apiGateway.LambdaIntegration(updateTaskFn),
    );

    const listTaskFn = new NodejsFunction(this, "listTaskFunction", {
      runtime: lambda.Runtime.NODEJS_20_X, // What is the runtime of the lambda function
      entry: path.join(__dirname, "./src/api/listTasks.ts"), // Where is the file that we want to run?
      handler: "main", // What funtion should be run inside the file?
      functionName: "listTaskFunction",
      memorySize: 128, // How much memory should be allocated to the function? Also affects the CPU
      bundling: {
        minify: true, // Should the code be minified?
      },
      environment: {
        mDbId: process.env.mDBConectionString,
      } as { [key: string]: string },
    });

    // Create an API Gateway Resource - /task/list
    const tasksResourceWithList = api.root.addResource("tasks");

    // Create a method for the /task/{id} resource
    tasksResourceWithList.addMethod(
      "GET",
      new apiGateway.LambdaIntegration(listTaskFn),
    );

    // Front End Application

    // Secret value for our private github token
    const githubToken = awsCdkLib.SecretValue.ssmSecure(
      "/github/oauthToken",
      "1",
    );

    // Create amplify app
    const amplifyApp = new amplify.App(this, "taskTrakFE", {
      sourceCodeProvider: new amplify.GitHubSourceCodeProvider({
        owner: "drcayden",
        repository: "tasktrak",
        oauthToken: githubToken,
      }),
    });

    // Branch to deploy
    const mainBranch = amplifyApp.addBranch("main");
    new awsCdkLib.CfnOutput(this, "taskTrakUrl", {
      value: mainBranch.arn,
    });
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
