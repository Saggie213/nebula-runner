export const drawBackground = (ctx) => {
  const bgGradient = ctx.createLinearGradient(0, 0, 0, 600);
  bgGradient.addColorStop(0, '#0a0e27');
  bgGradient.addColorStop(1, '#1a1a3e');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, 800, 600);
};

export const drawStars = (ctx, stars) => {
  stars.forEach(star => {
    star.y += star.speed;
    if (star.y > 600) {
      star.y = 0;
      star.x = Math.random() * 800;
    }
    
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  });
};

export const drawPlayer = (ctx, player, selectedShip, keys, boostEnergy) => {
  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.shadowColor = selectedShip.color;
  ctx.shadowBlur = keys.boost && boostEnergy > 0 ? 35 : 25;
  ctx.fillStyle = selectedShip.color;
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(-12, 12);
  ctx.lineTo(-6, 8);
  ctx.lineTo(0, 12);
  ctx.lineTo(6, 8);
  ctx.lineTo(12, 12);
  ctx.closePath();
  ctx.fill();

  const gradient = ctx.createRadialGradient(0, -6, 0, 0, -6, 8);
  gradient.addColorStop(0, '#ffffff');
  gradient.addColorStop(1, selectedShip.color);
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(0, -6, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 20;
  ctx.shadowColor = '#ff6b35';
  ctx.fillStyle = keys.boost && boostEnergy > 0 ? '#fdc830' : '#ff6b35';
  ctx.beginPath();
  ctx.arc(-7, 11, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(7, 11, 3, 0, Math.PI * 2);
  ctx.fill();

  const trailLength = keys.boost && boostEnergy > 0 ? 15 : 8;
  ctx.shadowBlur = 15;
  ctx.fillStyle = keys.boost && boostEnergy > 0 ? '#ffffff' : '#fdc830';
  ctx.fillRect(-8, 14, 2, trailLength + Math.random() * 6);
  ctx.fillRect(6, 14, 2, trailLength + Math.random() * 6);
  
  ctx.restore();
};

export const drawShield = (ctx, player, POWER_UPS) => {
  ctx.strokeStyle = POWER_UPS.shield.color;
  ctx.lineWidth = 3;
  ctx.shadowColor = POWER_UPS.shield.color;
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.size + 10, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
};

export const drawAsteroid = (ctx, ast) => {
  ctx.save();
  ctx.translate(ast.x + ast.size/2, ast.y + ast.size/2);
  ctx.rotate(ast.rotation);

  ctx.shadowColor = '#9e9e9e';
  ctx.shadowBlur = 12;
  
  const astGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, ast.size/2);
  astGradient.addColorStop(0, '#7e7e7e');
  astGradient.addColorStop(0.7, '#5a5a5a');
  astGradient.addColorStop(1, '#3a3a3a');
  ctx.fillStyle = astGradient;

  ctx.beginPath();
  for (let j = 0; j < 8; j++) {
    const angle = (j / 8) * Math.PI * 2;
    const radius = (ast.size / 2) * ast.vertices[j];
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (j === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#2a2a2a';
  for (let j = 0; j < 3; j++) {
    const cx = (Math.random() - 0.5) * ast.size * 0.4;
    const cy = (Math.random() - 0.5) * ast.size * 0.4;
    ctx.beginPath();
    ctx.arc(cx, cy, ast.size * 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
};

export const drawPowerUp = (ctx, pu, POWER_UPS) => {
  ctx.save();
  ctx.translate(pu.x, pu.y);
  ctx.rotate(pu.rotation);

  const puData = POWER_UPS[pu.type];
  ctx.shadowColor = puData.color;
  ctx.shadowBlur = 20;
  ctx.strokeStyle = puData.color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, pu.size/2, 0, Math.PI * 2);
  ctx.stroke();

  const puGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, pu.size/2);
  puGradient.addColorStop(0, puData.color);
  puGradient.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = puGradient;
  ctx.beginPath();
  ctx.arc(0, 0, pu.size/2 - 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(puData.label, 0, 0);

  ctx.restore();
};

export const drawParticles = (ctx, particles) => {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life -= 0.015;

    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 10;
    ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
};

export const drawBoostParticles = (ctx, boostParticles) => {
  for (let i = boostParticles.length - 1; i >= 0; i--) {
    const p = boostParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.03;

    if (p.life <= 0) {
      boostParticles.splice(i, 1);
      continue;
    }

    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 15;
    ctx.fillRect(p.x - p.size/2, p.y - p.size/2, p.size, p.size);
  }
  ctx.globalAlpha = 1;
};
