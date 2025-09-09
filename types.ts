
export interface TestingStep {
  action: string;
}

export interface WalkthroughData {
  title: string;
  sirtrackerNo: string;
  client: string;
  product: string;
  systemTestedIn: string;
  author: string;
  issueDescription: string;
  resolution: string;
  testingPreparationConfig: string;
  testingPreparationData: string;
  testing: string;
  testingSteps: TestingStep[];
  testingResults: string;
  before: string;
}
