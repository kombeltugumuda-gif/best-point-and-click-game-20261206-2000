// Mara, the young keeper, and Old Bram, the retired sailor by the fire.
// Both are drawn by silhouette first — a red cloak, a white beard — so
// they read at a glance even when the contact sheet shrinks them.
import { FLOOR_Y, PALETTE } from './config.js';

/** Mara mid-stride. `walkPhase` advances while she walks; `facing` is -1/1. */
export function drawMara(ctx, x, walkPhase, facing, t) {
  const bob = Math.abs(Math.sin(walkPhase)) * 4;
  const swing = Math.sin(walkPhase) * 10;
  ctx.save();
  ctx.translate(x, FLOOR_Y - bob);
  ctx.scale(facing, 1);
  // Soft shadow on the floor.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Boots and legs.
  ctx.strokeStyle = '#2e1c12';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -52);
  ctx.lineTo(-6 + swing, -4);
  ctx.moveTo(6, -52);
  ctx.lineTo(6 - swing, -4);
  ctx.stroke();
  // The red cloak: the silhouette that says "Mara" from across the room.
  const cloak = ctx.createLinearGradient(0, -150, 0, -40);
  cloak.addColorStop(0, PALETTE.cloakRed);
  cloak.addColorStop(1, PALETTE.cloakDark);
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(0, -158);
  ctx.quadraticCurveTo(26, -150, 30, -118);
  ctx.quadraticCurveTo(36, -80, 30, -46);
  ctx.lineTo(-30, -46);
  ctx.quadraticCurveTo(-36, -80, -30, -118);
  ctx.quadraticCurveTo(-26, -150, 0, -158);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#d8b25e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -156);
  ctx.lineTo(0, -48);
  ctx.stroke();
  // Clasp at the throat.
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(0, -140, 5, 0, Math.PI * 2);
  ctx.fill();
  // Arms: one holds a small satchel, the other swings as she walks.
  ctx.strokeStyle = PALETTE.cloakDark;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-20, -132);
  ctx.quadraticCurveTo(-34, -108, -26 + swing * 0.4, -88);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(20, -132);
  ctx.quadraticCurveTo(34, -108, 26 - swing * 0.4, -88);
  ctx.stroke();
  // Head: dark hair in a bun, warm skin, a determined look.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -172, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(0, -176, 15, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -190, 7, 0, Math.PI * 2);
  ctx.fill();
  // Her kerchief, knotted under the chin.
  ctx.fillStyle = '#e8d9a8';
  ctx.beginPath();
  ctx.moveTo(-14, -178);
  ctx.quadraticCurveTo(0, -192, 14, -178);
  ctx.quadraticCurveTo(8, -168, 0, -166);
  ctx.quadraticCurveTo(-8, -168, -14, -178);
  ctx.closePath();
  ctx.fill();
  void t;
  ctx.restore();
}

/** Bram dozing in his armchair — until the lamp is lit, when he wakes. */
export function drawBram(ctx, state, t) {
  const x = 1175;
  const y = FLOOR_Y;
  const awake = state.lanternLit || state.bramAwake;
  ctx.save();
  ctx.translate(x, y);
  // The armchair.
  ctx.fillStyle = '#5e2f1e';
  ctx.beginPath();
  ctx.roundRect(-78, -148, 156, 148, 18);
  ctx.fill();
  ctx.fillStyle = '#6e3823';
  ctx.beginPath();
  ctx.roundRect(-88, -96, 22, 96, 10);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(66, -96, 22, 96, 10);
  ctx.fill();
  ctx.fillStyle = '#7a4030';
  ctx.beginPath();
  ctx.roundRect(-70, -160, 140, 40, 14);
  ctx.fill();
  // Bram: navy coat, white beard, cap. He slumps when asleep.
  const slump = awake ? 0 : 8;
  ctx.translate(0, slump);
  ctx.fillStyle = PALETTE.navyCoat;
  ctx.beginPath();
  ctx.moveTo(-34, -96);
  ctx.quadraticCurveTo(-40, -140, 0, -144);
  ctx.quadraticCurveTo(40, -140, 34, -96);
  ctx.lineTo(26, -58);
  ctx.lineTo(-26, -58);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8ecf0';
  ctx.beginPath();
  ctx.moveTo(-12, -142);
  ctx.lineTo(12, -142);
  ctx.lineTo(6, -118);
  ctx.lineTo(-6, -118);
  ctx.closePath();
  ctx.fill();
  // Head and beard.
  ctx.fillStyle = '#d8a97e';
  ctx.beginPath();
  ctx.arc(0, -162, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0ede4';
  ctx.beginPath();
  ctx.moveTo(-14, -156);
  ctx.quadraticCurveTo(-18, -128, 0, -124);
  ctx.quadraticCurveTo(18, -128, 14, -156);
  ctx.quadraticCurveTo(8, -148, 0, -148);
  ctx.quadraticCurveTo(-8, -148, -14, -156);
  ctx.closePath();
  ctx.fill();
  // Cap and, when awake, open eyes and a raised brow.
  ctx.fillStyle = '#1d2f45';
  ctx.beginPath();
  ctx.arc(0, -172, 17, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-18, -176, 36, 6);
  if (awake) {
    ctx.fillStyle = '#1a1410';
    ctx.beginPath();
    ctx.arc(-6, -162, 2, 0, Math.PI * 2);
    ctx.arc(6, -162, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f0ede4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -140, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else {
    // A soft "Z" drifting up while he snores.
    const zFloat = (t * 0.4) % 1;
    ctx.fillStyle = `rgba(220,225,235,${0.9 - zFloat * 0.7})`;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('z', 34, -196 - zFloat * 26);
  }
  ctx.restore();
}
