// WEB DEVELOPMENT EXAMPLES ⚡🌐
// Comprehensive JavaScript/TypeScript for mini model training 🤖📚

// ============================================
// 1. MODERN JAVASCRIPT FEATURES 🚀✨
// ============================================

// ES6+ Features with Emojis! 🎯
const emojiGreeting = (name, emoji = "👋") => {
    return `${emoji} Hello, ${name}! Welcome to JavaScript! ✨`;
};

// Destructuring with emoji objects! 📦➡️🎁
const emojiUser = {
    name: "Alex",
    age: 25,
    favoriteEmojis: ["🚀", "💻", "🎯", "✨"],
    status: "coding",
    mood: "excited 🤩"
};

const { name, favoriteEmojis, mood } = emojiUser;
console.log(`👤 ${name} loves: ${favoriteEmojis.join(' ')} and is feeling ${mood}`);

// Spread operator magic! ✨📤
const moreEmojis = ["🌟", "💫", "🎉"];
const allEmojis = [...favoriteEmojis, ...moreEmojis];
console.log(`🎁 All emojis: ${allEmojis.join(' ')}`);

// Template literals with expressions! 📝⚡
const createEmojiCard = (user) => `
🎴 ═══════════════════════
👤 Name: ${user.name}
🎂 Age: ${user.age}
${user.status === "coding" ? "💻" : "😴"} Status: ${user.status}
❤️ Favorite: ${user.favoriteEmojis[0]}
🎯 Total Emojis: ${user.favoriteEmojis.length}
═══════════════════════ ✨
`;

console.log(createEmojiCard(emojiUser));

// ============================================
// 2. ASYNC/AWAIT & PROMISES 🔄⏰
// ============================================

// Simulated API calls with emojis! 📡✨
class EmojiAPI {
    constructor() {
        this.emojis = {
            "happy": ["😊", "😄", "🥰", "😁", "🤩"],
            "sad": ["😢", "😭", "😞", "💔", "😿"],
            "love": ["❤️", "💕", "💖", "💗", "🥰"],
            "party": ["🎉", "🥳", "🎊", "🍾", "🎈"],
            "tech": ["💻", "📱", "⚡", "🚀", "🔧"]
        };
        this.requestCount = 0;
    }

    // Simulate network delay with random timing! ⏰🎲
    async delay(ms = null) {
        const delayTime = ms || Math.random() * 1000 + 500;
        await new Promise(resolve => setTimeout(resolve, delayTime));
    }

    // Get emojis by category! 📂➡️😊
    async getEmojisByCategory(category) {
        this.requestCount++;
        console.log(`📡 API Request #${this.requestCount}: Fetching ${category} emojis...`);
        
        await this.delay();

        if (!this.emojis[category]) {
            throw new Error(`❌ Category '${category}' not found! Available: ${Object.keys(this.emojis).join(', ')}`);
        }

        const result = {
            category,
            emojis: this.emojis[category],
            count: this.emojis[category].length,
            timestamp: new Date().toISOString(),
            requestId: this.requestCount,
            message: `✅ Found ${this.emojis[category].length} ${category} emojis! 🎯`
        };

        console.log(`📦 API Response #${this.requestCount}: ${result.message}`);
        return result;
    }

    // Get random emoji from any category! 🎲✨
    async getRandomEmoji() {
        this.requestCount++;
        console.log(`🎲 Random emoji request #${this.requestCount}...`);
        
        await this.delay(300);
        
        const categories = Object.keys(this.emojis);
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const categoryEmojis = this.emojis[randomCategory];
        const randomEmoji = categoryEmojis[Math.floor(Math.random() * categoryEmojis.length)];
        
        const result = {
            emoji: randomEmoji,
            category: randomCategory,
            surprise: "🎁",
            message: `🎲 Random ${randomCategory} emoji: ${randomEmoji} ✨`
        };

        console.log(`🎁 Random result: ${result.message}`);
        return result;
    }

    // Batch request multiple categories! 📦📦📦
    async getBatchEmojis(categories) {
        console.log(`📦 Batch request for: ${categories.join(', ')} ⚡`);
        
        const promises = categories.map(category => 
            this.getEmojisByCategory(category).catch(error => ({
                category,
                error: error.message,
                emojis: [],
                count: 0
            }))
        );

        const results = await Promise.all(promises);
        
        const summary = {
            totalCategories: categories.length,
            successful: results.filter(r => !r.error).length,
            failed: results.filter(r => r.error).length,
            totalEmojis: results.reduce((sum, r) => sum + r.count, 0),
            timestamp: new Date().toISOString()
        };

        return { summary, results };
    }
}

// Demo async functions! 🎪⚡
async function demoAsyncOperations() {
    const api = new EmojiAPI();
    
    console.log("🚀 Starting Async Demo! ⚡\n");

    try {
        // Single requests
        const happyEmojis = await api.getEmojisByCategory("happy");
        console.log(`😊 Happy emojis: ${happyEmojis.emojis.join(' ')}\n`);

        const randomEmoji = await api.getRandomEmoji();
        console.log(`🎲 Got random emoji: ${randomEmoji.emoji} from ${randomEmoji.category}\n`);

        // Batch request
        const batchResults = await api.getBatchEmojis(["love", "party", "tech", "nonexistent"]);
        console.log("📦 Batch Results Summary:");
        console.log(`✅ Successful: ${batchResults.summary.successful}`);
        console.log(`❌ Failed: ${batchResults.summary.failed}`);
        console.log(`🎯 Total emojis: ${batchResults.summary.totalEmojis}\n`);

        // Error handling demo
        try {
            await api.getEmojisByCategory("invalid");
        } catch (error) {
            console.log(`🚫 Caught error: ${error.message}\n`);
        }

    } catch (error) {
        console.error(`💥 Unexpected error: ${error.message}`);
    }

    console.log("✨ Async demo completed! 🎉");
}

// ============================================
// 3. DOM MANIPULATION & EVENTS 🎨📱
// ============================================

// Interactive Emoji Counter Component! 🧮✨
class EmojiCounter {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.count = 0;
        this.emoji = "😊";
        this.history = [];
        this.render();
        this.attachEventListeners();
    }

    // Render the component! 🎨📱
    render() {
        this.container.innerHTML = `
            <div class="emoji-counter">
                <h2>🧮 Emoji Counter ✨</h2>
                <div class="emoji-display">
                    <span class="big-emoji">${this.emoji}</span>
                    <span class="count">${this.count}</span>
                </div>
                <div class="controls">
                    <button id="increment" class="btn btn-primary">➕ Add</button>
                    <button id="decrement" class="btn btn-secondary">➖ Subtract</button>
                    <button id="reset" class="btn btn-warning">🔄 Reset</button>
                    <button id="random-emoji" class="btn btn-fun">🎲 Random Emoji</button>
                </div>
                <div class="emoji-selector">
                    <h3>Choose Emoji: 🎯</h3>
                    <div class="emoji-options">
                        ${"😊😢🤩😍🥳🚀💻🎯✨🌟".split('').map(e => 
                            `<button class="emoji-btn" data-emoji="${e}">${e}</button>`
                        ).join('')}
                    </div>
                </div>
                <div class="history">
                    <h3>📊 History:</h3>
                    <div class="history-list">${this.renderHistory()}</div>
                </div>
            </div>
        `;
        this.updateStyles();
    }

    // Add CSS styles! 🎨💅
    updateStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .emoji-counter {
                max-width: 500px;
                margin: 20px auto;
                padding: 20px;
                border: 2px solid #ff6b6b;
                border-radius: 15px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                font-family: 'Arial', sans-serif;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            }
            .emoji-display {
                margin: 20px 0;
                padding: 20px;
                background: rgba(255,255,255,0.1);
                border-radius: 10px;
            }
            .big-emoji {
                font-size: 4em;
                margin-right: 20px;
            }
            .count {
                font-size: 3em;
                font-weight: bold;
                color: #ffeb3b;
                text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
            }
            .controls {
                margin: 20px 0;
            }
            .btn {
                margin: 5px;
                padding: 10px 20px;
                border: none;
                border-radius: 25px;
                font-size: 1em;
                cursor: pointer;
                transition: transform 0.2s, box-shadow 0.2s;
            }
            .btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            }
            .btn-primary { background: #4CAF50; color: white; }
            .btn-secondary { background: #ff6b6b; color: white; }
            .btn-warning { background: #ff9800; color: white; }
            .btn-fun { background: #9c27b0; color: white; }
            .emoji-options {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 10px;
                margin: 10px 0;
            }
            .emoji-btn {
                font-size: 2em;
                border: 2px solid transparent;
                background: rgba(255,255,255,0.1);
                border-radius: 10px;
                cursor: pointer;
                transition: all 0.3s;
            }
            .emoji-btn:hover {
                border-color: #ffeb3b;
                transform: scale(1.2);
            }
            .history-list {
                max-height: 100px;
                overflow-y: auto;
                background: rgba(0,0,0,0.2);
                border-radius: 5px;
                padding: 10px;
                margin-top: 10px;
            }
        `;
        document.head.appendChild(style);
    }

    // Attach event listeners! 👂⚡
    attachEventListeners() {
        // Control buttons
        this.container.querySelector('#increment').addEventListener('click', (e) => {
            this.increment();
            this.addToHistory('increment', 1);
            this.animateButton(e.target);
        });

        this.container.querySelector('#decrement').addEventListener('click', (e) => {
            this.decrement();
            this.addToHistory('decrement', -1);
            this.animateButton(e.target);
        });

        this.container.querySelector('#reset').addEventListener('click', (e) => {
            const oldCount = this.count;
            this.reset();
            this.addToHistory('reset', -oldCount);
            this.animateButton(e.target);
        });

        this.container.querySelector('#random-emoji').addEventListener('click', (e) => {
            this.randomEmoji();
            this.addToHistory('random_emoji', 0);
            this.animateButton(e.target);
        });

        // Emoji selector buttons
        this.container.querySelectorAll('.emoji-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const newEmoji = e.target.dataset.emoji;
                this.changeEmoji(newEmoji);
                this.addToHistory('change_emoji', 0, newEmoji);
                this.animateButton(e.target);
            });
        });

        // Keyboard shortcuts! ⌨️✨
        document.addEventListener('keydown', (e) => {
            if (e.target.closest('.emoji-counter')) {
                switch(e.key) {
                    case '+':
                    case '=':
                        this.increment();
                        this.addToHistory('keyboard_increment', 1);
                        break;
                    case '-':
                        this.decrement();
                        this.addToHistory('keyboard_decrement', -1);
                        break;
                    case '0':
                        this.reset();
                        this.addToHistory('keyboard_reset', -this.count);
                        break;
                    case 'r':
                        this.randomEmoji();
                        this.addToHistory('keyboard_random', 0);
                        break;
                }
                this.render();
            }
        });
    }

    // Counter operations! ➕➖🔄
    increment() {
        this.count++;
        this.updateDisplay();
    }

    decrement() {
        this.count = Math.max(0, this.count - 1);
        this.updateDisplay();
    }

    reset() {
        this.count = 0;
        this.updateDisplay();
    }

    changeEmoji(newEmoji) {
        this.emoji = newEmoji;
        this.updateDisplay();
    }

    randomEmoji() {
        const emojis = ["😊", "😢", "🤩", "😍", "🥳", "🚀", "💻", "🎯", "✨", "🌟", "🎉", "💖", "🔥", "⚡", "🎪"];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        this.changeEmoji(randomEmoji);
    }

    // Update display with animations! 🎨⚡
    updateDisplay() {
        const emojiDisplay = this.container.querySelector('.big-emoji');
        const countDisplay = this.container.querySelector('.count');
        
        if (emojiDisplay) emojiDisplay.textContent = this.emoji;
        if (countDisplay) {
            countDisplay.textContent = this.count;
            
            // Flash animation for count change! ✨
            countDisplay.style.transform = 'scale(1.2)';
            countDisplay.style.color = '#ffeb3b';
            setTimeout(() => {
                countDisplay.style.transform = 'scale(1)';
                countDisplay.style.color = '#ffeb3b';
            }, 200);
        }
    }

    // Add to history! 📚⏰
    addToHistory(action, change, emoji = null) {
        const historyItem = {
            action,
            change,
            emoji: emoji || this.emoji,
            count: this.count,
            timestamp: new Date().toLocaleTimeString()
        };
        
        this.history.unshift(historyItem);
        if (this.history.length > 10) this.history.pop(); // Keep last 10
        
        const historyList = this.container.querySelector('.history-list');
        if (historyList) historyList.innerHTML = this.renderHistory();
    }

    // Render history! 📊📜
    renderHistory() {
        if (this.history.length === 0) {
            return '<p>📭 No actions yet! Start clicking! 🖱️</p>';
        }
        
        return this.history.map(item => {
            const actionEmojis = {
                increment: '➕', decrement: '➖', reset: '🔄',
                random_emoji: '🎲', change_emoji: '🎯',
                keyboard_increment: '⌨️➕', keyboard_decrement: '⌨️➖',
                keyboard_reset: '⌨️🔄', keyboard_random: '⌨️🎲'
            };
            
            const actionEmoji = actionEmojis[item.action] || '❓';
            const changeText = item.change !== 0 ? ` (${item.change > 0 ? '+' : ''}${item.change})` : '';
            
            return `<div>
                ${actionEmoji} ${item.emoji} → ${item.count}${changeText} 
                <small>[${item.timestamp}]</small>
            </div>`;
        }).join('');
    }

    // Button animation! 🎨⚡
    animateButton(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    }
}

// ============================================
// 4. MODERN FRAMEWORKS SIMULATION 🎭⚛️
// ============================================

// Simple React-like component system! ⚛️✨
class ComponentSystem {
    constructor() {
        this.components = new Map();
        this.globalState = {};
        this.subscribers = new Set();
    }

    // Register a component! 📝⚛️
    registerComponent(name, componentClass) {
        this.components.set(name, componentClass);
        console.log(`⚛️ Registered component: ${name} ✅`);
    }

    // Create component instance! 🏭✨
    createComponent(name, props = {}, containerId) {
        const ComponentClass = this.components.get(name);
        if (!ComponentClass) {
            throw new Error(`❌ Component '${name}' not found! Available: ${Array.from(this.components.keys()).join(', ')}`);
        }

        const instance = new ComponentClass(props, this);
        if (containerId) {
            const container = document.getElementById(containerId);
            if (container) {
                instance.mount(container);
            }
        }

        return instance;
    }

    // Global state management! 🌐📊
    setState(key, value) {
        const oldValue = this.globalState[key];
        this.globalState[key] = value;
        
        // Notify subscribers of state change! 📢
        this.subscribers.forEach(callback => {
            callback(key, value, oldValue);
        });
        
        console.log(`🌐 State updated: ${key} = ${JSON.stringify(value)}`);
    }

    getState(key) {
        return this.globalState[key];
    }

    // Subscribe to state changes! 📡👂
    subscribe(callback) {
        this.subscribers.add(callback);
        return () => this.subscribers.delete(callback); // Return unsubscribe function
    }
}

// Base Component class! 🧩⚛️
class Component {
    constructor(props = {}, system = null) {
        this.props = props;
        this.state = {};
        this.system = system;
        this.container = null;
        this.eventListeners = [];
    }

    // Set local component state! 📊🏠
    setState(newState) {
        const oldState = { ...this.state };
        this.state = { ...this.state, ...newState };
        this.onStateChange(oldState, this.state);
        this.render();
    }

    // Override in subclasses! 🎨
    render() {
        return '<div>🧩 Base Component</div>';
    }

    // Mount component to DOM! 🔗🌐
    mount(container) {
        this.container = container;
        this.updateDOM();
        this.attachEventListeners();
        this.onMount();
        console.log(`🔗 Component mounted to DOM! ✅`);
    }

    // Update DOM with render result! 🔄🎨
    updateDOM() {
        if (this.container) {
            this.container.innerHTML = this.render();
        }
    }

    // Lifecycle methods! 🔄⚡
    onMount() {} // Override in subclasses
    onStateChange(oldState, newState) {} // Override in subclasses
    onUnmount() {} // Override in subclasses

    // Event handling! 👂⚡
    addEventListener(selector, event, handler) {
        const elements = this.container.querySelectorAll(selector);
        elements.forEach(element => {
            element.addEventListener(event, handler);
            this.eventListeners.push({ element, event, handler });
        });
    }

    attachEventListeners() {} // Override in subclasses

    // Cleanup! 🧹✨
    unmount() {
        this.eventListeners.forEach(({ element, event, handler }) => {
            element.removeEventListener(event, handler);
        });
        this.eventListeners = [];
        this.onUnmount();
        if (this.container) {
            this.container.innerHTML = '';
        }
        console.log(`🧹 Component unmounted! ✅`);
    }
}

// Emoji Todo Component! 📝✨
class EmojiTodoComponent extends Component {
    constructor(props, system) {
        super(props, system);
        this.state = {
            todos: [
                { id: 1, text: "Learn JavaScript", completed: false, emoji: "📚" },
                { id: 2, text: "Build awesome apps", completed: false, emoji: "🚀" },
                { id: 3, text: "Master coding", completed: false, emoji: "💪" }
            ],
            newTodoText: "",
            filter: "all" // all, active, completed
        };
        this.nextId = 4;
    }

    render() {
        const { todos, filter } = this.state;
        const filteredTodos = this.getFilteredTodos();
        const completedCount = todos.filter(t => t.completed).length;
        
        return `
            <div class="emoji-todo-app">
                <h1>📝 Emoji Todo App ✨</h1>
                
                <div class="todo-input">
                    <input 
                        type="text" 
                        id="new-todo" 
                        placeholder="What needs to be done? 🤔"
                        value="${this.state.newTodoText}"
                    />
                    <button id="add-todo" class="btn-primary">➕ Add</button>
                </div>

                <div class="todo-filters">
                    <button class="filter-btn ${filter === 'all' ? 'active' : ''}" data-filter="all">
                        📋 All (${todos.length})
                    </button>
                    <button class="filter-btn ${filter === 'active' ? 'active' : ''}" data-filter="active">
                        ⏳ Active (${todos.length - completedCount})
                    </button>
                    <button class="filter-btn ${filter === 'completed' ? 'active' : ''}" data-filter="completed">
                        ✅ Completed (${completedCount})
                    </button>
                </div>

                <div class="todo-list">
                    ${filteredTodos.length === 0 ? 
                        `<div class="empty-state">
                            ${filter === 'all' ? '📭 No todos yet! Add one above! ⬆️' : 
                              filter === 'active' ? '🎉 All tasks completed! Great job! 🌟' :
                              '📝 No completed tasks yet! Keep working! 💪'}
                        </div>` :
                        filteredTodos.map(todo => `
                            <div class="todo-item ${todo.completed ? 'completed' : ''}">
                                <button class="toggle-btn" data-id="${todo.id}">
                                    ${todo.completed ? '✅' : '⭕'}
                                </button>
                                <span class="todo-emoji">${todo.emoji}</span>
                                <span class="todo-text">${todo.text}</span>
                                <button class="delete-btn" data-id="${todo.id}">🗑️</button>
                            </div>
                        `).join('')
                    }
                </div>

                <div class="todo-stats">
                    📊 Progress: ${completedCount}/${todos.length} completed 
                    ${todos.length > 0 ? `(${Math.round(completedCount/todos.length*100)}%)` : ''}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${todos.length > 0 ? (completedCount/todos.length*100) : 0}%"></div>
                    </div>
                </div>

                ${completedCount > 0 ? 
                    '<button id="clear-completed" class="btn-warning">🧹 Clear Completed</button>' : 
                    ''
                }
            </div>
        `;
    }

    getFilteredTodos() {
        const { todos, filter } = this.state;
        switch (filter) {
            case 'active':
                return todos.filter(t => !t.completed);
            case 'completed':
                return todos.filter(t => t.completed);
            default:
                return todos;
        }
    }

    attachEventListeners() {
        // Add new todo
        this.addEventListener('#add-todo', 'click', () => this.addTodo());
        this.addEventListener('#new-todo', 'keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        this.addEventListener('#new-todo', 'input', (e) => {
            this.setState({ newTodoText: e.target.value });
        });

        // Toggle todo completion
        this.addEventListener('.toggle-btn', 'click', (e) => {
            const id = parseInt(e.target.dataset.id);
            this.toggleTodo(id);
        });

        // Delete todo
        this.addEventListener('.delete-btn', 'click', (e) => {
            const id = parseInt(e.target.dataset.id);
            this.deleteTodo(id);
        });

        // Filter buttons
        this.addEventListener('.filter-btn', 'click', (e) => {
            const filter = e.target.dataset.filter;
            this.setState({ filter });
        });

        // Clear completed
        this.addEventListener('#clear-completed', 'click', () => {
            this.clearCompleted();
        });
    }

    addTodo() {
        const text = this.state.newTodoText.trim();
        if (!text) return;

        const emojis = ["📚", "🚀", "💪", "🎯", "✨", "🌟", "🎉", "💖", "🔥", "⚡"];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

        const newTodo = {
            id: this.nextId++,
            text,
            completed: false,
            emoji: randomEmoji
        };

        this.setState({
            todos: [...this.state.todos, newTodo],
            newTodoText: ""
        });

        console.log(`➕ Added todo: ${randomEmoji} ${text}`);
    }

    toggleTodo(id) {
        const todos = this.state.todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        this.setState({ todos });

        const todo = todos.find(t => t.id === id);
        console.log(`${todo.completed ? '✅' : '⭕'} Toggled: ${todo.emoji} ${todo.text}`);
    }

    deleteTodo(id) {
        const todo = this.state.todos.find(t => t.id === id);
        const todos = this.state.todos.filter(t => t.id !== id);
        this.setState({ todos });
        console.log(`🗑️ Deleted: ${todo.emoji} ${todo.text}`);
    }

    clearCompleted() {
        const completedCount = this.state.todos.filter(t => t.completed).length;
        const todos = this.state.todos.filter(t => !t.completed);
        this.setState({ todos });
        console.log(`🧹 Cleared ${completedCount} completed todos!`);
    }

    onMount() {
        console.log("📝 Todo app mounted! Ready to manage tasks! ✨");
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .emoji-todo-app {
                max-width: 600px;
                margin: 20px auto;
                padding: 20px;
                font-family: 'Arial', sans-serif;
                background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%);
                border-radius: 15px;
                color: white;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }
            .todo-input {
                display: flex;
                gap: 10px;
                margin: 20px 0;
            }
            .todo-input input {
                flex: 1;
                padding: 15px;
                border: none;
                border-radius: 25px;
                font-size: 1em;
                outline: none;
            }
            .btn-primary, .btn-warning {
                padding: 15px 25px;
                border: none;
                border-radius: 25px;
                cursor: pointer;
                font-size: 1em;
                transition: transform 0.2s;
            }
            .btn-primary { background: #00b894; color: white; }
            .btn-warning { background: #fdcb6e; color: #333; }
            .btn-primary:hover, .btn-warning:hover {
                transform: translateY(-2px);
            }
            .todo-filters {
                display: flex;
                gap: 10px;
                margin: 20px 0;
                justify-content: center;
            }
            .filter-btn {
                padding: 10px 20px;
                border: 2px solid transparent;
                background: rgba(255,255,255,0.1);
                color: white;
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.3s;
            }
            .filter-btn.active {
                border-color: #fdcb6e;
                background: rgba(253,203,110,0.2);
            }
            .todo-item {
                display: flex;
                align-items: center;
                gap: 15px;
                padding: 15px;
                margin: 10px 0;
                background: rgba(255,255,255,0.1);
                border-radius: 10px;
                transition: all 0.3s;
            }
            .todo-item.completed {
                opacity: 0.6;
                text-decoration: line-through;
            }
            .todo-item:hover {
                background: rgba(255,255,255,0.2);
                transform: translateX(5px);
            }
            .toggle-btn, .delete-btn {
                background: none;
                border: none;
                font-size: 1.5em;
                cursor: pointer;
                transition: transform 0.2s;
            }
            .toggle-btn:hover, .delete-btn:hover {
                transform: scale(1.2);
            }
            .todo-emoji {
                font-size: 1.5em;
            }
            .todo-text {
                flex: 1;
                font-size: 1.1em;
            }
            .empty-state {
                text-align: center;
                padding: 40px;
                opacity: 0.7;
                font-style: italic;
            }
            .todo-stats {
                margin: 20px 0;
                text-align: center;
            }
            .progress-bar {
                width: 100%;
                height: 10px;
                background: rgba(255,255,255,0.2);
                border-radius: 5px;
                margin: 10px 0;
                overflow: hidden;
            }
            .progress-fill {
                height: 100%;
                background: #00b894;
                transition: width 0.3s;
                border-radius: 5px;
            }
        `;
        document.head.appendChild(style);
    }
}

// ============================================
// 5. TESTING & VALIDATION 🧪✅
// ============================================

// Simple testing framework with emojis! 🧪🔍
class EmojiTestFramework {
    constructor() {
        this.tests = [];
        this.results = {
            passed: 0,
            failed: 0,
            total: 0
        };
    }

    // Add a test case! 📝🧪
    test(description, testFunction) {
        this.tests.push({ description, testFunction });
        return this;
    }

    // Assertion helpers! ✅❌
    expect(actual) {
        return {
            toBe: (expected) => {
                if (actual === expected) {
                    return { passed: true, message: `✅ Expected ${actual} to be ${expected}` };
                } else {
                    return { passed: false, message: `❌ Expected ${actual} to be ${expected}, but got ${actual}` };
                }
            },
            toEqual: (expected) => {
                if (JSON.stringify(actual) === JSON.stringify(expected)) {
                    return { passed: true, message: `✅ Objects are equal` };
                } else {
                    return { passed: false, message: `❌ Objects are not equal` };
                }
            },
            toContain: (expected) => {
                if (Array.isArray(actual) && actual.includes(expected)) {
                    return { passed: true, message: `✅ Array contains ${expected}` };
                } else if (typeof actual === 'string' && actual.includes(expected)) {
                    return { passed: true, message: `✅ String contains "${expected}"` };
                } else {
                    return { passed: false, message: `❌ Does not contain ${expected}` };
                }
            },
            toBeGreaterThan: (expected) => {
                if (actual > expected) {
                    return { passed: true, message: `✅ ${actual} is greater than ${expected}` };
                } else {
                    return { passed: false, message: `❌ ${actual} is not greater than ${expected}` };
                }
            }
        };
    }

    // Run all tests! 🏃‍♂️🧪
    async run() {
        console.log("🧪 Starting Emoji Test Suite! 🚀\n");
        console.log("=" * 50);

        this.results = { passed: 0, failed: 0, total: 0 };

        for (let i = 0; i < this.tests.length; i++) {
            const { description, testFunction } = this.tests[i];
            this.results.total++;

            console.log(`\n🔍 Test ${i + 1}: ${description}`);

            try {
                const result = await testFunction(this);
                
                if (result && result.passed === false) {
                    this.results.failed++;
                    console.log(`  ${result.message}`);
                } else {
                    this.results.passed++;
                    console.log(`  ✅ Test passed!`);
                }
            } catch (error) {
                this.results.failed++;
                console.log(`  💥 Test threw error: ${error.message}`);
            }
        }

        this.printSummary();
        return this.results;
    }

    // Print test summary! 📊🎯
    printSummary() {
        console.log("\n" + "=" * 50);
        console.log("📊 TEST RESULTS SUMMARY:");
        console.log(`✅ Passed: ${this.results.passed}`);
        console.log(`❌ Failed: ${this.results.failed}`);
        console.log(`📋 Total: ${this.results.total}`);
        
        const successRate = Math.round((this.results.passed / this.results.total) * 100);
        console.log(`🎯 Success Rate: ${successRate}%`);

        if (this.results.failed === 0) {
            console.log("🎉 ALL TESTS PASSED! EXCELLENT! 🌟");
        } else {
            console.log(`⚠️ ${this.results.failed} test(s) failed. Review and fix! 🔧`);
        }
    }
}

// Demo tests! 🧪📋
async function runDemoTests() {
    const testSuite = new EmojiTestFramework();

    testSuite
        .test("Basic arithmetic works", (framework) => {
            const result = 2 + 2;
            return framework.expect(result).toBe(4);
        })
        .test("String contains emoji", (framework) => {
            const text = "Hello 🌍 World!";
            return framework.expect(text).toContain("🌍");
        })
        .test("Array includes expected emoji", (framework) => {
            const emojis = ["😊", "🚀", "💻", "✨"];
            return framework.expect(emojis).toContain("🚀");
        })
        .test("Async API simulation", async (framework) => {
            const api = new EmojiAPI();
            const result = await api.getRandomEmoji();
            return framework.expect(result.emoji).toBeGreaterThan("");
        })
        .test("Component system works", (framework) => {
            const system = new ComponentSystem();
            system.setState("test", "🎯");
            return framework.expect(system.getState("test")).toBe("🎯");
        });

    return await testSuite.run();
}

// ============================================
// 6. MAIN DEMO RUNNER 🎪🚀
// ============================================

async function runAllWebDemos() {
    console.log("🌐 STARTING WEB DEVELOPMENT DEMOS! 🚀\n");

    // 1. Basic JavaScript features
    console.log("⚡ JavaScript Features Demo:");
    console.log(emojiGreeting("Developer", "👨‍💻"));
    
    // 2. Async operations
    console.log("\n📡 Running Async Demo:");
    await demoAsyncOperations();

    // 3. Component system demo
    console.log("\n⚛️ Component System Demo:");
    const system = new ComponentSystem();
    system.registerComponent('EmojiTodo', EmojiTodoComponent);
    
    // Set up global state
    system.setState('theme', 'dark');
    system.setState('user', { name: 'Dev', emoji: '👨‍💻' });

    console.log("✅ Component system ready!");
    console.log("💡 To use: system.createComponent('EmojiTodo', {}, 'container-id')");

    // 4. Testing framework
    console.log("\n🧪 Running Test Suite:");
    await runDemoTests();

    console.log("\n🎉 ALL WEB DEVELOPMENT DEMOS COMPLETED! ✨");
    console.log("🚀 Ready for production! 💻🌟");
}

// Export for use in other files or as module! 📦✨
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        EmojiAPI,
        EmojiCounter,
        ComponentSystem,
        Component,
        EmojiTodoComponent,
        EmojiTestFramework,
        runAllWebDemos
    };
}

// Auto-run if in browser! 🌐🏃‍♂️
if (typeof window !== 'undefined') {
    // Wait for DOM to load
    document.addEventListener('DOMContentLoaded', () => {
        console.log("🌐 DOM loaded! Web development examples ready! ⚡");
        
        // Example usage:
        // const counter = new EmojiCounter('emoji-counter-container');
        // runAllWebDemos();
    });
}

console.log("📝 Web Development Examples Loaded! 🎉");
console.log("💡 Use runAllWebDemos() to see everything in action! 🚀");