import { execFileSync } from 'node:child_process';
import { access, mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, extname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'miniprogram');
const output = join(root, 'miniprogram_dist');
const require = createRequire(import.meta.url);
const tdesignPrefix = 'tdesign-miniprogram/';
const tdesignPackage = require.resolve('tdesign-miniprogram/package.json');
const tdesignRoot = join(dirname(tdesignPackage), require(tdesignPackage).miniprogram);
const componentExtensions = ['.js', '.json', '.wxml', '.wxss'];
const nativeExtensions = new Set([
  ...componentExtensions, '.wxs', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif',
  '.woff', '.woff2', '.ttf', '.txt',
]);

async function listFiles(directory, prefix = '') {
  const paths = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = posix.join(prefix, entry.name);
    if (entry.isDirectory()) {
      paths.push(...await listFiles(join(directory, entry.name), name));
    } else if (entry.isFile()) {
      paths.push(name);
    } else {
      throw new Error(`Unsupported entry in package: ${name}`);
    }
  }
  return paths;
}

async function copyNativeFiles(destination) {
  for (const name of await listFiles(source)) {
    const extension = extname(name);
    if (extension === '.ts' && !name.endsWith('.d.ts')) continue;
    if (!nativeExtensions.has(extension) && !name.endsWith('.d.ts')) {
      throw new Error(`Unsupported file type in native package: ${name}`);
    }

    let content = await readFile(join(source, name));
    if (extension === '.wxss' && name.startsWith('components/')) {
      // Match the source app's upload build: scale text without enlarging control geometry.
      content = content.toString().replace(
        /(font-size\s*:\s*)(\d+(?:\.\d+)?(?:rpx|px))(?=\s*[;}])/g,
        '$1calc($2 * var(--mes-font-scale, 1))',
      );
    }
    const target = join(destination, name);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, content, { flag: 'wx' });
  }
}

function relativeTarget(owner, reference) {
  const target = posix.join(posix.dirname(owner), reference);
  const isRelative = reference.startsWith('./') || reference.startsWith('../');
  if (!isRelative || target === '..' || target.startsWith('../')) {
    throw new Error(`Reference must stay within the package: ${owner} -> ${reference}`);
  }
  return target;
}

function assertFile(files, owner, reference, expectedPaths) {
  if (!expectedPaths.some((path) => files.has(path))) {
    throw new Error(`Missing package dependency: ${owner} -> ${reference}`);
  }
}

async function checkComponents(files, owner, config) {
  for (const reference of Object.values(config.usingComponents ?? {})) {
    if (reference.startsWith(tdesignPrefix)) {
      const target = relativeTarget('package.json', './' + reference.slice(tdesignPrefix.length));
      try {
        await access(join(tdesignRoot, target + '.json'));
      } catch (cause) {
        throw new Error(`Missing TDesign component: ${owner} -> ${reference}`, { cause });
      }
    } else {
      const target = relativeTarget(owner, reference);
      assertFile(files, owner, reference, [target + '.json']);
    }
  }
  if (config.component !== true) return false;

  const base = owner.slice(0, -'.json'.length);
  for (const extension of componentExtensions) {
    assertFile(files, owner, base + extension, [base + extension]);
  }
  return true;
}

async function checkNativePackage(directory) {
  const files = new Set(await listFiles(directory));
  let components = 0;
  for (const name of files) {
    const extension = extname(name);
    if (!componentExtensions.includes(extension) && extension !== '.wxs') continue;
    const content = await readFile(join(directory, name), 'utf8');
    if (extension === '.json') {
      if (await checkComponents(files, name, JSON.parse(content))) components += 1;
    } else if (extension === '.js' || extension === '.wxs') {
      for (const [, , reference] of content.matchAll(/\brequire\(\s*(['"])([^'"]+)\1\s*\)/g)) {
        const target = relativeTarget(name, reference);
        assertFile(files, name, reference, [target, target + '.js', posix.join(target, 'index.js')]);
      }
    } else {
      const imports = extension === '.wxss'
        ? /@import\s+(?:url\(\s*)?(['"])([^'"]+)\1/g
        : /<(?:import|include|wxs)\b[^>]*\bsrc\s*=\s*(['"])([^'"]+)\1/g;
      for (const [, , reference] of content.matchAll(imports)) {
        assertFile(files, name, reference, [relativeTarget(name, reference)]);
      }
    }
  }
  if (!components) throw new Error('No native components found in package');
  return components;
}

const staging = await mkdtemp(join(root, '.sunxu-wx-build-'));
try {
  execFileSync(process.execPath, [
    require.resolve('typescript/lib/tsc'), '--project', join(root, 'tsconfig.json'), '--outDir', staging,
  ], { stdio: 'inherit' });
  await copyNativeFiles(staging);
  const components = await checkNativePackage(staging);
  await rm(output, { recursive: true, force: true });
  await rename(staging, output);
  console.log(`Built ${components} native components in miniprogram_dist/`);
} finally {
  await rm(staging, { recursive: true, force: true });
}
