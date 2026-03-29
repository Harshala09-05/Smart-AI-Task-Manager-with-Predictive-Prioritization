import OpenAI from 'openai'
import { HttpError } from '../utils/HttpError.js'

const VALID = new Set(['high', 'medium', 'low'])

/**
 * @param {{ title: string, description: string, deadline: string }} input — deadline ISO string
 * @returns {Promise<'high' | 'medium' | 'low'>}
 */
export async function getAiPriority({ title, description, deadline }) {
  const apiKey = process.env.OPENAI_API_KEY?.trim()
  if (!apiKey) {
    throw new HttpError(
      503,
      'OpenAI is not configured. Set OPENAI_API_KEY in your environment.',
    )
  }

  const model = process.env.OPENAI_MODEL?.trim() || 'gpt-4o-mini'

  const client = new OpenAI({ apiKey })

  const userPayload = {
    title,
    description: description || '',
    deadline,
  }

  let completion
  try {
    completion = await client.chat.completions.create({
      model,
      temperature: 0.2,
      max_tokens: 80,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: [
            'You prioritize tasks for a productivity app.',
            'Consider: urgency implied by title/description, deadline proximity, and importance.',
            'Respond with JSON only, exactly this shape: {"priority":"high"|"medium"|"low"}',
            'Use only lowercase values: high, medium, low.',
            'Examples: overdue or same-day deadline often high; far future with vague text often low.',
          ].join(' '),
        },
        {
          role: 'user',
          content: JSON.stringify(userPayload),
        },
      ],
    })
  } catch (e) {
    const msg =
      e?.message ||
      (typeof e === 'string' ? e : 'OpenAI request failed')
    throw new HttpError(502, msg)
  }

  const raw = completion.choices[0]?.message?.content?.trim()
  if (!raw) {
    throw new HttpError(502, 'Empty response from AI model')
  }

  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new HttpError(502, 'AI returned invalid JSON')
  }

  const p = String(parsed.priority ?? '').toLowerCase()
  if (!VALID.has(p)) {
    throw new HttpError(
      502,
      `AI returned invalid priority: ${parsed.priority ?? 'missing'}`,
    )
  }

  return p
}
