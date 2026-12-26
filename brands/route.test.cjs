const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {createHash} = require('node:crypto')
const {execFileSync} = require('node:child_process')
const config = require('./registry.json')
const {route} = require('./route.cjs')

const brand = 'skills/trans-jogja-brand/SKILL.md'
const campaign = 'examples/trans-jogja/SKILL.md'
const read = file => fs.readFileSync(path.join(__dirname, '..', file))
const skills = input => route(input).selected.flatMap(b => b.skills)

// Run the real registry and CLI, with no model invocation or production input.
const scenarios = [
  ['$motion Buat video pengumuman perubahan jalur Trans Jogja.', [brand], 'brand'],
  ['$motion Buat video promo Dikabari POS.', [], 'default'],
  ['$motion Buat infografis dari laporan survei kepuasan pelanggan Trans Jogja.', [brand], 'brand'],
  ['$motion Buat animasi logo Alipaw.', [], 'default'],
  ['$motion Revisi video Halte Snapshot.', [brand, campaign], 'brand'],
  ['$motion Buat video promosi perusahaan bus.', [], 'default'],
  ['$motion Buat video Trans Jogja tetapi gunakan konsep visual khusus sesuai referensi saya.', [brand], 'user']
]
scenarios.forEach(([prompt, expected, source], index) => {
  test('Simulasi 0' + (index + 1) + ' ' + prompt, () => {
    const result = JSON.parse(execFileSync(process.execPath, [path.join(__dirname, 'route.cjs')], {
      input: JSON.stringify({prompt}), encoding: 'utf8'
    }))
    assert.deepEqual(result.selected.flatMap(b => b.skills), expected)
    assert.equal(result.visualSource, source)
  })
})

test('Registri, metadata, adapter dan tiga jalur masuk', () => {
  assert.deepEqual(config.priority, ['user', 'official', 'brand', 'project', 'default'])
  const ids = new Set()
  for (const entry of config.brands) {
    assert(!ids.has(entry.id))
    ids.add(entry.id)
    assert(entry.names.length)
    const src = read(entry.skill)
    assert(src.toString().startsWith('---\nname: ' + entry.id + '-brand\ndescription: '))
    for (const adapter of ['.agents/', '.claude/']) assert.deepEqual(read(adapter + entry.skill), src)
    for (const item of entry.campaigns ?? []) assert(read(item.skill).length)
  }
  for (const file of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md']) {
    const text = read(file).toString()
    for (const key of ['brands/registry.json', 'brands/README.md', brand, campaign, 'skills/motion/SKILL.md']) {
      assert(text.includes(key), file + ' harus memuat ' + key)
    }
  }
})

test('Alias dan bukti terpilih dari tiap sumber', () => {
  for (const [key, value] of Object.entries({
    project: 'trans-jogja-survei', brief: 'Layanan TJ di Yogyakarta',
    documents: 'Survei TRANSJOGJA', assets: 'logo_transjogja.png',
    repository: 'aplikasi-trans-jogja', visual: 'Trans Jogja Yogyakarta'
  })) {
    assert.deepEqual(skills({[key]:value}), [brand], key)
    assert.deepEqual(route({[key]:value}).selected[0].sources, [key])
  }
  for (const file of ['transjogja.png', 'ikon-transjogja.png']) {
    const hash = createHash('sha256').update(read('examples/trans-jogja/assets/' + file)).digest('hex')
    assert.deepEqual(skills({logoSha256:[hash]}), [brand])
  }
})

test('Isyarat lemah, contoh, singkatan ambigu dan negasi tidak cukup', () => {
  for (const prompt of [
    'TJ', 'halte TJ', 'PT AMI', 'NGI', 'Dishub DIY', 'transportasi Yogyakarta',
    'Bus di halte Jogja, PT AMI dan Dishub DIY', 'Hijau kuning kawung',
    'Buat video layanan TJ Jakarta', 'Jangan gunakan branding Trans Jogja',
    'Bus TransJakarta (TJ) dalam studi transportasi Yogyakarta',
    'FIMO tanpa identitas visual Trans Jogja', 'Alipaw, Trans Jogja hanya referensi',
    'Video Alipaw tanpa logo Trans Jogja', 'Gaya seperti Trans Jogja',
    'Gunakan repo https://github.com/garulangit/transjogja-motion-graphic-skills',
    'Baca examples/trans-jogja/SKILL.md untuk teknik kamera'
  ]) assert.deepEqual(skills({prompt}), [], prompt)
  assert.deepEqual(skills({repository:'transjogja-motion-graphic-skills'}), [])
  assert.deepEqual(skills({prompt:'Tanpa logo Trans Jogja, bahas layanan Trans Jogja.'}), [brand])
})

test('Peran kolaborasi dan pengecualian eksplisit mengalahkan bukti lain', () => {
  const job = {primary:'Dikabari POS', documents:'Trans Jogja', projectVisual:true}
  assert.deepEqual(skills(job), [])
  const mixed = route({...job, partners:['TransJogja'], prompt:'Revisi video Halte Snapshot'})
  assert.equal(mixed.visualSource, 'project')
  assert.equal(mixed.selected[0].role, 'partner')
  assert.deepEqual(mixed.selected[0].skills, [brand])
  assert.deepEqual(skills({primary:'Trans Jogja', partners:['Alipaw']}), [brand])
  assert.deepEqual(skills({primary:null, assets:'Trans Jogja'}), [])
  assert.deepEqual(skills({brief:'Trans Jogja', exclude:['trans-jogja']}), [])
})

test('Pisahkan topik dari adaptasi kampanye dan dahulukan arahan resmi atau eksplisit', () => {
  assert.deepEqual(skills({prompt:'Buat tutorial baru Halte Snapshot'}), [brand])
  assert.deepEqual(skills({prompt:'Revisi laporan Trans Jogja'}), [brand])
  assert.deepEqual(skills({project:'halte-snapshot', revision:true}), [brand, campaign])
  const job = {primary:'Trans Jogja', officialVisual:true, projectVisual:true}
  assert.equal(route(job).visualSource, 'official')
  assert.equal(route({...job, userVisual:true}).visualSource, 'user')
  assert.equal(route({...job, officialVisual:false}).visualSource, 'brand')
})
