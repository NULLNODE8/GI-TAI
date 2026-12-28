#!/usr/bin/env node
import {readFileSync} from 'node:fs';
const idx=JSON.parse(readFileSync(new URL('../index.json',import.meta.url),'utf8'));
console.log(process.argv[2]==='check'?idx.name+' ok':JSON.stringify(idx,null,2));
