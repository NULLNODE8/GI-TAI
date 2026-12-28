#!/usr/bin/env node
import {readFileSync} from 'node:fs';
const cmd=process.argv[2]||'index';
if(cmd==='check'){console.log('art-director ok');process.exit(0)}
console.log(readFileSync(new URL('../index.json',import.meta.url),'utf8'));
