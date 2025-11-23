const LEVELS = [
  {
    level: 1,
    rowSize: 2,
    colSize: 3,
    ruleSize: 1,
    totalStages: 5,
    rules: [{ name: 'add', selectionWeight: 1, cellWeight: 1 }],
  },
  {
    level: 2,
    rowSize: 2,
    colSize: 4,
    ruleSize: 2,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
    ],
  },
  {
    level: 3,
    rowSize: 3,
    colSize: 5,
    ruleSize: 2,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.5 },
    ],
  },
  {
    level: 4,
    rowSize: 3,
    colSize: 6,
    ruleSize: 3,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
    ],
  },
  {
    level: 5,
    rowSize: 4,
    colSize: 6,
    ruleSize: 3,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
    ],
  },
  {
    level: 6,
    rowSize: 4,
    colSize: 7,
    ruleSize: 3,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'absolute', selectionWeight: 0.5, cellWeight: 0.3 },
    ],
  },
  {
    level: 7,
    rowSize: 4,
    colSize: 7,
    ruleSize: 4,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'absolute', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'modulo', selectionWeight: 0.5, cellWeight: 0.4 },
    ],
  },
  {
    level: 8,
    rowSize: 4,
    colSize: 8,
    ruleSize: 4,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'absolute', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'modulo', selectionWeight: 0.5, cellWeight: 0.4 },
      { name: 'keep-if-gte', selectionWeight: 0.3, cellWeight: 0.2 },
    ],
  },
  {
    level: 9,
    rowSize: 4,
    colSize: 8,
    ruleSize: 4,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'absolute', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'modulo', selectionWeight: 0.5, cellWeight: 0.4 },
      { name: 'keep-if-gte', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'keep-if-lte', selectionWeight: 0.5, cellWeight: 0.3 },
    ],
  },
  {
    level: 10,
    rowSize: 4,
    colSize: 8,
    ruleSize: 4,
    totalStages: 5,
    rules: [
      { name: 'add', selectionWeight: 1, cellWeight: 1 },
      { name: 'subtract', selectionWeight: 1, cellWeight: 1 },
      { name: 'multiply', selectionWeight: 1, cellWeight: 0.8 },
      { name: 'divide', selectionWeight: 1, cellWeight: 0.5 },
      { name: 'skip', selectionWeight: 0.3, cellWeight: 0.2 },
      { name: 'negate', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'absolute', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'modulo', selectionWeight: 0.5, cellWeight: 0.4 },
      { name: 'keep-if-gte', selectionWeight: 0.5, cellWeight: 0.3 },
      { name: 'keep-if-lte', selectionWeight: 0.5, cellWeight: 0.3 },
    ],
  },
];

// 現在のゲーム設定
let CONFIG = null;

// ルールの定義
const RULES = [
  {
    name: 'add',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      state.ans += number;
      state.col++;
    },
  },
  {
    name: 'subtract',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      state.ans -= number;
      state.col++;
    },
  },
  {
    name: 'multiply',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      state.ans *= number;
      state.col++;
    },
  },
  {
    name: 'divide',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      state.ans = Math.floor(state.ans / number);
      state.col++;
    },
  },
  {
    name: 'skip',
    numberRange: { min: 1, max: 2 },
    execute: (state, number) => {
      state.col += number + 1;
    },
  },
  {
    name: 'negate',
    numberRange: null,
    execute: (state) => {
      state.ans = -state.ans;
      state.col++;
    },
  },
  {
    name: 'absolute',
    numberRange: null,
    execute: (state) => {
      state.ans = Math.abs(state.ans);
      state.col++;
    },
  },
  {
    name: 'modulo',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      state.ans %= number;
      state.col++;
    },
  },
  {
    name: 'keep-if-gte',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      if (state.ans < number) {
        state.ans = 0;
      }
      state.col++;
    },
  },
  {
    name: 'keep-if-lte',
    numberRange: { min: 1, max: 9 },
    execute: (state, number) => {
      if (state.ans > number) {
        state.ans = 0;
      }
      state.col++;
    },
  },
];

const ADD_COLOR = 'bg-gray-400';
const COLORS = [
  'bg-red-400',
  'bg-cyan-400',
  'bg-blue-400',
  'bg-orange-400',
  'bg-emerald-400',
  'bg-yellow-400',
  'bg-purple-400',
  'bg-sky-400',
];

// Utilityクラス
class Utility {
  static shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  static weightedRandomSelect(items, weightKey = 'weight') {
    const totalWeight = items.reduce((sum, item) => sum + item[weightKey], 0);
    let random = Math.random() * totalWeight;
    for (const item of items) {
      random -= item[weightKey];
      if (random <= 0) {
        return item;
      }
    }
    return items[items.length - 1];
  }
}

// Ruleクラス
class Rule {
  constructor(ruleData, color, index, cellWeight) {
    this.name = ruleData.name;
    this.numberRange = ruleData.numberRange;
    this.execute = ruleData.execute;
    this.color = color;
    this.index = index;
    this.cellWeight = cellWeight;
  }

  generateNumber() {
    if (!this.numberRange) return null;
    const { min, max } = this.numberRange;
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

// Cellクラス
class Cell {
  constructor(number, rule) {
    this.number = number;
    this.rule = rule;
  }

  get color() {
    return this.rule.color;
  }
}

// Gridクラス
class Grid {
  constructor(rules) {
    this.cells = Array.from({ length: CONFIG.rowSize }, () =>
      Array.from({ length: CONFIG.colSize }, () => {
        const rule = Utility.weightedRandomSelect(rules, 'cellWeight');
        return new Cell(rule.generateNumber(), rule);
      })
    );
  }

  getCell(row, col) {
    return this.cells[row][col];
  }
}

// Stageクラス
class Stage {
  constructor(stageNumber) {
    this.stageNumber = stageNumber;
    this.rules = this.generateRules();
    this.grid = new Grid(this.rules);
    this.selectedCells = new Array(CONFIG.colSize).fill(null);
    this.targetNumber = this.calculateRandomResult();
    this.isCleared = false;
  }

  generateRules() {
    const availableColors = [...COLORS];
    Utility.shuffleArray(availableColors);

    const rules = [];
    const usedRuleNames = new Set();

    // addルールを必ず最初に追加
    const addRuleConfig = CONFIG.rules.find((r) => r.name === 'add');
    const addRuleData = RULES.find((r) => r.name === 'add');
    rules.push(new Rule(addRuleData, ADD_COLOR, 0, addRuleConfig.cellWeight));
    usedRuleNames.add('add');

    // 残りのルールを選択
    for (let i = 1; i < CONFIG.ruleSize; i++) {
      let selectedRuleConfig;
      let attempts = 0;
      do {
        selectedRuleConfig = Utility.weightedRandomSelect(CONFIG.rules, 'selectionWeight');
        attempts++;
      } while (usedRuleNames.has(selectedRuleConfig.name) && attempts < 100);

      usedRuleNames.add(selectedRuleConfig.name);
      const ruleData = RULES.find((r) => r.name === selectedRuleConfig.name);
      const color = availableColors[i % availableColors.length];

      rules.push(new Rule(ruleData, color, i, selectedRuleConfig.cellWeight));
    }

    Utility.shuffleArray(rules);
    return rules;
  }

  calculateRandomResult() {
    const randomSelection = Array.from({ length: CONFIG.colSize }, () => Math.floor(Math.random() * CONFIG.rowSize));
    return this.calculateResult(randomSelection);
  }

  calculateResult(selection) {
    const state = { ans: 0, col: 0 };
    while (state.col < CONFIG.colSize) {
      const cell = this.grid.getCell(selection[state.col], state.col);
      cell.rule.execute(state, cell.number);
    }
    return state.ans;
  }

  selectCell(col, row) {
    this.selectedCells[col] = row;
  }

  getCurrentResult() {
    return this.selectedCells.every((cell) => cell !== null) ? this.calculateResult(this.selectedCells) : '-';
  }

  checkWin() {
    if (this.isCleared) return false;
    const result = this.getCurrentResult();
    if (result !== '-' && result === this.targetNumber) {
      this.isCleared = true;
      return true;
    }
    return false;
  }
}

// GameManagerクラス
class GameManager {
  constructor() {
    this.currentStageNumber = 1;
    this.currentStage = null;
    this.ui = new UIManager(this);
  }

  startNewGame(level) {
    CONFIG = LEVELS[level - 1];
    this.currentStageNumber = 1;
    this.ui.showScreen('gameScreen');
    this.loadStage();
  }

  loadStage() {
    this.currentStage = new Stage(this.currentStageNumber);
    this.ui.renderStage(this.currentStage);
  }

  selectCell(col, row) {
    if (!this.currentStage || this.currentStage.isCleared) {
      return;
    }

    this.currentStage.selectCell(col, row);
    this.ui.updateCellSelection(col, row);
    this.ui.updateResult(this.currentStage.getCurrentResult());

    if (this.currentStage.checkWin()) {
      this.onStageCleared();
    }
  }

  onStageCleared() {
    this.ui.showWinButton();
  }

  nextStage() {
    this.currentStageNumber++;
    this.loadStage();
  }
}

// UIManagerクラス
class UIManager {
  constructor(gameManager) {
    this.gameManager = gameManager;
    this.elements = {
      currentStage: document.getElementById('currentStage'),
      totalStages: document.getElementById('totalStages'),
      targetNumber: document.getElementById('targetNumber'),
      currentResult: document.getElementById('currentResult'),
      gridContainer: document.getElementById('gridContainer'),
      nextStageBtn: document.getElementById('nextStageBtn'),
    };
    this.initEventListeners();
  }

  initEventListeners() {
    // レベル選択ボタン
    for (let i = 1; i <= 10; i++) {
      const btn = document.getElementById(`level${i}Btn`);
      if (btn) {
        btn.addEventListener('click', () => this.gameManager.startNewGame(i));
      }
    }

    document.getElementById('nextStageBtn').addEventListener('click', () => {
      if (this.gameManager.currentStageNumber < CONFIG.totalStages) {
        this.gameManager.nextStage();
      } else {
        this.showScreen('clearScreen');
      }
    });
    document.getElementById('retryGameBtn').addEventListener('click', () => this.showScreen('titleScreen'));
  }

  showScreen(screenId) {
    document.querySelectorAll('body > div').forEach((screen) => screen.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
  }

  renderStage(stage) {
    this.elements.currentStage.textContent = stage.stageNumber;
    this.elements.totalStages.textContent = CONFIG.totalStages;
    this.elements.targetNumber.textContent = stage.targetNumber;
    this.elements.currentResult.textContent = '-';
    this.elements.nextStageBtn.classList.add('opacity-0', 'pointer-events-none');
    this.elements.nextStageBtn.classList.remove('opacity-100', 'pointer-events-auto');
    this.renderGrid(stage);
  }

  renderGrid(stage) {
    this.elements.gridContainer.innerHTML = '';
    for (let row = 0; row < CONFIG.rowSize; row++) {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'flex gap-2 justify-center';
      rowDiv.dataset.row = row;

      for (let col = 0; col < CONFIG.colSize; col++) {
        rowDiv.appendChild(this.createCellElement(stage.grid.getCell(row, col), col, row, stage));
      }
      this.elements.gridContainer.appendChild(rowDiv);
    }
  }

  createCellElement(cell, col, row, stage) {
    const cellDiv = document.createElement('div');
    cellDiv.className = `w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-3xl md:text-4xl font-bold text-white cursor-pointer transition-all duration-300 border-4 border-transparent shadow-md hover:scale-102 ${cell.color}`;
    cellDiv.style.textShadow = '1px 1px 2px rgba(0, 0, 0, 0.3)';
    cellDiv.textContent = cell.number ?? '●';
    cellDiv.dataset.col = col;
    cellDiv.dataset.row = row;

    if (stage.selectedCells[col] === row) {
      cellDiv.classList.remove('hover:scale-102');
      cellDiv.classList.add('!border-gray-900');
    }

    const handleSelect = () => this.gameManager.selectCell(col, row);
    cellDiv.addEventListener('click', handleSelect);
    cellDiv.addEventListener('touchstart', handleSelect, { passive: true });
    return cellDiv;
  }

  updateCellSelection(col, row) {
    document.querySelectorAll(`[data-col="${col}"]`).forEach((cell) => {
      cell.classList.remove('!border-gray-900');
      cell.classList.add('hover:scale-102');
    });
    const selectedCell = document.querySelector(`[data-col="${col}"][data-row="${row}"]`);
    if (selectedCell) {
      selectedCell.classList.remove('hover:scale-102');
      selectedCell.classList.add('!border-gray-900');
    }
  }

  updateResult(result) {
    this.elements.currentResult.textContent = result;
  }

  showWinButton() {
    this.elements.nextStageBtn.classList.remove('opacity-0', 'pointer-events-none');
    this.elements.nextStageBtn.classList.add('opacity-100', 'pointer-events-auto');
  }
}

// ゲーム開始
const game = new GameManager();
game.ui.showScreen('titleScreen');
