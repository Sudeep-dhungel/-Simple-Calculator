class SudeepCalc {
    constructor() {
        this.display = document.getElementById('display');
        this.historyBox = document.getElementById('history');
        this.sound = document.getElementById('clickSound');
        this.historyList = document.getElementById('historyList');
        this.historyBox.style.display = "none";

        this.current = '0';
        this.previous = null;
        this.operation = null;
        this.waitingForOperand = false;

        this.soundOn = true;

        this.initButtons();
        this.updateDisplay();
    }

    initButtons() {
        for (let i = 0; i <= 9; i++) {
            document.getElementById(i).onclick = () => this.pressNumber(i);
        }

        document.getElementById('dot').onclick = () => this.pressDot();

        document.getElementById('divide').onclick = () => this.pressOperator('/');
        document.getElementById('multiply').onclick = () => this.pressOperator('*');
        document.getElementById('subtract').onclick = () => this.pressOperator('-');
        document.getElementById('add').onclick = () => this.pressOperator('+');

        document.getElementById('equals').onclick = () => this.equals();
        document.getElementById('ac').onclick = () => this.clear();
        document.getElementById('backspace').onclick = () => this.backspace();
        document.getElementById('sign').onclick = () => this.sign();
        document.getElementById('percent').onclick = () => this.percent();
        document.getElementById('color').onclick = () => this.changeColor();
        document.getElementById('help').onclick = () => this.help();

        document.getElementById('mute').onclick = () => this.toggleSound();
        document.getElementById('themeToggle').onclick = () => this.toggleTheme();

        document.getElementById('clearHistory').onclick = () => this.clearHistory();
    }

    playSound() {
        if (this.soundOn) {
            this.sound.currentTime = 0;
            this.sound.play();
        }
    }

    pressNumber(n) {
        this.playSound();

        if (this.waitingForOperand) {
            this.current = n.toString();
            this.waitingForOperand = false;
        } else {
            this.current = this.current === '0' ? n.toString() : this.current + n;
        }

        this.updateDisplay();
    }

    pressDot() {
        this.playSound();

        if (!this.current.includes('.')) {
            this.current += '.';
        }

        this.updateDisplay();
    }

    pressOperator(op) {
    this.playSound();

    const inputValue = parseFloat(this.current);

    if (this.previous === null) {
        this.previous = inputValue;
    } else if (this.operation) {
        this.performCalculation();
        this.previous = parseFloat(this.current);
    }

    this.operation = op;
    this.waitingForOperand = true;

    // ✅ IMPORTANT FIX: update display immediately
    this.updateDisplay();
    }

    equals() {
        this.playSound();

        if (this.operation === null) return;

        this.performCalculation();

        this.previous = null;
        this.operation = null;
        this.waitingForOperand = true;

        this.updateDisplay();
    }

    performCalculation() {
        let result;
        const prev = this.previous;
        const curr = parseFloat(this.current);

        switch (this.operation) {
            case '+': result = prev + curr; break;
            case '-': result = prev - curr; break;
            case '*': result = prev * curr; break;
            case '/': result = curr === 0 ? 'Error' : prev / curr; break;
        }

        if (result === 'Error' || isNaN(result)) {
            this.current = 'Error';
        } else {
            this.current = result.toString();

            // HISTORY FIXED ✔
            this.addHistory(`${prev} ${this.getSymbol(this.operation)} ${curr} = ${result}`);
        }

        this.updateDisplay();
    }

    addHistory(text) {
        const div = document.createElement('div');
        div.innerText = text;
        this.historyList.prepend(div);
    }

    clear() {
        this.current = '0';
        this.previous = null;
        this.operation = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    }

    backspace() {
        this.current = this.current.length > 1 ? this.current.slice(0, -1) : '0';
        this.updateDisplay();
    }

    sign() {
        this.current = this.current.startsWith('-')
            ? this.current.slice(1)
            : '-' + this.current;

        this.updateDisplay();
    }

    percent() {
        this.current = (parseFloat(this.current) / 100).toString();
        this.updateDisplay();
    }

    changeColor() {
        const colors = ['#00ff00', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24'];
        document.body.style.background = colors[Math.floor(Math.random() * colors.length)];
    }

    help() {
    this.playSound();

    this.historyBox.style.display =
        this.historyBox.style.display === "none" ? "flex" : "none";
    }

    clearHistory() {
    this.historyList.innerHTML = "<p>No history</p>";
    }

    getSymbol(op) {
        switch (op) {
            case '*': return '×';
            case '/': return '÷';
            case '-': return '-';
            case '+': return '+';
        }
    }

    toggleSound() {
        this.soundOn = !this.soundOn;
        document.getElementById('mute').innerText = this.soundOn ? "🔊" : "🔇";
    }

    toggleTheme() {
        document.body.classList.toggle('dark');
    }

    updateDisplay() {
    if (this.current === 'Error') {
        this.display.textContent = 'Error';
        return;
    }

    let text = '';

    if (this.operation !== null && this.previous !== null) {
        if (this.waitingForOperand) {
            // show: 8 *
            text = `${this.previous} ${this.getSymbol(this.operation)}`;
        } else {
            // show: 8 * 7
            text = `${this.previous} ${this.getSymbol(this.operation)} ${this.current}`;
        }
    } else {
        text = this.current;
    }

    this.display.textContent = text;
    }
}

new SudeepCalc();