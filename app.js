// Sound Effect
// Short beep base64
const beepSound = new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbqWEyM2CfutvnqWEyM2CfutvnqWEyM2CfutvnqWEyM2CfutvnqWEyM2CfutvnqWEyM2CfutvnqWEyM2CfutvnqWEyM2Cf");

function playClickSound() {
    try {
        beepSound.currentTime = 0;
        beepSound.play();
    } catch (e) {
        console.log("Audio play failed (user interaction required first)");
    }
}

// Copy Fatality Script Logic
async function copyScript() {
    playClickSound();
    try {
        const response = await fetch('script.txt');
        if (!response.ok) {
            throw new Error('Script file not found');
        }
        const text = await response.text();
        
        // Try modern clipboard API
        try {
            await navigator.clipboard.writeText(text);
        } catch (clipboardErr) {
            // Fallback for some browsers or contexts
            console.warn('Clipboard API failed, trying fallback:', clipboardErr);
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
        
        const btn = document.querySelector('.copy-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.backgroundColor = '#28a745';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
        alert('Failed to load script.txt. Please ensure the file exists in the directory.');
    }
}

// Obfuscator Logic
function obfuscateCode() {
    playClickSound();
    const input = document.getElementById('inputCode').value;
    if (!input) return;

    // Simple Bytecode/Loadstring Obfuscation Simulation
    // In reality, this just escapes string to hex/decimal for loadstring compatibility
    let escaped = "";
    for (let i = 0; i < input.length; i++) {
        // Convert to decimal escape sequence
        escaped += "\\" + input.charCodeAt(i);
    }

    const prefix = "--Secured by Fatality obfuscator\n";
    const obfuscated = `${prefix}loadstring("${escaped}")()`;

    document.getElementById('outputCode').value = obfuscated;
}

function copyOutput() {
    playClickSound();
    const output = document.getElementById('outputCode');
    output.select();
    document.execCommand('copy');
    
    const btn = document.querySelector('.copy-output-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    
    setTimeout(() => {
        btn.innerHTML = originalText;
    }, 2000);
}
