// Banco de dados centralizado do Sidebar
const weeklyEvents = [

    { date: "2026-12-13", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br], [cd], [ve], [cv], [ht] e [bz]" },

    { date: "2026-12-12", type: "Internacional", tag: "[alliance]", text:'[meow] saiu: [do]'},
    { date: "2026-12-12", type: "Internacional", tag: "[alliance]", text:'[meow] entrou: [br]'},
    { date: "2026-12-12", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br] e [rw]" },

    { date: "2026-12-11", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [rw]" },

    { date: "2026-12-10", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [gw]" },
    { date: "2026-12-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [ru] de [br]" },
    { date: "2026-12-10", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br] e [es]" },
    { date: "2026-12-10", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br], [ge] e [py]" },

    { date: "2026-12-09", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ru]" },
    { date: "2026-12-09", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ar] de [br]" },

    { date: "2026-12-08", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para [br] de [cd]" },
    { date: "2026-12-08", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [ml] e [gn]" },
    { date: "2026-12-08", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br], [ni], [sv] e [am]" },
    
    { date: "2026-12-07", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br], [gt], [ht], [cr], [ec] e [pe]" },

    { date: "2026-12-06", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br], [bf], [ne] e [td]" },
    { date: "2026-12-06", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [hn]" },

    { date: "2026-12-05", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [gt] de [br]" },

    { date: "2026-12-04", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--red);">M.I.L.F.</a> dissolução da aliança' },
    { date: "2026-12-04", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [fj] de [br]" },
    { date: "2026-12-04", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ar]" },
    
    { date: "2026-12-03", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ar]" },
    { date: "2026-12-03", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [br] de [es]" },
    
    { date: "2026-12-01", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br], [cd] e [cl]" },

    { date: "2026-11-30", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ne] de [br]" },
    
    { date: "2026-11-29", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--red);">M.I.L.F.</a> saiu: [uz]' },
    
    { date: "2026-11-28", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ne] de [br]" },
    { date: "2026-11-28", type: "Diplomacia", tag: "[money]", text: "Envio de 3000 para [cv] de [br]" },
    
    { date: "2026-11-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [gh]" },
    { date: "2026-11-27", type: "Diplomacia", tag: "[war]", text: "[sr], [ml] e [sl] declarou guerra para [br]" },

    { date: "2026-11-26", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [py]" },
    { date: "2026-11-26", type: "Diplomacia", tag: "[money]", text: "Envio de 3000 para [pt] de [br]" },

    { date: "2026-11-25", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para [br] de [mg]" },
    { date: "2026-11-24", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bz]" },
    { date: "2026-11-25", type: "Diplomacia", tag: "[war]", text: "[ng] declarou guerra para [br]" },
    { date: "2026-11-25", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [es] de [br]" },
    
    { date: "2026-11-24", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [py] de [br]" },
    { date: "2026-11-24", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bz]" },
    { date: "2026-11-24", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ml]" },
    
    { date: "2026-11-23", type: "Diplomacia", tag: "[war]", text: "[ng] declarou guerra para [br]" },
    { date: "2026-11-23", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [fj] de [br]" },
    
    { date: "2026-11-22", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [uk]" },

    { date: "2026-11-21", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ne] de [br]" },
    { date: "2026-11-21", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bs]" },

    { date: "2026-11-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [es] de [br]" },

    { date: "2026-11-19", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ne] de [br]" },

    { date: "2026-11-18", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ne] de [br]" },

    { date: "2026-11-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [td] de [br]" },
    { date: "2026-11-17", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [py]" },
    { date: "2026-11-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [fj] de [br]" },
    { date: "2026-11-17", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [mv]" },

    { date: "2026-11-16", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [ml]" },
    { date: "2026-11-16", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [cv]" },
    { date: "2026-11-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1600 para [br] de [na]" },
    { date: "2026-11-16", type: "Internacional", tag: "[noalliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--red);">M.I.L.F.</a> saiu: [va]' },
    { date: "2026-11-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [td] de [br]" },
    { date: "2026-11-16", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br] e [ie]" },
    
    { date: "2026-11-15", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [td] de [br]" },
    { date: "2026-11-15", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [hn] de [br]" },
    { date: "2026-11-15", type: "Diplomacia", tag: "[money]", text: "Envio de 2500 para [es] de [br]" },
    { date: "2026-11-15", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [uz]" },
    
    { date: "2026-11-14", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [pt] de [br]" },
    
    { date: "2026-11-13", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">M.I.L.F.</a> entrou: [va] e [uz]' },

    { date: "2026-11-12", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [td]" },
    
    { date: "2026-11-11", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br] e [at]" },
    { date: "2026-11-11", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">M.I.L.F.</a> entrou: [ht] e [cv]' },

    { date: "2026-11-10", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [lb] e [ci]" },
    
    { date: "2026-11-09", type: "Diplomacia", tag: "[money]", text: "Envio de 3000 para [es] de [br]" },

    { date: "2026-11-08", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [pt] de [br]" },
    { date: "2026-11-08", type: "Diplomacia", tag: "[money]", text: "Envio de 205 para [br] de [pg]" },
    { date: "2026-11-08", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [ar]" },
    
    { date: "2026-11-07", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">M.I.L.F.</a> entrou: [bz]' },

    { date: "2026-11-06", type: "Diplomacia", tag: "[money]", text: "Envio de 1600 para [cz] de [br]" },
    
    { date: "2026-10-31", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ci]" },
    { date: "2026-10-31", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [lv]" },
    { date: "2026-10-31", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [be]" },

    { date: "2026-10-27", type: "Diplomacia", tag: "[war]", text: "[be] declarou guerra para [br]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [co]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ec]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [it]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [us]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [id]" },
    { date: "2026-10-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ar]" },

    { date: "2026-10-26", type: "Diplomacia", tag: "[money]", text: "Envio de 1300 para [fr] de [br]" },
    { date: "2026-10-26", type: "Diplomacia", tag: "[money]", text: "Envio de 2800 para [fj] de [br]" },
    { date: "2026-10-26", type: "Diplomacia", tag: "[war]", text: "[mv] declarou guerra para [br]" },
    { date: "2026-10-26", type: "Diplomacia", tag: "[money]", text: "Envio de 3500 para [ve] de [br]" },
    { date: "2026-10-26", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br], [cr], [hn], [bs] e [al]" },
    
    { date: "2026-10-25", type: "Eleições", tag: "[alert]", text: " [br] fez o L" },
    { date: "2026-10-25", type: "Diplomacia", tag: "[nopact]", text: "Fim de Pacto Defensivo entre [br], [do], [td] e [cd]" },
    { date: "2026-10-25", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [id] de [br]" },
    { date: "2026-10-25", type: "Diplomacia", tag: "[money]", text: "Envio de 1800 para [sb] de [br]" },

    { date: "2026-10-24", type: "Diplomacia", tag: "[money]", text: "Envio de 8000 para [ve] de [br]" },

    { date: "2026-10-23", type: "Diplomacia", tag: "[money]", text: "Envio de 3000 para [ve] de [br]" },
    
    { date: "2026-10-19", type: "Diplomacia", tag: "[money]", text: "Envio de 1800 para [pe] de [br]" },
    { date: "2026-10-19", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [ec] de [br]" },

    { date: "2026-10-18", type: "Diplomacia", tag: "[money]", text: "Envio de 1800 para [sb] de [br]" },
    
    { date: "2026-10-17", type: "Diplomacia", tag: "[money]", text: "Envio de 2800 para [kr] de [br]" },

    { date: "2026-10-16", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ve] de [br]" },

    { date: "2026-10-15", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [pg]" },
    { date: "2026-10-15", type: "Diplomacia", tag: "[war]", text: "[tt] declarou guerra para [br]" },
    { date: "2026-10-15", type: "Diplomacia", tag: "[money]", text: "Envio de 6000 para [ve] de [br]" },
    
    { date: "2026-10-14", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [vu] e [fj]" },
    { date: "2026-10-14", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para [br] de [rs]" },
    { date: "2026-10-14", type: "Diplomacia", tag: "[war]", text: "[pg] declarou guerra para [br]" },
    
    { date: "2026-10-13", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [br] de [rs]" },

    { date: "2026-10-12", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [hn]" },
    { date: "2026-10-12", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [am] de [br]" },
    { date: "2026-10-12", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [id] de [br]" },
    { date: "2026-10-12", type: "Diplomacia", tag: "[money]", text: "Envio de 2600 para [fr] de [br]" },

    { date: "2026-10-11", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [nz]" },

    { date: "2026-10-10", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para [ve] de [br]" },
    { date: "2026-10-10", type: "Diplomacia", tag: "[war]", text: "[co] declarou guerra para [br]" },
    { date: "2026-10-10", type: "Diplomacia", tag: "[money]", text: "Envio de 2800 para [vu] de [br]" },
    { date: "2026-10-10", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [ec]" },
    { date: "2026-10-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1200 para [cd] de [br]" },
    { date: "2026-10-10", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [pg] e [sr]" },

    { date: "2026-10-09", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para [pg] de [br]" },
    { date: "2026-10-09", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [in]" },
    { date: "2026-10-09", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [sr]" },
    
    { date: "2026-10-08", type: "Diplomacia", tag: "[money]", text: "Envio de 1800 para [sb] de [br]" },
    { date: "2026-10-08", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [na] de [br]" },
    { date: "2026-10-08", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para [pg]" },
    { date: "2026-10-08", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [gh], [sb] e [lr]" },

    { date: "2026-10-07", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [lt] e [sl]" },

    { date: "2026-10-06", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [cl]" },

    { date: "2026-10-05", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para o [sb]" },
    
    { date: "2026-10-04", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [nz] de [br]" },
    { date: "2026-10-04", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para o [vu]" },
    { date: "2026-10-04", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [bf] de [br]" },
    { date: "2026-10-04", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para o [fj]" },
    
    { date: "2026-10-03", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para o [nz]" },
    { date: "2026-10-03", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para o [cl]" },
    { date: "2026-10-03", type: "Diplomacia", tag: "[war]", text: "[gh] declarou guerra para o [br]" },
    
    { date: "2026-10-01", type: "Diplomacia", tag: "[war]", text: "[sl] declarou guerra para o [br]" },

    { date: "2026-09-28", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [at]" },    

    { date: "2026-09-27", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [bs] de [br]" },
    
    { date: "2026-09-25", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [ec] de [br]" },

    { date: "2026-09-24", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [ua] de [br]" },
    { date: "2026-09-24", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [jm]" },

    { date: "2026-09-23", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com [jm]" },
    { date: "2026-09-23", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bf]" },
    { date: "2026-09-23", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [sr] de [ec]" },
    { date: "2026-09-23", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [cr]" },
    
    { date: "2026-09-22", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [td] de [br]" },
    { date: "2026-09-22", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [sr] de [br]" },
    
    { date: "2026-09-21", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [uz] de [br]" },
    
    { date: "2026-09-19", type: "Diplomacia", tag: "[money]", text: "Envio de 400 para o [br] de [jm]" },
    
    { date: "2026-09-18", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [cv]" },
    { date: "2026-09-18", type: "Diplomacia", tag: "[money]", text: "Envio de 800 para o [br] de [sv]" },
    { date: "2026-09-18", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [ve]" },
    { date: "2026-09-18", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [rs] de [br]" },
    
    { date: "2026-09-17", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com [bf]" },
    { date: "2026-09-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [ua] de [br]" },
    
    { date: "2026-09-16", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [do]" },
    
    { date: "2026-09-15", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [td] de [br]" },
    { date: "2026-09-15", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [pt] de [br]" },
    { date: "2026-09-15", type: "Diplomacia", tag: "[money]", text: "[br] comprou Guiné-Bissau da [ve] por 67" },
    { date: "2026-09-15", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [sr] de [br]" },

    { date: "2026-09-14", type: "Diplomacia", tag: "[money]", text: "Envio de 900 para o [br] de [ec]" },
    { date: "2026-09-14", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [br] de [ni]" },
    { date: "2026-09-14", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [jm]" },
    { date: "2026-09-14", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [al]" },
    { date: "2026-09-14", type: "Diplomacia", tag: "[money]", text: "Envio de 4000 para o [br] de [ve]" },
    
    { date: "2026-09-13", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para [fi] de [br]" },

    { date: "2026-09-11", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [sn]" },

    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [bs]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] de [es]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para o [br] de [cr]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para o [br] de [gt]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] de [jm]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] de [sv]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1600 para o [br] de [ve]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [pt]" },
    { date: "2026-09-10", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [bo]" },
    
    { date: "2026-09-09", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br], [cl], [gy] e [sl]" },
    
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para [ve] de [br]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [sv]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [mx]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] de [ni]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [br] de [ec]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 800 para o [br] de [jm]" },
    { date: "2026-09-08", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [es]" },

    { date: "2026-09-07", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para [fi] de [br]" },

    { date: "2026-09-06", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [td]" },
    { date: "2026-09-06", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [bs]" },

    { date: "2026-09-05", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [fr]" },
    { date: "2026-09-05", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para [fi] de [br]" },

    { date: "2026-09-04", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] de [ve]" },
    { date: "2026-09-04", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra para: [sl] e [cv] " },
    { date: "2026-09-04", type: "Diplomacia", tag: "[money]", text: "Envio de 2500 para o [br] de [cl]" },
    { date: "2026-09-04", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br]: [ne] e [es]" },
    { date: "2026-09-04", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [ve]" },

    { date: "2026-09-03", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [ve]" },
    { date: "2026-09-03", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para o [br] de [gt]" },
    { date: "2026-09-03", type: "Diplomacia", tag: "[money]", text: "Envio de 1600 para o [br] de [bs]" }, 
    { date: "2026-09-03", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [br] de [hn]" }, 
    { date: "2026-09-03", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [sv]" }, 
    
    { date: "2026-09-02", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br]: [td] e [es]" },
    { date: "2026-09-02", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [jm]" },
    { date: "2026-09-02", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [bs]" },    
    { date: "2026-09-02", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [co]" },
    { date: "2026-09-02", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">M.I.L.F.</a> entrou: [td]' },
    
    { date: "2026-09-01", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com [rs]" },
    { date: "2026-09-01", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra ao [bo]" },

    { date: "2026-08-31", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [jm]" },
    { date: "2026-08-31", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com: [ni], [sv], [cr], [mx], [ht] e [bz]" },
    { date: "2026-08-31", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">M.I.L.F.</a> entraram: [cd], [bf], [ne], [pt], [es], [ve]' },
    { date: "2026-08-31", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [gw]" },

    { date: "2026-08-30", type: "Diplomacia", tag: "[war]", text: "[ci] declarou guerra ao [br]" },
    
    { date: "2026-08-29", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br]: [bf] e [cd]" },
    { date: "2026-08-29", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a9250a52d7987e3b737be2e" target="_blank" rel="noopener" style="color: var(--blue);">DEFINITIVAMENTE NO EL FUA</a> nova aliança' },
    { date: "2026-08-29", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [gy]" },
    
    { date: "2026-08-28", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [pt]" },
    
    { date: "2026-08-27", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [pe]" },
    
    { date: "2026-08-26", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com [na]" },
    { date: "2026-08-26", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [ve]" },
    { date: "2026-08-26", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com [ve]" },
    
    { date: "2026-08-25", type: "Internacional", tag: "[noalliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--red);">Frente Unido de Autodefensa</a> fim da aliança' },    
    { date: "2026-08-25", type: "Diplomacia", tag: "[peace]", text: "[br] Brasília é nossa!" },
    
    { date: "2026-08-24", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [sl]" },
    { date: "2026-08-24", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br]: [ua]" },

    { date: "2026-08-23", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [ni]" },
    { date: "2026-08-23", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] da [hn]" },
    { date: "2026-08-23", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [bs]" },
    
    { date: "2026-08-22", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para a [ve] do [br]" },

    { date: "2026-08-20", type: "Guerra", tag: "[war]", text: "[ar] ocupou a capital do [br]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [ec]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] da [sv]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [bs]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1400 para o [br] da [pe]" },    
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 4000 para o [br] da [mx]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] (2): [ht] e [rs]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] da [sv]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] da [ni]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] da [rs]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [br] da [gt]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 700 para o [br] da [na]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 100 para o [br] do [ec]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1764 para o [br] da [ve]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] de [sv]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [sr]" },
    { date: "2026-08-20", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] de [hn]" },

    { date: "2026-08-19", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ci]" },
    { date: "2026-08-19", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] (4): [ie], [bs], [sv], [na]" },
    
    { date: "2026-08-18", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] (6): [ni], [ve], [hn], [mx], [ua], [bz]" },
    
    { date: "2026-08-17", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] (2): [ec] e [cr]" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com (21): [ro], [ru], [at], [rs], [ua], [ve], [uz], [hn], [ec], [ni], [gt], [al], [bz], [cr], [mx], [bs], [ie], [sv], [ht], [tt], [jm]" },
    { date: "2026-08-17", type: "Economia", tag: "[nomoney]", text: "[br] faliu!" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] do [sv]" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] do [ve]" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [br] do [ni]" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [mx]" },
    { date: "2026-08-17", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para o [br] de [sv]" },
    
    { date: "2026-08-16", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [jm]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [hn]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [mx]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [gt]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1812 para o [br] do [cr]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [ni]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para o [br] do [jm]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [pe]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [sv]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 3000 para o [br] do [ve]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [jm]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [hn]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [tt]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [br] do [sv]" },
    { date: "2026-08-16", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [ni]" },
    
    { date: "2026-08-15", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ht]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 2614 para o [br] do [cr]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 4000 para o [br] do [ve]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 500 para o [br] do [ec]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 1200 para o [br] do [jm]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] do [ni]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [br] do [sv]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] do [mx]" },
    { date: "2026-08-15", type: "Diplomacia", tag: "[money]", text: "Envio de 750 para o [br] do [pe]" },
    
    { date: "2026-08-14", type: "Internacional", tag: "[noalliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> expulsa [jm]' },
    { date: "2026-08-14", type: "Diplomacia", tag: "[money]", text: "Envio de 900 para a [ie] do [br]" },
    { date: "2026-08-14", type: "Diplomacia", tag: "[war]", text: "[sl] declarou guerra ao [br]" },
    { date: "2026-08-14", type: "Diplomacia", tag: "[war]", text: "[pe] declarou guerra ao [br]" },
    { date: "2026-08-14", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com: [pe]" },
    { date: "2026-08-14", type: "Internacional", tag: "[noalliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> expulsa [pe]' },

    { date: "2026-08-13", type: "Diplomacia", tag: "[war]", text: "[co] declarou guerra ao [br]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [cr]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] de [cr]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [sv]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ie]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[war]", text: "[sr] declarou guerra ao [br]" },
    { date: "2026-08-13", type: "Diplomacia", tag: "[war]", text: "[fr] declarou guerra ao [br]" },
    
    { date: "2026-08-12", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [pe]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bs]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [mx]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[money]", text: "Envio de 1000 para o [br] de [sv]" },
    { date: "2026-08-12", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [sv]' },
    { date: "2026-08-12", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [cr]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] da [hn]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[money]", text: "Envio de 600 para o [br] da [ni]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [ar]" },
    { date: "2026-08-12", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [sn]" },
    
    { date: "2026-08-11", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [gn]" },
    { date: "2026-08-11", type: "Diplomacia", tag: "[peace]", text: "[br] libertou [gy]" },
    { date: "2026-08-11", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [ci]" },
    { date: "2026-08-11", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bz]" },
    { date: "2026-08-11", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [lr]" },
    { date: "2026-08-11", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [pe]" },
    
    { date: "2026-08-10", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [al]" },

    { date: "2026-08-09", type: "Diplomacia", tag: "[peace]", text: "[br] libertou [sr]" },
    { date: "2026-08-09", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [uz]' },
    
    { date: "2026-08-08", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para a [ve] do [br]" },
    
    { date: "2026-08-07", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [kz]' },
    { date: "2026-08-07", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [gt]" },
    
    { date: "2026-08-06", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ni]" },
    { date: "2026-08-06", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ec]" },
    { date: "2026-08-06", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [hn]" },
    { date: "2026-08-06", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [tm]' },
    { date: "2026-08-06", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [uz]" },
    
    { date: "2026-08-05", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ve]" },
    { date: "2026-08-05", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ua]" },
    
    { date: "2026-08-04", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [rs]" },
    
    { date: "2026-08-03", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [at]" },
    { date: "2026-08-03", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ru]" },
    { date: "2026-08-03", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ro]" },
    
    { date: "2026-08-02", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo do [br] com: [at], [rs], [ua], [mx], [pe], [ru], [es], [bs]" },
    { date: "2026-08-02", type: "Economia", tag: "[nomoney]", text: "[br] faliu!" },
    { date: "2026-07-31", type: "Diplomacia", tag: "[money]", text: "Envio de 1500 para ao [br] da [bs]" },
    { date: "2026-07-30", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [bs]" },
    { date: "2026-07-30", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [ru]' },
    
    { date: "2026-07-28", type: "Diplomacia", tag: "[money]", text: "Envio de 660 para a [co] do [br]" },
    { date: "2026-07-28", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [ht]' },
    { date: "2026-07-28", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [bz]' },
    { date: "2026-07-28", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [bs]' },
    { date: "2026-07-28", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [es]" },
    
    { date: "2026-07-26", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [es]" },
    { date: "2026-07-26", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [ve]' },
    
    { date: "2026-07-25", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [cr]' },
    { date: "2026-07-25", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ru]" },
    
    { date: "2026-07-23", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [mx]' },
    
    { date: "2026-07-22", type: "Diplomacia", tag: "[money]", text: "Envio de 1200 para ao [br] da [gt]" },
    
    { date: "2026-07-21", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [ru]" },
    { date: "2026-07-21", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [cr]" },
    { date: "2026-07-19", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [gt]" },
    { date: "2026-07-19", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [ir]" },
    { date: "2026-07-19", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [ro]" },
    { date: "2026-07-19", type: "Diplomacia", tag: "[money]", text: "Envio de 2 para ao [br] da [gt]" },

    { date: "2026-07-18", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 para a [gt] do [br]" },
    { date: "2026-07-18", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para a [co] do [br]" },

    { date: "2026-07-17", type: "Diplomacia", tag: "[war]", text: "[br] declarou guerra a [gw]" },
    { date: "2026-07-17", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [es]" },
    { date: "2026-07-17", type: "Diplomacia", tag: "[money]", text: "Envio de 300 para o [ph] do [br]" },

    { date: "2026-07-16", type: "Diplomacia", tag: "[money]", text: "Envio de 69 para o [br] do [pe]" },
    
    { date: "2026-07-15", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [pe]" },
    
    { date: "2026-07-14", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ir]" },
    { date: "2026-07-14", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [gt]" },

    { date: "2026-07-13", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [ec]' },
    { date: "2026-07-13", type: "Internacional", tag: "[alliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> entra [pe]' },
    { date: "2026-07-13", type: "Diplomacia", tag: "[money]", text: "Envio de 1200 para a [sr] do [br]" },
    { date: "2026-07-13", type: "Diplomacia", tag: "[money]", text: "Envio de 5 para a [lt] do [br]" },
    
    { date: "2026-07-12", type: "Copa do Mundo", tag: "[sport]", text: "Final: [es] é bicapeã contra [ar] por 1 x 0 (Prorrogações)" },
    { date: "2026-07-12", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [fr]" },
    { date: "2026-07-11", type: "Copa do Mundo", tag: "[sport]", text: "Quartas: [ch] é eliminada pela [ar] por 3 x 1" },
    { date: "2026-07-11", type: "Diplomacia", tag: "[money]", text: "Envio de 2.1 do [br] para [no]" },
    { date: "2026-07-11", type: "Copa do Mundo", tag: "[sport]", text: "Quartas: [no] é eliminada pelo [uk] (Inglaterra) por 2 x 1" },
    { date: "2026-07-10", type: "Copa do Mundo", tag: "[sport]", text: "Quartas: [be] é eliminada pela [es] por 2 x 1" },
    { date: "2026-07-10", type: "Guerra", tag: "[war]", text: "[us] declarou guerra ao [br]" },
    { date: "2026-07-09", type: "Copa do Mundo", tag: "[sport]", text: "Quartas: [ma] é eliminada pela [fr] por 2 x 0" },
    { date: "2026-07-09", type: "Internacional", tag: "[noalliance]", text: '<a href="https://app.warera.io/alliance/6a2981ad131983aa8445864d" target="_blank" rel="noopener" style="color: var(--blue);">Frente Unido de Autodefensa</a> expulsa [mx]' },
    { date: "2026-07-09", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [ir]" },
    { date: "2026-07-08", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ir]" },
    { date: "2026-07-07", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [ru]" },
    { date: "2026-07-06", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [ec]" },
    { date: "2026-07-05", type: "Diplomacia", tag: "[money]", text: "Envio de 5 para a [no] do [br]" },
    { date: "2026-07-05", type: "Diplomacia", tag: "[money]", text: "Envio de 2.1 para o [br] da [no]" },
    { date: "2026-07-05", type: "Copa do Mundo", tag: "[sport]", text: "Oitavas: [br] é eliminado pela [no] por 2 x 1" },
    { date: "2026-07-05", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [mx]" },
    { date: "2026-07-04", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [mx]" },
    { date: "2026-07-04", type: "Diplomacia", tag: "[peace]", text: "Paz entre [br] e [pe]" },
    { date: "2026-07-03", type: "Diplomacia", tag: "[pact]", text: "Pacto Defensivo entre [br] e [mx]" },
    { date: "2026-07-02", type: "Diplomacia", tag: "[nopact]", text: "Fim do Pacto Defensivo entre [br] e [gt]" },
    { date: "2026-07-02", type: "Diplomacia", tag: "[money]", text: "Envio de 2000 do [br] para [pe]" }
];

/*
const iconsDatabase = {
    war:         { emoji: "🔥", color: "var(--red)" },
    peace:       { emoji: "🕊️", color: "var(--white)" },
    pact:        { emoji: "🛡️", color: "var(--green)" },
    nopact:      { emoji: "🛡️❌", color: "var(--red)" },
    binoculars:  { emoji: "🔭", color: "var(--white)" },
    money:       { emoji: "💰", color: "var(--yellow)" },
    alliance:    { emoji: "🤝", color: "var(--green)" },
    noalliance:  { emoji: "🤝❌", color: "var(--red)" },
    alert:       { emoji: "⚠️", color: "var(--yellow)" },
    victory:     { emoji: "🏆", color: "var(--yellow)" },
    sword:       { emoji: "⚔️", color: "var(--green)" },
    sport:       { emoji: "⚽", color: "var(--black)" },
    map:         { emoji: "🗺️", color: "var(--blue)" }
};
*/

// Função que filtra e renderiza no HTML
function renderSidebar(startDateStr, endDateStr) {
    const container = document.getElementById('sidebarContent');
    const rangeHeader = document.getElementById('sidebarRange');
    if (!container) return;

    const start = new Date(startDateStr);
    const end = new Date(endDateStr);

    // Ajusta o cabeçalho ex: "01/07 - 12/07"
    if (rangeHeader) {
        const formatShort = d => d.getUTCDate().toString().padStart(2, '0') + '/' + (d.getUTCMonth() + 1).toString().padStart(2, '0');
        rangeHeader.innerText = `${formatShort(start)} - ${formatShort(end)}`;
    }

    // Filtra os eventos no intervalo de datas
    const filteredEvents = weeklyEvents.filter(ev => {
        const evDate = new Date(ev.date);
        return evDate >= start && evDate <= end;
    });

    // Gera o HTML dos Cards
    container.innerHTML = filteredEvents.map(ev => {
        const dayMonth = ev.date.split('-').slice(1).reverse().join('/'); // "07-12" -> "12/07"
        return `
            <div class="card">
                <strong>${ev.type}</strong><br>
                ${dayMonth} - ${ev.tag} ${ev.text}
            </div>
        `;
    }).join('');
}
