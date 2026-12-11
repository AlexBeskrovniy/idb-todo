import { adapter } from "./idb-adapter.js";

const STORE_NAME = 'todos';

customElements.define('todo-list', class extends HTMLElement {
    constructor() {
        super();
        this._onUpdate = this._renderContent.bind(this);
        this._onSubmit = this._handleSubmit.bind(this);
        this._onClear = this._handleClear.bind(this);
    }

    connectedCallback() {
        this.$form = this.querySelector('[data-form]');
        this.$mainInput = this.$form.querySelector('[data-input]');
        this.$content = this.querySelector('[data-content]');
        this.$groupTemplate = this.querySelector('[data-group-template]');
        this.$cardTemplate = this.querySelector('[data-card-template]');
        this.$clearButton = this.querySelector('[data-clear]');
        this.$itemsCount = this.querySelector('[data-count]');
        
        this._init();
    }

    disconnectedCallback() {
        this.removeEventListener('todos:update', this._onUpdate);
        this.$form?.removeEventListener('submit', this._onSubmit);
        this.$clearButton?.removeEventListener('click', this._onClear);
    }

    async _init() {
        this.addEventListener('todos:update', this._onUpdate);
        this.$form.addEventListener('submit', this._onSubmit);
        this.$clearButton.addEventListener('click', this._onClear);
        await this._renderContent();
    }

    async _renderContent() {
        try {
            const todos = await adapter.getAll(STORE_NAME);
            console.log(todos)
            if (todos.length > 0) {
                const sortedTodos = todos.reverse().reduce((acc, cur) => {
                    const date = new Date(cur.created).toDateString();
                    if (!acc[date]) {
                        acc[date] = [cur]
                    } else {
                        acc[date].push(cur);
                    }
                    return acc;
                }, {});
    
                let todoGroupNodes = [];
    
                for (const [date, todos] of Object.entries(sortedTodos)) {
                    const groupNode = this.$groupTemplate.content.cloneNode(true);
                    groupNode.querySelector('[data-date]').textContent = date;
                    todos.forEach(todo => {
                        const todoNode = this.$cardTemplate.content.cloneNode(true);
                        todoNode.querySelector('[data-todo]').setAttribute('data-id', todo.created);
                        todo.done && todoNode.querySelector('[data-todo]').setAttribute('completed', '');
                        todoNode.querySelector('[data-title]').textContent = todo.todo;
    
                        groupNode.querySelector('[data-group]').appendChild(todoNode);
                    });
    
                    todoGroupNodes.push(groupNode);
                }
    
                this.$content.replaceChildren(...todoGroupNodes);
                this.$clearButton.removeAttribute('hidden');
            } else {
                this.$content.replaceChildren();
                this.$clearButton.setAttribute('hidden', '');
            }
        } catch(err) {
            console.error(err);
        } finally {
            const count = await this.count;
            this.$itemsCount.textContent = String(count);
            if (count === 0) {
                this.$content.replaceChildren();
                this.$clearButton.setAttribute('hidden', '');
            }
        }
    }

    async _handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(this.$form);
        const text = formData.get('todo')?.toString().trim();

        if (!text) {
            this.$mainInput.value = '';
            return;
        }

        const todo = {
            todo: text,
            done: false,
            created: Date.now()
        }

        try {
            const newTodo = await adapter.add(STORE_NAME, todo);
            console.log(newTodo);
            this.$mainInput.value = '';
            await this._renderContent();
        } catch(err) {
            console.error(err);
        }
    }

    async _handleClear(e) {
        try {
            await adapter.clear(STORE_NAME);
            await this._renderContent();
        } catch(err) {
            console.error(err);
        }
    }

    get count() {
        return (async () => {
            try {
                return await adapter.count(STORE_NAME);
            } catch(err) {
                console.error(err);
                return 0;
            }
        })();
    }
});

customElements.define('todo-card', class extends HTMLElement {
    constructor() {
        super();
        this._onKeyDown = this._handleEnterPress.bind(this);
        this._onBlur = this._handleEdit.bind(this);
        this._onComplete = this._handleComplete.bind(this);
        this._onDelete = this._handleDelete.bind(this);
    }

    connectedCallback() {
        this.$todo = this.querySelector('[data-title]');
        this.$completedBtn = this.querySelector('[data-completed]');
        this.$deleteBtn = this.querySelector('[data-delete]');
        this._initialText = this.text;

        this._setListeners();
    }

    disconnectedCallback() {
        this.$todo?.removeEventListener('keydown', this._onKeyDown);
        this.$todo?.removeEventListener('blur', this._onBlur);
        this.$completedBtn?.removeEventListener('click', this._onComplete);
        this.$deleteBtn?.removeEventListener('click', this._onDelete);
    }

    _setListeners() {
        this.$todo.addEventListener('keydown', this._onKeyDown);
        this.$todo.addEventListener('blur', this._onBlur);
        this.$completedBtn.addEventListener('click', this._onComplete);
        this.$deleteBtn.addEventListener('click', this._onDelete);
    }

    async _handleComplete(e) {
        e.preventDefault();
        try {
            const updatedTodo = await adapter.update(STORE_NAME, {"done": !this.completed}, this.todoId);
            console.log(updatedTodo);
            this._sendUpdateEvent();
        } catch(err) {
            console.error(err);
        }
    }

    _handleEnterPress(e) {
        if (e.key !== 'Enter') {
            return;
        }

        e.preventDefault();
        this.$todo.blur();
    }

    async _handleEdit() {
        const trimmedText = this.text.trim();

        if (!trimmedText) {
            this.$todo.textContent = this._initialText;
            return;
        }

        if (trimmedText === this._initialText) {
            this.$todo.textContent = trimmedText;
            return;
        }

        try {
            await adapter.update(
                STORE_NAME,
                {"todo": trimmedText},
                this.todoId
            );
            this._initialText = trimmedText;
            this.$todo.textContent = trimmedText;
        } catch (err) {
            console.error(err);
        }
    }

    async _handleDelete(e) {
        e.preventDefault();
        try {
            await adapter.delete(STORE_NAME, this.todoId);
            this._sendUpdateEvent();
        } catch(err) {
            console.error(err);
        }
    }

    _sendUpdateEvent() {
        this.dispatchEvent(new CustomEvent('todos:update', {
            bubbles: true
        }));
    }

    get todoId() {
        return Number(this.dataset.id);
    }

    get text() {
        return this.$todo.textContent;
    }

    get completed() {
        return this.hasAttribute('completed');
    }
});

// Date in footer
document.getElementById('date').textContent = String(new Date().getFullYear());