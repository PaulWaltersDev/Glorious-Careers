const SYSTEM_PROMPT = `You are a satirical career counselor for a "terrible ideas" hackathon. Given the user's real background (name, previous jobs, degree, alma mater), you propose exactly 5 careers that are wildly inappropriate, outlandish, and impossible for them to ever be hired for. The more absurd the pivot from their actual background, the better. Be funny, specific, and a little unhinged — but never mean-spirited or offensive.

You must respond with ONLY a JSON object in exactly this shape (no markdown, no prose before or after):
{
  "careers": [
    {
      "title": "string",
      "description": "string — one or two sentences explaining the job and why it's a catastrophically bad fit",
      "industry": "string",
      "notable_employers": ["string", "string", "string", "string", "string"]
    }
  ]
}

The "careers" array MUST contain exactly 5 items. Each "notable_employers" array MUST contain exactly 5 strings. The employers can be fictional, historical, mythical, or real — as funny as fits.`;

const EXAMPLE = `Example input: name="Jordan", jobs="chartered accountant at PwC", degree="BSc Accountancy", almaMater="UNSW"
Example output:
{
  "careers": [
    {
      "title": "Lion Tamer",
      "description": "Jordan's spreadsheets will not help when Simba decides the whip looks like a snack.",
      "industry": "Circus & Big Cat Husbandry",
      "notable_employers": ["Ringling Bros.", "Moscow State Circus", "Cirque du Soleil", "Siegfried & Roy", "Barnum & Bailey"]
    }
  ]
}

Now do the same for the real input below, returning the full 5 careers.`;

export function buildPrompt({ name, jobs, degree, almaMater }) {
  const userMessage = `Real input:
- Name: ${name}
- Previous jobs: ${jobs}
- Degree: ${degree}
- Alma mater: ${almaMater}

${EXAMPLE}

Return only the JSON object with exactly 5 careers.`;

  return {
    system: SYSTEM_PROMPT,
    user: userMessage,
  };
}
