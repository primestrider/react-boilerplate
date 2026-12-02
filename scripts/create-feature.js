import fs from "fs"
import path from "path"
import * as prettier from "prettier"

const featureName = process.argv[2]

if (!featureName) {
  console.error("❌ Please provide a feature name. Example: npm run create-feature feature-a")
  process.exit(1)
}

if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(featureName)) {
  console.error("❌ Feature name must be kebab-case. Example: my-feature")
  process.exit(1)
}

// PascalCase: my-testing -> MyTesting
const pascalCase = featureName
  .split("-")
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join("")

// camelCase: my-testing -> myTesting
const camelCase = pascalCase.charAt(0).toLowerCase() + pascalCase.slice(1)

// CONSTANT_CASE: my-testing -> MY_TESTING
const constantCase = featureName.toUpperCase().replace(/-/g, "_")

const baseDir = path.resolve("src/features", featureName)
const routerFilePath = path.resolve("src/router/index.tsx")

if (fs.existsSync(baseDir)) {
  console.error(`⚠️ Feature "${featureName}" already exists.`)
  process.exit(1)
}

// The generated code imports the feature as `${camelCase}` (locale files) and `${camelCase}Routes`
// (router), so the name must be a valid identifier and must not clash with an existing import.
const RESERVED_WORDS = new Set(
  (
    "await break case catch class const continue debugger default delete do else enum export " +
    "extends false finally for function if implements import in instanceof interface let new " +
    "null package private protected public return static super switch this throw true try " +
    "typeof var void while with yield arguments eval undefined NaN Infinity"
  ).split(" "),
)

if (RESERVED_WORDS.has(camelCase)) {
  console.error(`❌ "${featureName}" is a reserved word in JavaScript. Choose another name.`)
  process.exit(1)
}

const generatedImports = [
  { file: "src/router/index.tsx", identifier: `${camelCase}Routes` },
  { file: "src/plugins/language/locales/en.ts", identifier: camelCase },
  { file: "src/plugins/language/locales/id.ts", identifier: camelCase },
]

for (const { file, identifier } of generatedImports) {
  const filePath = path.resolve(file)
  if (!fs.existsSync(filePath)) continue

  if (new RegExp(`\\b${identifier}\\b`).test(fs.readFileSync(filePath, "utf-8"))) {
    console.error(
      `❌ "${featureName}" would add \`${identifier}\` to ${file}, which already uses that name. Choose another name.`,
    )
    process.exit(1)
  }
}

// ==== TEMPLATES =====
const templates = {
  component: `import { useTranslation } from "react-i18next"

export default function ${pascalCase}Component() {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-2xl font-bold">{t("features.${camelCase}.feature_title")}</h1>
    </div>
  )
}
`,

  language: `export default {
  feature_title: "This is ${pascalCase}",
}
`,

  model: `export const ${pascalCase}PagePath = {
  ${constantCase}: "/${featureName}",
} as const

export type ${pascalCase}RequestPayload = {
  name: string
}
`,

  route: `import type { RouteObject } from "react-router"

import { ${pascalCase}PagePath } from "../models"

const ${camelCase}Routes: RouteObject[] = [
  {
    path: ${pascalCase}PagePath.${constantCase},
    lazy: async () => ({
      Component: (await import("../views/${pascalCase}View")).default,
    }),
  },
]

export default ${camelCase}Routes
`,

  service: `import axiosInstance from "@/plugins/axios"
import type { ApiResponse } from "@/shared/models/api"

import type { ${pascalCase}RequestPayload } from "../models"

export const ${camelCase}Request = async (payload: ${pascalCase}RequestPayload): Promise<ApiResponse> => {
  const { data } = await axiosInstance.post<ApiResponse>("/${featureName}/request", payload)
  return data
}
`,

  queries: `import { mutationOptions } from "@tanstack/react-query"

import { ${camelCase}Request } from "./api"

/**
 * Query/mutation factory for this feature: keep every key + fetcher pair here.
 * In components: useMutation(${camelCase}Mutations.request())
 * Add queries with queryOptions({ queryKey: [...${camelCase}Keys.all, ...], queryFn }).
 */
export const ${camelCase}Keys = {
  all: ["${featureName}"] as const,
}

export const ${camelCase}Mutations = {
  request: () =>
    mutationOptions({
      mutationKey: [...${camelCase}Keys.all, "request"],
      mutationFn: ${camelCase}Request,
    }),
}
`,

  view: `import ${pascalCase}Component from "../components/${pascalCase}Component"

export default function ${pascalCase}View() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-6 text-gray-100">
      <${pascalCase}Component />
    </div>
  )
}
`,
}

// Folder & file structure
const structure = {
  components: { [`${pascalCase}Component.tsx`]: templates.component },
  languages: {
    [`${featureName}.en.ts`]: templates.language,
    [`${featureName}.id.ts`]: templates.language,
  },
  models: { "index.ts": templates.model },
  routes: { "index.tsx": templates.route },
  services: { "api.ts": templates.service, "queries.ts": templates.queries },
  stores: {},
  views: { [`${pascalCase}View.tsx`]: templates.view },
}

// ==== CREATE FEATURE FOLDERS & FILES ====
fs.mkdirSync(baseDir, { recursive: true })
Object.entries(structure).forEach(([folder, files]) => {
  const folderPath = path.join(baseDir, folder)
  fs.mkdirSync(folderPath, { recursive: true })
  Object.entries(files).forEach(([filename, content]) => {
    fs.writeFileSync(path.join(folderPath, filename), content)
  })
})

console.log(`✅ Feature "${featureName}" created successfully at src/features/${featureName}`)

/**
 * Insert an import statement after the last existing import.
 */
function addImport(content, importStatement) {
  if (content.includes(importStatement)) return content

  const importLines = content.match(/^import.*$/gm) || []
  const lastImport = importLines[importLines.length - 1]

  return lastImport
    ? content.replace(lastImport, `${lastImport}\n${importStatement}`)
    : `${importStatement}\n${content}`
}

// ==== UPDATE LOCALES (id & en) ====
const localeConfigs = ["id", "en"]

function updateLocaleFile(locale) {
  const relativePath = `src/plugins/language/locales/${locale}.ts`
  const localeFilePath = path.resolve(relativePath)

  if (!fs.existsSync(localeFilePath)) {
    console.warn(`⚠️ File ${relativePath} not found, skip.`)
    return
  }

  let localeContent = addImport(
    fs.readFileSync(localeFilePath, "utf-8"),
    `import ${camelCase} from "@/features/${featureName}/languages/${featureName}.${locale}"`,
  )

  const featuresRegex = /features:\s*{([\s\S]*?)}/m
  const featuresMatch = localeContent.match(featuresRegex)

  if (featuresMatch) {
    const featuresContent = featuresMatch[1].trimEnd()

    if (!new RegExp(`\\b${camelCase}\\b`).test(featuresContent)) {
      localeContent = localeContent.replace(
        featuresRegex,
        `features: {${featuresContent}\n    ${camelCase},\n  }`,
      )
    }
  } else {
    console.warn(`⚠️ Object 'features' not found in ${relativePath}`)
  }

  fs.writeFileSync(localeFilePath, localeContent, "utf-8")
  console.log(`✅ Added ${camelCase} language to ${relativePath}`)
}

localeConfigs.forEach(updateLocaleFile)

// ==== UPDATE ROUTER ====
if (fs.existsSync(routerFilePath)) {
  let routerContent = addImport(
    fs.readFileSync(routerFilePath, "utf-8"),
    `import ${camelCase}Routes from "@/features/${featureName}/routes"`,
  )

  const spreadStatement = `...${camelCase}Routes`
  const listRoutesRegex = /const\s+listRoutes\s*=\s*\[([\s\S]*?)\]/
  const listRoutesMatch = routerContent.match(listRoutesRegex)

  if (listRoutesMatch) {
    const items = listRoutesMatch[1]
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)

    if (!items.includes(spreadStatement)) {
      // Feature routes go before the shared (fallback) routes
      const sharedIndex = items.indexOf("...utilRoutes")
      items.splice(sharedIndex === -1 ? items.length : sharedIndex, 0, spreadStatement)

      routerContent = routerContent.replace(
        listRoutesRegex,
        `const listRoutes = [\n  ${items.join(",\n  ")},\n]`,
      )
    }
  } else {
    console.warn("⚠️ Could not find 'listRoutes' array in src/router/index.tsx")
  }

  fs.writeFileSync(routerFilePath, routerContent, "utf-8")
  console.log(`✅ Added ${camelCase}Routes to src/router/index.tsx`)
} else {
  console.warn("⚠️ src/router/index.tsx not found, skipping route registration.")
}

// ==== FORMAT ====
// Generated and edited files must already pass `npm run format:check` (CI), including the
// sorted imports from .prettierrc.json, so format them with the project's Prettier config.
const filesToFormat = [
  ...fs.readdirSync(baseDir, { recursive: true }).map((file) => path.join(baseDir, file)),
  ...localeConfigs.map((locale) => path.resolve(`src/plugins/language/locales/${locale}.ts`)),
  routerFilePath,
].filter((file) => fs.existsSync(file) && fs.statSync(file).isFile())

for (const file of filesToFormat) {
  const options = await prettier.resolveConfig(file)
  const source = fs.readFileSync(file, "utf-8")
  fs.writeFileSync(file, await prettier.format(source, { ...options, filepath: file }), "utf-8")
}

console.log(`✅ Formatted ${filesToFormat.length} files with Prettier`)
