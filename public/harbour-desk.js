// Draws the interactive <harbour-desk> element; optional attributes are night, rain and still.
;(() => {
  if (customElements.get('harbour-desk')) return

  const WIDTH = 320
  const HEIGHT = 200
  const SUN_X = 213
  const SUN_Y = 55

  // Shared constants and pixel-art patterns for the scene.
  const CAT_COLORS = {
    '#': '#271c32',
    o: '#ff943b',
    b: '#c64c29',
    w: '#fff1cf',
    p: '#ff9786',
    y: '#ffc75c',
    r: '#bf303c',
  }

  const CAT_FACE = [
    '..##...........##..',
    '..#o#.........#o#..',
    '..#po#########op#..',
    '..#pooobobobooop#..',
    '..#ooooooboooooo#..',
    '.#ooooooooooooooo#.',
    '.#boooooowoooooob#.',
    '#ooooooowwwooooooo#',
    '#booooowwwwwooooob#',
    '#ooooowwwpwwwooooo#',
    '.#oppwww###wwwppo#.',
    '.#oowwwwwwwwwwwoo#.',
    '..##wwwwwwwwwww##..',
    '....###########....',
  ]

  const CAT_BODY = [
    '...###########...',
    '..#oooowwwoooo#..',
    '..#rrryyyrrrrr#..',
    '..#oooyyywwooo#..',
    '.#booowwwwwooob#.',
    '.#oooowwwwwoooo#.',
    '#booowwwwwwwooob#',
    '#oooowwwwwwwoooo#',
    '#booowwwwwwwooob#',
    '#oo#oowwwwwoo#oo#',
    '.#o#oowwwwwoo#o#.',
    '..#############..',
  ]

  const CAT_HEART_SPRITE = ['.##..##.', '#ww#####', '########', '.######.', '..####..', '...##...']
  const COFFEE_HEART_SPRITE = ['.##..##.', '########', '########', '.######.', '..####..', '...##...']

  const CLOUD_SPRITE = [
    '..............##.......',
    '...........###.........',
    '#........##........#...',
    '##.....##########..#...',
    '##################.#...',
    '..wwwwwwwwwwwwww..###..',
    '.....#......#......#...',
    '...#############.......',
  ]

  const COMPUTER_STICKER = [
    '..##..##..',
    '.########.',
    '##ww######',
    '.########.',
    '..######..',
    '...####...',
    '....##....',
  ]

  const CUP_SPRITE = [
    '..##......##..',
    '.##..#.....##.',
    '##...#......##',
    '.##..#.....##.',
    '..##.#....##..',
    '....#.........',
  ]

  // Small drawing helpers used by the scene renderers.
  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value))
  }

  function fillRect(context, x, y, width, height, color) {
    context.fillStyle = color
    context.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height))
  }

  function drawCircle(context, x, y, radius, color) {
    for (let offsetY = -radius; offsetY <= radius; offsetY++) {
      const halfWidth = Math.round(Math.sqrt(radius * radius - offsetY * offsetY))
      fillRect(context, x - halfWidth, y + offsetY, halfWidth * 2 + 1, 1, color)
    }
  }

  function drawLine(context, startX, startY, endX, endY, color) {
    const steps = Math.max(Math.abs(endX - startX), Math.abs(endY - startY), 1)
    for (let step = 0; step <= steps; step++) {
      fillRect(
        context,
        startX + ((endX - startX) * step) / steps,
        startY + ((endY - startY) * step) / steps,
        1,
        1,
        color,
      )
    }
  }

  function drawPixelArt(context, x, y, rows, palette) {
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
      const row = rows[rowIndex]
      for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
        const color = palette[row[columnIndex]]
        if (color) fillRect(context, x + columnIndex, y + rowIndex, 1, 1, color)
      }
    }
  }

  function drawFramedBox(context, x, y, width, height, color, border = 2) {
    fillRect(context, x + border, y, width - 2 * border, height, color)
    fillRect(context, x, y + border, width, height - 2 * border, color)
    if (border > 1) fillRect(context, x + 1, y + 1, width - 2, height - 2, color)
  }

  function drawGlow(context, x, y, radius, color, alpha) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius)
    gradient.addColorStop(0, color)
    gradient.addColorStop(1, color + '00')
    context.globalAlpha = alpha
    fillRect(context, x - radius, y - radius, radius * 2, radius * 2, gradient)
    context.globalAlpha = 1
  }

  // Seeded random numbers keep the hand-drawn background identical on every load.
  function createSeededRandom(initialSeed) {
    let seed = initialSeed
    function fraction() {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    function integer(max) {
      return Math.floor(fraction() * max)
    }
    function item(items) {
      return items[integer(items.length)]
    }
    return { fraction, integer, item }
  }

  // Draw one mountain ridge between its highest and lowest points.
  function drawMountainRidge(context, random, points, baseColor, faceColor, snowColor) {
    for (let segment = 1; segment < points.length; segment++) {
      const [startX, startY] = points[segment - 1]
      const [endX, endY] = points[segment]
      for (let x = startX; x < endX; x++) {
        const y = Math.round(
          startY + ((endY - startY) * (x - startX)) / (endX - startX) + Math.sin(x * 0.7) * 1.2 + random.fraction() * 2,
        )
        fillRect(context, x, y, 1, 120 - y, baseColor)
        const faceHeight = Math.round(4 + Math.sin(x * 0.36) * 3 + random.fraction() * 3)
        if (endY > startY) fillRect(context, x, y, 1, faceHeight + random.integer(6), faceColor)
        if (snowColor && y < 74) {
          const snowHeight = Math.max(1, Math.round((76 - y) * 0.27 + Math.sin(x * 0.5) * 2 + random.integer(3)))
          fillRect(context, x, y, 1, snowHeight, endY < startY ? snowColor : faceColor)
          if (random.integer(4) === 1) drawLine(context, x, y + 3, x - 4, y + 9, snowColor)
        }
      }
    }
  }

  // Draw the sky, clouds, mountains, city and water onto the cached background canvas.
  function drawHarbourBackground(context, night) {
    const random = createSeededRandom(125)
    const themeColor = (dayColor, nightColor) => (night ? nightColor : dayColor)

    const skyColors = night
      ? ['#161632', '#212050', '#343074', '#49468c', '#635daa', '#8e78b5', '#ce95b3']
      : ['#8074b2', '#b883b2', '#ed919d', '#ffab86', '#ffc481', '#ffda96', '#ffebbc']
    const skyGradient = context.createLinearGradient(0, 0, 0, 104)
    skyColors.forEach((stopColor, index) => skyGradient.addColorStop(index / 6, stopColor))
    fillRect(context, 0, 0, WIDTH, 120, skyGradient)

    // Night mode adds aurora bands and stars above the skyline.
    if (night) {
      for (let x = 0; x < WIDTH; x++) {
        const glowTop = Math.round(27 + 10 * Math.sin(x * 0.036) + 6 * Math.cos(x * 0.062))
        for (let row = 0; row < 29; row++) {
          context.globalAlpha = (1 - row / 29) * (0.21 + 0.09 * Math.sin(x * 0.43))
          fillRect(context, x, glowTop - row, 1, 1, '#39f8c9')
        }
      }
      context.globalAlpha = 1
      for (let i = 0; i < 130; i++) {
        const starX = random.integer(WIDTH)
        const starY = random.integer(77)
        fillRect(context, starX, starY, 1, 1, random.item(['#fdf1ca', '#afaddf', '#7478bf']))
      }
    }

    // Soft cloud bands sit behind the mountains.
    for (let i = 0; i < 17; i++) {
      const x = random.integer(350) - 30
      const y = random.integer(51) + 9
      const width = random.integer(36) + 12
      const lightColor = themeColor('#ffd09a', '#8276b0')
      const pinkColor = themeColor('#fa9a92', '#504e8d')
      const shadeColor = themeColor('#d77fa0', '#333363')
      fillRect(context, x - 7, y + 1, width + 16, 1, lightColor)
      fillRect(context, x, y - 1, width, 2, pinkColor)
      for (let j = 0; j < 7; j++) {
        const puffHeight = random.integer(5) + 1
        const puffX = x + random.integer(width - 5)
        const puffWidth = random.integer(12) + 4
        fillRect(context, puffX, y - puffHeight, puffWidth, puffHeight, y < 35 ? shadeColor : pinkColor)
      }
      fillRect(context, x + 6, y + 3, random.integer(width), 1, lightColor)
    }

    // The sun becomes a moon with craters at night.
    for (let ring = 5; ring > 0; ring--) {
      context.globalAlpha = 0.06
      drawCircle(context, SUN_X, SUN_Y, 22 + ring * 5, themeColor('#fff2ab', '#c5edff'))
    }
    context.globalAlpha = 1
    drawCircle(context, SUN_X, SUN_Y, 22, themeColor('#fff6c2', '#fffadf'))

    if (night) {
      const moonSpots = [
        [-9, -10, 4],
        [8, 8, 5],
        [-10, 3, 2],
        [3, 13, 2],
        [12, -6, 2],
      ]
      for (const [offsetX, offsetY, radius] of moonSpots) {
        drawCircle(context, SUN_X + offsetX, SUN_Y + offsetY, radius, '#ede3cd')
      }
    } else {
      for (let i = 0; i < 4; i++) {
        fillRect(context, SUN_X - 31, SUN_Y + 6 + i * 4, 60, 1, '#ffcf89')
      }
    }

    // Two mountain ridges give the scene depth.
    const farRidge = [
      [0, 69],
      [36, 51],
      [51, 61],
      [79, 37],
      [86, 47],
      [92, 44],
      [122, 68],
      [146, 51],
      [177, 76],
      [195, 67],
      [215, 77],
      [248, 50],
      [267, 61],
      [280, 48],
      [320, 72],
    ]
    drawMountainRidge(
      context,
      random,
      farRidge,
      themeColor('#946792', '#494878'),
      themeColor('#ce8492', '#656195'),
      themeColor('#ffe7c4', '#adaada'),
    )

    const nearRidge = [
      [0, 58],
      [46, 86],
      [74, 67],
      [109, 91],
      [150, 74],
      [182, 86],
      [195, 80],
      [222, 92],
      [251, 70],
      [271, 74],
      [307, 54],
      [320, 57],
    ]
    drawMountainRidge(context, random, nearRidge, themeColor('#685980', '#343964'), themeColor('#885e87', '#474673'))

    // The city skyline has lit windows and a few landmark shapes.
    const roofColor = themeColor('#34304e', '#191e3b')
    const wallColor = themeColor('#514364', '#2b2b52')
    const edgeColor = themeColor('#c87975', '#615181')
    const goldColor = themeColor('#ffd78c', '#ffe39c')

    for (let layer = 0; layer < 2; layer++) {
      let x = 25
      while (x < 303) {
        const width = random.integer(9) + 5
        const height = random.integer(20) + 9 + (x > 96 && x < 170 ? 12 : 0) - layer * 7
        const y = 120 - height
        fillRect(context, x, y, width, height, layer ? roofColor : wallColor)
        fillRect(context, x, y, 2, height, edgeColor)
        fillRect(context, x, y, width, 1, edgeColor)
        if (width >= 8) {
          fillRect(context, x + 2, y - 3, width - 5, 3, wallColor)
          fillRect(context, x + 3, y - 5, 1, 3, roofColor)
        }
        for (let windowX = x + 3; windowX < x + width - 1; windowX += 3) {
          for (let windowY = y + 3; windowY < 118; windowY += 4) {
            const windowColor =
              random.integer(night ? 3 : 6) === 0 ? goldColor : random.item([edgeColor, wallColor, roofColor])
            fillRect(context, windowX, windowY, 2, 2, windowColor)
          }
        }
        x += width + random.integer(3)
      }
    }

    fillRect(context, 136, 67, 5, 51, roofColor)
    fillRect(context, 137, 72, 1, 42, edgeColor)
    fillRect(context, 138, 54, 1, 12, roofColor)
    fillRect(context, 138, 53, 1, 1, '#ff5248')
    const harbourTower = [
      [132, 64, 13, 3, roofColor],
      [129, 66, 19, 5, roofColor],
      [130, 67, 17, 2, goldColor],
      [132, 71, 13, 2, wallColor],
      [135, 73, 7, 2, roofColor],
    ]
    for (const [x, y, width, height, towerColor] of harbourTower) {
      fillRect(context, x, y, width, height, towerColor)
    }
    for (let x = 131; x < 147; x += 3) {
      fillRect(context, x, 67, 1, 2, roofColor)
    }

    for (let sail = 0; sail < 5; sail++) {
      const sailX = 164 + sail * 10
      for (let offset = 0; offset <= 10; offset++) {
        const height = Math.round(3 + 13 * (1 - offset / 11) ** 2)
        fillRect(context, sailX + offset, 114 - height, 1, height, themeColor('#ffe8c2', '#a298c5'))
      }
      drawLine(context, sailX, 96, sailX, 114, '#fff0cc')
    }
    fillRect(context, 161, 114, 58, 5, roofColor)
    fillRect(context, 161, 115, 57, 1, goldColor)
    fillRect(context, 0, 119, WIDTH, 2, roofColor)

    // The water reflects the sky and the sun or moon.
    const waterColors = night ? ['#625594', '#373968', '#1b294d'] : ['#ef9881', '#9e7895', '#4c577e']
    const waterGradient = context.createLinearGradient(0, 121, 0, 182)
    waterColors.forEach((stopColor, index) => waterGradient.addColorStop(index / 2, stopColor))
    fillRect(context, 0, 121, WIDTH, 79, waterGradient)

    const rippleColors = [...waterColors, roofColor, edgeColor]
    context.globalAlpha = 0.42
    for (let i = 0; i < 1100; i++) {
      const rippleX = random.integer(WIDTH)
      const rippleY = random.integer(60) + 121
      const rippleWidth = random.integer(9) + 1
      fillRect(context, rippleX, rippleY, rippleWidth, 1, random.item(rippleColors))
      if (rippleY < 139 && random.integer(3) === 1) {
        fillRect(context, rippleX, rippleY, 2, 1, goldColor)
      }
    }
    context.globalAlpha = 1

    const reflectionColors = night ? ['#938bbc', '#cfacd0', '#6771ab'] : ['#ffc07d', '#fff1ac', '#ff966c']
    for (let i = 0; i < 165; i++) {
      const reflectionX = SUN_X + random.integer(50) - random.integer(50)
      const reflectionY = 122 + random.integer(55)
      const reflectionWidth = random.integer(11) + 1
      fillRect(context, reflectionX, reflectionY, reflectionWidth, 1, random.item(reflectionColors))
    }
  }

  // Draw a hanging ivy vine with alternating leaves.
  function drawIvyVine(context, random, night, inkColor, startX, startY, count, direction) {
    let x = startX
    let y = startY
    for (let i = 0; i < count; i++) {
      x += random.integer(3) - 1
      const side = i % 2 ? -direction : direction
      fillRect(context, x, y, 1, 6, '#26333d')
      const leafX = x + side * 3
      drawLine(context, x, y + 1, leafX, y + 3, '#24363a')
      const leafColor = random.item(
        night ? ['#18505a', '#18404d', '#253955'] : ['#326052', '#32504b', '#274448', '#45674f'],
      )
      drawFramedBox(context, leafX - 3, y + 2, 7, 5, inkColor, 1)
      fillRect(context, leafX - 2, y + 3, 5, 5, leafColor)
      fillRect(context, leafX - 1, y + 8, 2, 1, leafColor)
      fillRect(context, leafX - 2, y + 3, 3, 1, night ? '#427d78' : '#94ae62')
      fillRect(context, leafX - 1, y + 4, 1, 2, '#719465')
      y += random.integer(3) + 4
    }
  }

  // Draw the static room, desk, computer and decorations onto the cached interior canvas.
  function drawDeskInterior(context, night, lamps) {
    const random = createSeededRandom(92)
    const themeColor = (dayColor, nightColor) => (night ? nightColor : dayColor)
    const outlineColor = '#20182f'
    const deepColor = '#36223e'
    const creamColor = '#ffe1ad'
    const amberColor = '#ffae5c'

    context.clearRect(0, 0, WIDTH, HEIGHT)

    const wood = themeColor('#a45343', '#57314b')
    const edgeColor = themeColor('#ffad69', '#bc6860')
    const middleTone = themeColor('#683440', '#392340')

    // Wooden window frames and the desktop.
    for (const x of [0, 304]) {
      fillRect(context, x, 0, 16, 171, outlineColor)
      fillRect(context, x + 4, 0, 9, 171, middleTone)
      fillRect(context, x + 4, 0, 1, 169, wood)
      fillRect(context, x + 11, 0, 2, 169, deepColor)
      fillRect(context, x === 0 ? 15 : 304, 0, 1, 158, edgeColor)
    }
    fillRect(context, 0, 0, WIDTH, 7, outlineColor)
    fillRect(context, 0, 5, WIDTH, 1, wood)

    fillRect(context, 0, 155, WIDTH, 11, outlineColor)
    fillRect(context, 0, 156, WIDTH, 2, edgeColor)
    fillRect(context, 0, 158, WIDTH, 3, wood)
    fillRect(context, 0, 166, WIDTH, 34, wood)

    for (let i = 0; i < 145; i++) {
      context.globalAlpha = 0.36
      const grainX = random.integer(WIDTH)
      const grainY = 166 + random.integer(34)
      const grainWidth = random.integer(38) + 3
      fillRect(context, grainX, grainY, grainWidth, 1, random.item([middleTone, edgeColor, outlineColor]))
    }
    context.globalAlpha = 1

    for (const y of [166, 178, 192]) {
      fillRect(context, 0, y, WIDTH, 1, deepColor)
      fillRect(context, 0, y + 1, WIDTH, 1, edgeColor)
    }
    for (let j = 0; j < 9; j++) {
      fillRect(
        context,
        207 + random.integer(18) - random.integer(38),
        168 + j * 3,
        random.integer(29) + 9,
        1,
        edgeColor,
      )
    }

    // A string of warm bulbs runs along the wall.
    for (let i = 0; i <= 300; i++) {
      const height = Math.round(5 + 14 * Math.sin((i / 300) * Math.PI * 2) ** 2)
      fillRect(context, 10 + i, height, 2, 1, outlineColor)
      if (i % 25 === 12) {
        const lightX = 10 + i
        fillRect(context, lightX - 1, height, 3, 4, outlineColor)
        drawCircle(context, lightX, height + 5, 3, deepColor)
        if (lamps) drawGlow(context, lightX, height + 5, 13, '#ffac46', 0.88)
        drawCircle(context, lightX, height + 5, 2, lamps ? '#ffc85a' : '#995459')
        fillRect(context, lightX - 1, height + 4, 2, 2, lamps ? '#fffad1' : '#e69b79')
      }
    }

    // Ivy climbs both sides of the window.
    const ivyPositions = [
      [4, 15],
      [10, 10],
      [21, 7],
      [30, 5],
      [38, 3],
      [49, 2],
      [274, 2],
      [285, 5],
      [294, 9],
      [306, 12],
      [314, 19],
    ]
    for (const [x, count] of ivyPositions) {
      drawIvyVine(context, random, night, outlineColor, x, 0, count, 1)
    }

    // A small glass terrarium hangs from the top edge.
    for (const offset of [-12, 12]) {
      drawLine(context, 264, 5, 264 + offset, 45, outlineColor)
    }
    drawLine(context, 264, 5, 264, 46, middleTone)
    for (let i = 0; i < 17; i++) {
      const leafX = 264 + random.integer(23) - 11
      const stemY = random.integer(12) + 34
      drawLine(context, 264, 47, leafX, stemY, '#255350')
      const leafY = 37 + random.integer(9)
      const leafColor = random.item(['#316d62', '#29454a', '#5e9061'])
      drawFramedBox(context, leafX - 2, leafY, 6, 4, leafColor, 1)
    }

    fillRect(context, 251, 45, 27, 5, outlineColor)
    fillRect(context, 252, 46, 25, 2, '#f49658')
    fillRect(context, 254, 50, 21, 5, deepColor)
    fillRect(context, 255, 50, 15, 5, '#b45442')
    fillRect(context, 257, 55, 15, 2, outlineColor)
    drawIvyVine(context, random, night, outlineColor, 275, 45, 6, 1)
    drawIvyVine(context, random, night, outlineColor, 270, 46, 4, -1)

    // The cream CRT computer sits on the left side of the desk.
    fillRect(context, 0, 171, 92, 8, middleTone)
    fillRect(context, 4, 137, 75, 37, outlineColor)
    drawFramedBox(context, 7, 96, 68, 66, outlineColor, 4)
    drawFramedBox(context, 9, 98, 64, 62, '#a46054', 3)
    drawFramedBox(context, 13, 97, 65, 64, outlineColor, 3)
    drawFramedBox(context, 15, 99, 61, 59, '#dd996e', 3)
    fillRect(context, 17, 99, 57, 2, creamColor)
    fillRect(context, 74, 103, 2, 52, creamColor)
    drawFramedBox(context, 19, 103, 53, 43, '#975153', 3)
    drawFramedBox(context, 20, 105, 51, 40, outlineColor, 3)
    drawFramedBox(context, 22, 107, 47, 35, '#0b2737', 3)
    for (let i = 0; i < 5; i++) {
      fillRect(context, 21 + i * 3, 150, 1, 5, deepColor)
    }
    fillRect(context, 48, 151, 22, 2, deepColor)
    fillRect(context, 42, 151, 2, 2, '#a1ff9d')
    fillRect(context, 6, 162, 71, 9, '#9a544f')
    fillRect(context, 13, 162, 64, 7, '#e6a576')
    fillRect(context, 16, 164, 19, 2, middleTone)
    fillRect(context, 52, 164, 20, 2, outlineColor)
    fillRect(context, 48, 164, 2, 2, amberColor)

    for (let row = 0; row < 4; row++) {
      const keyboardX = 22 - row * 2
      const keyboardY = 175 + 4 * row
      fillRect(context, keyboardX - 2, keyboardY - 1, 68 + row * 3, 6, outlineColor)
      fillRect(context, keyboardX, keyboardY, 64 + row * 3, 4, '#ae655d')
      for (let key = 0; key < 13; key++) {
        fillRect(context, keyboardX + 1 + key * 5, keyboardY, 4, 2, key === 12 ? '#ff763f' : creamColor)
      }
    }
    fillRect(context, 36, 187, 29, 2, creamColor)
    fillRect(context, 15, 191, 73, 2, outlineColor)
    drawPixelArt(context, 60, 91, COMPUTER_STICKER, { '#': '#fa5260', w: '#ffa489' })

    // A stack of books, a potted plant and an enamel mug fill the right side.
    const books = [
      [250, 168, 67, '#426b76'],
      [244, 159, 60, '#b3433e'],
      [251, 149, 57, '#cf853c'],
    ]
    for (const [x, y, width, colorValue] of books) {
      drawFramedBox(context, x, y, width, 10, outlineColor)
      fillRect(context, x + 1, y + 1, width - 3, 7, colorValue)
      fillRect(context, x + 6, y + 2, width - 10, 5, creamColor)
      fillRect(context, x + 9, y + 4, width - 16, 1, '#d38460')
      fillRect(context, x + 1, y + 1, 3, 6, '#ebae73')
    }

    for (let i = 0; i < 21; i++) {
      const leafX = 268 + random.integer(50)
      const leafY = 109 + random.integer(18)
      drawLine(context, 295, 145, leafX, leafY, '#163c45')
      const leafColor = random.item(['#1a4141', '#2c6054', '#427957', '#294447'])
      for (let j = 0; j < 10; j++) {
        fillRect(
          context,
          leafX + Math.round(((293 - leafX) * j) / 19),
          leafY + j,
          Math.min(8, j + 2, 12 - j),
          2,
          leafColor,
        )
      }
      fillRect(context, leafX + 1, leafY, 2, 2, '#91ad65')
    }

    fillRect(context, 281, 131, 29, 18, outlineColor)
    fillRect(context, 283, 134, 25, 13, '#bb5844')
    fillRect(context, 284, 134, 5, 12, '#f28a4c')
    fillRect(context, 278, 129, 35, 6, outlineColor)
    fillRect(context, 280, 130, 31, 3, '#f29059')
    fillRect(context, 250, 187, 42, 3, middleTone)
    drawFramedBox(context, 277, 169, 14, 15, outlineColor)
    drawFramedBox(context, 279, 171, 10, 11, creamColor)
    drawFramedBox(context, 281, 173, 6, 7, wood)
    drawFramedBox(context, 250, 163, 31, 26, outlineColor, 3)
    drawFramedBox(context, 252, 165, 27, 22, '#f8cd91', 3)
    fillRect(context, 274, 166, 5, 19, '#ce8058')
    fillRect(context, 253, 165, 25, 2, '#6d3843')
    drawPixelArt(context, 258, 172, CUP_SPRITE, { '#': deepColor })
  }

  // Draw moving lights, the boat, clouds, birds and shooting stars over the background.
  function drawAnimatedHarbour(context, night, time) {
    const silhouette = night ? '#14152c' : '#39283d'

    for (let i = 0; i < 23; i++) {
      const x = 35 + ((i * 47) % 245)
      const y = 123 + ((i * 13) % 46)
      if (Math.sin(time * 2 + i * 7) > 0.25) {
        const color = night ? '#c6c7fc' : '#ffdc95'
        fillRect(context, x + Math.sin(time + i) * 3, y, 3 + (i % 6), 1, color)
      }
    }

    const boatX = Math.round((time * 4 + 84) % 360) - 20
    const boatY = 140 + Math.round(Math.sin(time * 2))
    fillRect(context, boatX, boatY, 25, 3, silhouette)
    fillRect(context, boatX + 3, boatY + 3, 19, 1, silhouette)
    fillRect(context, boatX + 4, boatY - 5, 15, 5, '#ffe6ba')
    fillRect(context, boatX + 2, boatY - 6, 19, 1, silhouette)
    fillRect(context, boatX + 8, boatY - 9, 5, 3, silhouette)
    for (let i = 0; i < 4; i++) {
      fillRect(context, boatX + 5 + i * 3, boatY - 4, 2, 2, silhouette)
    }
    fillRect(context, boatX - 12, boatY + 4, 20, 1, '#ffe0b7')

    if (!night) {
      const cloudX = Math.round((time * 9 + 111) % 370) - 28
      const cloudY = 30 + Math.round(Math.sin(time * 0.65) * 3)
      drawPixelArt(context, cloudX, cloudY, CLOUD_SPRITE, { '#': silhouette, w: '#ffdaa4' })

      for (let i = 0; i < 4; i++) {
        const birdX = Math.round((i * 13 + 255 - ((time * 4) % 350) + 350) % 350)
        const birdY = 33 + (i % 3) * 6
        const wingOffset = Math.round(Math.sin(time * 5 + i) * 2)
        drawLine(context, birdX, birdY, birdX + 3, birdY + wingOffset, silhouette)
        drawLine(context, birdX + 3, birdY + wingOffset, birdX + 6, birdY, silhouette)
      }
    } else {
      for (let i = 0; i < 14; i++) {
        const starX = 40 + ((i * 41) % 242)
        const starY = 5 + ((i * 23) % 47)
        if (Math.sin(time * 2 + i) > 0.88) {
          fillRect(context, starX, starY - 1, 1, 3, '#fffddb')
          fillRect(context, starX - 1, starY, 3, 1, '#fffddb')
        }
      }
      const shootingProgress = time % 11
      if (shootingProgress < 1.2) {
        const startX = 207 - shootingProgress * 80
        const startY = 5 + shootingProgress * 36
        drawLine(context, startX, startY, startX + 10, startY - 5, '#ffdcbc')
      }
    }
  }

  // Draw rain streaks over the window when rain mode is on.
  function drawWeather(context, time, rain) {
    if (!rain) return
    context.globalAlpha = 0.31
    fillRect(context, 0, 0, WIDTH, 165, '#233758')
    context.globalAlpha = 0.55

    for (let i = 0; i < 129; i++) {
      const x = (i * 173 + Math.round(time * 13)) % 320
      const y = (i * 89 + Math.round(time * (65 + (i % 42)))) % 170
      drawLine(context, x, y, x + 1, y + 3 + (i % 5), '#d5ecff')
    }
    for (let i = 0; i < 43; i++) {
      const x = (i * 123) % 320
      const y = (i * 41 + Math.round(time * (2 + (i % 5)))) % 160
      fillRect(context, x, y, 1, 4, '#9eb8ce')
      fillRect(context, x - 1, y + 4, 2, 1, '#fff8d4')
    }
    context.globalAlpha = 1
  }

  // Draw the animated computer screen, steam and coffee heart.
  function drawDeskDetails(context, time, rain, coffee) {
    const screenColor = rain ? '#ffbf73' : '#70fbe3'
    drawGlow(context, 46, 124, 36, screenColor, 0.19)
    for (let y = 109; y < 142; y += 3) {
      fillRect(context, 24, y, 43, 1, '#1a3b44')
    }

    if (!rain) {
      const swayX = Math.round(Math.sin(time * 2))
      const swayY = Math.round(Math.sin(time * 1.6))
      for (const x of [37, 53]) {
        const height = time % 4.3 < 0.18 ? 2 : 8
        drawFramedBox(context, x + swayX, 116 + swayY, 4, height, screenColor, 1)
      }
      fillRect(context, 41, 128 + swayY, 3, 3, screenColor)
      fillRect(context, 50, 128 + swayY, 3, 3, screenColor)
      fillRect(context, 43, 131 + swayY, 8, 2, screenColor)
    } else {
      const blobs = [
        [36, 121, 4],
        [43, 118, 6],
        [51, 119, 5],
        [56, 122, 3],
      ]
      for (const [x, y, radius] of blobs) {
        drawCircle(context, x, y, radius, screenColor)
      }
      fillRect(context, 35, 122, 21, 4, screenColor)
      for (let i = 0; i < 5; i++) {
        fillRect(context, 36 + i * 5, 127 + ((i * 3 + Math.round(time * 10)) % 9), 1, 3, '#89ffef')
      }
    }

    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 13; i++) {
        context.globalAlpha = 0.72 - i * 0.05
        fillRect(context, 259 + 9 * j + 2 * Math.sin(time * 2 + i * 0.46 + j), 162 - i, 2, 1, '#ffffe0')
      }
    }
    context.globalAlpha = 1

    if (coffee > 0) {
      const heartX = 260
      const heartY = 147 - Math.round(7 * (1 - coffee))
      drawPixelArt(context, heartX, heartY, COFFEE_HEART_SPRITE, { '#': '#ff4863' })
    }
  }

  // Draw the cat on its own canvas so it can be scaled into the scene.
  function drawCat(context, cat, time) {
    const catX = Math.round(cat.x)
    const catY = Math.round(cat.y)
    const direction = catX > 238 ? 1 : -1
    const step = cat.walking ? Math.round(Math.sin(time * 17) * 2) : 0

    context.globalAlpha = 0.45
    fillRect(context, catX - 12, 180, 25, 2, '#191025')
    context.globalAlpha = 1

    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < 16; i++) {
        const tailX = catX + direction * (-5 - i)
        const tailY = catY - 4 - Math.round((i / 15) ** 3 * (8 + 4 * Math.sin(time * 3)))
        if (pass === 0) {
          drawCircle(context, tailX, tailY, 3, CAT_COLORS['#'])
        } else {
          const stripeColor = i > 12 ? CAT_COLORS.w : i % 6 < 3 ? CAT_COLORS.b : CAT_COLORS.o
          drawCircle(context, tailX, tailY, 2, stripeColor)
        }
      }
    }

    const bodyY = catY - 14 - Math.abs(step)
    drawPixelArt(context, catX - 8, bodyY, CAT_BODY, CAT_COLORS)

    for (const side of [-1, 1]) {
      const footY = catY - 4 + Math.min(0, side * step)
      fillRect(context, catX + 4 * side - 3, bodyY + 9, 6, footY - bodyY - 4, CAT_COLORS['#'])
      fillRect(context, catX + 4 * side - 2, bodyY + 9, 4, footY - bodyY - 5, CAT_COLORS.o)
      fillRect(context, catX + 4 * side - 2, footY, 4, 3, CAT_COLORS.w)
    }

    const lookOffset = Math.abs(cat.lookX - catX) > 10 ? Math.sign(cat.lookX - catX) : 0
    const faceX = catX - 9 + lookOffset
    const faceY = bodyY - 12 + (Math.sin(time * 2.6) > 0.65 ? 1 : 0)
    drawPixelArt(context, faceX, faceY, CAT_FACE, CAT_COLORS)

    for (const side of [-1, 1]) {
      const eyeShift = Math.abs(cat.lookX - catX) > 18 ? Math.sign(cat.lookX - catX) : 0
      const eyeX = faceX + 8 + side * 4 + eyeShift
      if (time % 4.2 < 0.14 || cat.heartTime > 0) {
        fillRect(context, eyeX, faceY + 8, 3, 1, CAT_COLORS['#'])
        fillRect(context, eyeX + 1, faceY + 7, 1, 1, CAT_COLORS['#'])
      } else {
        fillRect(context, eyeX, faceY + 6, 2, 4, CAT_COLORS['#'])
        fillRect(context, eyeX, faceY + 6, 1, 1, '#fff')
      }
    }

    if (cat.heartTime > 0) {
      const heartY = faceY - 8 - Math.round((1 - cat.heartTime) * 10)
      drawPixelArt(context, catX - 4, heartY, CAT_HEART_SPRITE, { '#': '#ff4263', w: '#ffeab0' })
    }
  }

  // The custom element owns the canvases, animation state and input handlers.
  class HarbourDesk extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' }).innerHTML = `
        <style>
          :host { display: block; width: 100%; }
          canvas { display: block; width: 100%; height: auto; image-rendering: pixelated; touch-action: none; user-select: none; outline-offset: 4px; }
          canvas:focus-visible { outline: 3px solid #d96739; }
        </style>
        <canvas
          tabindex="0"
          width="320"
          height="200"
          role="application"
          aria-label="Vancouver harbour. Drag the cat or tap the desk to move. Tap the cat to pet it. Tap the sun or moon to change the sky. Tap the computer for rain, lights to toggle them, or the cup for a heart. Keys: arrows, space, N, R, L and C."
        ></canvas>
      `
    }

    connectedCallback() {
      this.canvas = this.shadowRoot.querySelector('canvas')
      this.context = this.canvas.getContext('2d')

      this.backgroundCanvas = document.createElement('canvas')
      this.backgroundCanvas.width = WIDTH
      this.backgroundCanvas.height = HEIGHT
      this.backgroundContext = this.backgroundCanvas.getContext('2d')

      this.interiorCanvas = document.createElement('canvas')
      this.interiorCanvas.width = WIDTH
      this.interiorCanvas.height = HEIGHT
      this.interiorContext = this.interiorCanvas.getContext('2d')

      this.catCanvas = document.createElement('canvas')
      this.catCanvas.width = WIDTH
      this.catCanvas.height = HEIGHT
      this.catContext = this.catCanvas.getContext('2d')

      this.night = this.hasAttribute('night')
      this.rain = this.hasAttribute('rain')
      this.lamps = true
      this.coffee = 0
      this.still = this.hasAttribute('still') || matchMedia('(prefers-reduced-motion: reduce)').matches

      this.cat = {
        x: 174,
        y: 180,
        targetX: 174,
        velocityY: 0,
        lookX: 160,
        heartTime: -1,
        walking: false,
      }
      this.drag = null
      this.pressPoint = null
      this.time = 0
      this.lastTimestamp = 0
      this.animationFrame = 0
      this.visible = true

      this.redrawBackground()
      this.redrawInterior()
      this.bindEvents()
      this.observeVisibility()
      this.draw()
      this.scheduleFrame()
    }

    disconnectedCallback() {
      this.observer?.disconnect()
      this.listenerController?.abort()
      cancelAnimationFrame(this.animationFrame)
      this.animationFrame = 0
    }

    redrawBackground() {
      drawHarbourBackground(this.backgroundContext, this.night)
    }

    redrawInterior() {
      drawDeskInterior(this.interiorContext, this.night, this.lamps)
    }

    draw() {
      const context = this.context
      context.drawImage(this.backgroundCanvas, 0, 0)
      drawAnimatedHarbour(context, this.night, this.time)
      drawWeather(context, this.time, this.rain)
      context.drawImage(this.interiorCanvas, 0, 0)
      drawDeskDetails(context, this.time, this.rain, this.coffee)

      this.catContext.clearRect(0, 0, WIDTH, HEIGHT)
      drawCat(this.catContext, this.cat, this.time)
      context.imageSmoothingEnabled = false
      context.drawImage(
        this.catCanvas,
        Math.round(this.cat.x) - 26,
        Math.round(this.cat.y) - 46,
        52,
        50,
        Math.round(this.cat.x) - 42,
        Math.round(this.cat.y) - 75,
        84,
        81,
      )
    }

    observeVisibility() {
      this.observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting
        this.scheduleFrame()
      })
      this.observer.observe(this.canvas)
    }

    scheduleFrame() {
      if (!this.animationFrame && this.visible) {
        this.animationFrame = requestAnimationFrame((timestamp) => this.animate(timestamp))
      }
    }

    animate(timestamp) {
      this.animationFrame = 0
      if (!this.visible) return

      const elapsedSeconds = Math.min(0.05, (timestamp - this.lastTimestamp) / 1000)
      if (elapsedSeconds < 0.03) {
        this.animationFrame = requestAnimationFrame((nextTimestamp) => this.animate(nextTimestamp))
        return
      }
      this.lastTimestamp = timestamp

      if (!this.still) this.time += elapsedSeconds
      this.cat.heartTime -= elapsedSeconds
      this.coffee -= elapsedSeconds

      if (!this.drag) {
        const distance = this.cat.targetX - this.cat.x
        this.cat.walking = Math.abs(distance) > 1 && this.cat.y >= 180
        if (this.cat.y < 180 && Math.abs(distance) > 1) {
          this.cat.x += distance * Math.min(1, elapsedSeconds * 10)
        }
        if (this.cat.walking) {
          this.cat.x += Math.sign(distance) * Math.min(Math.abs(distance), elapsedSeconds * 56)
        }
        if (this.cat.y < 180 || this.cat.velocityY < 0) {
          this.cat.velocityY += 300 * elapsedSeconds
          this.cat.y += this.cat.velocityY * elapsedSeconds
          if (this.cat.y >= 180) {
            this.cat.y = 180
            this.cat.velocityY = 0
          }
        }
      }

      this.draw()

      if (
        !this.still ||
        this.drag ||
        this.cat.walking ||
        this.cat.heartTime > 0 ||
        this.coffee > 0 ||
        this.cat.y < 180 ||
        (this.cat.targetX !== this.cat.x && Math.abs(this.cat.targetX - this.cat.x) > 1)
      ) {
        this.animationFrame = requestAnimationFrame((nextTimestamp) => this.animate(nextTimestamp))
      }
    }

    getCanvasPoint(event) {
      const bounds = this.canvas.getBoundingClientRect()
      return {
        x: ((event.clientX - bounds.left) * WIDTH) / bounds.width,
        y: ((event.clientY - bounds.top) * HEIGHT) / bounds.height,
      }
    }

    isPointOnCat(point) {
      return Math.abs(point.x - this.cat.x) < 18 && Math.abs(point.y - this.cat.y + 19) < 24
    }

    isPointOnSky(point) {
      return Math.hypot(point.x - SUN_X, point.y - SUN_Y) < 28
    }

    getActionAtPoint(point) {
      if (this.isPointOnSky(point)) return 'night'
      if (point.x > 5 && point.x < 82 && point.y > 91 && point.y < 173) return 'rain'
      if (point.x > 246 && point.x < 295 && point.y > 150) return 'coffee'
      if (point.y < 29) return 'lamps'
      if (point.y > 149) return 'walk'
      return null
    }

    moveCatTo(x) {
      this.cat.lookX = x
      this.cat.targetX = clamp(x, 106, 228)
      this.scheduleFrame()
    }

    petCat() {
      this.cat.heartTime = 1
      if (!this.still) this.cat.velocityY = -78
      this.scheduleFrame()
    }

    toggleNight() {
      this.night = !this.night
      this.redrawBackground()
      this.redrawInterior()
      this.draw()
      this.scheduleFrame()
    }

    activate(action, x) {
      if (action === 'night') {
        this.toggleNight()
      } else if (action === 'rain') {
        this.rain = !this.rain
      } else if (action === 'coffee') {
        this.coffee = 1
        this.petCat()
      } else if (action === 'lamps') {
        this.lamps = !this.lamps
        this.redrawInterior()
      } else if (action === 'walk') {
        this.moveCatTo(x)
      }
      this.scheduleFrame()
    }

    // Connect pointer, keyboard and touch input to the canvas.
    bindEvents() {
      const canvas = this.canvas
      this.listenerController = new AbortController()

      canvas.onpointerdown = (event) => this.handlePointerDown(event)
      canvas.onpointermove = (event) => this.handlePointerMove(event)
      canvas.onpointerup = (event) => this.handlePointerEnd(event)
      canvas.onpointercancel = (event) => this.handlePointerEnd(event)
      canvas.onlostpointercapture = (event) => this.handlePointerEnd(event)
      canvas.onkeydown = (event) => this.handleKeyDown(event)

      canvas.addEventListener(
        'touchstart',
        (event) => {
          if (event.touches.length === 1 && this.isPointOnCat(this.getCanvasPoint(event.touches[0]))) {
            event.preventDefault()
          }
        },
        { passive: false, signal: this.listenerController.signal },
      )
    }

    handlePointerDown(event) {
      if (!event.isPrimary || event.button !== 0) return
      const point = this.getCanvasPoint(event)
      this.pressPoint = point
      this.canvas.setPointerCapture(event.pointerId)

      if (this.isPointOnCat(point)) {
        this.drag = {
          offsetX: point.x - this.cat.x,
          offsetY: point.y - this.cat.y,
          moved: false,
        }
        this.cat.walking = false
        this.cat.velocityY = 0
        this.canvas.style.cursor = 'grabbing'
      }
    }

    handlePointerMove(event) {
      if (!event.isPrimary) return
      const point = this.getCanvasPoint(event)
      this.cat.lookX = point.x

      if (this.drag) {
        if (Math.hypot(point.x - this.pressPoint.x, point.y - this.pressPoint.y) > 2) {
          this.drag.moved = true
        }
        if (this.drag.moved) {
          this.cat.x = clamp(point.x - this.drag.offsetX, 33, 292)
          this.cat.targetX = this.cat.x
          this.cat.y = clamp(point.y - this.drag.offsetY, 49, 180)
        }
      } else {
        const cursor = this.isPointOnCat(point) ? 'grab' : this.getActionAtPoint(point) ? 'pointer' : 'default'
        this.canvas.style.cursor = cursor
      }
      this.scheduleFrame()
    }

    handlePointerEnd(event) {
      if (!this.pressPoint || !event.isPrimary) return
      const point = this.getCanvasPoint(event)
      const isTap = Math.hypot(point.x - this.pressPoint.x, point.y - this.pressPoint.y) < 5

      if (event.type === 'pointerup') {
        if (this.drag) {
          this.cat.targetX = clamp(this.cat.x, 106, 228)
          if (!this.drag.moved) this.petCat()
        } else if (isTap) {
          this.activate(this.getActionAtPoint(point), point.x)
        }
      }

      if (this.drag) this.cat.targetX = clamp(this.cat.x, 106, 228)
      this.pressPoint = null
      this.drag = null
      this.canvas.style.cursor = 'default'
      this.scheduleFrame()
    }

    handleKeyDown(event) {
      const key = event.key
      if (key === 'ArrowLeft' || key === 'ArrowRight') {
        this.moveCatTo(this.cat.targetX + (key === 'ArrowLeft' ? -22 : 22))
      } else if (key === ' ' || key === 'Enter') {
        this.petCat()
      } else {
        const lowerKey = key.toLowerCase()
        if (lowerKey === 'n') this.activate('night')
        else if (lowerKey === 'r') this.activate('rain')
        else if (lowerKey === 'l') this.activate('lamps')
        else if (lowerKey === 'c') this.activate('coffee')
        else return
      }
      event.preventDefault()
    }
  }

  customElements.define('harbour-desk', HarbourDesk)
})()
