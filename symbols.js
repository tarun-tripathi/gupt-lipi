// Gupt Lipi alphabet: change a shape here to change it everywhere.
const p=d=>'<path d="'+d+'"/>';
const E='M10,-11C-16,-16 -16,16 10,11',F='M-10,-11C16,-16 16,16 -10,11',G='M-11,11C-16,-16 16,-16 11,11',H='M-11,-11C-16,16 16,16 11,-11';
const loop=r=>'<path transform="rotate('+r+')" d="M-10,-13C-3,-4 7,2 6,8C5,14 -5,14 -6,8C-7,2 3,-4 10,-13"/>';
const O='<circle r="12"/>';
const dot=x=>'<circle cx="'+x+'" cy="0" r="1" fill="currentColor"/>';
const S={A:p('M-9,-11V11H10'),B:p('M9,-11V11H-10'),C:p('M-9,11V-11H10'),D:p('M-10,-11H9V11'),
E:p(E),F:p(F),G:p(G),H:p(H),I:p(E)+p('M-15,0H-3'),J:p(F)+p('M3,0H15'),K:p(G)+p('M0,-16V-6'),L:p(H)+p('M0,6V16'),
M:loop(0),N:loop(180),O:loop(90),P:loop(270),
Q:p('M-11,-11H11M0,-11V11'),R:p('M-11,11H11M0,-11V11'),S:p('M9,-11V11M9,0H-11'),T:p('M-9,-11V11M-9,0H11'),
U:O,V:O+dot(0),W:O+dot(-4)+dot(4),X:O+dot(-4)+p('M0,0H7'),Y:O+p('M-6,0H6'),Z:O+p('M-6,0H6M0,-6V6')};
// Short forms for later, e.g. {the:'<path d="..."/>'}
const SHORT={};

if(typeof module!=='undefined') module.exports={S,SHORT};
