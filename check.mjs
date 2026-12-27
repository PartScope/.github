import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

for (const file of ['README.md', 'README.zh-CN.md']) {
  const source = readFileSync('profile/' + file, 'utf8')
  for (const url of ['https://partscope.madtom.us/', 'https://github.com/PartScope/PartScope)', 'https://github.com/PartScope/PartScope-Models)']) {
    assert.ok(source.includes(url), file + ' missing ' + url)
  }
  for (const match of source.matchAll(/https:\/\/(?:raw\.githubusercontent\.com\/PartScope\/\.github\/main|github\.com\/PartScope\/\.github\/(?:blob|raw)\/main)\/(profile\/[\w./-]+)/g)) {
    assert.ok(existsSync(match[1]), 'Missing ' + match[1])
  }
}
