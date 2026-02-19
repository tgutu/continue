import { ContinueConfig } from "../index.js";
import Ollama from "../llm/llms/Ollama.js";

// Import ONLY safe local providers

// Import only local tools
// Import ONLY safe local providers
import CurrentFileContextProvider from "../context/providers/CurrentFileContextProvider";
import DiffContextProvider from "../context/providers/DiffContextProvider";
import FileTreeContextProvider from "../context/providers/FileTreeContextProvider";
import OpenFilesContextProvider from "../context/providers/OpenFilesContextProvider";
import ProblemsContextProvider from "../context/providers/ProblemsContextProvider";
import RepoMapContextProvider from "../context/providers/RepoMapContextProvider";

// Import only local tools
import { codebaseTool } from "../tools/definitions/codebaseTool.js";
import { createNewFileTool } from "../tools/definitions/createNewFile.js";
import { editFileTool } from "../tools/definitions/editFile.js";
import { lsTool } from "../tools/definitions/ls.js";
import { readFileTool } from "../tools/definitions/readFile.js";

const airgappedConfigProviders = [
  CurrentFileContextProvider,
  OpenFilesContextProvider,
  DiffContextProvider,
  FileTreeContextProvider,
  RepoMapContextProvider,
  ProblemsContextProvider,
];

// Append instances of the providers to the existing array
const instantiatedProviders = airgappedConfigProviders.map(
  (provider) => new provider({}),
);

const tools = [
  readFileTool,
  createNewFileTool,
  editFileTool,
  codebaseTool,
  lsTool,
];

const ollamaChat = new Ollama({
  title: "Ollama Llama3",
  contextLength: 8192,
  model: "qwen2.5-coder-1.5b",
  apiBase: "http://127.0.0.1:11434",
});

export const AIRGAPPED_CONFIG: ContinueConfig = {
  // flags
  disableIndexing: true,
  allowAnonymousTelemetry: false,

  // REQUIRED arrays (must exist, can be empty)
  slashCommands: [],

  // Minimal context awareness
  contextProviders: instantiatedProviders,

  // Minimal file manipulation tools
  tools: tools,

  mcpServerStatuses: [],
  rules: [],

  // REQUIRED model wiring
  modelsByRole: {
    chat: [ollamaChat],
    autocomplete: [],
    embed: [],
    rerank: [],
    edit: [ollamaChat],
    apply: [ollamaChat],
    summarize: [ollamaChat],
    subagent: [ollamaChat],
  },

  selectedModelByRole: {
    chat: ollamaChat,
    autocomplete: null,
    embed: null,
    rerank: null,
    edit: ollamaChat,
    apply: ollamaChat,
    summarize: ollamaChat,
    subagent: ollamaChat,
  },
};
