import { spinPoint } from '../src/utils/math.js';
import { Vector } from '../src/vector.js';

function num(n) {
  const r = Math.round(n * 1000000) / 1000000;
  return Object.is(r, -0) ? '0' : String(r);
}
function check(pair, x, y) {
  if (!pair || Math.abs(pair[0] - x) > 1e-6 || Math.abs(pair[1] - y) > 1e-6) throw new Error('spin ' + pair);
}
check(spinPoint(3, 0), 0, 3);
check(spinPoint(3, 0, 0), 3, 0);
check(spinPoint(3, 0, 180), -3, 0);
check(spinPoint(3, 0, -90), 0, -3);
check(spinPoint(3, 0, 90, 3, 0), 3, 0);
check(spinPoint(3, 0, 90, 1, 0), 1, 2);
check(spinPoint(1, 1, 90), -1, 1);
check(spinPoint(3, 0, 360), 3, 0);

function row(name, prop, deg, pivot) {
  const ox = prop.x;
  const oy = prop.y;
  const out = prop.spin(deg, pivot);
  if (prop.x !== ox || prop.y !== oy) throw new Error('prop moved');
  process.stdout.write(name + '\t' + num(prop.x) + '\t' + num(prop.y) + '\t' + num(out.x) + '\t' + num(out.y) + '\n');
}
const first = new Vector(3, 0);
row('plain', first);
row('zero', new Vector(3, 0), 0);
row('half', new Vector(3, 0), 180);
row('back', new Vector(3, 0), -90);
row('hub', new Vector(3, 0), 90, new Vector(3, 0));
row('nail', new Vector(3, 0), 90, new Vector(1, 0));
row('diag', new Vector(1, 1), 90);
row('full', new Vector(3, 0), 360);
row('again', new Vector(3, 0));
if (first.x !== 3 || first.y !== 0) throw new Error('first moved');
