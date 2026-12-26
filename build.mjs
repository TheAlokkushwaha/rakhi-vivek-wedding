import { build } from 'esbuild';
import { cpSync, rmSync, writeFileSync } from 'node:fs';
import { readFileSync, existsSync } from 'node:fs';
// Keep an already pasted Google Sheet URL across rebuilds.
const saved = existsSync('docs/config.js') ? readFileSync('docs/config.js','utf8') : null;
rmSync('docs', {recursive:true, force:true});
cpSync('public', 'docs', {recursive:true});
if (saved) writeFileSync('docs/config.js', saved);
cpSync('src/index.html', 'docs/index.html');
cpSync('src/globals.css', 'docs/globals.css');
await build({entryPoints:['src/main.tsx'], outfile:'docs/invitation.js', bundle:true, minify:true, jsx:'automatic', format:'esm', define:{'process.env.NODE_ENV':'"production"'}});
writeFileSync('docs/.nojekyll', '');
writeFileSync('docs/Rakhi-and-Vivek.ics', ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kushwaha Family//Wedding//EN','BEGIN:VEVENT',
 'UID:rakhi-vivek-20270131@wedding-invitation','DTSTAMP:20261226T000000Z','DTSTART:20270131T133000Z','DTEND:20270131T143000Z',
 'SUMMARY:Rakhi & Vivek - Wedding Ceremony','LOCATION:MVR Grand Hotel\\, Near Naubasta Chauraha\\, Kanpur','END:VEVENT','END:VCALENDAR',''].join('\r\n'));
