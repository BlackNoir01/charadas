const ink='#211b37'
function svg(body,box='0 0 24 24',width=2.5){
 return '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" viewBox="'+box+'" fill="none" stroke="currentColor" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
}
const icons={
 sound:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
 muted:'<path d="M3 9h4l5-5v16l-5-5H3z" fill="currentColor"/><path d="m16 9 6 6m-6 0 6-6"/>',
 help:'<path d="M6.5 8a5.6 5 0 1 1 9 3.8C13.5 13 12 13 12 15" stroke-width="3.4"/><circle cx="12" cy="20" r="1.8" stroke="none" fill="currentColor"/>',
 clock:'<circle cx="12" cy="14" r="8.3"/><path d="M10 2h4m-2 0v3m7 2 1.5-1.5M12 14l3-4"/>',
 check:'<path stroke-width="3.5" d="m4.5 12.5 5 5L20 6.7"/>',
 play:'<path d="M5.5 4.6Q5.5 1.5 8.2 3L21 10.6Q23 12 21 13.4L8.2 21Q5.5 22.5 5.5 19.4Z" fill="currentColor" stroke="none"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="5"/>',
 pass:'<path d="M4 5v14l10-7ZM19 5v14" fill="currentColor"/>',
 mobile:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 11v2"/>',
 trophy:'<path fill="#ffcf4b" d="M6 4H2q0 8 6 8m10-8h4q0 8-6 8"/><path fill="#ffcf4b" d="M6 2h12q0 13-6 13T6 2ZM12 15v5m-5 1h10"/>'
}
function ic(key){return svg(icons[key])}
function star(x,y,s=1,c='#fff8aa'){return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0-12Q2-2 10 0Q2 2 0 12Q-2 2-10 0Q-2-2 0-12Z" fill="'+c+'" stroke-width="3"/>'}
function art(body){return svg(body,'0 0 160 120',4)}
const logo=svg(`<g transform="rotate(-12 32 34)"><rect x="5" y="14" width="41" height="42" rx="10" fill="#ffbe31"/><rect x="13" y="8" width="41" height="41" rx="10" fill="#ffe366"/><path d="M26 20v5m14-5v5m-15 7q8 11 17 0"/></g><path d="m53 6 2-4m4 10 6-3m-6 10 5 1"/>`,'0 0 68 60',4)
const artList=[
art(`${star(25,36,.86,'#ffea66')}${star(133,82,.73)}<g transform="rotate(16 100 44)">
<rect x="72" y="15" width="56" height="57" rx="13" fill="#fc618d"/><rect x="69" y="10" width="56" height="54" rx="12" fill="#ff95b0"/>
<path d="M77 25q0-7 7-7h10" stroke="#ffdfeb" stroke-width="5"/>
<g fill="white" stroke-width="3"><circle cx="84" cy="49" r="5"/><circle cx="110" cy="25" r="5"/><circle cx="97" cy="37" r="5"/></g></g>
<g transform="rotate(-17 64 70)"><rect x="32" y="44" width="67" height="62" rx="14" fill="#b2a2ef"/><rect x="30" y="35" width="67" height="62" rx="14" fill="white"/><g fill="currentColor" stroke="none"><circle cx="47" cy="51" r="6"/><circle cx="80" cy="51" r="6"/><circle cx="63.5" cy="66" r="6"/><circle cx="47" cy="81" r="6"/><circle cx="80" cy="81" r="6"/></g></g>
<path d="m32 13 6 9m8-13 2 8m81 37 11-5m-9 14 8 1"/>`),
art(`<g transform="rotate(6 80 62)">
<g fill="#ff9432"><circle cx="47" cy="33" r="20"/><circle cx="113" cy="33" r="20"/></g>
<g fill="#ffac99" stroke-width="3"><circle cx="47" cy="33" r="11"/><circle cx="113" cy="33" r="11"/></g>
<path fill="#ffa530" d="M30 68Q30 21 80 21T130 68Q134 108 80 108T30 68Z"/>
<path fill="currentColor" stroke-width="2" d="M60 25q8 23 10-2m5 0q5 38 10 0m5 0q3 25 10 2M32 55l16 7-17 1m0 9 16 2-14 7m95-26-16 7 17 1m0 9-16 2 14 7"/>
<path fill="#fff3ce" stroke="none" d="M41 83q4-13 19-8 20-16 40 0 15-5 19 8-5 23-39 23T41 83Z"/>
<path d="M59 60v6m42-6v6" stroke-width="8"/><path d="M52 74h6m44 0h6" stroke="#fc765e" stroke-width="6"/>
<path d="M71 84v5a9 9 0 0 0 18 0v-5" fill="#fc7b8c" stroke-width="3"/>
<path d="M80 77q-5 15-16 5m16-5q5 15 16 5" fill="#fff3ce" stroke-width="3"/>
<path d="M74 74q-3-4 6-4t6 4l-6 4Z" fill="currentColor"/></g>${star(19,42,.66,'#fff')}${star(141,80,.65,'#fff')}`),
art(`<g transform="rotate(-9 80 60)">
<path fill="#ffdb6d" d="M41 54Q28 40 43 33q-2-15 14-14 8-14 20-5 12-14 24 3 18-3 17 15 15 10 0 23Z"/>
<path d="M41 46q-1-14 14-13 7-17 21-5 6-9 16-2 12-3 14 9 14-3 13 11" fill="#fff5bc" stroke-width="3"/>
<path d="M60 41q7-9 14-2m16-2q5-7 10-1M80 20l3-2" stroke="#ffc342" stroke-width="5"/>
<path d="M39 46h82l-11 59H50Z" fill="#fffaf3"/>
<path fill="#ff4e58" stroke="none" d="M42 49h14l7 54H52Zm31 0h14l-1 54H74Zm31 0h14l-10 54H97Z"/>
<rect x="36" y="44" width="88" height="10" rx="4" fill="#ff5354"/>
<ellipse cx="80" cy="77" rx="23" ry="17" fill="#ffde49" stroke-width="3"/>
<path d="m80 65 4 7 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z" fill="#fff" stroke-width="2.5"/></g>
${star(135,46,.94,'#fff37a')}${star(26,85,.7,'white')}<path d="M29 30 20 25m16-4-5-9m100 55 10 4"/>`),
art(`<g transform="rotate(8 80 65)">
<rect x="31" y="70" width="98" height="33" rx="15" fill="#f69d36"/><path d="M42 94h63" stroke="#ffcc5c"/>
<rect x="25" y="62" width="110" height="24" rx="12" fill="#89452b"/>
<path d="m35 65 15 13 21-8 25 11 25-15" fill="#ffce39" stroke-width="3"/>
<path d="M32 51q-23 16 0 18 10-10 22 0t22 0 22 0 22 0q20 5 11-13Z" fill="#8edf52"/>
<rect x="30" y="43" width="99" height="16" rx="8" fill="#ff5650"/>
<path d="M33 49q-9 0-5-11Q41 9 80 9t52 29q4 11-5 11Z" fill="#ffb644"/>
<path d="M38 36q9-14 26-17" stroke="#ffd981" stroke-width="6"/>
<path d="m60 32 3-2m13-10 3 1m7 15 3-2m12-10 3 2m11 10 2 1" stroke="#fff1b0"/></g>${star(23,26,.84)}${star(137,93,.67,'white')}`),
art(`<path d="m21 77 26-10M11 62l22-8M26 92l26-9M26 43l10-4"/>
<g transform="rotate(13 87 61)"><circle cx="87" cy="61" r="47" fill="white"/>
<path d="M122 31Q137 85 72 94L54 91A46 46 0 0 0 122 31" fill="#bfb6ea" stroke="none"/>
<g fill="#302844" stroke-width="3"><path d="m68 54 18-14 20 14-7 21H75Z"/><path d="m74 17 12 9 15-9q-12-5-27 0M43 45l6 18-8 11q-4-15 2-29m87 0-7 17 9 12q5-15-2-29M56 96l2-10 15 4 8 17q-13-1-25-11m61 0-1-10-16 4-7 16q14-1 24-10"/></g>
<path d="M86 24v17M47 62l23-8m36 0 18 8M74 73l-4 17m29-17 4 17M56 86l-11-14m73 14 11-14M42 43l30-25m32 0 26 26" stroke-width="3"/></g>${star(35,23,.8,'#ffed58')}${star(136,92,.68)}`),
art(`<g transform="rotate(-12 80 65)"><path d="M37 78V57a43 43 0 0 1 86 0v21" stroke-width="17"/><path d="M37 78V57a43 43 0 0 1 86 0v21" stroke="#9373fb" stroke-width="9"/>
<path d="M47 31q22-27 54-14" stroke="#decdff" stroke-width="4"/>
<g fill="#ffdc55"><rect x="24" y="63" width="25" height="34" rx="11"/><rect x="111" y="63" width="25" height="34" rx="11"/></g>
<g fill="#9b7bff"><rect x="39" y="55" width="18" height="50" rx="9"/><rect x="103" y="55" width="18" height="50" rx="9"/></g>
<path d="M46 64v19m64-19v19" stroke="#d5c2ff"/></g>
<path d="M83 81V51l15-5v10l-15 5" fill="#fff"/><ellipse cx="75" cy="82" rx="8" ry="6" fill="#fff" transform="rotate(-20 75 82)"/>${star(21,40,.84)}${star(132,21,.6,'white')}`),
art(`<g transform="rotate(-10 80 65)"><path d="M80 37V23q0-10 13-10h6"/>
<path d="M53 31Q33 27 25 75T55 93l10-11h30l10 11q38 30 30-18t-28-44Z" fill="#b3a1df"/>
<path d="M55 29Q34 25 26 69T54 87l11-12h30l11 12q37 26 28-18t-29-40Z" fill="#fff9f4"/>
<path d="M46 42h10v10h10v10H56v10H46V62H36V52h10Z" fill="#574977" stroke-width="3"/>
<circle cx="100" cy="60" r="7" fill="#ff607d" stroke-width="3"/><circle cx="117" cy="49" r="7" fill="#ffdb44" stroke-width="3"/><path d="M76 63h7"/></g>${star(23,26,.8,'#fff177')}${star(135,95,.82)}<path d="m117 12 5-8m3 13 9-4"/>`),
art(`<g transform="rotate(8 80 61)">
<path d="M48 49Q19-5 46 8q9 4 21 31m43 10q29-54 2-41-9 4-21 31" fill="#fff7e3"/>
<path d="m43 20 10 16m62-16-10 16" stroke="#ff948d" stroke-width="6"/>
<path d="M48 45h63q-1 16 8 26 7 24-20 26l-1 12H60l-1-12q-26-4-20-26 9-10 9-26" fill="#fff7df"/>
<path d="M46 42q-14 14-9 36m76-36q16 17 10 38" stroke-width="6"/>
<circle cx="36" cy="84" r="8" fill="#ff534a"/><circle cx="124" cy="84" r="8" fill="#ff534a"/>
<ellipse cx="80" cy="78" rx="18" ry="14" fill="#edc59a" stroke="none"/>
<path d="M60 60v4m40-4v4" stroke-width="7"/><path d="M54 74h5m42 0h5" stroke="#ff9e92" stroke-width="5"/>
<path d="M76 72h8l-4 4Z" fill="currentColor" stroke-width="3"/><path d="M80 76q-1 10-9 5m9-5q1 10 9 5" stroke-width="3"/>
<path d="M45 45Q49 18 79 18t35 27Z" fill="#ff554f"/><circle cx="79" cy="13" r="9" fill="#ffcf42"/>
<rect x="42" y="33" width="75" height="15" rx="6" fill="#ff5e54"/>
<path d="m50 38 8 6 8-6 8 6 8-6 8 6 8-6 8 6" stroke="#fff2ba" stroke-width="3"/>
<path d="M59 97q20 6 40 0v12q-22 6-40 0Z" fill="#ff5e54"/><path d="M75 102v7m8-7v7" stroke="white"/></g>${star(25,58,.75)}${star(136,35,.8,'#fff')}`)
]

// Illustrations for the two additional pages, with the same ink and highlights.
function sticker(shape,angle=-7){
 return art(star(19,34,.75,'#fff6b0')+star(140,84,.78,'white')+
   '<g transform="rotate('+angle+' 80 60)">'+shape+'</g>')
}
artList.push(
 sticker(`<path d="M80 8 97 40 134 46 107 72 113 109 80 91 47 109 53 72 26 46 63 40Z" fill="#ffb935"/>
 <path d="M80 8 97 40 134 46 106 65 105 97 80 84 55 97 55 65 26 46 63 40Z" fill="#ffe05e" stroke="none"/>
 <path d="m40 50 28-5 9-19" stroke="#fff3ad" stroke-width="6"/>
 <path d="M48 49h64M51 50q3 32 25 14l1-14m32 0q-3 32-25 14l-1-14" fill="currentColor"/>
 <path d="m59 58 4-4m28 5 5-5" stroke="white" stroke-width="3"/>
 <path d="M72 75q8 9 16 0"/>`),
 sticker(`<path d="M49 33q31-17 62 0l16 48-26 24-18-9-19 12-30-12Z" fill="#ff535d"/>
 <path d="m57 64-9 25m50-23 5 21" stroke="#c63259"/>
 <path d="M80 40Q51 23 28 26l7 36q11 28 45 3 34 25 45-3l7-36q-23-3-52 14Z" fill="#8459e6"/>
 <path d="M45 44q13 0 25 12-22 11-25-12Zm70 0q-13 0-25 12 22 11 25-12Z" fill="white"/>
 <path d="m74 9 4 12m19-9-6 11M54 16l8 9"/>`,8),
 sticker(`<path d="M86 53 124 8m-30 47 42-35" stroke-width="6"/>
 <path d="M39 60q-10-27 14-24 9-22 24-7 26-11 27 12 18-1 15 19" fill="#ffdc55"/>
 <path d="M48 47q15-16 19 8m5-16q9-6 19 6" stroke="#d48525"/>
 <ellipse cx="94" cy="47" rx="21" ry="16" fill="#fff" transform="rotate(-32 94 47)"/><circle cx="96" cy="47" r="9" fill="#ffab31" stroke-width="2"/>
 <path d="M31 55h98q-3 46-49 46T31 55" fill="#f75964"/><path d="M36 70h88" stroke="#ffcf63" stroke-width="8"/>
 <rect x="27" y="53" width="106" height="10" rx="5" fill="#fff5d7"/><rect x="57" y="97" width="46" height="10" rx="4" fill="#fff5d7"/><path d="M41 15q-10 6 0 13M60 9q-10 6 0 10" stroke-width="3"/>`,3),
 sticker(`<path d="M67 55h26v-23H67Z" fill="#fff4e3"/><path d="M80 10 59 40h42Z" fill="#7055dc"/><path d="M80 10V3l15 3-15 5" fill="#ff4f70"/>
 <path d="M39 50h21v54H39Zm61 0h21v54h-21Z" fill="#ffd984"/>
 <path d="M49 25 30 55h38Zm62 0L92 55h38Z" fill="#ff6c8b"/>
 <path d="M53 104V60h10V50h11v10h12V50h11v10h10v44Z" fill="#fff9ec"/>
 <path d="M69 104V89q11-21 22 0v15" fill="#7450df"/><path d="M32 105h96M47 67v7m67-7v7"/>`,0),
 sticker(`<path d="M63 33 45 11m36 19 23-22M48 99l-5 8m64-8 5 8" stroke-width="6"/>
 <rect x="25" y="29" width="110" height="70" rx="15" fill="#9e77f7"/>
 <rect x="34" y="37" width="74" height="54" rx="12" fill="#9ae1ff"/>
 <path d="M43 54v-2q0-7 9-7h10" stroke="white" stroke-width="5"/>
 <path d="M56 60v5m29-5v5m-22 8q8 10 15 0" stroke-width="5"/>
 <circle cx="121" cy="49" r="6" fill="#ffda55" stroke-width="3"/><path d="M118 67h6m-6 8h6m-6 8h6" stroke-width="3"/>`),
 sticker(`<path d="M61 27H33q0 37 37 37m28-37h28q0 37-37 37" fill="#ffc744"/>
 <path d="M49 19h62q-1 53-25 57v11h14v13H60V87h14V76Q50 70 49 19Z" fill="#ffca36"/>
 <rect x="44" y="13" width="72" height="11" rx="5" fill="#ffe46a"/><path d="M59 33q2 21 9 25" stroke="#fff2aa" stroke-width="6"/>
 <rect x="52" y="90" width="56" height="16" rx="5" fill="#8264d0"/>
 <path d="m83 31 6 10 11 2-8 8 1 11-10-5-11 5 2-11-8-8 11-2Z" fill="#fff" stroke-width="3"/>`,9),
 sticker(`<circle cx="80" cy="60" r="49" fill="#ffcf38"/>
 <path d="M37 59a43 43 0 0 1 86 0q-4 35-43 35T37 59" fill="#ffe359" stroke="none"/>
 <path d="M49 37q6-10 18-13" stroke="#fff7b5" stroke-width="6"/>
 <path d="m50 44 16 8-16 4m60-12-16 8 16 4" stroke-width="6"/>
 <path d="M49 66q31 5 62 0-4 31-31 31T49 66Z" fill="#492644"/>
 <path d="M52 67q28 5 56 0l-5 10q-23 4-46 0Z" fill="white" stroke-width="3"/>
 <path d="M61 90q18-16 38 0-19 14-38 0Z" fill="#ff728b" stroke-width="3"/>
 <path d="M44 56Q15 58 24 74t20-18Zm72 0q29 2 20 18t-20-18Z" fill="#68d7ff"/>
 <path d="m30 68 4-3m96 3-4-3" stroke="white" stroke-width="3"/>`,-12),
 sticker(`<rect x="46" y="9" width="62" height="101" rx="12" fill="#8664fa"/><rect x="52" y="17" width="50" height="78" rx="7" fill="#c3ecff" stroke-width="3"/>
 <path d="M73 102h8"/><path d="M53 31H32q-9 0-9 9v18q0 8 9 8h3l10 10V66h19q9 0 9-9V40q0-9-9-9Z" fill="#fff"/>
 <path d="M35 49h1m11 0h1m11 0h1" stroke-width="6"/>
 <path d="M79 50h45q8 0 8 8v21q0 8-8 8h-6v10l-14-10H79q-8 0-8-8V58q0-8 8-8Z" fill="#fd627e"/>
 <path d="m101 79-12-11q-4-14 12-8 16-6 12 8Z" fill="white" stroke-width="2"/>`,8),
 sticker(`<path d="m43 16 46 5 2 26 24 14q19 9 12 29H32l7-41Z" fill="#ff8499"/>
 <path d="m40 43 50 5 29 17q10 5 10 21H25l4-34Z" fill="#8b74fd"/>
 <path d="M31 51q17 17 33-5" fill="#fff"/><path d="m76 54-5 10m19-6-5 10m18-5-5 10M54 26l22 3" stroke="#fff" stroke-width="5"/>
 <rect x="23" y="83" width="109" height="15" rx="7" fill="white"/><path d="M17 61h5m-12 12h9m18 34h38"/>`,14),
 sticker(`<path d="M35 71Q32 20 80 20t45 51Z" fill="#ffce3d"/>
 <path d="M68 59V19q0-7 7-7h10q7 0 7 7v40" fill="#ffe76c"/>
 <path d="M47 52q2-11 11-17" stroke="white" stroke-width="6"/>
 <rect x="26" y="63" width="108" height="17" rx="8" fill="#ffe365"/>
 <path d="m35 95 27 9m65-10-29 10m-18-9v12"/>`),
 sticker(`<path d="M61 40V25a18 18 0 0 1 36 0v15" stroke-width="9"/><path d="M52 42 29 85m78-43 25 42" stroke-width="12"/>
 <rect x="39" y="23" width="82" height="83" rx="24" fill="#ff6677"/>
 <path d="M51 46q0-11 13-13" stroke="#ffceb4" stroke-width="6"/>
 <rect x="50" y="59" width="60" height="38" rx="11" fill="#ffca55"/>
 <path d="M51 71h57m-14 0v10M73 42h14" stroke-width="4"/>`,8),
 sticker(`<circle cx="80" cy="60" r="48" fill="#5fc9ff"/>
 <path d="M41 34q10-18 36-22l14 10-10 12-17 3-6 12-9 2-4 8-11-7Z M38 72l16-8 17 9-1 13-8 14q-15-4-24-28ZM108 22l-3 13 20 8q-5-15-17-21ZM103 48l20 9 2 15-10 4-12 19-11-5V74L80 64l4-11Z" fill="#79e291" stroke-width="3"/>
 <path d="M46 35q7-10 20-14" stroke="#fff" stroke-width="5"/>`,9),
 sticker(`<path d="m20 50 40-13 40 14 35-10 5 54-38 12-42-12-39 10Z" fill="#ffec9a"/>
 <path d="M60 39v56l42 11-2-54Z" fill="#79dcac"/><path d="m29 80 28-11 42 22 37-21" stroke="white" stroke-width="7"/>
 <path d="M80 81q-30-27-30-42a30 30 0 1 1 60 0q0 15-30 42Z" fill="#ff5c73"/>
 <circle cx="80" cy="39" r="12" fill="white"/>`),
 sticker(`<path d="M28 84V57l18-32q4-7 13-7h42q9 0 13 7l18 32v27Z" fill="#ffdd56"/>
 <path d="m43 52 12-24h50l12 24Z" fill="#aceaFF"/><path d="m57 45 10-11m4 12 10-11" stroke="white" stroke-width="5"/>
 <rect x="29" y="77" width="21" height="27" rx="7" fill="#50426f"/><rect x="110" y="77" width="21" height="27" rx="7" fill="#50426f"/>
 <rect x="22" y="54" width="116" height="36" rx="14" fill="#ffcb47"/><circle cx="42" cy="71" r="9" fill="white"/><circle cx="118" cy="71" r="9" fill="white"/><path d="M68 72h24m-21 8h18"/>`,5),
 sticker(`<circle cx="80" cy="61" r="47" fill="#ffdb53"/><path d="M45 43q5-13 20-18" stroke="#fff3af" stroke-width="7"/>
 <path d="M60 61 47 49q-5-17 13-9 18-8 13 9Zm40 0L87 49q-5-17 13-9 18-8 13 9Z" fill="#ff597b" stroke-width="3"/>
 <path d="M55 71h50q-2 22-25 22T55 71Z" fill="#4b2f53"/>
 <path d="M65 87q15-13 30 0-15 10-30 0" fill="#ff7994" stroke="none"/>`),
 sticker(`<path d="M44 33h72l11 68H33Z" fill="#8e72f6"/><path d="M44 33h72l-7 68H33Z" fill="#ffdb65"/>
 <path d="M59 44V30q0-18 17-18t17 18v14" stroke-width="6"/><path d="M43 93l5-39" stroke="#fff3cd" stroke-width="5"/>
 <path d="M76 86 58 68q-6-20 18-11 24-9 18 11Z" fill="#ff5e84" stroke-width="3"/>`)
)
