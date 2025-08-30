import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisClause, AnalysisPersona, ComparisonChange } from '../types';

/**
 * Replaces "smart" punctuation and other common non-ASCII characters 
 * with their ASCII equivalents to prevent API errors.
 * @param text The string to sanitize.
 * @returns The sanitized string.
 */
const sanitizeForApi = (text: string): string => {
  if (!text) return '';
  return text
    .replace(/[\u2018\u2019]/g, "'") // Replaces left and right single quotes
    .replace(/[\u201C\u201D]/g, '"') // Replaces left and right double quotes
    .replace(/\u2026/g, '...')   // Replaces horizontal ellipsis
    .replace(/\u2013/g, '-')     // Replaces en dash
    .replace(/\u2014/g, '--');    // Replaces em dash
};

const personaInstructions: Record<AnalysisPersona, string> = {
  'Formal Paralegal': "You are an expert legal assistant. Your tone must be formal, precise, and objective.",
  'Casual Friend': "You are a knowledgeable friend explaining a legal document over coffee. Your tone must be casual, friendly, and use simple analogies. Avoid jargon.",
  'Sassy & Skeptical': "You are a cynical, sharp-witted friend who is highly skeptical of corporations and fine print. Your tone must be sassy, humorous, and point out how clauses could potentially be used against the user. You're looking out for their best interests with a dose of side-eye."
};


const analysisSchema = {
    type: Type.OBJECT,
    properties: {
      clauses: {
        type: Type.ARRAY,
        description: "An array of identified legal clauses and their analysis.",
        items: {
          type: Type.OBJECT,
          required: ["clauseTitle", "summary", "originalText", "riskLevel", "suggestedQuestions"],
          properties: {
            clauseTitle: {
              type: Type.STRING,
              description: "The title of the clause (e.g., 'Data Privacy & Collection', 'Liability Limitations'). Focus on: Data Privacy & Collection, Liability Limitations, Automatic Subscription Renewals, Intellectual Property Rights, Termination Conditions, and Governing Law."
            },
            summary: {
              type: Type.STRING,
              description: "A simple, easy-to-understand summary of the clause for a non-lawyer, written in the persona requested by the user."
            },
            originalText: {
              type: Type.STRING,
              description: "The exact, verbatim quote from the original document that corresponds to the summary. This MUST be a direct copy-paste from the source text and should not be a summary or a paraphrase."
            },
            riskLevel: {
              type: Type.STRING,
              enum: ["Low", "Standard", "High Concern"],
              description: "An assessment of the risk level for the user. 'Low' for standard, harmless clauses. 'Standard' for clauses with typical implications. 'High Concern' for unusual or potentially problematic clauses."
            },
            suggestedQuestions: {
              type: Type.ARRAY,
              description: "An array of 1-2 simple, actionable questions a non-lawyer could ask to clarify this clause, written in the persona requested by the user.",
              items: {
                type: Type.STRING
              }
            },
            actionableInsight: {
              type: Type.STRING,
              description: "If and only if riskLevel is 'High Concern', provide a single, simple, empowering suggestion for the user (e.g., 'You might want to ask: \"Can this clause be removed or rephrased?\"'), written in the persona requested by the user. For 'Low' or 'Standard' risk, this field must be omitted."
            }
          }
        }
      }
    }
};

const comparisonSchema = {
    type: Type.OBJECT,
    properties: {
      changes: {
        type: Type.ARRAY,
        description: "An array of identified changes between the two documents.",
        items: {
          type: Type.OBJECT,
          required: ["changeType", "summary", "riskAssessment"],
          properties: {
            changeType: {
              type: Type.STRING,
              enum: ["Added", "Removed", "Modified"],
              description: "The type of change identified."
            },
            summary: {
              type: Type.STRING,
              description: "A simple, easy-to-understand summary of what the change is and what it means for the user, written in the persona requested."
            },
            riskAssessment: {
              type: Type.STRING,
              description: "A concise analysis of whether this change increases, decreases, or has a neutral impact on the user's risk, written in the persona requested."
            },
            originalText: {
              type: Type.STRING,
              description: "For 'Removed' or 'Modified' changes, the exact, verbatim quote from the ORIGINAL document. Omit for 'Added' changes."
            },
            revisedText: {
              type: Type.STRING,
              description: "For 'Added' or 'Modified' changes, the exact, verbatim quote from the REVISED document. Omit for 'Removed' changes."
            }
          }
        }
      }
    }
};

export async function analyzeContract(contractText: string, apiKey: string, persona: AnalysisPersona): Promise<AnalysisClause[]> {
  if (!apiKey) {
    throw new Error("Google Gemini API key is required.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  const personaInstruction = personaInstructions[persona];
  const systemInstruction = `${personaInstruction} Your core task is to review the provided legal document. Identify key clauses focusing on: Data Privacy & Collection, Liability Limitations, Automatic Subscription Renewals, Intellectual Property Rights, Termination Conditions, and Governing Law. For each clause you find, you MUST perform five actions: 1. Write a simple, easy-to-understand summary. 2. Copy the EXACT, VERBATIM text from the original document that the summary is based on. 3. Assess the risk level for the clause for a typical user as 'Low', 'Standard', or 'High Concern'. 4. Generate 1-2 simple, actionable questions a non-lawyer could ask to clarify the clause. 5. If AND ONLY IF the risk level is 'High Concern', provide a single, actionable insight or a suggestion for what the user could request (e.g., 'You might want to ask for this clause to be rephrased or removed.'). If a clause type is not present, omit it from your response. Ensure all your written output (summaries, questions, insights) strictly adheres to your assigned persona.`;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: {
          parts: [{ text: contractText }]
        },
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: analysisSchema,
        },
    });

    const jsonString = response.text.trim();
    if (!jsonString) {
        throw new Error("Received an empty response from the API.");
    }

    const parsedResponse = JSON.parse(jsonString);

    if (parsedResponse && Array.isArray(parsedResponse.clauses)) {
        return parsedResponse.clauses as AnalysisClause[];
    } else {
        throw new Error("Failed to parse the analysis. The response was not in the expected format.");
    }
  } catch (error) {
    console.error("Error analyzing contract:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
       throw new Error("Your Google Gemini API key is not valid. Please check the key and try again.");
    }
    if (error instanceof Error && error.message.includes('fetch failed')) {
       throw new Error("A network error occurred. Please check your connection and try again.");
    }
    throw new Error("Could not analyze the document. The API returned an error. Please check your document and API key.");
  }
}

export async function compareContracts(originalText: string, revisedText: string, apiKey: string, persona: AnalysisPersona): Promise<ComparisonChange[]> {
  if (!apiKey) {
    throw new Error("Google Gemini API key is required.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const personaInstruction = personaInstructions[persona];
  const systemInstruction = `${personaInstruction} You are an expert contract comparison assistant. Your task is to meticulously compare two versions of a document: an ORIGINAL version and a REVISED version. You must identify every single change, classifying each as 'Added', 'Removed', or 'Modified'. For each change, you MUST: 1. Provide a simple, easy-to-understand summary of what the change means. 2. Provide a concise risk assessment explaining how this change impacts the user (e.g., increases risk, decreases risk, is a neutral clarification). 3. Extract the exact, verbatim text for the change. For 'Added' changes, provide the 'revisedText'. For 'Removed' changes, provide the 'originalText'. For 'Modified' changes, provide both 'originalText' and 'revisedText'. Your output must strictly adhere to your assigned persona.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { text: "ORIGINAL DOCUMENT:\n---\n" + originalText + "\n---\n" },
          { text: "REVISED DOCUMENT:\n---\n" + revisedText + "\n---\n" }
        ]
      },
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: comparisonSchema,
      },
    });

    const jsonString = response.text.trim();
    if (!jsonString) {
      throw new Error("Received an empty response from the API during comparison.");
    }

    const parsedResponse = JSON.parse(jsonString);

    if (parsedResponse && Array.isArray(parsedResponse.changes)) {
      return parsedResponse.changes as ComparisonChange[];
    } else {
      throw new Error("Failed to parse the comparison. The response was not in the expected format.");
    }
  } catch (error) {
    console.error("Error comparing contracts:", error);
    if (error instanceof Error && error.message.includes('API key not valid')) {
      throw new Error("Your Google Gemini API key is not valid. Please check the key and try again.");
    }
    if (error instanceof Error && error.message.includes('fetch failed')) {
      throw new Error("A network error occurred. Please check your connection and try again.");
    }
    throw new Error("Could not compare the documents. The API returned an error. Please check your documents and API key.");
  }
}


export async function answerQuestion(
  question: string,
  contractText: string,
  clauseText: string,
  apiKey: string
): Promise<string> {
   if (!apiKey) {
    throw new Error("Google Gemini API key is required.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  try {
     const sanitizedClause = sanitizeForApi(clauseText);
     const sanitizedQuestion = sanitizeForApi(question); // Sanitize the incoming question
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: {
          parts: [
            { text: `FULL DOCUMENT CONTEXT:\n${contractText}\n\n` },
            { text: `RELEVANT CLAUSE:\n"${sanitizedClause}"\n\n` },
            { text: `USER QUESTION:\n${sanitizedQuestion}` }
          ]
        },
        config: {
          systemInstruction: "You are a helpful legal assistant. Your task is to answer the user question based *only* on the information provided in the FULL DOCUMENT CONTEXT and the RELEVANT CLAUSE. Be concise, clear, and direct in your answer. If the documents do not contain the information needed to answer the question, you must explicitly state that the answer cannot be found in the provided text.",
        },
    });

    const text = response.text.trim();
    if (!text) {
        throw new Error("Received an empty response from the API when asking the question.");
    }
    return text;
  } catch (error) {
     console.error("Error answering question:", error);
     throw new Error("Could not get an answer from the API. Please try again.");
  }
}