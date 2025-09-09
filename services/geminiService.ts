import { GoogleGenAI, Type } from "@google/genai";
import { WalkthroughData } from '../types';

// FIX: Initialize GoogleGenAI with a named apiKey parameter as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      mimeType: file.type,
      data: base64EncodedData,
    },
  };
};

export const generateWalkthrough = async (
    files: File[], 
    salesforceUrl: string,
    description: string
): Promise<WalkthroughData> => {

    // FIX: Use the 'gemini-2.5-flash' model as specified in the guidelines.
    const model = 'gemini-2.5-flash';

    const fileParts = await Promise.all(files.map(fileToGenerativePart));

    const prompt = `
      You are an expert technical writer at a software company called Quorum.
      Your task is to generate a comprehensive "Walkthrough Document" based on the provided source documents, a Salesforce case link (if available), and a brief description of the issue.
      The walkthrough document is used internally to describe an issue, its resolution, and the steps to test the fix.
      
      Analyze all the provided files and information to populate the JSON structure.
      - **title**: A concise and descriptive title.
      - **sirtrackerNo**: An issue tracking number. Look for it in the source files, often prefixed with "SIR" or "Issue". If not found, leave it empty.
      - **client**: The client's name. If not mentioned, leave it empty.
      - **product**: The software product name.
      - **systemTestedIn**: The environment for testing (e.g., UAT, Staging). If not specified, suggest a common environment.
      - **author**: The name of the person who might have worked on the issue. If not found, use a placeholder like "Quorum Engineering".
      - **issueDescription**: A detailed description of the problem. Synthesize this from the provided description, Salesforce link, and source files.
      - **resolution**: A detailed explanation of the fix. This is a critical section.
      - **testingPreparationConfig**: List any required setup or configuration before testing.
      - **testingPreparationData**: Describe any specific data needed for testing.
      - **testing**: A brief overview of the testing approach.
      - **testingSteps**: A sequence of actions to perform to verify the fix. Each step should be a clear, imperative instruction.
      - **testingResults**: Describe the expected outcome after performing the test steps.
      - **before**: Briefly describe the system's behavior before the fix.

      Salesforce URL: ${salesforceUrl || 'Not provided'}
      User Description: ${description}

      Generate the output in the specified JSON format. Ensure all fields are filled appropriately.
    `;
    
    // FIX: Use ai.models.generateContent instead of deprecated methods.
    const response = await ai.models.generateContent({
        model: model,
        // FIX: The contents property must be structured correctly. For multimodal prompts, it should be an object with a `parts` array.
        contents: { parts: [ ...fileParts, { text: prompt } ] },
        config: {
          // FIX: Use responseMimeType and responseSchema for structured JSON output.
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              sirtrackerNo: { type: Type.STRING },
              client: { type: Type.STRING },
              product: { type: Type.STRING },
              systemTestedIn: { type: Type.STRING },
              author: { type: Type.STRING },
              issueDescription: { type: Type.STRING },
              resolution: { type: Type.STRING },
              testingPreparationConfig: { type: Type.STRING },
              testingPreparationData: { type: Type.STRING },
              testing: { type: Type.STRING },
              testingSteps: { 
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    action: { type: Type.STRING }
                  }
                }
              },
              testingResults: { type: Type.STRING },
              before: { type: Type.STRING },
            },
          },
        },
    });

    // FIX: Access the generated text directly via the .text property on the response, as per guidelines.
    const text = response.text;
    try {
      return JSON.parse(text) as WalkthroughData;
    } catch (e) {
      console.error("Failed to parse Gemini response as JSON:", text);
      throw new Error("The AI returned an invalid response format.");
    }
};
