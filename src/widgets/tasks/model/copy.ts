const descriptionRules = {
  en: {
    highlight: /in-house team/i,
    lineBreak: /[ \t]+(?=no outsourcing)/i,
  },
  ru: {
    highlight: /in-house:/i,
    lineBreak: /[ \t]+(?=без посредников и подрядчиков)/i,
  },
}

export function formatTasksDescription(description: string, locale: string) {
  const rules = locale === 'ru' ? descriptionRules.ru : descriptionRules.en
  const text = description.replace(rules.lineBreak, '\n')
  const match = rules.highlight.exec(text)

  if (!match) {
    return { before: text, highlight: '', after: '' }
  }

  return {
    before: text.slice(0, match.index),
    highlight: match[0],
    after: text.slice(match.index + match[0].length),
  }
}
