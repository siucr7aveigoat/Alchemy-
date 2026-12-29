// Uses all 63 supplied images for their matching element icons, removing flat backgrounds at runtime.
(() => {
  const files = [
    'Airplane.HEIC', 'Alarm Clock.HEIC', 'Algae.HEIC', 'Allergy.HEIC', 'Alligator.HEIC',
    'Ambulance.HEIC', 'Angler.JPEG', 'Ant.HEIC', 'Aquarium.HEIC', 'Archipelago .HEIC',
    'Armadillo .HEIC', 'Armor.HEIC', 'Ash.HEIC', 'Astronaut ice cream.HEIC', 'Astronaut.HEIC',
    'Atomic Bomb.HEIC', 'Avalanche.HEIC', 'Axe.HEIC', 'Bacon.HEIC', 'Baker.HEIC',
    'Bakery.HEIC', 'Banana bread.HEIC', 'Bandage.PNG', 'Bank.PNG', 'Barn.PNG', 'Bat.PNG',
    'Batman.PNG', 'Bbq.PNG', 'Beach.PNG', 'Beaver .JPG', 'Bee.JPG', 'Beehive.JPG', 'Beer.JPG',
    'Bicycle.JPG', 'Bird House.JPG', 'Bird.JPG', 'Blade.JPG', 'Blender.HEIC', 'Boat.HEIC',
    'Bone.PNG', 'Bonsai Tree.PNG', 'Book.PNG', 'Bread.PNG', 'Brick.PNG', 'Bridge.PNG',
    'Broom.PNG', 'Bullet.PNG', 'Bulletproof vest.PNG', 'Bus.HEIC', 'Butcher.PNG', 'Butter.PNG',
    'Butterfly.HEIC', 'Cactus.HEIC', 'Cake.PNG', 'Camel.PNG', 'Campfire.HEIC', 'Candle.PNG',
    'Candy Cane.HEIC', 'Cannon.PNG', 'Cape.PNG', 'Carbon Dioxide.PNG', 'Carrot.PNG', 'Cart.PNG'
  ];
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
  const symbolNames = new Map([...document.querySelectorAll('symbol')].map(symbol => [normalize(symbol.id), symbol.id]));
  const images = Object.fromEntries(files.map(file => {
    const stem = file.slice(0, file.lastIndexOf('.')).trim();
    return [symbolNames.get(normalize(stem)), `Icons./${file}`];
  }).filter(([name]) => name));

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
      if (image.complete && image.naturalWidth) resolve(image);
    });
  }

  function hasTransparentCorners(data, width, height) {
    let samples = 0;
    let transparent = 0;
    const pad = Math.min(12, Math.floor(Math.min(width, height) / 16));
    for (const [sx, sy] of [[0, 0], [width - pad, 0], [0, height - pad], [width - pad, height - pad]]) {
      for (let y = sy; y < sy + pad; y++) {
        for (let x = sx; x < sx + pad; x++) {
          samples++;
          if (data[(y * width + x) * 4 + 3] < 245) transparent++;
        }
      }
    }
    return samples > 0 && transparent / samples > .12;
  }

  function cornerBackground(data, width, height) {
    const pad = Math.min(24, Math.floor(Math.min(width, height) / 12));
    return [[0, 0], [width - pad, 0], [0, height - pad], [width - pad, height - pad]].map(([sx, sy]) => {
      const channels = [[], [], []];
      for (let y = sy; y < sy + pad; y += 2) {
        for (let x = sx; x < sx + pad; x += 2) {
          const i = (y * width + x) * 4;
          if (data[i + 3] > 245) {
            channels[0].push(data[i]);
            channels[1].push(data[i + 1]);
            channels[2].push(data[i + 2]);
          }
        }
      }
      return channels.map(values => {
        values.sort((a, b) => a - b);
        return values[Math.floor(values.length / 2)] || 0;
      });
    });
  }

  function backgroundAt(corners, x, y, width, height) {
    const tx = x / Math.max(1, width - 1), ty = y / Math.max(1, height - 1);
    return [0, 1, 2].map(channel => {
      const top = corners[0][channel] * (1 - tx) + corners[1][channel] * tx;
      const bottom = corners[2][channel] * (1 - tx) + corners[3][channel] * tx;
      return top * (1 - ty) + bottom * ty;
    });
  }

  function removeFlatBackground(data, width, height, name) {
    const bg = cornerBackground(data, width, height);
    const total = width * height;
    // Use softer thresholds for pale foregrounds and stronger keys for clear shadow halos.
    const thresholds = {
      Angler: 18, Beaver: 8, Blade: 8, AstronautIceCream: 8, Beer: 8, Baker: 8, Ambulance: 8,
      Butterfly: 12, Allergy: 30, Bakery: 24, Blender: 18, Boat: 30, Cactus: 24
    };
    const threshold = thresholds[name] || 18;
    const thresholdSq = threshold * threshold;
    const mask = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;
    const closeToBackground = p => {
      const i = p * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const x = p % width, y = Math.floor(p / width);
      if (name === 'Archipelago') return b > 70 && g > 70 && b - r > 24 && g - r > 18;
      const localBg = backgroundAt(bg, x, y, width, height);
      const dr = r - localBg[0], dg = g - localBg[1], db = b - localBg[2];
      const distanceSq = dr * dr + dg * dg + db * db;
      if (name === 'Allergy') return distanceSq <= thresholdSq && b >= g - 3 && g >= r - 3;
      if (name === 'Angler') {
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        const brightness = (r + g + b) / 3;
        const nx = x / width, ny = y / height;
        if (distanceSq <= thresholdSq && b - r >= Math.max(4, (localBg[2] - localBg[0]) * .55)) return true;
        return nx > .76 && ny > .7 && spread < 42 && brightness < 248 && distanceSq < 175 * 175;
      }
      if (distanceSq <= thresholdSq) return true;

      const spread = Math.max(r, g, b) - Math.min(r, g, b);
      const brightness = (r + g + b) / 3;
      const nx = x / width, ny = y / height;
      if (name === 'Butterfly' && spread < 35 && brightness > 90 && distanceSq < 135 * 135) return true;
      if (name === 'Bakery' && ny > .69 && spread < 42 && brightness > 100 && distanceSq < 160 * 160) return true;
      if (name === 'Blender' && ny > .78 && spread < 45 && brightness > 120 && distanceSq < 160 * 160) return true;
      return false;
    };
    const add = p => {
      if (!mask[p] && data[p * 4 + 3] > 0 && closeToBackground(p)) {
        mask[p] = 1;
        queue[tail++] = p;
      }
    };

    for (let x = 0; x < width; x++) {
      add(x);
      add((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y++) {
      add(y * width);
      add(y * width + width - 1);
    }

    while (head < tail) {
      const p = queue[head++];
      const x = p % width;
      if (x > 0) add(p - 1);
      if (x + 1 < width) add(p + 1);
      if (p >= width) add(p - width);
      if (p + width < total) add(p + width);
    }

    if (name === 'Angler') {
      for (let p = 0; p < total; p++) {
        if (!mask[p]) continue;
        const x = (p % width) / width, y = Math.floor(p / width) / height;
        const leftLeg = x > .445 && x < .52 && y > .68 &&
          (y < .91 || ((x - .483) / .037) ** 2 + ((y - .91) / .032) ** 2 <= 1);
        const rightLeg = x > .52 && x < .586 && y > .68 &&
          (y < .91 || ((x - .553) / .033) ** 2 + ((y - .91) / .032) ** 2 <= 1);
        if (leftLeg || rightLeg) mask[p] = 0;
      }
    }
    if (name === 'Cactus') {
      for (let p = 0; p < total; p++) {
        if (data[p * 4 + 3] > 0 && closeToBackground(p)) mask[p] = 1;
      }
    }
    if (name === 'Angler' || name === 'Ambulance' || name === 'Bus') {
      for (let p = 0; p < total; p++) {
        const x = p % width, y = Math.floor(p / width);
        const nx = x / width, ny = y / height;
        const i = p * 4, r = data[i], g = data[i + 1], b = data[i + 2];
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        const brightness = (r + g + b) / 3;
        const localBg = backgroundAt(bg, x, y, width, height);
        const dr = r - localBg[0], dg = g - localBg[1], db = b - localBg[2];
        const distanceSq = dr * dr + dg * dg + db * db;
        const leftLeg = nx > .445 && nx < .52 && ny > .68 &&
          (ny < .91 || ((nx - .483) / .037) ** 2 + ((ny - .91) / .032) ** 2 <= 1);
        const rightLeg = nx > .52 && nx < .586 && ny > .68 &&
          (ny < .91 || ((nx - .553) / .033) ** 2 + ((ny - .91) / .032) ** 2 <= 1);
        const outsideFeet = ny > .88 && (nx > .62 || nx < .42);
        const beneathFeet = ny > .91 && nx > .34 && nx < .68 && !leftLeg && !rightLeg;
        const anglerShadow = name === 'Angler' && spread < 46 && distanceSq < 175 * 175 && (outsideFeet || beneathFeet);
        const leftWheel = ((nx - .25) / .075) ** 2 + ((ny - .663) / .066) ** 2 <= 1;
        const rightWheel = ((nx - .755) / .07) ** 2 + ((ny - .66) / .066) ** 2 <= 1;
        const wheelGroundShadow = (leftWheel || rightWheel) && brightness > 150 && spread < 75 &&
          distanceSq < 150 * 150;
        const ambulanceShadow = name === 'Ambulance' && ny > .69 && spread < 100 &&
          (!leftWheel && !rightWheel || wheelGroundShadow);
        const leftBusWheel = ((nx - .33) / .055) ** 2 + ((ny - .597) / .052) ** 2 <= 1;
        const rightBusWheel = ((nx - .765) / .055) ** 2 + ((ny - .597) / .052) ** 2 <= 1;
        const busWheelGroundShadow = (leftBusWheel || rightBusWheel) && brightness > 80;
        const busShadow = name === 'Bus' && ny > .6 && spread < 100 &&
          (!leftBusWheel && !rightBusWheel || busWheelGroundShadow);
        if (anglerShadow || ambulanceShadow || busShadow) mask[p] = 1;
      }
    }
    for (let p = 0; p < total; p++) {
      if (!mask[p]) continue;
      const i = p * 4;
      if (name === 'Allergy') {
        const x = p % width, y = Math.floor(p / width);
        const localBg = backgroundAt(bg, x, y, width, height);
        const greenSignal = (data[i + 1] - data[i]) - (localBg[1] - localBg[0]);
        const yellowSignal = (data[i] - data[i + 2]) - (localBg[0] - localBg[2]);
        const signal = Math.max(greenSignal, yellowSignal);
        if (signal > 4) {
          const alpha = clamp(signal / 32, .18, 1);
          for (let c = 0; c < 3; c++) data[i + c] = clamp((data[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
          data[i + 3] = Math.round(data[i + 3] * alpha);
        } else data[i + 3] = 0;
      } else data[i + 3] = 0;
    }
    if (name === 'Archipelago') return;

    // Soften just the cut edge and un-matte its color to prevent a pale fringe.
    const edgeMax = name === 'Angler' ? 18 : name === 'Allergy' ? 42 : name === 'Butterfly' ? 50 : name === 'Bus' ? 80 : 38;
    for (let p = 0; p < total; p++) {
      if (mask[p] || data[p * 4 + 3] === 0) continue;
      const x = p % width;
      let touchesBackground = false;
      for (let dy = -1; dy <= 1 && !touchesBackground; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = Math.floor(p / width) + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && mask[ny * width + nx]) {
            touchesBackground = true;
            break;
          }
        }
      }
      if (!touchesBackground) continue;
      const i = p * 4;
      const localBg = backgroundAt(bg, x, Math.floor(p / width), width, height);
      const r = data[i] - localBg[0], g = data[i + 1] - localBg[1], b = data[i + 2] - localBg[2];
      const distance = Math.sqrt(r * r + g * g + b * b);
      if (distance >= edgeMax) continue;
      const alpha = clamp((distance - 4) / (edgeMax - 4), .08, 1);
      for (let c = 0; c < 3; c++) data[i + c] = clamp((data[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
      data[i + 3] = Math.round(data[i + 3] * alpha);
    }
  }

  function makeIconData(image, name) {
    const reduction = Math.min(1, 768 / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(1, Math.round(image.naturalWidth * reduction));
    const height = Math.max(1, Math.round(image.naturalHeight * reduction));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height);
    if (!hasTransparentCorners(pixels.data, width, height)) removeFlatBackground(pixels.data, width, height, name);
    context.putImageData(pixels, 0, 0);

    const data = pixels.data;
    let left = width, top = height, right = -1, bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] < 48) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    if (right < left || bottom < top) return null;

    const cropWidth = right - left + 1;
    const cropHeight = bottom - top + 1;
    const outputSize = 256;
    const padding = 12;
    const scale = Math.min((outputSize - padding * 2) / cropWidth, (outputSize - padding * 2) / cropHeight);
    const drawWidth = cropWidth * scale;
    const drawHeight = cropHeight * scale;
    const output = document.createElement('canvas');
    output.width = outputSize;
    output.height = outputSize;
    const outputContext = output.getContext('2d', { willReadFrequently: true });
    outputContext.drawImage(canvas, left, top, cropWidth, cropHeight,
      (outputSize - drawWidth) / 2, (outputSize - drawHeight) / 2, drawWidth, drawHeight);

    if (name === 'Bakery') {
      const outputPixels = outputContext.getImageData(0, 0, outputSize, outputSize);
      for (let y = 0; y < outputSize; y++) {
        for (let x = 0; x < outputSize; x++) {
          const i = (y * outputSize + x) * 4;
          if (outputPixels.data[i + 3] === 0) continue;
          const r = outputPixels.data[i], g = outputPixels.data[i + 1], b = outputPixels.data[i + 2];
          const spread = Math.max(r, g, b) - Math.min(r, g, b);
          const brightness = (r + g + b) / 3;
          const bakerySideShadow = x >= 222 && y >= 140 && y <= 178 && spread < 100 && brightness > 160 && b - r > 4;
          const bakeryGroundShadow = x >= 185 && y >= 205 && spread < 90 && brightness > 90 && b - r > 2;
          if (bakerySideShadow || bakeryGroundShadow) outputPixels.data[i + 3] = 0;
        }
      }
      outputContext.putImageData(outputPixels, 0, 0);
    }

    // Discard tiny, detached JPEG background flecks without trimming nearby artwork.
    if (name === 'Beaver' || name === 'Blade' || name === 'Angler' || name === 'Beer') {
      const outputPixels = outputContext.getImageData(0, 0, outputSize, outputSize);
      const labels = new Int32Array(outputSize * outputSize);
      const queue = new Int32Array(outputSize * outputSize);
      const components = [];
      for (let start = 0; start < labels.length; start++) {
        if (labels[start] || outputPixels.data[start * 4 + 3] === 0) continue;
        const id = components.length + 1;
        let head = 0, tail = 0;
        labels[start] = id;
        queue[tail++] = start;
        while (head < tail) {
          const point = queue[head++];
          const x = point % outputSize, y = Math.floor(point / outputSize);
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || nx >= outputSize || ny < 0 || ny >= outputSize) continue;
              const next = ny * outputSize + nx;
              if (labels[next] || outputPixels.data[next * 4 + 3] === 0) continue;
              labels[next] = id;
              queue[tail++] = next;
            }
          }
        }
        components.push(Array.from(queue.subarray(0, tail)));
      }

      let main = 0;
      for (let i = 1; i < components.length; i++) {
        if (components[i].length > components[main].length) main = i;
      }
      for (let i = 0; i < components.length; i++) {
        const component = components[i];
        if (i === main || component.length > 16) continue;
        let nearArtwork = false;
        for (const point of component) {
          const x = point % outputSize, y = Math.floor(point / outputSize);
          for (let dy = -8; dy <= 8 && !nearArtwork; dy++) {
            for (let dx = -8; dx <= 8; dx++) {
              if (dx * dx + dy * dy > 64) continue;
              const nx = x + dx, ny = y + dy;
              if (nx >= 0 && nx < outputSize && ny >= 0 && ny < outputSize && labels[ny * outputSize + nx] === main + 1) {
                nearArtwork = true;
                break;
              }
            }
          }
          if (nearArtwork) break;
        }
        if (!nearArtwork || name === 'Angler' || name === 'Beer') {
          for (const point of component) outputPixels.data[point * 4 + 3] = 0;
        }
      }
      outputContext.putImageData(outputPixels, 0, 0);
    }

    return output.toDataURL('image/png');
  }

  async function applyImages() {
    const entries = Object.entries(images);
    let next = 0;
    async function worker() {
      while (next < entries.length) {
        const [name, src] = entries[next++];
        try {
          const image = await loadImage(src);
          const data = makeIconData(image, name);
          image.src = '';
          if (!data) continue;
          const art = `<image href="${data}" x="0" y="0" width="64" height="64" preserveAspectRatio="xMidYMid meet"/>`;
          SYM3D[name] = art;
          document.querySelectorAll(`symbol#${name}`).forEach(symbol => { symbol.innerHTML = art; });
        } catch (error) {
          console.error(`Could not prepare supplied image for ${name}:`, error);
        }
      }
    }
    await Promise.all([worker(), worker()]);
  }

  applyImages();
})();
