// El anfitrión elige su pareja; los otros dos forman la otra. Cargar DESPUÉS del código de domino.html
const pintarSalaBase = pintarSala;
pintarSala = function (v) {
  pintarSalaBase(v);
  let caja = $("sParejas");
  if (!caja) { caja = h("div", "tarjeta"); caja.id = "sParejas"; $("sJug").parentElement.after(caja); }
  caja.hidden = v.modo !== "par" || v.nombres.length !== 4;
  if (caja.hidden) return;
  const n = v.nombres;
  caja.replaceChildren(h("h2", "", "Parejas"), h("div", "", `Pareja A: ${n[0]} y ${n[2]}`), h("div", "", `Pareja B: ${n[1]} y ${n[3]}`));
  if (!soyHost) return;
  const fila = h("div", "fila");
  for (let i = 1; i < 4; i++) {
    const b = h("button", i === 2 ? "p" : "", n[i]);
    b.onclick = () => { // cambia de asiento al elegido: el asiento 3.º es el compañero del anfitrión
      [G.jugadores[2], G.jugadores[i]] = [G.jugadores[i], G.jugadores[2]];
      difundir();
    };
    fila.append(b);
  }
  caja.append(h("div", "mut", "Elige a tu compañero:"), fila);
};
