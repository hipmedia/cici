// ============================================================
// CẤU HÌNH GOOGLE DRIVE API KEY CỦA BẠN TẠI ĐÂY (1 LẦN DUY NHẤT)
// Dán mã API Key (bắt đầu bằng AIzaSy...) vào giữa dấu ngoặc kép.
// ============================================================
const DEFAULT_GDRIVE_API_KEY = "AIzaSyBCkZcE5w0VKVSWAYkKLMBjJ6tgH1n3IBA";

// Safely initialize Lucide icons without throwing if CDN lags
function refreshIcons() {
    try {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    } catch (e) {
        console.warn('Lucide icon render skipped:', e);
    }
}

// Demo Sample Photos across 3 Subfolder Tabs
const DEMO_PHOTOS = [
    { id: 'demo_01', name: 'MINIMAL_0101.JPG', baseName: 'MINIMAL_0101', folderName: '01. Lễ Gia Tiên', thumbUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=90' },
    { id: 'demo_02', name: 'MINIMAL_0102.JPG', baseName: 'MINIMAL_0102', folderName: '01. Lễ Gia Tiên', thumbUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1600&q=90' },
    { id: 'demo_03', name: 'MINIMAL_0103.JPG', baseName: 'MINIMAL_0103', folderName: '01. Lễ Gia Tiên', thumbUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1600&q=90' },
    { id: 'demo_04', name: 'MINIMAL_0104.JPG', baseName: 'MINIMAL_0104', folderName: '01. Lễ Gia Tiên', thumbUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1600&q=90' },
    { id: 'demo_05', name: 'MINIMAL_0201.JPG', baseName: 'MINIMAL_0201', folderName: '02. Ngoại Cảnh', thumbUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1600&q=90' },
    { id: 'demo_06', name: 'MINIMAL_0202.JPG', baseName: 'MINIMAL_0202', folderName: '02. Ngoại Cảnh', thumbUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1600&q=90' },
    { id: 'demo_07', name: 'MINIMAL_0203.JPG', baseName: 'MINIMAL_0203', folderName: '02. Ngoại Cảnh', thumbUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1600&q=90' },
    { id: 'demo_08', name: 'MINIMAL_0204.JPG', baseName: 'MINIMAL_0204', folderName: '02. Ngoại Cảnh', thumbUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=1600&q=90' },
    { id: 'demo_09', name: 'MINIMAL_0301.JPG', baseName: 'MINIMAL_0301', folderName: '03. Tiệc Tối', thumbUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1600&q=90' },
    { id: 'demo_10', name: 'MINIMAL_0302.JPG', baseName: 'MINIMAL_0302', folderName: '03. Tiệc Tối', thumbUrl: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1600&q=90' },
    { id: 'demo_11', name: 'MINIMAL_0303.JPG', baseName: 'MINIMAL_0303', folderName: '03. Tiệc Tối', thumbUrl: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1600&q=90' },
    { id: 'demo_12', name: 'MINIMAL_0304.JPG', baseName: 'MINIMAL_0304', folderName: '03. Tiệc Tối', thumbUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=700&q=80', fullUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=90', downloadUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=90' }
];

// Global Application State
const APP_STATE = {
    currentTab: 'creator',
    albumConfig: {
        title: 'Album Chọn Ảnh',
        studio: 'Minimal Studio',
        folderId: '',
        maxSelect: 0,
        password: '',
        allowDownload: true,
        showFilename: true,
        note: '',
        isDemo: false
    },
    photos: [],
    folderTabs: [],
    activeFolderTab: 'ALL',
    selectedIds: new Set(),
    currentFilter: 'all',
    lightboxIndex: 0,
    filteredPhotosCache: [],
    sourceDirHandle: null,
    destDirHandle: null,
    parsedFilterTargets: new Set(),
    lastMissingNames: [],
    driveCheckTimer: null,
    detectedDriveFolderName: '',
    mobileGridCols: 2
};

// Toggle 1-column (Large view) vs 2-column grid on mobile
function toggleMobileGridColumns() {
    const grid = document.getElementById('gallery-photo-grid');
    const label = document.getElementById('mobile-cols-label');
    if (!grid || !label) return;
    if (APP_STATE.mobileGridCols === 2) {
        APP_STATE.mobileGridCols = 1;
        grid.classList.remove('grid-cols-2');
        grid.classList.add('grid-cols-1');
        label.textContent = '1 cột';
    } else {
        APP_STATE.mobileGridCols = 2;
        grid.classList.remove('grid-cols-1');
        grid.classList.add('grid-cols-2');
        label.textContent = '2 cột';
    }
}

// Initialize App on Window Load
window.onload = function () {
    initAntiDevToolsProtection();
    refreshIcons();

    if (!('showDirectoryPicker' in window)) {
        const warnEl = document.getElementById('fs-api-warning');
        if (warnEl) warnEl.classList.remove('hidden');
    }

    handleUrlHashRouting();
    window.addEventListener('hashchange', handleUrlHashRouting);
    window.addEventListener('popstate', handleUrlHashRouting);
    setupKeyboardAndTouchListeners();
};

// ============================================================
// ANTI-DEVTOOLS & CONSOLE PROTECTION LAYER
// ============================================================
function initAntiDevToolsProtection() {
    // 1. Disable Right-Click Context Menu (Allow inside inputs/textareas for copy-paste)
    document.addEventListener('contextmenu', function (e) {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
    });

    // 2. Block Common DevTools & View-Source Keyboard Shortcuts
    document.addEventListener('keydown', function (e) {
        const key = (e.key || '').toUpperCase();
        // F12
        if (e.keyCode === 123 || key === 'F12') {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        // Ctrl+Shift+I / J / C (Windows/Linux) or Cmd+Option+I / J / C (macOS)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        if (e.metaKey && e.altKey && ['I', 'J', 'C', 'U'].includes(key)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
        // Ctrl+U / Cmd+U (View Source) & Ctrl+S (Save Page)
        if ((e.ctrlKey || e.metaKey) && ['U', 'S'].includes(key)) {
            e.preventDefault();
            e.stopPropagation();
            return false;
        }
    }, true);

    // 3. Neutralize Console Output Methods
    const noop = function () {};
    const consoleMethods = ['log', 'debug', 'info', 'warn', 'error', 'table', 'trace', 'dir', 'dirxml', 'group', 'groupCollapsed', 'groupEnd', 'time', 'timeEnd', 'profile', 'profileEnd', 'count'];
    try {
        consoleMethods.forEach(function (method) {
            if (window.console && typeof window.console[method] === 'function') {
                window.console[method] = noop;
            }
        });
    } catch (e) {}

    // 4. Detect Docked/Undocked DevTools & Trigger Debugger Trap Only When Opened
    let devToolsDetected = false;
    const handleDevToolsOpened = function () {
        if (!devToolsDetected) {
            devToolsDetected = true;
            try { console.clear(); } catch (e) {}
            const overlay = document.createElement('div');
            overlay.id = 'devtools-block-screen';
    // 4. Detect Docked/Undocked DevTools & Trigger Debugger Trap Only When Opened (Desktop Only)
    const isMobileOrTouch = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '')
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
        || ('ontouchstart' in window && Math.min(window.screen.width, window.screen.height) < 1024);

    if (isMobileOrTouch) {
        return;
    }

    let devToolsDetected = false;
    const handleDevToolsOpened = function () {
        if (!devToolsDetected) {
            devToolsDetected = true;
            try { console.clear(); } catch (e) {}
            const overlay = document.createElement('div');
            overlay.id = 'devtools-block-screen';
            overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#09090b;color:#f4f4f5;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:Inter,sans-serif;';
            overlay.innerHTML = '<div style="max-width:420px;"><div style="font-size:40px;margin-bottom:12px;">🔒</div><h2 style="font-size:18px;font-weight:700;margin-bottom:8px;color:#fbbf24;">Truy Cập Bị Hạn Chế</h2><p style="font-size:13px;color:#a1a1aa;line-height:1.6;">Vui lòng đóng công cụ dành cho nhà phát triển (DevTools) và tải lại trang để tiếp tục sử dụng.</p></div>';
            document.body.appendChild(overlay);
        }
        // Pause execution inside DevTools
        (function () { return false; })['constructor']('debugger')['call']();
    };

    // Check window outer vs inner dimensions (Docked DevTools on Desktop)
    setInterval(function () {
        if (window.outerWidth > 0 && window.outerHeight > 0) {
            const widthThreshold = window.outerWidth - window.innerWidth > 180;
            const heightThreshold = window.outerHeight - window.innerHeight > 180;
            if (widthThreshold || heightThreshold) {
                handleDevToolsOpened();
            }
        }
    }, 1000);
}

// Toast Notification Helper
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const styles = {
        success: 'bg-emerald-950/95 border-emerald-500/50 text-emerald-200',
        error: 'bg-rose-950/95 border-rose-500/50 text-rose-200',
        warning: 'bg-amber-950/95 border-amber-500/50 text-amber-200',
        info: 'bg-zinc-900/95 border-zinc-700 text-zinc-200'
    };
    const icons = {
        success: 'check-circle-2',
        error: 'alert-circle',
        warning: 'alert-triangle',
        info: 'info'
    };

    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl text-xs font-medium backdrop-blur-md transition-all duration-300 ${styles[type] || styles.info}`;
    toast.innerHTML = `<i data-lucide="${icons[type] || 'info'}" class="w-4 h-4 shrink-0"></i><span>${message}</span>`;
    container.appendChild(toast);
    refreshIcons();

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(-6px)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Tab Navigation Controller
function switchTab(tabName) {
    APP_STATE.currentTab = tabName;
    ['creator', 'client', 'filter'].forEach(t => {
        const view = document.getElementById(`view-${t}`);
        const btn = document.getElementById(`nav-tab-${t}`);
        if (view) view.classList.toggle('hidden', t !== tabName);
        if (btn) {
            if (t === tabName) {
                btn.className = 'nav-tab-btn px-2 sm:px-4 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-sm font-medium transition-all flex items-center justify-center gap-1.5 whitespace-nowrap bg-amber-500 text-zinc-950 shadow-sm';
            } else {
                btn.className = 'nav-tab-btn px-2 sm:px-4 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-sm font-medium transition-all flex items-center justify-center gap-1.5 whitespace-nowrap text-zinc-400 hover:text-white';
            }
        }
    });

    if (tabName === 'client' && APP_STATE.photos.length === 0 && !APP_STATE.albumConfig.folderId) {
        loadDemoGallery(true);
    }
    refreshIcons();
}

// Extract Google Drive Folder ID from various URL formats
function extractDriveFolderId(input) {
    if (!input) return '';
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;

    const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    if (folderMatch && folderMatch[1]) return folderMatch[1];

    const idMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idMatch && idMatch[1]) return idMatch[1];

    return '';
}

// Debounced live check when pasting Google Drive link in Tab 1
function debouncedCheckDriveLink() {
    clearTimeout(APP_STATE.driveCheckTimer);
    const rawLink = document.getElementById('cfg-drive-link').value;
    const badge = document.getElementById('drive-check-badge');
    const folderId = extractDriveFolderId(rawLink);
    APP_STATE.detectedDriveFolderName = '';

    if (!rawLink.trim()) {
        badge.textContent = 'Chưa kiểm tra';
        badge.className = 'text-[11px] font-medium text-zinc-500';
        return;
    }
    if (!folderId) {
        badge.textContent = 'Link Drive chưa hợp lệ';
        badge.className = 'text-[11px] font-medium text-rose-400';
        return;
    }

    badge.textContent = 'Đang quét kiểm tra folder...';
    badge.className = 'text-[11px] font-medium text-amber-400';

    APP_STATE.driveCheckTimer = setTimeout(async () => {
        try {
            const [folderName, photos] = await Promise.all([
                fetchDriveRootFolderName(folderId),
                fetchDriveAlbumStructure(folderId)
            ]);

            if (folderName) {
                APP_STATE.detectedDriveFolderName = folderName;
                const titleInput = document.getElementById('cfg-album-title');
                if (titleInput && !titleInput.value.trim()) {
                    titleInput.placeholder = `Tự lấy: ${folderName}`;
                }
            }

            if (photos && photos.length > 0) {
                const foldersCount = new Set(photos.map(p => p.folderName)).size;
                const folderInfo = foldersCount > 1 ? ` (${foldersCount} folder con)` : '';
                const namePrefix = folderName ? `"${folderName}" • ` : '';
                badge.textContent = `✓ ${namePrefix}Tìm thấy ${photos.length} ảnh${folderInfo}`;
                badge.className = 'text-[11px] font-medium text-emerald-400';
            } else {
                badge.textContent = folderName
                    ? `✓ "${folderName}" (Chưa thấy ảnh công khai)`
                    : 'Không thấy ảnh (kiểm tra quyền xem)';
                badge.className = 'text-[11px] font-medium text-amber-400';
            }
        } catch (e) {
            badge.textContent = 'Sẽ quét khi mở album';
            badge.className = 'text-[11px] font-medium text-zinc-400';
        }
    }, 600);
}

// Encode/Decode Compact URL Payload (Keeps user's own domain, ultra-compact)
function encodePayload(obj) {
    const compact = { f: obj.f };
    if (obj.t) compact.t = obj.t;
    if (obj.s && obj.s !== 'Minimal Studio') compact.s = obj.s;
    if (obj.m && obj.m > 0) compact.m = obj.m;
    if (obj.p) compact.p = obj.p;
    if (obj.d === 0) compact.d = 0;
    if (obj.fn === 0) compact.fn = 0;
    if (obj.n) compact.n = obj.n;

    // Minimalist format when only Google Drive Folder ID is needed
    if (Object.keys(compact).length === 1) {
        return compact.f;
    }

    const jsonStr = JSON.stringify(compact);
    if (window.LZString && typeof LZString.compressToEncodedURIComponent === 'function') {
        return `z_${LZString.compressToEncodedURIComponent(jsonStr)}`;
    }

    const bytes = new TextEncoder().encode(jsonStr);
    let binary = '';
    bytes.forEach(b => binary += String.fromCharCode(b));
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodePayload(encoded) {
    // Direct Google Drive Folder ID (no prefix or legacy f: prefix)
    if (/^[a-zA-Z0-9_-]{20,}$/.test(encoded)) {
        return { f: encoded };
    }
    if (encoded.startsWith('f:')) {
        return { f: encoded.slice(2) };
    }
    if ((encoded.startsWith('z_') || encoded.startsWith('z:')) && window.LZString && typeof LZString.decompressFromEncodedURIComponent === 'function') {
        const decompressed = LZString.decompressFromEncodedURIComponent(encoded.slice(2));
        if (decompressed) return JSON.parse(decompressed);
    }
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) base64 += '=';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return JSON.parse(new TextDecoder().decode(bytes));
}

// Generate Share Link & QR Code on User's Own Domain (Tab 1)
async function generateSharePage() {
    const driveLink = document.getElementById('cfg-drive-link').value.trim();
    const folderId = extractDriveFolderId(driveLink);
    if (!folderId) {
        showToast('Vui lòng dán đường link thư mục Google Drive hợp lệ!', 'error');
        document.getElementById('cfg-drive-link').focus();
        return;
    }

    let rawTitle = document.getElementById('cfg-album-title').value.trim();
    if (!rawTitle) {
        const folderName = APP_STATE.detectedDriveFolderName || await fetchDriveRootFolderName(folderId);
        if (folderName) {
            APP_STATE.detectedDriveFolderName = folderName;
            rawTitle = folderName;
        }
    }
    const title = rawTitle || 'Album Chọn Ảnh';
    const studio = document.getElementById('cfg-studio-name').value.trim() || 'Minimal Studio';
    const rawMaxVal = document.getElementById('cfg-max-select').value.trim();
    const maxSelect = rawMaxVal === '' ? 0 : (parseInt(rawMaxVal, 10) || 0);
    const password = document.getElementById('cfg-password').value.trim();
    const allowDownload = document.getElementById('cfg-allow-download').checked;
    const showFilename = document.getElementById('cfg-show-filename').checked;
    const note = document.getElementById('cfg-note').value.trim();

    const subInput = document.getElementById('filter-subfolder-name');
    if (subInput && !subInput.value.trim() && rawTitle) {
        subInput.value = `${rawTitle}_DaChon`;
    }

    // If user left title blank so it auto-matches the Drive folder name, omit 't' from URL to keep link ultra-short
    const customTitleInput = document.getElementById('cfg-album-title').value.trim();
    const payload = {
        t: customTitleInput,
        s: studio,
        f: folderId,
        m: maxSelect,
        p: password,
        d: allowDownload ? 1 : 0,
        fn: showFilename ? 1 : 0,
        n: note
    };

    const encoded = encodePayload(payload);
    const cleanOriginPath = `${window.location.origin}${window.location.pathname}`.replace(/\/index\.html$/i, '/');
    const shareUrl = `${cleanOriginPath}?a=${encoded}`;

    const urlInput = document.getElementById('generated-share-url');
    urlInput.value = shareUrl;
    urlInput.dataset.fullUrl = shareUrl;

    const badge = document.getElementById('short-link-badge');
    if (badge) {
        badge.textContent = `Tên miền chính chủ • ${shareUrl.length} ký tự`;
        badge.className = 'text-[11px] font-medium text-emerald-400';
    }

    document.getElementById('share-empty-state').classList.add('hidden');
    document.getElementById('share-result-state').classList.remove('hidden');

    renderQRCodeBox(shareUrl);

    APP_STATE.albumConfig = {
        title,
        studio,
        folderId,
        maxSelect,
        password,
        allowDownload,
        showFilename,
        note,
        isDemo: false
    };

    refreshIcons();
    if (window.innerWidth < 1024) {
        const outCard = document.getElementById('share-output-card');
        if (outCard) outCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast('Đã tạo link gọn trên tên miền của bạn & mã QR!', 'success');
}

function renderQRCodeBox(targetUrl) {
    const qrContainer = document.getElementById('qrcode-canvas');
    if (!qrContainer) return;
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, {
        text: targetUrl,
        width: 184,
        height: 184,
        colorDark: '#09090b',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
    });
}

// Copy Share URL to Clipboard
function copyShareUrl() {
    const urlInput = document.getElementById('generated-share-url');
    if (!urlInput || !urlInput.value) {
        showToast('Chưa có đường dẫn để sao chép!', 'warning');
        return;
    }
    urlInput.focus();
    urlInput.select();
    urlInput.setSelectionRange(0, 99999);
    try {
        const ok = document.execCommand('copy');
        if (ok) {
            showToast('Đã copy đường dẫn gửi khách!', 'success');
        } else {
            showToast('Không thể tự động copy, vui lòng giữ vào ô link để sao chép.', 'warning');
        }
    } catch (err) {
        showToast('Không thể tự động copy, vui lòng sao chép thủ công.', 'warning');
    }
}

// Download QR Code Image (with clean white padding)
function downloadQRCode() {
    const qrContainer = document.getElementById('qrcode-canvas');
    if (!qrContainer) return;

    const canvas = qrContainer.querySelector('canvas');
    const img = qrContainer.querySelector('img');
    const safeAlbumName = (APP_STATE.albumConfig.title || 'Album')
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
        .replace(/\s+/g, '_');

    const triggerDownload = (dataUrl) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `QR_${safeAlbumName}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Đã tải ảnh mã QR về máy!', 'success');
    };

    const drawWithMargin = (sourceEl) => {
        const pad = 24;
        const w = sourceEl.width || 184;
        const h = sourceEl.height || 184;
        const outCanvas = document.createElement('canvas');
        outCanvas.width = w + pad * 2;
        outCanvas.height = h + pad * 2;
        const ctx = outCanvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);
        ctx.drawImage(sourceEl, pad, pad, w, h);
        triggerDownload(outCanvas.toDataURL('image/png'));
    };

    if (canvas) {
        drawWithMargin(canvas);
    } else if (img && img.src) {
        if (img.complete && img.naturalWidth > 0) {
            drawWithMargin(img);
        } else {
            img.onload = () => drawWithMargin(img);
        }
    } else {
        showToast('Vui lòng tạo mã QR trước khi tải!', 'warning');
    }
}

// Open Preview of Client Gallery Directly
function previewClientGallery() {
    if (!APP_STATE.albumConfig.folderId) {
        showToast('Vui lòng nhập link thư mục Google Drive và bấm Tạo Trang trước!', 'warning');
        return;
    }
    APP_STATE.selectedIds.clear();
    switchTab('client');
    initClientGalleryUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load Demo Gallery (With 3 Folder Tabs)
function loadDemoGallery(silent = false) {
    APP_STATE.albumConfig = {
        title: 'Cưới Minh & Lan (Demo 3 Folder)',
        studio: 'Minimal Studio',
        folderId: 'demo',
        maxSelect: 5,
        password: '',
        allowDownload: true,
        showFilename: true,
        note: 'Chuyển đổi giữa các Tab thư mục bên dưới (01. Lễ Gia Tiên, 02. Ngoại Cảnh, 03. Tiệc Tối) để xem và thả tim chọn ảnh!',
        isDemo: true
    };
    APP_STATE.photos = [...DEMO_PHOTOS];
    APP_STATE.selectedIds = new Set(['demo_01', 'demo_05', 'demo_09']);
    switchTab('client');
    initClientGalleryUI();
    if (!silent) showToast('Đang xem album Demo với 3 thư mục con mẫu!', 'info');
}

// Route Handler when Opening Shared Link (?a=... or legacy #a=... / #album=...)
function handleUrlHashRouting() {
    const params = new URLSearchParams(window.location.search);
    const queryEncoded = params.get('a') || params.get('album');
    const hash = window.location.hash;
    const hashEncoded = (hash && (hash.startsWith('#a=') || hash.startsWith('#album=')))
        ? hash.replace(/^#(a|album)=/, '').trim()
        : '';

    const encoded = (queryEncoded || hashEncoded || '').trim();
    if (!encoded) return;

    try {
        const data = decodePayload(encoded);
        APP_STATE.albumConfig = {
            title: data.t || '',
            studio: data.s || 'Minimal Studio',
            folderId: data.f || '',
            maxSelect: typeof data.m === 'number' && data.m > 0 ? data.m : 0,
            password: data.p || '',
            allowDownload: data.d !== 0,
            showFilename: data.fn !== 0,
            note: data.n || '',
            isDemo: false
        };

        const navTabs = document.getElementById('studio-nav-tabs');
        if (navTabs) navTabs.classList.add('hidden');

        switchTab('client');
        initClientGalleryUI();
    } catch (err) {
        showToast('Đường dẫn album không hợp lệ hoặc bị thiếu ký tự.', 'error');
    }
}

// Build Folder Tabs metadata from loaded photos
function buildFolderTabsFromPhotos() {
    const map = new Map();
    APP_STATE.photos.forEach(p => {
        const fName = p.folderName || 'Thư mục chính';
        map.set(fName, (map.get(fName) || 0) + 1);
    });
    APP_STATE.folderTabs = [...map.entries()].map(([name, count]) => ({ name, count }));
    APP_STATE.activeFolderTab = 'ALL';
    renderFolderTabsBar();
}

function renderFolderTabsBar() {
    const bar = document.getElementById('client-folder-tabs-bar');
    if (!bar) return;

    if (APP_STATE.folderTabs.length <= 1) {
        bar.classList.add('hidden');
        bar.innerHTML = '';
        return;
    }

    bar.classList.remove('hidden');
    const totalAll = APP_STATE.photos.length;
    const totalSelectedAll = APP_STATE.selectedIds.size;
    const isAllActive = APP_STATE.activeFolderTab === 'ALL';

    const allBtn = `
        <button type="button" onclick="selectClientFolderTab('ALL')"
            class="px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 border ${isAllActive ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-md shadow-amber-500/20' : 'bg-studio-900 text-zinc-300 hover:text-white border-zinc-800'}">
            <i data-lucide="layers" class="w-3.5 h-3.5"></i>
            <span>Tất cả (${totalAll})</span>
            ${totalSelectedAll > 0 ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-bold ${isAllActive ? 'bg-zinc-950 text-amber-400' : 'bg-rose-500/20 text-rose-400'}">♥ ${totalSelectedAll}</span>` : ''}
        </button>
    `;

    const folderBtns = APP_STATE.folderTabs.map(tab => {
        const active = APP_STATE.activeFolderTab === tab.name;
        const safeName = tab.name.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        const folderSelectedCount = APP_STATE.photos.filter(p => (p.folderName || 'Thư mục chính') === tab.name && APP_STATE.selectedIds.has(p.id)).length;
        return `
            <button type="button" onclick="selectClientFolderTab('${safeName}')"
                class="px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 border ${active ? 'bg-amber-500 text-zinc-950 border-amber-400 shadow-md shadow-amber-500/20' : 'bg-studio-900 text-zinc-300 hover:text-white border-zinc-800'}">
                <i data-lucide="folder" class="w-3.5 h-3.5 ${active ? 'text-zinc-950' : 'text-amber-400'}"></i>
                <span>${tab.name} (${tab.count})</span>
                ${folderSelectedCount > 0 ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-bold ${active ? 'bg-zinc-950 text-amber-400' : 'bg-rose-500/20 text-rose-400'}">♥ ${folderSelectedCount}</span>` : ''}
            </button>
        `;
    }).join('');

    bar.innerHTML = allBtn + folderBtns;
    refreshIcons();
}

function selectClientFolderTab(folderName) {
    APP_STATE.activeFolderTab = folderName;
    renderFolderTabsBar();
    updateSelectionCounters();
    renderGalleryGrid();
}

// Initialize Client Gallery View
async function initClientGalleryUI() {
    const cfg = APP_STATE.albumConfig;
    const displayTitle = cfg.title || 'Album Chọn Ảnh';
    document.getElementById('gallery-studio-name').textContent = cfg.studio;
    document.getElementById('gallery-album-title').textContent = displayTitle;
    document.title = `${displayTitle} — ${cfg.studio}`;

    if (cfg.note) {
        document.getElementById('gallery-client-note').textContent = cfg.note;
    }

    const dlAllBtn = document.getElementById('btn-download-selected');
    dlAllBtn.classList.toggle('hidden', !cfg.allowDownload);

    if (cfg.password) {
        document.getElementById('client-password-gate').classList.remove('hidden');
        document.getElementById('client-gallery-main').classList.add('hidden');
        document.getElementById('client-bottom-bar').classList.add('hidden');
        return;
    }

    document.getElementById('client-password-gate').classList.add('hidden');
    document.getElementById('client-gallery-main').classList.remove('hidden');
    document.getElementById('client-bottom-bar').classList.remove('hidden');

    if (cfg.isDemo) {
        restoreSelectionsFromStorage();
        buildFolderTabsFromPhotos();
        updateSelectionCounters();
        renderGalleryGrid();
        return;
    }

    await loadPhotosFromGoogleDrive();
}

function unlockClientAlbum() {
    const entered = document.getElementById('client-password-input').value.trim();
    if (entered === APP_STATE.albumConfig.password) {
        APP_STATE.albumConfig.password = '';
        initClientGalleryUI();
        showToast('Mở khóa album thành công!', 'success');
    } else {
        showToast('Mật khẩu không chính xác!', 'error');
    }
}

// Fetch Google Drive Files (Supporting subfolders as Tabs + flat folder)
async function loadPhotosFromGoogleDrive() {
    const cfg = APP_STATE.albumConfig;
    const loadingEl = document.getElementById('gallery-loading-state');
    const errorEl = document.getElementById('gallery-error-state');
    const gridEl = document.getElementById('gallery-photo-grid');

    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    gridEl.innerHTML = '';

    try {
        if (!cfg.title) {
            const detectedName = await fetchDriveRootFolderName(cfg.folderId);
            if (detectedName) {
                cfg.title = detectedName;
                document.getElementById('gallery-album-title').textContent = detectedName;
                document.title = `${detectedName} — ${cfg.studio}`;
            } else {
                document.getElementById('gallery-album-title').textContent = 'Album Chọn Ảnh';
            }
        }

        const photos = await fetchDriveAlbumStructure(cfg.folderId);
        loadingEl.classList.add('hidden');

        if (!photos || photos.length === 0) {
            errorEl.classList.remove('hidden');
            document.getElementById('gallery-error-message').textContent =
                'Không tìm thấy ảnh nào trong thư mục này. Hãy đảm bảo thư mục Google Drive đã bật "Bất kỳ ai có đường liên kết đều có thể xem" và có chứa file ảnh (JPG, PNG, WEBP...).';
            return;
        }

        APP_STATE.photos = photos;
        restoreSelectionsFromStorage();
        buildFolderTabsFromPhotos();
        updateSelectionCounters();
        renderGalleryGrid();
    } catch (err) {
        console.error('Lỗi tải ảnh Drive:', err);
        loadingEl.classList.add('hidden');
        errorEl.classList.remove('hidden');
        document.getElementById('gallery-error-message').textContent =
            err.message || 'Không thể kết nối đến thư mục Google Drive.';
    }
}

// Fetch Root Google Drive Folder Name (Official API or Public Fallback)
async function fetchDriveRootFolderName(folderId) {
    if (!folderId || folderId === 'demo') return '';
    try {
        if (DEFAULT_GDRIVE_API_KEY && DEFAULT_GDRIVE_API_KEY.trim().length > 10) {
            const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=name&key=${encodeURIComponent(DEFAULT_GDRIVE_API_KEY.trim())}`;
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                if (data && data.name) return data.name.trim();
            }
        }

        const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
        const proxyBuilders = [
            (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
            (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
            (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
        ];
        for (const buildProxy of proxyBuilders) {
            try {
                const resp = await fetch(buildProxy(embedUrl));
                if (resp.ok) {
                    const htmlText = await resp.text();
                    const doc = new DOMParser().parseFromString(htmlText, 'text/html');
                    const rawTitle = (doc.querySelector('title')?.textContent || '').trim();
                    const cleaned = rawTitle.replace(/\s*-\s*Google\s*Drive\s*$/i, '').trim();
                    if (cleaned && !/^Google\s*Drive$/i.test(cleaned)) {
                        return cleaned;
                    }
                }
            } catch (e) { /* Try next proxy */ }
        }
    } catch (err) {
        console.warn('Không lấy được tên thư mục Drive:', err);
    }
    return '';
}

// Fetch album structure: checks for subfolders first, then loads images per folder
async function fetchDriveAlbumStructure(rootFolderId) {
    if (DEFAULT_GDRIVE_API_KEY && DEFAULT_GDRIVE_API_KEY.trim().length > 10) {
        return await fetchDriveWithOfficialApi(rootFolderId, DEFAULT_GDRIVE_API_KEY.trim());
    }
    return await fetchDrivePublicWithSubfolders(rootFolderId);
}

// Method A: Official Google Drive API v3 (Supports Subfolders + Unlimited Pagination)
async function fetchDriveWithOfficialApi(rootFolderId, apiKey) {
    const subfolders = [];
    let folderPageToken = '';
    do {
        const qFolder = encodeURIComponent(`'${rootFolderId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`);
        const url = `https://www.googleapis.com/drive/v3/files?q=${qFolder}&fields=nextPageToken,files(id,name)&orderBy=name&pageSize=100&key=${encodeURIComponent(apiKey)}${folderPageToken ? `&pageToken=${folderPageToken}` : ''}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Không thể truy cập Google Drive API.');
        const data = await res.json();
        if (data.files) subfolders.push(...data.files);
        folderPageToken = data.nextPageToken || '';
    } while (folderPageToken);

    const foldersToScan = subfolders.length > 0
        ? subfolders.map(sf => ({ id: sf.id, name: sf.name }))
        : [{ id: rootFolderId, name: 'Tất cả ảnh' }];

    const allPhotos = [];
    for (const folder of foldersToScan) {
        let pageToken = '';
        do {
            const qImg = encodeURIComponent(`'${folder.id}' in parents and mimeType contains 'image/' and trashed = false`);
            const url = `https://www.googleapis.com/drive/v3/files?q=${qImg}&fields=nextPageToken,files(id,name,mimeType)&orderBy=name&pageSize=1000&key=${encodeURIComponent(apiKey)}${pageToken ? `&pageToken=${pageToken}` : ''}`;
            const res = await fetch(url);
            if (!res.ok) break;
            const data = await res.json();
            (data.files || []).forEach(f => {
                allPhotos.push(buildDrivePhotoObject(f.id, f.name, folder.name));
            });
            pageToken = data.nextPageToken || '';
        } while (pageToken);
    }
    return allPhotos;
}

// Method B: Keyless Public Embedded Folder Scrape (Supports Subfolders as Tabs)
async function fetchDrivePublicWithSubfolders(rootFolderId) {
    const rootItems = await scrapeSingleDriveEmbeddedFolder(rootFolderId);
    const subfolders = rootItems.filter(item => item.isFolder);
    const rootImages = rootItems.filter(item => !item.isFolder);

    const allPhotos = [];

    if (rootImages.length > 0) {
        const defaultLabel = subfolders.length > 0 ? 'Ảnh chung' : 'Tất cả ảnh';
        rootImages.forEach(img => {
            allPhotos.push(buildDrivePhotoObject(img.id, img.name, defaultLabel));
        });
    }

    if (subfolders.length > 0) {
        subfolders.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
        const subResults = await Promise.all(
            subfolders.map(async sf => {
                const subItems = await scrapeSingleDriveEmbeddedFolder(sf.id);
                return subItems
                    .filter(it => !it.isFolder)
                    .map(img => buildDrivePhotoObject(img.id, img.name, sf.name));
            })
        );
        subResults.forEach(list => allPhotos.push(...list));
    }

    return allPhotos;
}

// Scrape a single public Drive folder via embeddedfolderview
async function scrapeSingleDriveEmbeddedFolder(folderId) {
    const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`;
    const proxyBuilders = [
        (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
        (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
        (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`
    ];

    let htmlText = '';
    for (const buildProxy of proxyBuilders) {
        try {
            const resp = await fetch(buildProxy(embedUrl));
            if (resp.ok) {
                const text = await resp.text();
                if (text && (text.includes('flip-entry') || text.includes('drive.google.com'))) {
                    htmlText = text;
                    break;
                }
            }
        } catch (e) {
            // Try next proxy
        }
    }

    if (!htmlText) return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, 'text/html');
    const entries = doc.querySelectorAll('.flip-entry');
    const items = [];
    const seenIds = new Set();

    entries.forEach(entry => {
        const rawId = entry.id || '';
        const fileId = rawId.replace(/^entry-/, '').trim();
        const titleEl = entry.querySelector('.flip-entry-title');
        const fileName = titleEl ? titleEl.textContent.trim() : '';
        const linkEl = entry.querySelector('a');
        const href = linkEl ? (linkEl.getAttribute('href') || '') : '';
        const isFolder = href.includes('/folders/') || href.includes('embeddedfolderview');

        if (fileId && fileName && !seenIds.has(fileId)) {
            seenIds.add(fileId);
            if (isFolder || /\.(jpe?g|png|webp|gif|heic|heif|bmp|tiff?)$/i.test(fileName)) {
                items.push({ id: fileId, name: fileName, isFolder });
            }
        }
    });

    items.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    return items;
}

function buildDrivePhotoObject(id, name, folderName = 'Tất cả ảnh') {
    return {
        id,
        name,
        folderName,
        baseName: name.replace(/\.[^/.]+$/, ''),
        thumbUrl: `https://lh3.googleusercontent.com/d/${id}=w700`,
        fullUrl: `https://lh3.googleusercontent.com/d/${id}=w1800`,
        downloadUrl: `https://drive.google.com/uc?export=download&id=${id}`
    };
}

// LocalStorage persistence for client selections
function getStorageKey() {
    return `minimal_sel_${APP_STATE.albumConfig.folderId || 'demo'}`;
}

function saveSelectionsToStorage() {
    try {
        localStorage.setItem(getStorageKey(), JSON.stringify([...APP_STATE.selectedIds]));
    } catch (e) { /* Ignore storage quota errors */ }
}

function restoreSelectionsFromStorage() {
    try {
        const raw = localStorage.getItem(getStorageKey());
        if (raw) {
            const arr = JSON.parse(raw);
            const validIds = new Set(APP_STATE.photos.map(p => p.id));
            APP_STATE.selectedIds = new Set(arr.filter(id => validIds.has(id)));
        }
    } catch (e) { /* Ignore parse errors */ }
}

// Filter & Render Photo Grid
function setGalleryFilter(filterMode) {
    APP_STATE.currentFilter = filterMode;
    ['all', 'selected', 'unselected'].forEach(mode => {
        const btn = document.getElementById(`filter-pill-${mode}`);
        if (!btn) return;
        if (mode === filterMode) {
            btn.className = 'filter-pill px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-800 text-white transition flex items-center gap-1.5';
        } else {
            btn.className = 'filter-pill px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white transition flex items-center gap-1.5';
        }
    });
    renderGalleryGrid();
}

function updateSelectionCounters() {
    const folderScopePhotos = APP_STATE.activeFolderTab === 'ALL'
        ? APP_STATE.photos
        : APP_STATE.photos.filter(p => (p.folderName || 'Thư mục chính') === APP_STATE.activeFolderTab);

    const total = folderScopePhotos.length;
    const selectedInScope = folderScopePhotos.filter(p => APP_STATE.selectedIds.has(p.id)).length;
    const unselected = Math.max(0, total - selectedInScope);

    const totalSelectedAll = APP_STATE.selectedIds.size;
    const maxLimit = APP_STATE.albumConfig.maxSelect;

    document.getElementById('count-all').textContent = total;
    document.getElementById('count-selected-pill').textContent = selectedInScope;
    document.getElementById('count-unselected').textContent = unselected;
    document.getElementById('bar-selected-count').textContent = totalSelectedAll;

    const limitTextEl = document.getElementById('bar-max-limit-text');
    const overBadgeEl = document.getElementById('bar-over-limit-badge');
    const progressEl = document.getElementById('bar-progress-fill');

    if (maxLimit > 0) {
        limitTextEl.textContent = ` / ${maxLimit}`;
        const pct = Math.min(100, Math.round((totalSelectedAll / maxLimit) * 100));
        progressEl.style.width = `${pct}%`;
        overBadgeEl.classList.toggle('hidden', totalSelectedAll <= maxLimit);
    } else {
        limitTextEl.textContent = ' ảnh';
        progressEl.style.width = totalSelectedAll > 0 ? '100%' : '0%';
        overBadgeEl.classList.add('hidden');
    }
}

function renderGalleryGrid() {
    const grid = document.getElementById('gallery-photo-grid');
    const query = (document.getElementById('gallery-search-input').value || '').trim().toLowerCase();
    const showFn = APP_STATE.albumConfig.showFilename;
    const allowDl = APP_STATE.albumConfig.allowDownload;

    const filtered = APP_STATE.photos.filter(p => {
        if (APP_STATE.activeFolderTab !== 'ALL' && (p.folderName || 'Thư mục chính') !== APP_STATE.activeFolderTab) {
            return false;
        }
        const isSel = APP_STATE.selectedIds.has(p.id);
        if (APP_STATE.currentFilter === 'selected' && !isSel) return false;
        if (APP_STATE.currentFilter === 'unselected' && isSel) return false;
        if (query && !p.name.toLowerCase().includes(query)) return false;
        return true;
    });

    APP_STATE.filteredPhotosCache = filtered;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-16 text-center text-zinc-500 text-sm">
                Không có bức ảnh nào khớp với bộ lọc hiện tại.
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map((photo, idx) => {
        const isSelected = APP_STATE.selectedIds.has(photo.id);
        const borderClass = isSelected
            ? 'ring-2 ring-amber-400 border-amber-400/80 shadow-lg shadow-amber-500/15'
            : 'border-zinc-800/90 hover:border-zinc-700';

        return `
            <div class="photo-card group relative rounded-2xl overflow-hidden bg-studio-900 border transition-all duration-200 flex flex-col ${borderClass}">
                <!-- Image Clickable Area -->
                <div onclick="openLightbox(${idx})" class="relative aspect-[3/4] bg-studio-950 overflow-hidden cursor-zoom-in">
                    <img src="${photo.thumbUrl}" alt="${photo.name}" loading="lazy"
                        onerror="this.onerror=null; this.src='https://placehold.co/600x800/18181c/a1a1aa?text=${encodeURIComponent(photo.name)}';"
                        class="photo-card-img w-full h-full object-cover">

                    <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 opacity-60 group-hover:opacity-90 transition-opacity"></div>

                    <!-- Select Heart Button -->
                    <button type="button" onclick="event.stopPropagation(); togglePhotoSelection('${photo.id}', this)"
                        title="${isSelected ? 'Bỏ chọn ảnh này' : 'Chọn ảnh này'}"
                        class="absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-md ${isSelected ? 'bg-rose-500 text-white scale-105' : 'bg-black/55 hover:bg-black/80 text-zinc-200 border border-white/15'}">
                        <i data-lucide="heart" class="w-4 h-4 ${isSelected ? 'fill-white' : ''}"></i>
                    </button>

                    ${isSelected ? `
                        <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-amber-400 text-zinc-950 text-[10px] font-extrabold tracking-wide uppercase shadow">
                            Đã chọn
                        </span>
                    ` : ''}
                </div>

                <!-- Bottom Filename & Download Bar -->
                ${(showFn || allowDl) ? `
                    <div class="px-3 py-2 flex items-center justify-between gap-2 bg-studio-900 border-t border-zinc-800/80">
                        <div class="min-w-0">
                            <span class="block text-[11px] font-mono text-zinc-300 truncate" title="${photo.name}">${showFn ? photo.name : ''}</span>
                            ${APP_STATE.folderTabs.length > 1 && APP_STATE.activeFolderTab === 'ALL' ? `<span class="block text-[10px] text-amber-400/80 truncate mt-0.5">${photo.folderName}</span>` : ''}
                        </div>
                        ${allowDl ? `
                            <a href="${photo.downloadUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="Tải ảnh này"
                                class="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 transition shrink-0">
                                <i data-lucide="download" class="w-3.5 h-3.5"></i>
                            </a>
                        ` : ''}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    refreshIcons();
}

// Toggle Selection State for a Photo
function togglePhotoSelection(photoId, btnEl = null) {
    if (APP_STATE.selectedIds.has(photoId)) {
        APP_STATE.selectedIds.delete(photoId);
    } else {
        APP_STATE.selectedIds.add(photoId);
        if (btnEl) btnEl.classList.add('animate-heart');
    }
    saveSelectionsToStorage();
    renderFolderTabsBar();
    updateSelectionCounters();
    renderGalleryGrid();
    updateLightboxSelectState();
}

function clearAllSelections() {
    if (APP_STATE.selectedIds.size === 0) return;
    APP_STATE.selectedIds.clear();
    saveSelectionsToStorage();
    renderFolderTabsBar();
    updateSelectionCounters();
    renderGalleryGrid();
    showToast('Đã bỏ chọn toàn bộ ảnh.', 'info');
}

// Download Selected Photos
function downloadSelectedPhotos() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Vui lòng chọn ít nhất 1 ảnh trước khi tải!', 'warning');
        return;
    }
    if (selected.length === 1) {
        window.open(selected[0].downloadUrl, '_blank');
        return;
    }
    showToast(`Đang mở tải xuống ${Math.min(selected.length, 5)} ảnh đầu tiên (vui lòng cho phép pop-up trình duyệt)...`, 'info');
    selected.slice(0, 5).forEach((p, index) => {
        setTimeout(() => window.open(p.downloadUrl, '_blank'), index * 450);
    });
}

// ============================================================
// LIGHTBOX VIEWER LOGIC
// ============================================================
function openLightbox(filteredIdx) {
    APP_STATE.lightboxIndex = filteredIdx;
    document.getElementById('lightbox-modal').classList.remove('hidden');
    renderLightboxContent();
}

function closeLightbox() {
    document.getElementById('lightbox-modal').classList.add('hidden');
}

function navigateLightbox(step) {
    const len = APP_STATE.filteredPhotosCache.length;
    if (len === 0) return;
    APP_STATE.lightboxIndex = (APP_STATE.lightboxIndex + step + len) % len;
    renderLightboxContent();
}

function renderLightboxContent() {
    const list = APP_STATE.filteredPhotosCache;
    const photo = list[APP_STATE.lightboxIndex];
    if (!photo) return;

    document.getElementById('lightbox-counter').textContent = `${APP_STATE.lightboxIndex + 1} / ${list.length}`;
    document.getElementById('lightbox-filename').textContent = photo.name;

    const folderBadge = document.getElementById('lightbox-folder-badge');
    if (APP_STATE.folderTabs.length > 1) {
        folderBadge.textContent = photo.folderName;
        folderBadge.classList.remove('hidden');
    } else {
        folderBadge.classList.add('hidden');
    }

    const imgEl = document.getElementById('lightbox-img');
    imgEl.style.opacity = '0.4';
    imgEl.onload = () => { imgEl.style.opacity = '1'; };
    imgEl.onerror = () => {
        imgEl.src = photo.thumbUrl;
        imgEl.style.opacity = '1';
    };
    imgEl.src = photo.fullUrl;

    const dlBtn = document.getElementById('lightbox-download-btn');
    dlBtn.href = photo.downloadUrl;
    dlBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);

    updateLightboxSelectState();
}

function updateLightboxSelectState() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (!photo) return;
    const isSel = APP_STATE.selectedIds.has(photo.id);
    const btn = document.getElementById('lightbox-select-btn');
    const label = document.getElementById('lightbox-select-label');

    if (isSel) {
        btn.className = 'flex-1 sm:flex-initial justify-center px-5 sm:px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-rose-500 text-white shadow-lg shadow-rose-500/30';
        label.textContent = 'Đã chọn (Bấm bỏ chọn)';
    } else {
        btn.className = 'flex-1 sm:flex-initial justify-center px-5 sm:px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700';
        label.textContent = 'Chọn ảnh này';
    }
    refreshIcons();
}

function toggleCurrentLightboxSelection() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (!photo) return;
    togglePhotoSelection(photo.id);
}

// Keyboard & Touch Swipe Support
function setupKeyboardAndTouchListeners() {
    document.addEventListener('keydown', (e) => {
        const lb = document.getElementById('lightbox-modal');
        if (lb.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === ' ') {
            e.preventDefault();
            toggleCurrentLightboxSelection();
        }
    });

    let touchStartX = 0;
    const stage = document.getElementById('lightbox-stage');
    stage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            navigateLightbox(diff < 0 ? 1 : -1);
        }
    }, { passive: true });
}

// ============================================================
// EXPORT SELECTION MODAL LOGIC
// ============================================================
function openExportSelectionModal() {
    if (APP_STATE.selectedIds.size === 0) {
        showToast('Bạn chưa chọn bức ảnh nào! Hãy bấm biểu tượng trái tim trên ảnh.', 'warning');
        return;
    }
    document.getElementById('export-modal-count').textContent = APP_STATE.selectedIds.size;
    if (APP_STATE.folderTabs.length > 1) {
        document.getElementById('export-sep-mode').value = 'by-folder';
    }
    updateExportTextarea();
    document.getElementById('export-modal').classList.remove('hidden');
    refreshIcons();
}

function closeExportModal() {
    document.getElementById('export-modal').classList.add('hidden');
}

function updateExportTextarea() {
    const extMode = document.getElementById('export-ext-mode').value;
    const sepMode = document.getElementById('export-sep-mode').value;
    const selectedPhotos = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));

    const formatName = (p) => extMode === 'no-ext' ? p.baseName : p.name;
    const names = selectedPhotos.map(formatName);
    let output = '';
    if (sepMode === 'newline') {
        output = names.join('\n');
    } else if (sepMode === 'comma') {
        output = names.join(', ');
    } else if (sepMode === 'lightroom') {
        output = names.join(' OR ');
    } else if (sepMode === 'by-folder') {
        const groups = new Map();
        selectedPhotos.forEach(p => {
            const folder = p.folderName || 'Thư mục chính';
            if (!groups.has(folder)) groups.set(folder, []);
            groups.get(folder).push(formatName(p));
        });
        output = [...groups.entries()]
            .map(([folder, list]) => `📁 ${folder} (${list.length} ảnh):\n${list.join('\n')}`)
            .join('\n\n');
    }

    document.getElementById('export-result-textarea').value = output;
}

function copyExportedList() {
    const textarea = document.getElementById('export-result-textarea');
    textarea.select();
    textarea.setSelectionRange(0, 99999);
    document.execCommand('copy');
    showToast('Đã copy danh sách tên ảnh! Hãy dán gửi cho Studio.', 'success');
}

function downloadTxtList() {
    const text = document.getElementById('export-result-textarea').value;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DanhSachAnhChon_${(APP_STATE.albumConfig.title || 'Album').replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Đã tải file .TXT danh sách ảnh!', 'success');
}

// ============================================================
// TAB 3: LOCAL DESKTOP FILE FILTER & COPIER
// ============================================================
function importCurrentSessionSelections() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Chưa có ảnh nào được chọn ở Tab Giao diện khách.', 'warning');
        return;
    }
    document.getElementById('filter-names-input').value = selected.map(p => p.name).join('\n');
    parseFilterInputNames();
    showToast(`Đã nhập ${selected.length} tên ảnh từ phiên làm việc hiện tại.`, 'success');
}

function parseFilterInputNames() {
    const raw = document.getElementById('filter-names-input').value || '';
    const cleanedLines = raw
        .split(/\r?\n/)
        .filter(line => !line.trim().startsWith('📁'))
        .join('\n');

    const tokens = cleanedLines
        .split(/[\n,;|\t]+/)
        .map(t => t.trim())
        .filter(t => t.length > 0 && t.toUpperCase() !== 'OR');

    const normalizedSet = new Set();
    tokens.forEach(token => {
        const fileNameOnly = token.split(/[\\/]/).pop().trim().toLowerCase();
        if (fileNameOnly) {
            normalizedSet.add(fileNameOnly);
            normalizedSet.add(fileNameOnly.replace(/\.[^/.]+$/, ''));
        }
    });

    const uniqueBaseNames = new Set(
        tokens.map(t => t.split(/[\\/]/).pop().trim().toLowerCase().replace(/\.[^/.]+$/, '')).filter(Boolean)
    );
    APP_STATE.parsedFilterTargets = normalizedSet;
    document.getElementById('parsed-target-count').textContent = uniqueBaseNames.size;
    return uniqueBaseNames;
}

async function pickSourceDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục. Hãy dùng Chrome/Edge trên máy tính.', 'error');
        return;
    }
    try {
        const destMode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
        APP_STATE.sourceDirHandle = await window.showDirectoryPicker({
            mode: destMode === 'subfolder' ? 'readwrite' : 'read'
        });
        document.getElementById('source-folder-name').textContent = `📁 ${APP_STATE.sourceDirHandle.name}`;
        document.getElementById('source-folder-name').classList.replace('text-zinc-500', 'text-amber-300');
        showToast(`Đã chọn thư mục nguồn: ${APP_STATE.sourceDirHandle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') showToast('Không thể mở thư mục nguồn.', 'error');
    }
}

function toggleDestFolderMode() {
    const destMode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    const subBox = document.getElementById('dest-subfolder-box');
    const customBox = document.getElementById('dest-custom-box');
    if (subBox) subBox.classList.toggle('hidden', destMode !== 'subfolder');
    if (customBox) customBox.classList.toggle('hidden', destMode !== 'custom');
}

function sanitizeFolderName(name) {
    return (name || '')
        .replace(/[<>:"/\\|?*\x00-\x1F]/g, '_')
        .replace(/\.+$/g, '')
        .trim();
}

async function pickDestDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục. Hãy dùng Chrome/Edge trên máy tính.', 'error');
        return;
    }
    try {
        APP_STATE.destDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        document.getElementById('dest-folder-name').textContent = `📁 ${APP_STATE.destDirHandle.name}`;
        document.getElementById('dest-folder-name').classList.replace('text-zinc-500', 'text-emerald-300');
        showToast(`Đã chọn thư mục đích: ${APP_STATE.destDirHandle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') showToast('Không thể mở thư mục đích.', 'error');
    }
}

function appendFilterLog(msg, colorClass = 'text-zinc-300') {
    const box = document.getElementById('filter-log-box');
    const line = document.createElement('div');
    line.className = colorClass;
    line.textContent = msg;
    box.appendChild(line);
    box.scrollTop = box.scrollHeight;
}

function copyMissingNames() {
    if (!APP_STATE.lastMissingNames || APP_STATE.lastMissingNames.length === 0) return;
    const temp = document.createElement('textarea');
    temp.value = APP_STATE.lastMissingNames.join('\n');
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(`Đã copy ${APP_STATE.lastMissingNames.length} mã ảnh bị thiếu!`, 'success');
}

function matchesExtensionFilter(ext, extFilterMode) {
    const rawExts = new Set(['cr2', 'cr3', 'arw', 'nef', 'nrw', 'raf', 'dng', 'orf', 'rw2', 'pef', 'srw']);
    const imgExts = new Set(['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif', 'tif', 'tiff', 'bmp']);
    if (extFilterMode === 'raw-only') return rawExts.has(ext);
    if (extFilterMode === 'jpg-only') return imgExts.has(ext);
    return true;
}

async function runLocalFileFilter(dryRun = false) {
    const uniqueTargets = parseFilterInputNames();
    if (uniqueTargets.size === 0) {
        showToast('Vui lòng dán danh sách tên ảnh cần lọc!', 'warning');
        return;
    }
    if (!APP_STATE.sourceDirHandle) {
        showToast('Vui lòng chọn Thư mục nguồn chứa ảnh gốc!', 'warning');
        return;
    }

    const destMode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    let targetDestHandle = null;
    let subfolderName = '';

    if (!dryRun) {
        if (destMode === 'subfolder') {
            const rawSub = document.getElementById('filter-subfolder-name').value.trim();
            subfolderName = sanitizeFolderName(rawSub);
            if (!subfolderName) {
                showToast('Vui lòng nhập tên thư mục con cần tạo trong thư mục nguồn!', 'warning');
                document.getElementById('filter-subfolder-name').focus();
                return;
            }
            try {
                if (typeof APP_STATE.sourceDirHandle.requestPermission === 'function') {
                    const perm = await APP_STATE.sourceDirHandle.requestPermission({ mode: 'readwrite' });
                    if (perm !== 'granted') {
                        showToast('Vui lòng cấp quyền ghi vào thư mục nguồn để tự động tạo thư mục con!', 'error');
                        return;
                    }
                }
                targetDestHandle = await APP_STATE.sourceDirHandle.getDirectoryHandle(subfolderName, { create: true });
            } catch (permErr) {
                showToast('Không thể tạo thư mục con trong thư mục nguồn. Hãy chọn lại thư mục nguồn và cấp quyền chỉnh sửa.', 'error');
                return;
            }
        } else {
            if (!APP_STATE.destDirHandle) {
                showToast('Vui lòng chọn Thư mục đích để lưu ảnh đã lọc!', 'warning');
                return;
            }
            targetDestHandle = APP_STATE.destDirHandle;
        }
    }

    const recursive = document.getElementById('filter-recursive').checked;
    const matchByBase = document.getElementById('filter-match-raw').checked;
    const extFilterMode = document.getElementById('filter-ext-type').value;
    const overwriteMode = document.getElementById('filter-overwrite-mode').value;

    const logBox = document.getElementById('filter-log-box');
    const statusLabel = document.getElementById('filter-status-label');
    const pctLabel = document.getElementById('filter-progress-percent');
    const bar = document.getElementById('filter-progress-bar');
    const btnCopyMissing = document.getElementById('btn-copy-missing-list');

    logBox.innerHTML = '';
    btnCopyMissing.classList.add('hidden');
    bar.style.width = '10%';
    pctLabel.textContent = '10%';
    statusLabel.textContent = dryRun ? 'Đang quét thử thư mục nguồn...' : 'Đang quét thư mục nguồn...';
    appendFilterLog(`> Bắt đầu ${dryRun ? 'quét kiểm tra' : 'quét & lọc'} trong "${APP_STATE.sourceDirHandle.name}"...`, 'text-amber-300');

    const matchedHandles = [];
    const matchedBaseNames = new Set();

    async function scanDirectory(dirHandle, relativePath = '') {
        for await (const entry of dirHandle.values()) {
            if (entry.kind === 'file') {
                const lowerName = entry.name.toLowerCase();
                const ext = lowerName.includes('.') ? lowerName.split('.').pop() : '';
                if (!matchesExtensionFilter(ext, extFilterMode)) continue;

                const lowerBase = lowerName.replace(/\.[^/.]+$/, '');
                const isMatch = matchByBase
                    ? APP_STATE.parsedFilterTargets.has(lowerBase)
                    : APP_STATE.parsedFilterTargets.has(lowerName);

                if (isMatch) {
                    matchedHandles.push({ handle: entry, name: entry.name, path: relativePath });
                    matchedBaseNames.add(lowerBase);
                }
            } else if (entry.kind === 'directory' && recursive) {
                if (destMode === 'subfolder' && subfolderName && entry.name.toLowerCase() === subfolderName.toLowerCase()) {
                    continue;
                }
                await scanDirectory(entry, `${relativePath}${entry.name}/`);
            }
        }
    }

    try {
        await scanDirectory(APP_STATE.sourceDirHandle);

        const missingList = [...uniqueTargets].filter(t => !matchedBaseNames.has(t));
        APP_STATE.lastMissingNames = missingList;

        if (matchedHandles.length === 0) {
            statusLabel.textContent = 'Không tìm thấy file nào trùng tên';
            bar.style.width = '100%';
            pctLabel.textContent = '100%';
            appendFilterLog('! Không tìm thấy file nào khớp với danh sách yêu cầu.', 'text-rose-400');
            if (missingList.length > 0) btnCopyMissing.classList.remove('hidden');
            showToast('Không tìm thấy file nào khớp tên trong thư mục nguồn.', 'warning');
            return;
        }

        if (dryRun) {
            let totalBytes = 0;
            for (const item of matchedHandles) {
                const f = await item.handle.getFile();
                totalBytes += f.size;
            }
            const totalMB = (totalBytes / (1024 * 1024)).toFixed(1);
            bar.style.width = '100%';
            pctLabel.textContent = '100%';
            statusLabel.textContent = `Khớp ${matchedHandles.length} file (${totalMB} MB)`;
            appendFilterLog(`✓ Tìm thấy ${matchedHandles.length} file khớp (Tổng dung lượng ~${totalMB} MB):`, 'text-emerald-400');
            matchedHandles.slice(0, 40).forEach(m => appendFilterLog(`  • ${m.path}${m.name}`, 'text-zinc-300'));
            if (matchedHandles.length > 40) {
                appendFilterLog(`  ... và ${matchedHandles.length - 40} file khác.`, 'text-zinc-500');
            }
            if (missingList.length > 0) {
                appendFilterLog(`! Thiếu ${missingList.length} mã ảnh: ${missingList.join(', ')}`, 'text-rose-400');
                btnCopyMissing.classList.remove('hidden');
            }
            showToast(`Quét thử xong: khớp ${matchedHandles.length} file (${totalMB} MB).`, 'success');
            return;
        }

        appendFilterLog(`> Tìm thấy ${matchedHandles.length} file khớp. Bắt đầu sao chép...`, 'text-emerald-400');

        let copiedCount = 0;
        let skippedCount = 0;
        for (let i = 0; i < matchedHandles.length; i++) {
            const item = matchedHandles[i];
            statusLabel.textContent = `Đang xử lý (${i + 1}/${matchedHandles.length}): ${item.name}`;

            if (overwriteMode === 'skip') {
                try {
                    await targetDestHandle.getFileHandle(item.name, { create: false });
                    skippedCount++;
                    appendFilterLog(`- Bỏ qua (đã có): ${item.name}`, 'text-zinc-500');
                    continue;
                } catch (notFoundErr) {
                    // Proceed to copy
                }
            }

            const fileData = await item.handle.getFile();
            const newFileHandle = await targetDestHandle.getFileHandle(item.name, { create: true });
            const writable = await newFileHandle.createWritable();
            await writable.write(fileData);
            await writable.close();

            copiedCount++;
            const pct = Math.round(((i + 1) / matchedHandles.length) * 100);
            bar.style.width = `${pct}%`;
            pctLabel.textContent = `${pct}%`;
            appendFilterLog(`✓ Đã chép: ${item.path}${item.name}`, 'text-zinc-200');
        }

        const destDisplayName = destMode === 'subfolder'
            ? `${APP_STATE.sourceDirHandle.name}/${targetDestHandle.name}`
            : targetDestHandle.name;

        bar.style.width = '100%';
        pctLabel.textContent = '100%';
        statusLabel.textContent = `Hoàn tất! Đã chép ${copiedCount} file${skippedCount > 0 ? `, bỏ qua ${skippedCount}` : ''}.`;
        appendFilterLog(`=== HOÀN TẤT: Đã chép ${copiedCount} file vào "${destDisplayName}" ===`, 'text-emerald-400 font-bold');

        if (missingList.length > 0) {
            appendFilterLog(`! Lưu ý: Không tìm thấy ${missingList.length} mã ảnh: ${missingList.join(', ')}`, 'text-amber-400');
            btnCopyMissing.classList.remove('hidden');
        }

        showToast(`Thành công! Đã chép ${copiedCount} file ảnh sang "${destDisplayName}".`, 'success');
    } catch (err) {
        console.error(err);
        statusLabel.textContent = 'Có lỗi xảy ra trong quá trình sao chép';
        appendFilterLog(`X Lỗi: ${err.message}`, 'text-rose-400');
        showToast('Lỗi khi truy cập hoặc ghi file trên ổ cứng.', 'error');
    }
}
