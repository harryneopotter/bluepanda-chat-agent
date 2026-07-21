export type ModelAlias = "chat_fast" | "chat_quality" | "extract_structured" | "summarize_context";

export type ProviderMapping = {
  readonly provider: string;
  readonly model: string;
};

export function validateProviderMapping(mapping: ProviderMapping): ProviderMapping {
  if (mapping.provider.trim().length === 0 || mapping.model.trim().length === 0) {
    throw new Error("Provider mappings require a provider and model.");
  }

  return mapping;
}
