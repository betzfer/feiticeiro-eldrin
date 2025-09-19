const PilhaEldrin = require('./feitiços');

const lançou = new PilhaEldrin();

lançou.adicionar("Zinthos!");
lançou.adicionar("Metrion");
lançou.adicionar("Azarath");

console.log(lançou.topo())

console.log(lançou.remover())

console.log(lançou.topo())

console.log(lançou.remover())

console.log(lançou.topo())

console.log(lançou.remover())

console.log(lançou.estaVazia())