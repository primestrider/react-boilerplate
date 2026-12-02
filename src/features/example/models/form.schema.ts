import { z } from "zod"

import { translate } from "@/plugins/language"

export const loginZodSchema = z.object({
  name: z
    .string()
    .min(3, { error: () => translate("features.example.form.errors.name_min", { min: 3 }) })
    .max(50, { error: () => translate("features.example.form.errors.name_max", { max: 50 }) }),
})

export type LoginFormValues = z.infer<typeof loginZodSchema>

export const todoZodSchema = z.object({
  title: z
    .string()
    .min(3, { error: () => translate("features.example.form.errors.todo_min", { min: 3 }) })
    .max(100, { error: () => translate("features.example.form.errors.todo_max", { max: 100 }) }),
})

export type TodoFormValues = z.infer<typeof todoZodSchema>
