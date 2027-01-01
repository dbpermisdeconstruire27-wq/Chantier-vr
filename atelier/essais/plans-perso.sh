cd /tmp/t; python3 mk.py g2.js g2x.js; python3 mk.py controle-plans.js cpx.js; n=0
while read o; do echo "== $o"; for t in cpx g2x; do node per.js "$o" $t.js pz.js; F=/tmp/t/e2.html timeout 600 node pz.js; done; done <<'L'
{"prof":0,"ord":0,"cuis":1,"gar":1,"xs":2.3,"xb":4.8,"fen":[1,1,1,2,0,0,0,0],"fac":1,"pisc":0}
{"prof":1,"ord":1,"cuis":3,"xs":2.7,"fen":[2,2,3,1,1,3,1,0],"fac":2}
{"prof":2,"ord":3,"cuis":4,"xb":4.45,"fen":[3,3,2,2,1,3,1,0],"fac":0}
{"prof":0,"ord":4,"cuis":2,"xs":2.7,"fac":1,"toit":0,"clo":0,"pisc":0}
{"prof":2,"ord":5,"cuis":0,"gar":1,"xs":3.05,"xb":4.8,"fac":2,"fen":[3,1,1,2,0,3,0,0]}
{"prof":1,"ord":2,"cuis":0,"xs":2.9,"fac":0,"pisc":0}
L
