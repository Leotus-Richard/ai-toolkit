// Skill-to-skill dependencies, declared per skill in registry/skills.json:
//   requires: skills the workflow sends the agent to; installed with the skill.
//   related:  skills the text names as optional companions; not installed by default.
//   aliases:  names the skill had before a rename; a request for one installs the skill.
// Contradictions between skills are declared once for the library; see further down.
// See docs/INSTALLATION.md and docs/VERSIONING.md.

export const INSTALL_SOURCE = 'Leotus-Richard/ai-toolkit';
export const SKILLS_CLI_VERSION = '1.7.4';
// Folder inside an upload ZIP that holds the skills it requires.
export const BUNDLE_DIRECTORY = 'required-skills';

const namesOf = value => (Array.isArray(value) ? value : []);
const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function entriesByName(skills) {
  return new Map(skills.map(entry => [entry.name, entry]));
}

// Former name -> current name, from each entry's `aliases`.
export function formerNames(skills) {
  const former = new Map();
  for (const entry of skills) for (const alias of namesOf(entry.aliases)) former.set(alias, entry.name);
  return former;
}

// A former name must be a valid skill name that no skill uses now and no other skill used before.
export function findAliasIssues(skills) {
  const issues = [];
  const current = new Set(skills.map(entry => entry.name));
  const owner = new Map();
  for (const entry of skills) {
    if (!('aliases' in entry)) continue;
    if (!Array.isArray(entry.aliases) || !entry.aliases.length) {
      issues.push(`${entry.name}: aliases must be a non-empty list of former names`);
      continue;
    }
    for (const alias of entry.aliases) {
      if (typeof alias !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(alias) || alias.length > 64) {
        issues.push(`${entry.name}: invalid former name in aliases`);
      } else if (current.has(alias)) {
        issues.push(`${entry.name}: former name ${alias} is the name of a skill in the library`);
      } else if (owner.has(alias)) {
        issues.push(`${entry.name}: former name ${alias} is already listed by ${owner.get(alias)}`);
      } else owner.set(alias, entry.name);
    }
  }
  return issues;
}

// Everything `name` requires, directly or through another required skill, without `name` itself.
export function requiredClosure(skills, name) {
  const byName = entriesByName(skills);
  const found = new Set();
  const queue = [name];
  while (queue.length) {
    for (const next of namesOf(byName.get(queue.shift())?.requires)) {
      if (next === name || found.has(next)) continue;
      found.add(next);
      queue.push(next);
    }
  }
  return [...found].sort();
}

// The skills to install for a request: the requested ones in the order given, then
// what they require. `withRelated` adds the requested skills' related skills (one
// level, so a chain of "see also" pointers cannot pull in the library). A former name
// is replaced by the skill's current one, and `renamed` lists each replacement.
export function resolveInstallSet(skills, requested, { withRelated = false } = {}) {
  const byName = entriesByName(skills);
  const former = formerNames(skills);
  const renamed = [];
  const current = requested.map(name => {
    if (byName.has(name) || !former.has(name)) return name;
    if (!renamed.some(entry => entry.from === name)) renamed.push({ from: name, to: former.get(name) });
    return former.get(name);
  });
  const unknown = current.filter(name => !byName.has(name));
  if (unknown.length) {
    throw new Error(`Unknown skill${unknown.length > 1 ? 's' : ''}: ${unknown.join(', ')}. Run "npm run skills:list" to see the names.`);
  }
  const selected = [...new Set(current)];
  const reasons = new Map();
  if (withRelated) {
    for (const name of [...selected]) {
      for (const related of namesOf(byName.get(name).related)) {
        if (selected.includes(related)) continue;
        selected.push(related);
        reasons.set(related, `related to ${name}`);
      }
    }
  }
  for (let i = 0; i < selected.length; i += 1) {
    for (const required of namesOf(byName.get(selected[i])?.requires)) {
      if (selected.includes(required)) continue;
      selected.push(required);
      reasons.set(required, `required by ${selected[i]}`);
    }
  }
  return { skills: selected, added: selected.filter(name => reasons.has(name)).map(name => ({ name, reason: reasons.get(name) })), renamed };
}

// Library skills that `text` names, other than `self`. A hyphenated name counts
// wherever it stands as a word. A one-word name (retro, prototype) is also an
// ordinary word, so it counts only in code or bold formatting. Link targets and
// URLs are ignored: they cite sources, they don't send the agent to a skill.
export function findNamedSkills(text, names, self) {
  const prose = text
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/<https?:\/\/[^>\s]+>/g, '')
    .replace(/https?:\/\/\S+/g, '');
  return names.filter(name => {
    if (name === self) return false;
    const pattern = name.includes('-')
      ? new RegExp(`(?<![\\w/-])${escapeRegExp(name)}(?![\\w-])`)
      : new RegExp(`(?:\`|\\*\\*)${escapeRegExp(name)}(?:\`|\\*\\*)`);
    return pattern.test(prose);
  }).sort();
}

// Contradictions are declared once for the whole library, at the top of registry/skills.json:
//   contradictions: [{ id, topic, sides: [[skill, ...], [skill, ...]], rule }]
// The two sides give different guidance on purpose, each for its own goal. `rule` says which
// guidance applies when. Skills on the same side do not contradict each other.
const CONTRADICTION_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TOPIC_MAX = 80;
const RULE_MIN = 20;
const RULE_MAX = 500;

const isSide = value => Array.isArray(value) && value.length > 0 && value.every(name => typeof name === 'string');

// The entries that have the declared shape, with each side sorted, ordered by id.
export function listContradictions(contradictions) {
  if (!Array.isArray(contradictions)) return [];
  return contradictions
    .filter(entry => entry && typeof entry === 'object' && typeof entry.id === 'string' && typeof entry.topic === 'string' &&
      typeof entry.rule === 'string' && Array.isArray(entry.sides) && entry.sides.length === 2 && entry.sides.every(isSide))
    .map(entry => ({ id: entry.id, topic: entry.topic, sides: entry.sides.map(side => [...side].sort()), rule: entry.rule }))
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

// Every skill that sits on the other side of a contradiction `name` takes part in.
export function opposingSkills(contradictions, name) {
  const found = new Set();
  for (const { sides } of listContradictions(contradictions)) {
    sides.forEach((side, index) => {
      if (side.includes(name)) for (const other of sides[1 - index]) found.add(other);
    });
  }
  found.delete(name);
  return [...found].sort();
}

// The contradictions a set of skills brings together: at least one skill from each side.
// Each returned side holds only the skills that are in the set.
export function contradictionsWithin(contradictions, skillNames) {
  const chosen = new Set(skillNames);
  return listContradictions(contradictions)
    .map(entry => ({ ...entry, sides: entry.sides.map(side => side.filter(name => chosen.has(name))) }))
    .filter(entry => entry.sides.every(side => side.length));
}

export function contradictionNotice(entry) {
  return `Contradiction (${entry.topic}): ${entry.sides[0].join(', ')} and ${entry.sides[1].join(', ')} give different guidance on purpose. ${entry.rule}`;
}

// `skills` are the registry entries and `texts` maps a skill name to its description and SKILL.md body.
// An agent reads only the skill text, so each skill has to name the skills it contradicts.
export function findContradictionIssues(contradictions, skills, texts) {
  if (contradictions === undefined) return [];
  if (!Array.isArray(contradictions)) return ['contradictions must be a list'];
  const issues = [];
  const known = new Set(skills.map(entry => entry.name));
  const ids = new Set();
  contradictions.forEach((entry, index) => {
    const at = `contradictions[${index}]`;
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) { issues.push(`${at} must be an object`); return; }
    if (typeof entry.id !== 'string' || !CONTRADICTION_ID.test(entry.id)) issues.push(`${at}.id must be a lowercase hyphenated name`);
    else if (ids.has(entry.id)) issues.push(`${at}.id "${entry.id}" is used twice`);
    else ids.add(entry.id);
    const label = typeof entry.id === 'string' ? `contradiction "${entry.id}"` : at;
    if (typeof entry.topic !== 'string' || !entry.topic.trim() || entry.topic.length > TOPIC_MAX) {
      issues.push(`${label}: topic must name what the skills disagree on in 1-${TOPIC_MAX} characters`);
    }
    const rule = typeof entry.rule === 'string' ? entry.rule.trim() : '';
    if (rule.length < RULE_MIN || rule.length > RULE_MAX) {
      issues.push(`${label}: rule must say which guidance applies when, in ${RULE_MIN}-${RULE_MAX} characters`);
    }
    if (!Array.isArray(entry.sides) || entry.sides.length !== 2 || !entry.sides.every(isSide)) {
      issues.push(`${label}: sides must be two non-empty lists of skill names`);
      return;
    }
    const [first, second] = entry.sides;
    for (const name of [...first, ...second]) {
      if (!known.has(name)) issues.push(`${label}: "${name}" is not a skill in this library`);
    }
    for (const side of entry.sides) {
      if (new Set(side).size !== side.length) issues.push(`${label}: a side lists a skill twice`);
    }
    for (const name of first) {
      if (second.includes(name)) issues.push(`${label}: "${name}" is on both sides`);
    }
    entry.sides.forEach((side, sideIndex) => {
      for (const name of side) {
        const text = texts.get(name);
        if (typeof text !== 'string') continue;
        const others = entry.sides[1 - sideIndex].filter(other => other !== name && known.has(other));
        const named = findNamedSkills(text, others, name);
        for (const other of others) {
          if (!named.includes(other)) {
            issues.push(`${name}: ${label} puts it against "${other}", but SKILL.md never names ${other}; say there which guidance applies when both are installed`);
          }
        }
      }
    });
  });
  return issues;
}

// `texts` maps a skill name to the text an agent always reads: its description and SKILL.md body.
// A skill may name the skills it contradicts without listing them under requires or related.
export function findDependencyIssues(skills, texts, contradictions = []) {
  const issues = [];
  const names = skills.map(entry => entry.name);
  const known = new Set(names);
  for (const entry of skills) {
    const opposing = new Set(opposingSkills(contradictions, entry.name));
    const declared = new Map();
    for (const field of ['requires', 'related']) {
      if (!(field in entry)) continue;
      if (!Array.isArray(entry[field]) || entry[field].some(item => typeof item !== 'string')) {
        issues.push(`${entry.name}: ${field} must be a list of skill names`);
        continue;
      }
      for (const name of entry[field]) {
        if (name === entry.name) issues.push(`${entry.name}: ${field} lists the skill itself`);
        else if (!known.has(name)) issues.push(`${entry.name}: ${field} lists "${name}", which is not a skill in this library`);
        else if (declared.has(name)) {
          issues.push(`${entry.name}: "${name}" is listed ${declared.get(name) === field ? `twice in ${field}` : 'in both requires and related'}`);
        } else declared.set(name, field);
      }
    }
    const text = texts.get(entry.name);
    if (typeof text !== 'string') continue;
    const named = findNamedSkills(text, names, entry.name);
    for (const name of named) {
      if (!declared.has(name) && !opposing.has(name)) {
        issues.push(`${entry.name}: SKILL.md names the skill "${name}"; list it under requires or related in registry/skills.json, or under contradictions when the two disagree`);
      }
    }
    for (const [name, field] of declared) {
      if (!named.includes(name)) {
        issues.push(`${entry.name}: ${field} lists "${name}" but SKILL.md never names it; name it where the agent should use it, or remove it`);
      }
    }
  }
  return issues;
}

// Split installer arguments into the skills to resolve, this script's own
// options, and everything else, which goes to the Skills CLI untouched.
export function parseInstallArguments(argv) {
  const options = { skills: [], all: false, withRelated: false, print: false, source: null, ref: null, rest: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--skill' || arg === '-s') {
      let taken = 0;
      // --skill is variadic in the CLI: it takes every value up to the next option.
      while (i + 1 < argv.length && !argv[i + 1].startsWith('-')) {
        const value = argv[++i];
        if (value === '*') options.all = true;
        else options.skills.push(value);
        taken += 1;
      }
      if (!taken) throw new Error(`${arg} needs a skill name`);
    } else if (arg === '--with-related') options.withRelated = true;
    else if (arg === '--print') options.print = true;
    else if (arg === '--source' || arg === '--ref') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('-')) throw new Error(`${arg} needs a value`);
      options[arg.slice(2)] = argv[++i];
    } else options.rest.push(arg);
  }
  return options;
}

// Arguments for `skills add`, with one --skill per skill so no value can be mistaken for another option's.
export function installArguments(source, skillNames, rest = []) {
  return ['add', source, ...skillNames.flatMap(name => ['--skill', name]), ...rest];
}

export function installCommand(skillNames, { source = INSTALL_SOURCE, rest = [] } = {}) {
  // A '#' inside a word is not a comment in any common shell, so owner/repo#ref needs no quotes.
  const quote = value => (/^[\w@%+=:,./-][\w@%+=:,./#-]*$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`);
  return ['npx', '--yes', `skills@${SKILLS_CLI_VERSION}`, ...installArguments(source, skillNames, rest)].map(quote).join(' ');
}

// Where to install from. An explicit --source wins, and --ref pins a Git source to a
// tag, branch or commit. Otherwise a checkout installs its own skills/ folder, and a
// copy fetched by npx installs from GitHub at the commit that copy came from, so the
// registry that decided the requirements and the skill text are the same revision.
export function chooseSource({ source = null, ref = null, local = null, detected = null } = {}) {
  if (source) return ref ? `${source}#${ref}` : source;
  if (ref) return `${INSTALL_SOURCE}#${ref}`;
  if (local) return local;
  return detected ? `${INSTALL_SOURCE}#${detected}` : INSTALL_SOURCE;
}

// npm records what it installed in node_modules/.package-lock.json. For a package fetched
// from Git, `resolved` ends in the commit. Returns that commit when the entry at
// `packageKey` came from `source` on GitHub, otherwise null.
export function revisionFromLockfile(lockText, packageKey, source = INSTALL_SOURCE) {
  let lock;
  try { lock = JSON.parse(lockText); } catch { return null; }
  const resolved = lock?.packages?.[packageKey]?.resolved;
  if (typeof resolved !== 'string') return null;
  const match = new RegExp(`github\\.com[:/]${escapeRegExp(source)}(?:\\.git)?#([0-9a-f]{40})$`, 'i').exec(resolved);
  return match ? match[1].toLowerCase() : null;
}
