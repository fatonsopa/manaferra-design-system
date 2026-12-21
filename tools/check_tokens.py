"""Check the generated token files against tokens.json.

Run from the repository root: python3 tools/check_tokens.py

tokens.json is the source. tokens.css carries the two colour blocks it generates,
api/tokens.md carries the palette table, and components/bundle.css carries a channel
triple per colour token. Nothing else binds the four, so this asserts:

  1. the colour blocks of tokens.css are what tokens.json renders;
  2. the palette table of api/tokens.md is what tokens.json renders;
  3. every var(--x) in tokens.css and components/bundle.css names a property one of
     them defines, in the light theme and under .mf-dark alike.

It writes nothing. A failure means the generated file and its source disagree.
"""
import json
import re
import sys

ROOT = __file__.rsplit('/tools/', 1)[0]
LIGHT_OPEN = ':root, [data-theme="light"] {'
DARK_OPEN = '[data-theme="dark"] {'
PALETTE = '## Color · Palette ramps and brand'
SEMANTIC = {'fg', 'fg-muted', 'fg-on-dark', 'fg-muted-on-dark', 'fg-accent', 'fg-highlight',
            'ink', 'bg-raised', 'bg-soft', 'bg-panel-mint', 'bg-dark', 'bg-dark-2', 'bg-dark-3',
            'bg-dark-4', 'border', 'border-soft', 'border-on-dark'}
DEFINITION = re.compile(r'(--[a-z0-9-]+)\s*:')
REFERENCE = re.compile(r'var\(\s*(--[a-z0-9-]+)\s*\)')


def read(path):
    with open(ROOT + '/' + path) as handle:
        return handle.read()


def tokens():
    return json.load(open(ROOT + '/tokens.json'))['color']['tokens']


def literal(table, value):
    found = re.fullmatch(r'\{([a-z0-9-]+)\}', value)
    return literal(table, table[found.group(1)]) if found else value


def themes(every):
    light = {t['name']: t['value']['light'] for t in every}
    dark = dict(light, **{t['name']: t['value']['dark'] for t in every if 'dark' in t['value']})
    return light, dark


def css_blocks(every):
    lines = [LIGHT_OPEN]
    for t in every:
        line = '  --%s: %s;' % (t['name'], re.sub(r'\{([a-z0-9-]+)\}', r'var(--\1)', t['value']['light']))
        lines.append(line + (' /* %s */' % t['usage'] if t.get('usage') else ''))
    lines += ['}', DARK_OPEN]
    lines += ['  --%s: %s;' % (t['name'], re.sub(r'\{([a-z0-9-]+)\}', r'var(--\1)', t['value']['dark']))
              for t in every if 'dark' in t['value']]
    return '\n'.join(lines + ['}'])


def palette_table(every):
    light, dark = themes(every)
    kept = [t for t in every if t['name'] not in SEMANTIC]
    rows = ['| token | light | dark | usage |', '| --- | --- | --- | --- |']
    rows += ['| `--%s` | %s | %s | %s |' % (t['name'], literal(light, light[t['name']]),
                                            literal(dark, dark[t['name']]), t['usage']) for t in kept]
    return len(kept), '\n'.join(rows)


def rules(css):
    depth, start, head = 0, 0, ''
    for i, char in enumerate(css):
        if char == '{':
            if depth == 0:
                head, start = css[start:i], i + 1
            depth += 1
        elif char == '}':
            depth -= 1
            if depth == 0:
                yield head.strip(), css[start:i]
                start = i + 1


def defined(paths, dark):
    found = set()
    for path in paths:
        for head, body in rules(re.sub(r'/\*.*?\*/', '', read(path), flags=re.S)):
            if 'dark' in head and not dark:
                continue
            found.update(DEFINITION.findall(body))
    return found


def main():
    every = tokens()
    failures = []

    css = read('tokens.css')
    start, end = css.index(LIGHT_OPEN), css.index('\n}\n', css.index(DARK_OPEN)) + 2
    if css[start:end] != css_blocks(every):
        failures.append('tokens.css: the colour blocks are not what tokens.json renders')

    doc = read('api/tokens.md')
    count, table = palette_table(every)
    body = doc[doc.index('\n', doc.index('\n', doc.index('### Tokens (', doc.index(PALETTE))) + 1) + 1:]
    if not body.startswith(table + '\n') or '### Tokens (%d)' % count not in doc:
        failures.append('api/tokens.md: the palette table is not what tokens.json renders')

    paths = ['tokens.css', 'components/bundle.css']
    for theme in (False, True):
        names = defined(paths, theme)
        for path in paths:
            for name in set(REFERENCE.findall(re.sub(r'/\*.*?\*/', '', read(path), flags=re.S))):
                if name not in names:
                    failures.append('%s: %s is referenced and never defined (%s theme)'
                                    % (path, name, 'dark' if theme else 'light'))

    for line in failures:
        print(line)
    print('%d colour tokens, %d palette rows, %s'
          % (len(every), count, 'FAILED' if failures else 'all checks pass'))
    sys.exit(1 if failures else 0)


main()
