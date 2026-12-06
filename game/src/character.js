// The two people in the cottage: Mara, the young keeper, and Old Bram, the
// retired sailor who dozes by the fire. Both are drawn as painted silhouettes
// with a warm rim of lamplight, so they read at a glance even shrunk small.
import { FLOOR_Y, PALETTE } from './config.js';

/**
 * Mara walks the floorboards: a hooded cloak, a satchel strap, and a braid.
 * `walkPhase` advances while she moves (0 when she stands); `dir` is -1 or 1.
 */
export function drawMara(ctx, x, dir, walkPhase, lampLit) {
  const y = FLOOR_Y;
  const bob = walkPhase === 0 ? 0 : Math.abs(Math.sin(walkPhase)) * 3;
  const swing = walkPhase === 0 ? 0 : Math.sin(walkPhase) * 9;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir, 1);
  // The warm rim of light on her cloak when the lamp burns.
  const rim = lampLit ? 'rgba(255,205,110,0.85)' : 'rgba(150,170,200,0.35)';
  // Cloak: a long bell shape from shoulders to boots.
  const cloak = ctx.createLinearGradient(0, -108, 0, 0);
  cloak.addColorStop(0, '#7a2f26');
  cloak.addColorStop(1, '#4c1a14');
  ctx.fillStyle = cloak;
  ctx.beginPath();
  ctx.moveTo(-13, -104);
  ctx.quadraticCurveTo(-30, -50, -26, -2);
  ctx.lineTo(26, -2);
  ctx.quadraticCurveTo(30, -50, 13, -104);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = rim;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(13, -104);
  ctx.quadraticCurveTo(30, -50, 26, -2);
  ctx.stroke();
  // The hood, up against the storm, and a glimpse of her face.
  ctx.fillStyle = '#5d211a';
  ctx.beginPath();
  ctx.arc(0, -112, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b98d';
  ctx.beginPath();
  ctx.arc(6, -110, 9, -Math.PI * 0.4, Math.PI * 0.75);
  ctx.fill();
  // Her braid, falling down her back.
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-12, -108);
  ctx.quadraticCurveTo(-20, -84, -14, -62);
  ctx.stroke();
  // The satchel strap across her chest.
  ctx.strokeStyle = '#2c1c10';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-12, -100);
  ctx.lineTo(14, -58);
  ctx.stroke();
  // Boots, stepping as she walks.
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.ellipse(-8 + swing * 0.4, -3, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(9 - swing * 0.4, -3, 9, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Her arm, reaching a little toward where she is headed.
  ctx.strokeStyle = '#7a2f26';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(10, -88);
  ctx.lineTo(20 + swing * 0.3, -64);
  ctx.stroke();
  ctx.restore();
}

/**
 * Old Bram, asleep in his chair by the fire: a round belly, a white beard, a
 * sailor's cap, and a blanket over his knees. When he is awake (talking), his
 * eyes open and the "Z"s stop; asleep, three little Zs drift up from his cap.
 */
export function drawBram(ctx, x, y, awake, t) {
  ctx.save();
  ctx.translate(x, y);
  // The blanket over his knees.
  ctx.fillStyle = '#3c4a5a';
  ctx.beginPath();
  ctx.roundRect(-52, 6, 104, 52, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-40 + i * 34, 18);
    ctx.lineTo(-6 + i * 34, 44);
    ctx.stroke();
  }
  // His round body and arms folded over his belly.
  ctx.fillStyle = '#33414f';
  ctx.beginPath();
  ctx.ellipse(0, -38, 46, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#26313d';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-38, -52);
  ctx.quadraticCurveTo(-8, -18, 30, -40);
  ctx.stroke();
  // The white beard, spilling down his chest.
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-20, -84);
  ctx.quadraticCurveTo(0, -52, 20, -84);
  ctx.quadraticCurveTo(14, -58, 0, -46);
  ctx.quadraticCurveTo(-14, -58, -20, -84);
  ctx.closePath();
  ctx.fill();
  // His face, weathered, with a sailor's cap.
  ctx.fillStyle = '#d9a67c';
  ctx.beginPath();
  ctx.arc(0, -98, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c3a4a';
  ctx.beginPath();
  ctx.arc(0, -106, 23, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-24, -108, 48, 6);
  if (awake) {
    // Open eyes and a raised brow: he is listening now.
    ctx.fillStyle = '#1c1410';
    ctx.beginPath();
    ctx.arc(-8, -98, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(9, -98, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -108);
    ctx.quadraticCurveTo(-8, -112, -4, -108);
    ctx.stroke();
  } else {
    // Closed eyes, and the Zs of a man sound asleep.
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -99);
    ctx.quadraticCurveTo(-8, -96, -4, -99);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(5, -99);
    ctx.quadraticCurveTo(9, -96, 13, -99);
    ctx.stroke();
    ctx.fillStyle = 'rgba(230,235,245,0.85)';
    ctx.font = 'bold 15px Georgia, serif';
    for (let i = 0; i < 3; i += 1) {
      const rise = (t * 14 + i * 22) % 66;
      ctx.globalAlpha = 0.9 - rise / 75;
      ctx.fillText('Z', 26 + i * 7, -122 - rise);
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}
