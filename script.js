// ===========================================
// API Configuration
// ===========================================
const API_URL = 'http://localhost:5000';

// ===========================================
// DOM Elements
// ===========================================
const oldCodeInput = document.getElementById('oldCodeInput');
const featuresInput = document.getElementById('featuresInput');
const promptInput = document.getElementById('promptInput');
const languageSelect = document.getElementById('languageSelect');
const updatedCodeOutput = document.getElementById('updatedCodeOutput');
const updateCodeBtn = document.getElementById('updateCodeBtn');
const clearOldCodeBtn = document.getElementById('clearOldCode');
const copyCodeBtn = document.getElementById('copyCode');
const downloadCodeBtn = document.getElementById('downloadCode');
const oldCodeCount = document.getElementById('oldCodeCount');
const updatedCodeCount = document.getElementById('updatedCodeCount');
const diffSection = document.getElementById('diffSection');
const diffOutput = document.getElementById('diffOutput');
const toast = document.getElementById('toast');
const modeButtons = document.querySelectorAll('.mode-btn');
const updateModeSection = document.getElementById('updateModeSection');
const generateModeSection = document.getElementById('generateModeSection');
const originalCodePanel = document.getElementById('originalCodePanel');
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = themeToggleBtn.querySelector('.theme-icon');

// ===========================================
// State Management
// ===========================================
let currentUpdatedCode = '';
let currentMode = 'update'; // 'update' or 'generate'

// ===========================================
// Event Listeners
// ===========================================
oldCodeInput.addEventListener('input', updateCharCount);
updateCodeBtn.addEventListener('click', handleCodeAction);
clearOldCodeBtn.addEventListener('click', clearOldCode);
copyCodeBtn.addEventListener('click', copyToClipboard);
downloadCodeBtn.addEventListener('click', downloadCode);
themeToggleBtn.addEventListener('click', toggleTheme);

// Mode toggle
modeButtons.forEach(btn => {
    btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

// ===========================================
// Character Counter
// ===========================================
function updateCharCount() {
    const count = oldCodeInput.value.length;
    oldCodeCount.textContent = `${count.toLocaleString()} characters`;
}

// ===========================================
// Clear Old Code
// ===========================================
function clearOldCode() {
    oldCodeInput.value = '';
    updateCharCount();
    showToast('Code cleared', 'success');
}

// ===========================================
// Mode Switching
// ===========================================
function switchMode(mode) {
    currentMode = mode;

    // Update button states
    modeButtons.forEach(btn => {
        if (btn.dataset.mode === mode) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update UI based on mode
    if (mode === 'update') {
        updateModeSection.style.display = 'block';
        generateModeSection.style.display = 'none';
        originalCodePanel.style.display = 'block';
        updateCodeBtn.innerHTML = '<span class="btn-icon">🚀</span><span class="btn-text">Update Code with AI</span><span class="btn-loader"></span>';
    } else {
        updateModeSection.style.display = 'none';
        generateModeSection.style.display = 'block';
        originalCodePanel.style.display = 'none';
        updateCodeBtn.innerHTML = '<span class="btn-icon">✨</span><span class="btn-text">Generate Code with AI</span><span class="btn-loader"></span>';
    }

    // Clear output
    updatedCodeOutput.innerHTML = `
        <div class="placeholder-content">
            <div class="placeholder-icon">🤖</div>
            <h4>AI-Generated Code Will Appear Here</h4>
            <p>${mode === 'update' ? 'Enter your code and features, then click "Update Code with AI"' : 'Describe what you want to build, then click "Generate Code with AI"'}</p>
        </div>
    `;
    currentUpdatedCode = '';
    copyCodeBtn.disabled = true;
    downloadCodeBtn.disabled = true;
    hideDiffSection();
}

// ===========================================
// Main Function - Handle Code Action
// ===========================================
async function handleCodeAction() {
    if (currentMode === 'update') {
        await handleUpdateCode();
    } else {
        await handleGenerateCode();
    }
}

// ===========================================
// Update Code Function
// ===========================================
async function handleUpdateCode() {
    const oldCode = oldCodeInput.value.trim();
    const features = featuresInput.value.trim();

    // Validation
    if (!oldCode) {
        showToast('Please enter your old code', 'error');
        oldCodeInput.focus();
        return;
    }

    if (!features) {
        showToast('Please describe the features you want to add', 'error');
        featuresInput.focus();
        return;
    }

    // Set loading state
    setLoadingState(true);
    hideDiffSection();

    try {
        const response = await fetch(`${API_URL}/api/update-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                oldCode: oldCode,
                features: features
            })
        });

        const data = await response.json();

        if (data.success) {
            currentUpdatedCode = data.updatedCode;
            displayUpdatedCode(data.updatedCode);

            if (data.diff) {
                displayDiff(data.diff);
            }

            // Enable action buttons
            copyCodeBtn.disabled = false;
            downloadCodeBtn.disabled = false;

            showToast('✨ Code updated successfully!', 'success');

            // Smooth scroll to updated code
            setTimeout(() => {
                updatedCodeOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            showToast(data.error || 'Failed to update code', 'error');
        }

    } catch (error) {
        console.error('Error:', error);
        let errorMessage = 'Failed to connect to the server. ';

        if (error.message.includes('Failed to fetch')) {
            errorMessage += 'Make sure the Flask server is running (python app.py)';
        } else {
            errorMessage += error.message;
        }

        showToast(errorMessage, 'error');
    } finally {
        setLoadingState(false);
    }
}

// ===========================================
// Generate Code Function
// ===========================================
async function handleGenerateCode() {
    const prompt = promptInput.value.trim();
    const language = languageSelect.value;

    // Validation
    if (!prompt) {
        showToast('Please describe what code you want to generate', 'error');
        promptInput.focus();
        return;
    }

    // Set loading state
    setLoadingState(true);
    hideDiffSection();

    try {
        const response = await fetch(`${API_URL}/api/generate-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                prompt: prompt,
                language: language
            })
        });

        const data = await response.json();

        if (data.success) {
            currentUpdatedCode = data.generatedCode;
            displayUpdatedCode(data.generatedCode);

            // Enable action buttons
            copyCodeBtn.disabled = false;
            downloadCodeBtn.disabled = false;

            showToast('✨ Code generated successfully!', 'success');

            // Smooth scroll to updated code
            setTimeout(() => {
                updatedCodeOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } else {
            showToast(data.error || 'Failed to generate code', 'error');
        }

    } catch (error) {
        console.error('Error:', error);
        let errorMessage = 'Failed to connect to the server. ';

        if (error.message.includes('Failed to fetch')) {
            errorMessage += 'Make sure the Flask server is running (python app.py)';
        } else {
            errorMessage += error.message;
        }

        showToast(errorMessage, 'error');
    } finally {
        setLoadingState(false);
    }
}

// ===========================================
// Display Updated Code
// ===========================================
function displayUpdatedCode(code) {
    // Remove placeholder
    updatedCodeOutput.innerHTML = '';

    // Create pre and code elements for syntax highlighting
    const pre = document.createElement('pre');
    const codeElement = document.createElement('code');
    codeElement.textContent = code;
    pre.appendChild(codeElement);
    updatedCodeOutput.appendChild(pre);

    // Update character count
    updatedCodeCount.textContent = `${code.length.toLocaleString()} characters`;

    // Add fade-in animation
    updatedCodeOutput.style.animation = 'fadeInUp 0.5s ease';
}

// ===========================================
// Display Diff
// ===========================================
function displayDiff(diff) {
    if (!diff || diff.trim() === '') {
        return;
    }

    diffOutput.innerHTML = '';

    const pre = document.createElement('pre');
    const lines = diff.split('\n');

    lines.forEach(line => {
        const lineDiv = document.createElement('div');

        if (line.startsWith('+') && !line.startsWith('+++')) {
            lineDiv.className = 'diff-line-added';
        } else if (line.startsWith('-') && !line.startsWith('---')) {
            lineDiv.className = 'diff-line-removed';
        }

        lineDiv.textContent = line;
        pre.appendChild(lineDiv);
    });

    diffOutput.appendChild(pre);
    showDiffSection();
}

// ===========================================
// Show/Hide Diff Section
// ===========================================
function showDiffSection() {
    diffSection.style.display = 'block';
    diffSection.style.animation = 'fadeInUp 0.5s ease';
}

function hideDiffSection() {
    diffSection.style.display = 'none';
}

// ===========================================
// Copy to Clipboard
// ===========================================
async function copyToClipboard() {
    if (!currentUpdatedCode) {
        showToast('No code to copy', 'error');
        return;
    }

    try {
        await navigator.clipboard.writeText(currentUpdatedCode);
        showToast('📋 Code copied to clipboard!', 'success');

        // Visual feedback
        copyCodeBtn.innerHTML = '<span class="btn-icon">✅</span> Copied';
        setTimeout(() => {
            copyCodeBtn.innerHTML = '<span class="btn-icon">📋</span> Copy';
        }, 2000);
    } catch (error) {
        console.error('Failed to copy:', error);
        showToast('Failed to copy to clipboard', 'error');
    }
}

// ===========================================
// Download Code
// ===========================================
function downloadCode() {
    if (!currentUpdatedCode) {
        showToast('No code to download', 'error');
        return;
    }

    // Detect file extension from code content
    let extension = '.txt';
    const lowerCode = currentUpdatedCode.toLowerCase();

    if (lowerCode.includes('function') || lowerCode.includes('const ') || lowerCode.includes('let ')) {
        extension = '.js';
    } else if (lowerCode.includes('def ') || lowerCode.includes('import ')) {
        extension = '.py';
    } else if (lowerCode.includes('public class') || lowerCode.includes('import java')) {
        extension = '.java';
    } else if (lowerCode.includes('<html') || lowerCode.includes('<!doctype')) {
        extension = '.html';
    } else if (lowerCode.includes('<?php')) {
        extension = '.php';
    }

    const blob = new Blob([currentUpdatedCode], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `updated-code-${Date.now()}${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('💾 Code downloaded!', 'success');
}

// ===========================================
// Loading State
// ===========================================
function setLoadingState(isLoading) {
    if (isLoading) {
        updateCodeBtn.disabled = true;
        updateCodeBtn.classList.add('loading');
        oldCodeInput.disabled = true;
        featuresInput.disabled = true;
    } else {
        updateCodeBtn.disabled = false;
        updateCodeBtn.classList.remove('loading');
        oldCodeInput.disabled = false;
        featuresInput.disabled = false;
    }
}

// ===========================================
// Toast Notification
// ===========================================
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ===========================================
// Theme Toggle
// ===========================================
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const isLightMode = document.body.classList.contains('light-mode');

    // Update icon
    themeIcon.textContent = isLightMode ? '☀️' : '🌙';

    // Save preference
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');

    showToast(`${isLightMode ? 'Light' : 'Dark'} mode enabled`, 'success');
}

// Initialize Theme
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.textContent = '☀️';
    }
}

// ===========================================
// Initialize
// ===========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 AI Code Updater initialized');
    initTheme();
    updateCharCount();

    // Add sample code hint
    oldCodeInput.setAttribute('placeholder',
        'Paste your old or legacy code here...\n\nExample:\nfunction add(a, b) {\n    return a + b;\n}'
    );
});

// ===========================================
// Keyboard Shortcuts
// ===========================================
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to update code
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (document.activeElement === oldCodeInput || document.activeElement === featuresInput) {
            e.preventDefault();
            handleUpdateCode();
        }
    }

    // Ctrl/Cmd + K to clear
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearOldCode();
    }
});
