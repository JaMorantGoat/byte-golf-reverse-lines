import a from'fs'
let p='/input/',[f]=a.readdirSync(p)
a.writeFileSync('/output/'+f.slice(0,-2)+'out',[...a.readFileSync(p+f)+''].reverse().join``.split`\n`.reverse().join`\n`.replace(/[^\n]$/,'$&\n'))