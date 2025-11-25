import { LegacyConfig } from '../types/legacy'
import { validateConfig } from '../validation/config-validator'
import fs from 'fs'
import path from 'path'

export class LegacySourceRegistry {
  private sources: Map<string, LegacyConfig> = new Map()
  private configDir: string

  constructor(configDir: string = 'configs/legacy-sources') {
    this.configDir = configDir
  }

  async discover(): Promise<void> {
    const configPath = path.join(process.cwd(), this.configDir)
    
    if (!fs.existsSync(configPath)) {
      return
    }

    const files = fs.readdirSync(configPath)
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(configPath, file)
        try {
          const content = fs.readFileSync(filePath, 'utf-8')
          const config = JSON.parse(content)
          validateConfig(config)
          this.register(config)
        } catch (error) {
          throw new Error(`Failed to load config from ${file}: ${error instanceof Error ? error.message : String(error)}`)
        }
      }
    }
  }

  register(config: LegacyConfig): void {
    validateConfig(config)
    this.sources.set(config.id, config)
  }

  get(id: string): LegacyConfig | undefined {
    return this.sources.get(id)
  }

  getAll(): LegacyConfig[] {
    return Array.from(this.sources.values())
  }

  has(id: string): boolean {
    return this.sources.has(id)
  }
}

// Singleton instance
let registryInstance: LegacySourceRegistry | null = null

export function getRegistry(): LegacySourceRegistry {
  if (!registryInstance) {
    registryInstance = new LegacySourceRegistry()
  }
  return registryInstance
}
