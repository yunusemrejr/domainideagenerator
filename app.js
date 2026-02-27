// Domain Idea Generator - Modern Implementation
// Author: Yunus Emre Vurgun

class DomainGenerator {
    constructor() {
        this.words = [];
        this.history = this.loadHistory();
        this.currentMode = 'creative';
        this.init();
    }

    async init() {
        await this.loadWords();
        this.setupEventListeners();
        this.setupTheme();
        this.renderHistory();
    }

    async loadWords() {
        try {
            const response = await fetch('Non-blogger Verison/words.json');
            const data = await response.json();
            this.words = data.words || [];
        } catch (error) {
            console.error('Error loading words:', error);
            this.words = [
                'nova', 'zen', 'hype', 'pixel', 'fusion', 'voyage', 'luxe', 'vortex',
                'horizon', 'prism', 'neon', 'spark', 'vector', 'quasar', 'electro',
                'glitch', 'lunar', 'radiant', 'echo', 'stellar', 'cosmic', 'bloom',
                'spectrum', 'pulse', 'genesis', 'synth', 'infinity', 'orbit', 'cyber',
                'velocity', 'dream', 'future', 'omni', 'enigma', 'nexus', 'zenith'
            ];
        }
    }

    setupEventListeners() {
        const generateBtn = document.getElementById('generateBtn');
        const keywordInput = document.getElementById('keywordInput');
        const clearBtn = document.getElementById('clearBtn');
        const clearHistoryBtn = document.getElementById('clearHistoryBtn');
        const themeToggle = document.getElementById('themeToggle');
        const modeButtons = document.querySelectorAll('.mode-btn');

        generateBtn.addEventListener('click', () => this.generateDomains());
        keywordInput.addEventListener('input', (e) => this.validateInput(e.target.value));
        keywordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.generateDomains();
        });
        clearBtn.addEventListener('click', () => this.clearResults());
        clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        themeToggle.addEventListener('click', () => this.toggleTheme());

        modeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                modeButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentMode = btn.dataset.mode;
            });
        });
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    validateInput(value) {
        const hint = document.getElementById('inputHint');
        const input = document.getElementById('keywordInput');

        if (!value) {
            hint.textContent = '';
            hint.className = 'input-hint';
            return false;
        }

        if (value.length < 2) {
            hint.textContent = 'Keyword should be at least 2 characters';
            hint.className = 'input-hint error';
            return false;
        }

        if (!/^[a-z0-9-]+$/i.test(value)) {
            hint.textContent = 'Only letters, numbers, and hyphens allowed';
            hint.className = 'input-hint error';
            return false;
        }

        hint.textContent = '✓ Looks good!';
        hint.className = 'input-hint success';
        return true;
    }

    getSelectedTLDs() {
        const checkboxes = document.querySelectorAll('.tld-checkbox input[type="checkbox"]:checked');
        const tlds = Array.from(checkboxes).map(cb => cb.value);
        return tlds.length > 0 ? tlds : ['.com', '.net', '.org'];
    }

    generateDomains() {
        const keywordInput = document.getElementById('keywordInput');
        const keyword = keywordInput.value.trim().toLowerCase();

        if (!this.validateInput(keyword)) {
            this.showToast('Please enter a valid keyword', 'error');
            return;
        }

        const generateBtn = document.getElementById('generateBtn');
        generateBtn.classList.add('loading');
        generateBtn.disabled = true;

        setTimeout(() => {
            const tlds = this.getSelectedTLDs();
            const domains = this.createDomains(keyword, tlds);
            this.displayResults(domains);
            this.addToHistory(keyword);
            generateBtn.classList.remove('loading');
            generateBtn.disabled = false;
        }, 500);
    }

    createDomains(keyword, tlds) {
        const domains = [];
        const count = 12;

        for (let i = 0; i < count; i++) {
            const tld = tlds[Math.floor(Math.random() * tlds.length)];
            let domain;

            switch (this.currentMode) {
                case 'simple':
                    domain = this.generateSimpleDomain(keyword, tld);
                    break;
                case 'brandable':
                    domain = this.generateBrandableDomain(keyword, tld);
                    break;
                case 'creative':
                default:
                    domain = this.generateCreativeDomain(keyword, tld);
                    break;
            }

            if (!domains.includes(domain)) {
                domains.push(domain);
            } else {
                i--;
            }
        }

        return domains;
    }

    generateSimpleDomain(keyword, tld) {
        const patterns = [
            () => `${keyword}${tld}`,
            () => `get${keyword}${tld}`,
            () => `my${keyword}${tld}`,
            () => `the${keyword}${tld}`,
            () => `${keyword}hq${tld}`,
            () => `${keyword}hub${tld}`,
            () => `${keyword}pro${tld}`,
            () => `${keyword}app${tld}`,
        ];

        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        return pattern();
    }

    generateCreativeDomain(keyword, tld) {
        const word = this.words[Math.floor(Math.random() * this.words.length)];
        const patterns = [
            () => `${keyword}${word}${tld}`,
            () => `${word}${keyword}${tld}`,
            () => `${keyword}-${word}${tld}`,
            () => `${word}-${keyword}${tld}`,
            () => `${this.blend(keyword, word)}${tld}`,
        ];

        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        return pattern();
    }

    generateBrandableDomain(keyword, tld) {
        const suffixes = ['ify', 'ly', 'io', 'zy', 'sy', 'fy', 'my', 'ry'];
        const prefixes = ['get', 'my', 'the', 'go', 'try', 'use'];
        
        const patterns = [
            () => `${keyword}${suffixes[Math.floor(Math.random() * suffixes.length)]}${tld}`,
            () => `${prefixes[Math.floor(Math.random() * prefixes.length)]}${keyword}${tld}`,
            () => `${this.blend(keyword, this.words[Math.floor(Math.random() * this.words.length)])}${tld}`,
            () => `${keyword.slice(0, -1)}${suffixes[Math.floor(Math.random() * suffixes.length)]}${tld}`,
        ];

        const pattern = patterns[Math.floor(Math.random() * patterns.length)];
        return pattern();
    }

    blend(word1, word2) {
        if (word1.length < 3 || word2.length < 3) return word1 + word2;
        
        const split = Math.floor(word1.length / 2) + Math.floor(Math.random() * 2);
        const part1 = word1.slice(0, split);
        const part2 = word2.slice(Math.floor(word2.length / 3));
        
        return part1 + part2;
    }

    displayResults(domains) {
        const resultsSection = document.getElementById('resultsSection');
        const resultsGrid = document.getElementById('resultsGrid');

        resultsGrid.innerHTML = '';
        
        domains.forEach((domain, index) => {
            const domainItem = document.createElement('div');
            domainItem.className = 'domain-item';
            domainItem.style.animationDelay = `${index * 0.05}s`;
            
            domainItem.innerHTML = `
                <div class="domain-name">${domain}</div>
                <div class="domain-actions">
                    <button class="copy-btn" onclick="domainGen.copyDomain('${domain}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        Copy
                    </button>
                    <button class="check-btn" onclick="domainGen.checkAvailability('${domain}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                            <polyline points="15 3 21 3 21 9"></polyline>
                            <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                        Check
                    </button>
                </div>
            `;
            
            resultsGrid.appendChild(domainItem);
        });

        resultsSection.style.display = 'block';
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    copyDomain(domain) {
        navigator.clipboard.writeText(domain).then(() => {
            this.showToast(`Copied: ${domain}`, 'success');
        }).catch(() => {
            this.showToast('Failed to copy', 'error');
        });
    }

    checkAvailability(domain) {
        const cleanDomain = domain.replace(/^www\./, '');
        window.open(`https://www.namecheap.com/domains/registration/results/?domain=${cleanDomain}`, '_blank');
    }

    clearResults() {
        const resultsSection = document.getElementById('resultsSection');
        resultsSection.style.display = 'none';
        document.getElementById('resultsGrid').innerHTML = '';
    }

    addToHistory(keyword) {
        const historyItem = {
            keyword,
            timestamp: Date.now(),
            mode: this.currentMode
        };

        this.history.unshift(historyItem);
        this.history = this.history.slice(0, 10);
        this.saveHistory();
        this.renderHistory();
    }

    renderHistory() {
        const historySection = document.getElementById('historySection');
        const historyList = document.getElementById('historyList');

        if (this.history.length === 0) {
            historySection.style.display = 'none';
            return;
        }

        historyList.innerHTML = '';
        
        this.history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            
            const timeAgo = this.getTimeAgo(item.timestamp);
            
            historyItem.innerHTML = `
                <div>
                    <span class="history-keyword">${item.keyword}</span>
                    <span style="margin-left: 0.5rem; font-size: 0.875rem; color: var(--text-muted);">(${item.mode})</span>
                </div>
                <span class="history-time">${timeAgo}</span>
            `;
            
            historyItem.addEventListener('click', () => {
                document.getElementById('keywordInput').value = item.keyword;
                this.currentMode = item.mode;
                document.querySelectorAll('.mode-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.mode === item.mode);
                });
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            
            historyList.appendChild(historyItem);
        });

        historySection.style.display = 'block';
    }

    getTimeAgo(timestamp) {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        
        if (seconds < 60) return 'Just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.renderHistory();
        this.showToast('History cleared', 'success');
    }

    loadHistory() {
        try {
            const saved = localStorage.getItem('domainHistory');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    saveHistory() {
        localStorage.setItem('domainHistory', JSON.stringify(this.history));
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the app
const domainGen = new DomainGenerator();
