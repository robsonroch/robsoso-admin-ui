export type ModuleRegistryEntry = {
  key: string;
  remoteUrl?: string;
};

const registry: ModuleRegistryEntry[] = [];

export const ModuleRegistry = {
  register(entry: ModuleRegistryEntry) {
    registry.push(entry);
  },
  list() {
    return [...registry];
  },
};
