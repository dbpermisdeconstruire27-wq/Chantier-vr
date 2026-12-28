import sys
# assemble un test : tête de t37 jusqu'à 'const vue', puis corps
s=open('t37.js').read();i=s.index("await E('sous-face'");b=open(sys.argv[1]).read()
open(sys.argv[2],'w').write(s[:i]+b+"\nawait b.close()})().catch(e=>console.log(e.message.slice(0,900)))")
