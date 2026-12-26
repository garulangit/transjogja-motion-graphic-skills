// Simulate selection from scoped project evidence. No filesystem scan or rendering.
const fs = require('node:fs')
const registry = require('./registry.json')

const fields = ['prompt', 'project', 'brief', 'documents', 'assets', 'repository', 'visual']
const normalize = text => text.normalize('NFKC').toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const words = text => ' ' + normalize(text) + ' '
const includes = (text, value) => text.includes(words(value))
const any = (text, values = []) => values.some(value => includes(text, value))

function evidence(text, config) {
  let result = words(text)
  for (const ignored of config.ignore) result = result.replaceAll(words(ignored), ' ')
  return result
}

// Only names referring to the subject count. The agent resolves semantic roles
// before calling this helper when references or multiple organisations coexist.
function subject(text, name) {
  const alias = words(name)
  const excluded = /\b(bukan|tanpa|jangan|kecuali|seperti|ala|referensi|pembanding)( (pakai|gunakan|untuk|merek|branding|brand|logo|gaya|identitas|visual|video|dari|khas|elemen))*$/
  const reference = /^(hanya |sekadar )?(sebagai )?(referensi|pembanding)\b/
  for (let i = text.indexOf(alias); i !== -1; i = text.indexOf(alias, i + 1)) {
    if (!excluded.test(text.slice(0, i)) && !reference.test(text.slice(i + alias.length))) return true
  }
  return false
}

function named(brand, name) {
  return [brand.id, ...brand.names].some(alias => normalize(alias) === normalize(name))
}

function match(brand, text) {
  if (brand.names.some(name => subject(text, name))) return true
  if (brand.campaigns?.some(c => subject(text, c.name))) return true
  return brand.abbreviations?.some(short => subject(text, short))
    && !any(text, brand.conflictingNames) && any(text, brand.locations) && any(text, brand.service)
}

function route(input, config = registry) {
  const facts = fields.map(key => [key, evidence(input[key] ?? '', config)])
  const prompt = facts[0][1]
  const revision = input.revision ?? any(prompt, ['revisi', 'ubah', 'edit', 'adaptasi', 'perbarui'])
  const selected = []
  for (const brand of config.brands) {
    const listed = names => names?.some(name => named(brand, name))
    if (listed(input.exclude)) continue

    const partner = listed(input.partners)
    const sources = facts.filter(([, text]) => match(brand, text)).map(([key]) => key)
    if (input.logoSha256?.some(hash => brand.logoSha256?.includes(hash))) sources.push('logoSha256')

    // A resolved primary (even an unregistered one) overrides incidental matches.
    const primary = Object.hasOwn(input, 'primary')
      ? Boolean(input.primary && named(brand, input.primary))
      : !partner && sources.length > 0
    if (!primary && !partner) continue

    const skills = [brand.skill]
    if (primary && revision) {
      for (const campaign of brand.campaigns ?? []) {
        if (facts.some(([, text]) => subject(text, campaign.name))) skills.push(campaign.skill)
      }
    }
    selected.push({id: brand.id, role: primary ? 'primary' : 'partner', sources, skills})
  }

  // Return the source to follow, never the private contents of the brief.
  const direction = {
    user: input.userVisual ?? /\b(gunakan|pakai|ikuti|sesuai) .{0,60}\b(konsep visual khusus|referensi saya|gaya saya)\b/.test(prompt),
    official: input.officialVisual,
    brand: selected.some(b => b.role === 'primary'),
    project: input.projectVisual,
    default: true
  }
  const visualSource = config.priority.find(key => direction[key])
  return {selected, visualSource, priority: config.priority}
}

if (require.main === module) {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'))
  console.log(JSON.stringify(route(input), null, 2))
}

module.exports = {route}
