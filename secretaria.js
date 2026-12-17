import { GoogleGenAI } from "@google/genai";
import readLine from "readline";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

process.loadEnvFile(join(dirname(fileURLToPath(import.meta.url)), ".env"));

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY,
});

const serverParams = new StdioClientTransport({
    command: "node",
    args: ["index.js"],
});

const client = new Client({
    name: "secretaria-client",
    version: "1.0.0",
});

await client.connect(serverParams);

const { tools: mcpTools } = await client.listTools();
const geminiTools = [{
    functionDeclarations: mcpTools.map((tool) => ({
        name: tool.name,
        description: tool.description ?? "",
        parametersJsonSchema: tool.inputSchema,
    })),
}];

const contents = [];

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

while (true) {
    const query = await new Promise((resolve) => {
        rl.question("Você: ", resolve)
    });

    contents.push({
        role: "user",
        parts: [{ text: query }]
    });

    let response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents,
        config: { tools: geminiTools }
    });

    while (response.functionCalls?.length) {
        contents.push(response.candidates[0].content);

        const parts = await Promise.all(response.functionCalls.map(async (call) => {
            const result = await client.callTool({
                name: call.name,
                arguments: call.args ?? {},
            });

            return {
                functionResponse: {
                    name: call.name,
                    response: { output: result },
                },
            };
        }));

        contents.push({ role: "user", parts });
        response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents,
            config: { tools: geminiTools }
        });
    }

    console.log("IA: " + response.text);
    contents.push({ role: "model", parts: [{ text: response.text }] });
}
