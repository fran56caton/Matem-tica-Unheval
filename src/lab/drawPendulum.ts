export type Sample = { time: number; angle: number };

const radiansToDegrees = 180 / Math.PI;
const gold = '#f6cb84';

export function drawPendulum(context: CanvasRenderingContext2D, angle: number, length: number) {
  const { width, height } = context.canvas;
  const pivotX = width / 2;
  const pivotY = height * 0.34;
  const radius = 110 + length * 46;
  const x = pivotX + Math.sin(angle) * radius;
  const y = pivotY + Math.cos(angle) * radius;

  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;
  context.strokeStyle = '#425667';

  context.beginPath();
  context.setLineDash([6, 9]);
  context.moveTo(pivotX, pivotY);
  context.lineTo(pivotX, pivotY + radius + 32);
  context.stroke();
  context.setLineDash([]);

  context.beginPath();
  context.arc(pivotX, pivotY, radius, -Math.PI / 6, 7 * Math.PI / 6);
  context.stroke();

  for (let degrees = -120; degrees <= 120; degrees += 15) {
    const tick = degrees * Math.PI / 180;
    const tickSize = degrees % 30 === 0 ? 13 : 6;
    context.beginPath();
    context.moveTo(pivotX + Math.sin(tick) * radius, pivotY + Math.cos(tick) * radius);
    context.lineTo(pivotX + Math.sin(tick) * (radius + tickSize), pivotY + Math.cos(tick) * (radius + tickSize));
    context.stroke();
  }

  context.beginPath();
  context.arc(pivotX, pivotY, 58, Math.min(Math.PI / 2, Math.PI / 2 - angle), Math.max(Math.PI / 2, Math.PI / 2 - angle));
  context.strokeStyle = gold;
  context.stroke();

  context.strokeStyle = '#f2e2c9';
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(pivotX - 37, pivotY);
  context.lineTo(pivotX + 37, pivotY);
  context.moveTo(pivotX, pivotY);
  context.lineTo(x, y);
  context.stroke();

  context.fillStyle = gold;
  context.beginPath();
  context.arc(pivotX, pivotY, 7, 0, Math.PI * 2);
  context.moveTo(x + 22, y);
  context.arc(x, y, 22, 0, Math.PI * 2);
  context.fill();
}

export function drawAngleChart(context: CanvasRenderingContext2D, samples: Sample[], initialAngle: number) {
  const { width, height } = context.canvas;
  const lastTime = samples.at(-1)?.time ?? 0;
  const startTime = Math.max(0, lastTime - 8);
  const limit = Math.max(30, Math.ceil(Math.abs(initialAngle) / 30) * 30);
  const left = 67;
  const right = width - 25;
  const top = 22;
  const bottom = height - 38;
  const x = (time: number) => left + (right - left) * (time - startTime) / 8;
  const y = (degrees: number) => top + (bottom - top) * (1 - degrees / limit) / 2;

  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;
  context.font = '21px system-ui, sans-serif';
  context.fillStyle = '#c2cbd3';
  context.strokeStyle = '#3b4f60';
  context.textAlign = 'right';
  context.textBaseline = 'middle';
  for (const degree of [limit, 0, -limit]) {
    context.beginPath();
    context.moveTo(left, y(degree));
    context.lineTo(right, y(degree));
    context.stroke();
    context.fillText(`${degree}°`, left - 9, y(degree));
  }

  context.textAlign = 'center';
  for (let time = Math.ceil(startTime / 2) * 2; time <= startTime + 8; time += 2) {
    context.beginPath();
    context.moveTo(x(time), top);
    context.lineTo(x(time), bottom);
    context.stroke();
    context.fillText(`${time} s`, x(time), bottom + 22);
  }

  context.save();
  context.beginPath();
  context.rect(left - 4, top - 4, right - left + 8, bottom - top + 8);
  context.clip();
  context.strokeStyle = gold;
  context.lineWidth = 3;
  context.beginPath();
  for (const sample of samples) {
    context.lineTo(x(sample.time), y(sample.angle * radiansToDegrees));
  }
  context.stroke();
  const current = samples.at(-1);
  if (current) {
    context.fillStyle = gold;
    context.beginPath();
    context.arc(x(current.time), y(current.angle * radiansToDegrees), 5, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}
