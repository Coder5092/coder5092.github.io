var evalExpression;

document.addEventListener('DOMContentLoaded', () => {
  const equationArea = document.getElementById('equationScrollArea');

  const latexKeys = {
    '(': ['()', -1],
    '[': ['[]', -1],
    '{': ['{}', -1],
    '|': ['||', -1]
  };
  const latexReplacements = {
    '>=': '≥',
    '<=': '≤',
    'alpha': '𝛼',
    'beta': '𝛽',
    'theta': '𝜃',
    'pi': '𝜋',
    'rho': '𝜌',
    'tau': '𝜏',
    'phi': '𝜙'
  };
  const latexKeysKeys = Object.keys(latexKeys);
  const typableKeys = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`12346890-=[],./!%^*()_+{}|<> '.split('').filter(s => !s in latexKeys);
  const blockedKeys = [' '] + ''.split(' ');
  // const illegalModifiers = 'Unidentified Alt AltGraph CapsLock Control Fn FnLock Hyper Meta NumLock ScrollLock Super Symbol SymbolLock OS'.split(' ');
  // let heldIllegalModifiers = Object.fromEntries(illegalModifiers.map(v => [v, false]));

  let cursorPos = 0;
  const cursorChar = '\u01c0'; // \u23D0

  function addEquation(idx) {
    let container = document.createElement('div');
    container.classList.add('equation');

    let input = document.createElement('div');
    input.classList.add('equationInput');
    input.tabIndex = '0';
    input.addEventListener('keydown', event => {
      let temp = '';
      switch (event.key) {
        case 'Enter':
          addEquation(el => container.insertAdjacentElement('afterend', el).querySelector('.equationInput>.innerEquationInput').focus());
          break;
        case 'PageDown':
        case 'ArrowDown':
        case 'Down':
          if (container.matches(':nth-last-child(2)')) addEquation(el => container.insertAdjacentElement('afterend', el).querySelector('.equationInput>.innerEquationInput').focus());
          else container.nextElementSibling.querySelector('.equationInput>.innerEquationInput').focus();
          break;
        case 'PageUp':
        case 'ArrowUp':
        case 'Up':
          container.previousElementSibling?.querySelector('.equationInput>.innerEquationInput').focus();
          break;
        // case 'ArrowLeft':
        // case 'Left':
        //   if (cursorPos > 0) {
        //     cursorPos -= 1;
        //     temp = inputLatex.textContent.replaceAll(cursorChar, '');
        //     temp = temp.slice(0, cursorPos) + cursorChar + temp.slice(cursorPos);
        //     inputLatex.textContent = temp;
        //   }
        //   break;
        // case 'ArrowRight':
        // case 'Right':
        //   temp = inputLatex.textContent.replaceAll(cursorChar, '');
        //   if (cursorPos < temp.length) {
        //     cursorPos += 1;
        //     temp = temp.slice(0, cursorPos) + cursorChar + temp.slice(cursorPos);
        //     inputLatex.textContent = temp;
        //   }
        //   break;
        // case 'Backspace':
        //   if (cursorPos == 0) {
        //     delButton.click();
        //   } else {
        //     temp = inputLatex.textContent.replaceAll(/\u200B/gu, '').replaceAll(cursorChar, '');
        //     temp = temp.slice(0, cursorPos - 1) + cursorChar + temp.slice(cursorPos);
        //     if ([...temp.matchAll(/\uFFFD|\uD835/gu, '')].length > 0) cursorPos -= 1;
        //     temp = temp.replaceAll(/\uFFFD|\uD835/gu, '');
        //     inputLatex.textContent = temp + (temp.endsWith(' ') ? ' \u200B' : '');
        //     cursorPos -= 1;
        //   }

        //   break;
        // default:
        //   /* if ([...Object.values(heldIllegalModifiers)].reduce((a, b) => a || b)) {
        //     console.log('illegal modifier: ' + Object.entries(heldIllegalModifiers).filter(x => x[1]).map(x => x[0]));
        //     break;
        //   } else if (illegalModifiers.includes(event.key)) heldIllegalModifiers[event.key] = true;
        //   else*/ if (blockedKeys.includes(event.key)) {
        //     // console.log('blocked key: ' + event.key);
        //     break;
        //   } else if (event.key.length > 1) {
        //     // console.log('long key: ' + event.key);
        //     break;
        //   } else {
        //     temp = inputLatex.textContent.replaceAll(/\u200B/gu, '').replaceAll(cursorChar, '');
        //     if (event.key in latexKeys) {
        //       temp = temp.slice(0, cursorPos) + latexKeys[event.key][0] + temp.slice(cursorPos);
        //       cursorPos += latexKeys[event.key][0].length + latexKeys[event.key][1];
        //     } else {
        //       temp = temp.slice(0, cursorPos) + event.key + temp.slice(cursorPos);
        //       cursorPos += 1;
        //     }

        //     for (const [string, replacement] of Object.entries(latexReplacements)) {
        //       let regex = new RegExp(`\\b${string}\\b`, 'gu');
        //       let matches = temp.matchAll(regex);
        //       if (matches == undefined || matches == null) continue;

        //       temp = temp.replaceAll(regex, replacement);
        //       cursorPos += [...matches].length * (replacement.length - string.length);
        //     }

        //     temp = temp.slice(0, cursorPos) + cursorChar + temp.slice(cursorPos);
        //     temp += temp.endsWith(' ') ? '\u200B' : '';
        //     inputLatex.textContent = temp;
        //   }

        //   break;
      }
    });
    input.addEventListener('click', () => {
      if (container.matches(':last-child')) addEquation();
    });

    let inputLatex = document.createElement('p');
    // inputLatex.textContent = cursorChar;
    inputLatex.textContent = "";
    inputLatex.classList.add('innerEquationInput');
    inputLatex.contentEditable = 'plaintext-only';
    let id = '0';
    while (document.getElementById(id) != null || id == '0') id = 'inputLatex' + Math.floor(1e6 * Math.random() * Math.random() / Math.random());
    inputLatex.id = id;
    input.appendChild(inputLatex);

    inputLatex.addEventListener('focus', () => {
      if (container.matches(':last-child')) addEquation();
      // cursorPos = inputLatex.textContent.length;
      // inputLatex.textContent += cursorChar;
    });
    inputLatex.addEventListener('focusout', () => {
      document.querySelectorAll('.innerEquationInput').forEach(element => {
        let temp = element.textContent;
        element.textContent = temp.replaceAll(cursorChar, '').replaceAll('\n', '') + (temp.endsWith(' ') ? ' \u200B' : '');
      });
    });

    /*let hiddenInput = document.createElement("input");
    hiddenInput.type = "hidden";
    input.appendChild(hiddenInput);*/
    
    inputLatex.addEventListener("input", () => {
      let temp = inputLatex.textContent;
      if (temp.endsWith('\n')) {
        inputLatex.textContent = temp.replaceAll('\n', '');
        reEvaluate();
      }

      // for (const [string, replacement] of Object.entries(latexReplacements)) {
      //   let regex = new RegExp(`\\b${string}\\b`, 'gu');
      //   let matches = temp.matchAll(regex);
      //   if (matches == undefined || matches == null) continue;

      //   temp = temp.replaceAll(regex, replacement);
      // }

      // inputLatex.textContent = temp;
    });

    // let cursor = document.createElement('div');
    // cursor.classList.add('cursor');
    // input.appendChild(cursor);

    let solved = document.createElement('div');
    solved.classList.add('equationSolution');

    let label = document.createElement('p');
    label.classList.add('equationLabel');
    label.innerHTML = '0';

    let labelCircle = document.createElement('div');
    labelCircle.textContent = '\u2E3B';
    labelCircle.classList.add('equationLabelCircle');
    label.addEventListener('click', () => {
      if (graphIdExclusions.includes(inputLatex.id)) {
        graphIdExclusions.splice(graphIdExclusions.indexOf(inputLatex.id), 1);
        container.classList.remove('blankEquation');
      } else {
        graphIdExclusions.push(inputLatex.id);
        container.classList.add('blankEquation');
      }

      redraw();
    });
    label.appendChild(labelCircle);

    let delButton = document.createElement('button');
    delButton.textContent = 'X';
    delButton.classList.add('equationDelete');
    delButton.onclick = () => {
      container.style.animation = '0.2s linear forwards equationShrink';

      window.setTimeout(() => {
        let prevInput = container.previousElementSibling?.querySelector('.equationInput');
        container.remove();

        if (document.querySelectorAll('.equation').length <= 1) {
          addEquation();
          document.querySelector('.equation:nth-last-child(2)>.equationInput>.innerEquationInput')?.focus();
        } else {
          document.querySelectorAll('.equation').forEach((equation, idx) => {
            let eLabel = equation.querySelector('.equationLabel');
            eLabel.innerHTML = eLabel.innerHTML.replace(/[0-9]+/g, (idx + 1).toString());
          });
        }

        prevInput?.querySelector('.innerEquationInput').focus();
      }, 200);

      graphEquationsYReliant = Object.fromEntries(Object.entries(graphEquationsYReliant).filter(v => v[0] != inputLatex.id));
      graphEquationsXReliant = Object.fromEntries(Object.entries(graphEquationsXReliant).filter(v => v[0] != inputLatex.id));
      redraw();
    };

    container.appendChild(label);
    container.appendChild(input);
    container.appendChild(delButton);
    container.appendChild(solved);

    if (idx instanceof Function) idx(container);
    else equationArea.appendChild(container);

    document.querySelectorAll('.equation').forEach((equation, idx) => {
      let eLabel = equation.querySelector('.equationLabel');
      eLabel.innerHTML = eLabel.innerHTML.replace(/[0-9]+/g, (idx + 1).toString());
    });
  }

  // document.addEventListener('keyup', event => {
  //   if (heldIllegalModifiers[event.key]) heldIllegalModifiers[event.key] = false;
  // })

  addEquation();
  addEquation();

  document.getElementById('newEquation').onclick = addEquation;

  let graphCanvas = document.getElementById('graphCanvas');
  graphCanvas.width = graphCanvas.parentElement.offsetWidth;
  graphCanvas.height = graphCanvas.parentElement.offsetHeight;

  /** @type {CanvasRenderingContext2D} */
  let graphCtx = graphCanvas.getContext('2d');
  let [canvasTranslateX, canvasTranslateY, canvasScale] = [0, 0, 1];
  let [graphEquationsYReliant, graphEquationsXReliant, graphIdExclusions] = [{}, {}, []];
  let redraw = () => {
    graphCtx.clearRect(0, 0, graphCanvas.width, graphCanvas.height);
    graphCtx.translate(graphCanvas.width / 2 + canvasTranslateX, graphCanvas.height / 2 + canvasTranslateY);
    graphCtx.scale(canvasScale, canvasScale);

    let top = graphCanvas.height / canvasScale / 2 - canvasTranslateY;
    let bottom = -graphCanvas.height / canvasScale / 2 - canvasTranslateY;
    let left = -graphCanvas.width / canvasScale / 2 - canvasTranslateX;
    let right = graphCanvas.width / canvasScale / 2 - canvasTranslateX;

    let dimensions = [5 / canvasScale, 5 / canvasScale];
    let stepSize = 1 / canvasScale;
    // let stepSize = canvasScale > 1 ? -0.048 * canvasScale + 1 : 1 / canvasScale;
    // stepSize = stepSize > 1 ? Math.round(stepSize) : 1e-5 * Math.round(stepSize * 1e5);
    if (stepSize <= 0) throw new Error('Illegal step size: ' + stepSize + '(scale: ' + canvasScale + ').');

    let [minorColInc, minorRowInc] = [graphCanvas.width / canvasScale / (dimensions[0] * 10), graphCanvas.height / canvasScale / (dimensions[1] * 10)];
    let [colInc, rowInc] = [graphCanvas.width / canvasScale / (dimensions[0] * 2), graphCanvas.height / canvasScale / (dimensions[1] * 2)];
    // let [realColInc, realRowInc] = [colInc / canvasScale, rowInc / canvasScale];

    // let bounds = [
    //   -Math.floor(graphCanvas.width / colInc / 2),
    //   -Math.floor(graphCanvas.height / rowInc / 2),
    //   Math.ceil(graphCanvas.width / colInc / 2),
    //   Math.ceil(graphCanvas.height / rowInc / 2)
    // ];
    let bounds = [
      -dimensions[0] - Math.ceil(canvasTranslateX / colInc / canvasScale),
      -dimensions[1] - Math.ceil(canvasTranslateY / rowInc / canvasScale),
      dimensions[0] - Math.floor(canvasTranslateX / colInc / canvasScale),
      dimensions[1] - Math.floor(canvasTranslateY / rowInc / canvasScale),
    ];

    let pxSize = 12 / canvasScale;
    graphCtx.font = pxSize + 'px sans-serif';
    graphCtx.lineWidth = 1 / canvasScale;

    graphCtx.strokeStyle = 'lightgray';

    // ^ minors across x
    for (let i = 0; i > 5 * bounds[0]; i -= stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(i * minorColInc, bottom);
      graphCtx.lineTo(i * minorColInc, top);
      graphCtx.stroke();
    }

    for (let i = 0; i < 5 * bounds[2]; i += stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(i * minorColInc, bottom);
      graphCtx.lineTo(i * minorColInc, top);
      graphCtx.stroke();
    }

    // ^ minors across y
    for (let i = 0; i > 5 * bounds[0]; i -= stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(left, i * minorRowInc);
      graphCtx.lineTo(right, i * minorRowInc);
      graphCtx.stroke();
    }

    for (let i = 0; i < 5 * bounds[3]; i += stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(left, i * minorRowInc);
      graphCtx.lineTo(right, i * minorRowInc);
      graphCtx.stroke();
    }

    let fixNum = (i) => Math.round(i) == i ? i.toString() : i.toFixed(2);

    graphCtx.fillStyle = 'black';
    graphCtx.strokeStyle = 'darkgray';

    // ^ majors across x
    for (let i = 0; i >= bounds[0]; i -= stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(i * colInc, bottom);
      graphCtx.lineTo(i * colInc, top);
      graphCtx.stroke();

      if (i == 0) continue;
      graphCtx.textAlign = 'center';
      graphCtx.fillText(fixNum(i), i * colInc, pxSize);
    }

    for (let i = 0; i <= bounds[2]; i += stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(i * colInc, bottom);
      graphCtx.lineTo(i * colInc, top);
      graphCtx.stroke();

      if (i == 0) continue;
      graphCtx.textAlign = 'center';
      graphCtx.fillText(fixNum(i), i * colInc, pxSize);
    }

    // ^ majors across y
    for (let i = 0; i >= bounds[1]; i -= stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(left, i * rowInc);
      graphCtx.lineTo(right, i * rowInc);
      graphCtx.stroke();

      graphCtx.textAlign = 'right';
      if (i == 0) graphCtx.fillText(fixNum(-i), -pxSize / 3, i * rowInc + pxSize);
      else graphCtx.fillText(fixNum(-i), -pxSize / 3, i * rowInc + pxSize / 3);
    }

    for (let i = 0; i <= bounds[3]; i += stepSize) {
      graphCtx.beginPath();
      graphCtx.moveTo(left, i * rowInc);
      graphCtx.lineTo(right, i * rowInc);
      graphCtx.stroke();

      graphCtx.textAlign = 'right';
      if (i == 0) graphCtx.fillText(fixNum(-i), -pxSize / 3, i * rowInc + pxSize);
      else graphCtx.fillText(fixNum(-i), -pxSize / 3, i * rowInc + pxSize / 3);
    }

    // ^ center
    graphCtx.strokeStyle = 'black';
    graphCtx.beginPath();
    graphCtx.moveTo(0, bottom);
    graphCtx.lineTo(0, top);
    graphCtx.stroke();

    graphCtx.beginPath();
    graphCtx.moveTo(left, 0);
    graphCtx.lineTo(right, 0);
    graphCtx.stroke();

    let fixI = i => 0.001 * Math.round(1000 * i);

    graphCtx.strokeStyle = 'red';
    for (const [id, equation] of Object.entries(graphEquationsYReliant)) {
      if (graphIdExclusions.includes(id)) continue;

      graphCtx.beginPath();
      try {
        graphCtx.moveTo(equation(bounds[1]) * colInc, bounds[1] * rowInc);
        for (let i0 = bounds[1]; i0 <= bounds[3]; i0 += 0.05) graphCtx.lineTo(equation(fixI(i0)) * colInc, fixI(i0) * rowInc);
      } catch { }
      graphCtx.stroke();
    }

    graphCtx.strokeStyle = 'blue';
    for (const [id, equation] of Object.entries(graphEquationsXReliant)) {
      if (graphIdExclusions.includes(id)) continue;

      graphCtx.beginPath();
      try {
        graphCtx.moveTo(bounds[0] * colInc, equation(bounds[0]) * rowInc);
        for (let i0 = bounds[0]; i0 <= bounds[2]; i0 += 0.05) graphCtx.lineTo(fixI(i0) * colInc, equation(fixI(i0)) * rowInc);
      } catch { }
      graphCtx.stroke();
    }

    graphCtx.resetTransform();
  };

  redraw();

  let [lastMouseX, lastMouseY] = [0, 0];
  let mousedown = false;
  document.addEventListener('mousedown', event => {
    lastMouseX = event.x;
    lastMouseY = event.y;
    mousedown = true;
  });
  document.addEventListener('mouseup', () => mousedown = false);
  document.addEventListener('mousemove', event => {
    if (mousedown) {
      canvasTranslateX += event.x - lastMouseX;
      canvasTranslateY += event.y - lastMouseY;
      lastMouseX = event.x;
      lastMouseY = event.y;
      redraw();
    }
  });
  document.addEventListener('wheel', event => {
    canvasScale *= 1.05 ** -event.deltaY;
    if (canvasScale > 20) canvasScale = 20;
    else if (canvasScale < 0.05) canvasScale = 0.05;
    redraw();
  });

  evalExpression = (exp, options) => {
    exp = exp.replaceAll(/([^0-9).]|^)-([0-9.]+)/g, '$1(0-$2)')
    // for (const [string, replacement] of Object.entries(latexReplacements)) {
    //   let regex = new RegExp(`\\b${string}\\b`, 'gu');
    //   let matches = exp.matchAll(regex);
    //   if (matches == undefined || matches == null) continue;

    //   exp = exp.replaceAll(regex, replacement);
    // }
    exp = exp.replaceAll(latexReplacements.pi, Math.PI).replaceAll(latexReplacements.tau, Math.PI * 2).replaceAll(/\be\b/g, Math.E); // 𝑒

    options = options ?? {};
    options.variables = options.variables ?? true;
    options.functions = options.functions ?? true;
    if (options.variables) {
      let entries = Object.entries(variableMap);
      entries.sort((a, b) => b[0].length - a[0].length);
      for (const [variable, value] of entries) {
        exp = exp.replaceAll(value, value.toString());
      }
    }

    let operate = (a, b, op) => op == '+' ? a + b :
      (op == '-' ? a - b :
        (op == '*' ? a * b :
          (op == '/' ? a / b :
            (op == '^' ? Math.pow(a, b) :
              (op == 'sin(' ? Math.sin(a) :
                (op == 'cos(' ? Math.cos(a) :
                  (op == 'tan(' ? Math.tan(a) :
                    (op == 'asin(' ? Math.asin(a) :
                      (op == 'acos(' ? Math.acos(a) :
                        (op == 'atan(' ? Math.atan(a) :
                          (Object.keys(functionMap).includes(op) && options.functions ? functionMap[op](a) :
                            0)))))))))));

    let precedence = op => op == '+' || op == '-' ? 1 :
      (op == '*' || op == '/' ? 2 :
        (op == '^' ? 3 :
          (op == '(' || op == ')' ? -1 :
            0)));

    let rightAssociative = op => op == '^';
    let isNumber = token => isFinite(parseFloat(token));

    let values = [];
    let ops = [];

    let splitRegex = new RegExp(`([+\\-*/()^]|asin\\(|acos\\(|atan\\(|(?<!a)sin\\(|(?<!a)cos\\(|(?<!a)tan\\(${Object.keys(functionMap).length > 0 ? '|' + Object.keys(functionMap).map(s => s.replaceAll('(', '\\(')).join('|') : ''})`, 'g');
    for (const token of exp.split(splitRegex).filter(s => s.trim().length > 0)) {
      if (isNumber(token)) values.push(parseFloat(token));
      else if (token.endsWith('(')) ops.push(token);
      else if (token == ')') {
        while (ops.length > 0) {
          let op = ops.pop();
          if (op == '(') break;
          else if (op.endsWith('(')) {
            let val1 = values.pop();
            values.push(operate(val1, undefined, op));
            break;
          }

          let val1 = values.pop();
          let val2 = values.pop();
          values.push(operate(val2, val1, op));
        }
      } else {
        while (ops.length > 0 && (precedence(ops[ops.length - 1]) > precedence(token) || (precedence(ops[ops.length - 1]) == precedence(token) && !rightAssociative(token)))) {
          let val1 = values.pop();
          let val2 = values.pop();
          let op = ops.pop();
          values.push(operate(val2, val1, op));
        }

        ops.push(token);
      }
    }

    while (ops.length > 0) {
      let val1 = values.pop();
      let val2 = values.pop();
      let op = ops.pop();
      values.push(operate(val2, val1, op));
    }

    return values[0];
  };

  let variableMap = {};
  let functionMap = {};

  let reEvaluate = () => {
    variableMap = {};
    functionMap = {};

    document.querySelectorAll('.innerEquationInput').forEach(element => {
      if (element.parentElement.parentElement.matches(':last-child')) return;

      /** @type {string} */
      let rawExpression = element.textContent;
      if (rawExpression.length == 0) return;
      if (rawExpression.match(/[a-zA-Z]+=/g)?.length > 0) {
        let variable = rawExpression.match(/[a-zA-Z]+=/g)[0].replace('=', '');
        if (!('x y asin acos atan sin cos tan ' + Object.keys(latexReplacements).join(' ') + ' ').includes(variable + ' ')) variableMap[variable] = evalExpression(rawExpression.replace(/[a-zA-Z]+=/gi, ''), { variables: false });
      } else if (rawExpression.match(/[a-zA-Z]+\([a-zA-Z]+\)=/g)?.length > 0) {
        let funcName = rawExpression.match(/[a-zA-Z]+\([a-zA-Z]\)=/g)[0].split('(')[0];
        let funcVar = rawExpression.match(/[a-zA-Z]+\([a-zA-Z]\)=/g)[0].split(/[()]/g)[1];
        if (!'asin acos atan sin cos tan '.includes(funcName + ' ')) functionMap[funcName + '('] = (x) => evalExpression(rawExpression.split('=')[1].replaceAll(new RegExp('([0-9.]+)' + funcVar, 'g'), '($1*' + funcVar + ')').replaceAll(funcVar, x.toString()));
      }
    });

    graphEquationsYReliant = {};
    graphEquationsXReliant = {};
    graphIdExclusions = [];

    document.querySelectorAll('.innerEquationInput').forEach(element => {
      let equationElement = element.parentElement.parentElement;
      equationElement.classList.remove('hasEquation', 'redEquation', 'blueEquation');

      let solution = equationElement.querySelector('.equationSolution');
      solution.textContent = '';
      solution.style.visibility = '';

      if (equationElement.matches(':last-child')) return;

      /** @type {string} */
      let rawExpression = element.textContent.replaceAll(cursorChar, '');
      if (rawExpression.length == 0) return;

      let text;

      try {
        let notEquation = rawExpression.replaceAll(/[\s\u200B]|[a-zA-Z]+=/gu, '');

        // let cleanText = notEquation.replaceAll(/[a-zA-Z]/g, '');
        let cleanText = notEquation;
        if (rawExpression.match(/[a-zA-Z]+\([a-zA-Z]+\)=/g)?.length > 0) {
          let variable = rawExpression.match(/[a-zA-Z]+\([a-zA-Z]+\)=/g)[0].split(/[()]/g)[1];
          text = '';
          graphEquationsXReliant[element.id] = (x) => -evalExpression(rawExpression.replaceAll(/[a-zA-Z]+\([a-zA-Z]+\)=/g, '').replaceAll(/([0-9.]+)x/g, '($1*x)').replaceAll(variable, x.toString()));
          equationElement.classList.add('hasEquation', 'blueEquation');
        } else if (notEquation.search(/\b[xy]\b/g, '') >= 0) {
          let variable = notEquation[notEquation.search(/\b[xy]\b/g, '')];
          text = '';
          if (rawExpression.startsWith('x=') && variable != 'x') {
            graphEquationsYReliant[element.id] = (y) => evalExpression(notEquation.replaceAll(/([0-9.]+)y/g, '($1*y)').replaceAll(variable, y.toString()));
            equationElement.classList.add('hasEquation', 'redEquation');
          } else if ((rawExpression.startsWith('y=') || !rawExpression.includes('=')) && variable != 'y') {
            graphEquationsXReliant[element.id] = (x) => -evalExpression(notEquation.replaceAll(/([0-9.]+)x/g, '($1*x)').replaceAll(variable, x.toString()));
            equationElement.classList.add('hasEquation', 'blueEquation');
          }
        } else {
          /** @type {number | undefined} */
          let num = evalExpression(cleanText);
          if (num == undefined) return;
          else if (isNaN(num)) text = 'error';
          // else text = isFinite(num) ? (num > 1e13 - 1 ? `${0.01 * Math.round(num * Math.pow(10, 2 - Math.round(Math.log10(num))))} * 10^${Math.round(Math.log10(num))}` : num.toString()) : 'undefined';
          else text = isFinite(num) ? (num.toString().length > 10 ? `${0.01 * Math.round(num * Math.pow(10, 2 - Math.round(Math.log10(num))))}e${Math.round(Math.log10(num))}` : num.toString()) : 'undefined';

          if (isFinite(num)) {
            if (rawExpression.startsWith('x=')) {
              graphEquationsYReliant[element.id] = (x) => num;
              equationElement.classList.add('hasEquation', 'redEquation');
            } else if (rawExpression.startsWith('y=') || rawExpression.match(/[a-zA-Z]+\([a-zA-Z]+\)=/g)?.length > 0) {
              graphEquationsXReliant[element.id] = (y) => -num;
              equationElement.classList.add('hasEquation', 'blueEquation');
            }
          }
        }

      } catch (err) {
        text = 'error';
        console.log(err);
      }

      if (text.trim().length > 0) solution.style.visibility = 'visible';
      solution.textContent = text;
    });

    redraw();
  };

  document.querySelectorAll('.innerEquationInput').forEach(e => e.addEventListener('input', reEvaluate));

  // let cursorBool = true;
  // window.setInterval(() => {
  //   let inputLatex = document.querySelector('.equationInput:focus>.innerEquationInput');
  //   if (inputLatex == null || inputLatex == undefined) return;

  //   let temp = inputLatex.textContent.replaceAll(cursorChar, '');
  //   temp = temp.slice(0, cursorPos) + (cursorBool ? cursorChar : '') + temp.slice(cursorPos);
  //   inputLatex.textContent = temp;
  //   cursorBool = !cursorBool;
  // }, 500);

  // window.setInterval(reEvaluate, 250);

  window.addEventListener('resize', () => {
    graphCanvas.width = graphCanvas.parentElement.offsetWidth;
    graphCanvas.height = graphCanvas.parentElement.offsetHeight;

    graphCtx = graphCanvas.getContext('2d');

    redraw();
  });
});