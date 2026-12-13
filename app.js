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

// Demo Sample Videos included in Demo Client Experience
const DEMO_VIDEOS = [
    {
        id: 'demo_vid_01',
        name: 'MINH_LAN_PREWEDDING_CUT_V1.MP4',
        folderName: '04. Video Highlight',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
        embedUrl: '',
        downloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
    },
    {
        id: 'demo_vid_02',
        name: 'MINH_LAN_TEASER_4K_V2.MP4',
        folderName: '04. Video Highlight',
        streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
        embedUrl: '',
        downloadUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
    }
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
    videos: [],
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
    mobileGridCols: 2,
    activeVideoIndex: 0,
    videoFeedbacks: [],
    isEditorReadOnly: false,
    pendingSyncedSelections: [],
    pendingSyncedFeedbacks: []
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
// 1. UTILITIES: TOAST, ESCAPE HTML, TAB SWITCHING
// ============================================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const colors = {
        success: 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100',
        error: 'border-rose-500/40 bg-rose-950/90 text-rose-100',
        warning: 'border-champagne-500/40 bg-amber-950/90 text-champagne-200',
        info: 'border-white/15 bg-obsidian-900/95 text-zinc-100'
    };

    const icons = {
        success: 'check-circle-2',
        error: 'alert-circle',
        warning: 'alert-triangle',
        info: 'info'
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl text-xs font-medium transition-all duration-300 opacity-0 translate-y-[-8px] ${colors[type] || colors.info}`;
    toast.innerHTML = `
        <i data-lucide="${icons[type] || 'info'}" class="w-4 h-4 shrink-0"></i>
        <span class="leading-snug">${escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    refreshIcons();

    requestAnimationFrame(() => {
        toast.classList.remove('opacity-0', 'translate-y-[-8px]');
    });

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-[-8px]');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getBaseFileName(filename) {
    if (!filename) return '';
    const lastDot = filename.lastIndexOf('.');
    return lastDot > 0 ? filename.substring(0, lastDot) : filename;
}

function switchTab(tabName) {
    APP_STATE.currentTab = tabName;

    const views = ['creator', 'client', 'filter'];
    views.forEach(v => {
        const section = document.getElementById(`view-${v}`);
        const btn = document.getElementById(`nav-tab-${v}`);
        if (section) section.classList.toggle('hidden', v !== tabName);
        if (btn) {
            if (v === tabName) {
                btn.classList.add('bg-champagne-500', 'text-obsidian-950', 'font-semibold', 'shadow-sm');
                btn.classList.remove('text-zinc-400', 'hover:text-white', 'font-medium');
            } else {
                btn.classList.remove('bg-champagne-500', 'text-obsidian-950', 'font-semibold', 'shadow-sm');
                btn.classList.add('text-zinc-400', 'hover:text-white', 'font-medium');
            }
        }
    });

    if (tabName === 'client' && APP_STATE.photos.length === 0 && APP_STATE.videos.length === 0 && !APP_STATE.albumConfig.folderId) {
        loadDemoGallery(true);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    refreshIcons();
}

// ============================================================
// 2. TAB 1: GOOGLE DRIVE CHECKER, LINK & QR GENERATOR
// ============================================================
function extractDriveFolderId(input) {
    if (!input) return '';
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;

    const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
    if (folderMatch) return folderMatch[1];

    const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParamMatch) return idParamMatch[1];

    return '';
}

function debouncedCheckDriveLink() {
    clearTimeout(APP_STATE.driveCheckTimer);
    const badge = document.getElementById('drive-check-badge');
    const inputVal = document.getElementById('cfg-drive-link')?.value || '';

    if (!inputVal.trim()) {
        if (badge) {
            badge.textContent = 'Chưa kiểm tra';
            badge.className = 'text-[11px] font-medium text-zinc-500';
        }
        return;
    }

    if (badge) {
        badge.textContent = 'Đang kiểm tra quyền Drive...';
        badge.className = 'text-[11px] font-medium text-champagne-400';
    }

    APP_STATE.driveCheckTimer = setTimeout(() => verifyDriveFolderAccess(inputVal), 600);
}

async function verifyDriveFolderAccess(rawUrl) {
    const badge = document.getElementById('drive-check-badge');
    const folderId = extractDriveFolderId(rawUrl);

    if (!folderId) {
        if (badge) {
            badge.textContent = 'Link Drive không hợp lệ';
            badge.className = 'text-[11px] font-medium text-rose-400';
        }
        return null;
    }

    try {
        const metaUrl = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(folderId)}?fields=id,name,mimeType&supportsAllDrives=true&key=${DEFAULT_GDRIVE_API_KEY}`;
        const res = await fetch(metaUrl);
        if (!res.ok) {
            throw new Error('Không truy cập được thư mục (kiểm tra quyền chia sẻ công khai).');
        }
        const data = await res.json();
        APP_STATE.detectedDriveFolderName = data.name || '';

        if (badge) {
            badge.textContent = `Hợp lệ: "${data.name}"`;
            badge.className = 'text-[11px] font-semibold text-emerald-400';
        }
        return data;
    } catch (err) {
        if (badge) {
            badge.textContent = 'Lỗi: Thư mục chưa mở công khai';
            badge.className = 'text-[11px] font-medium text-rose-400';
        }
        return null;
    }
}

function buildPayloadUrl(extraSyncState = null) {
    const payload = {
        t: APP_STATE.albumConfig.title,
        s: APP_STATE.albumConfig.studio,
        f: APP_STATE.albumConfig.folderId,
        m: APP_STATE.albumConfig.maxSelect || 0,
        p: APP_STATE.albumConfig.password || '',
        d: APP_STATE.albumConfig.allowDownload ? 1 : 0,
        n: APP_STATE.albumConfig.showFilename ? 1 : 0,
        o: APP_STATE.albumConfig.note || '',
        dm: APP_STATE.albumConfig.isDemo ? 1 : 0
    };

    if (extraSyncState) {
        if (extraSyncState.sel && extraSyncState.sel.length > 0) {
            payload.sel = extraSyncState.sel;
        }
        if (extraSyncState.fb && extraSyncState.fb.length > 0) {
            payload.fb = extraSyncState.fb;
        }
    }

    const jsonStr = JSON.stringify(payload);
    const compressed = window.LZString
        ? LZString.compressToEncodedURIComponent(jsonStr)
        : encodeURIComponent(btoa(unescape(encodeURIComponent(jsonStr))));

    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}#g=${compressed}`;
}

async function generateSharePage() {
    const rawLink = document.getElementById('cfg-drive-link')?.value.trim();
    const folderId = extractDriveFolderId(rawLink);

    if (!folderId) {
        showToast('Vui lòng dán đường dẫn thư mục Google Drive hợp lệ!', 'error');
        document.getElementById('cfg-drive-link')?.focus();
        return;
    }

    const btn = document.getElementById('btn-generate-link');
    if (btn) {
        btn.disabled = true;
        btn.classList.add('opacity-70');
    }

    const folderMeta = await verifyDriveFolderAccess(rawLink);
    if (!folderMeta) {
        showToast('Không thể truy cập folder Drive. Hãy bật "Bất kỳ ai có đường liên kết đều có thể xem".', 'error');
        if (btn) {
            btn.disabled = false;
            btn.classList.remove('opacity-70');
        }
        return;
    }

    const titleInput = document.getElementById('cfg-album-title')?.value.trim();
    const studioInput = document.getElementById('cfg-studio-name')?.value.trim();
    const maxSelectInput = parseInt(document.getElementById('cfg-max-select')?.value || '0', 10);
    const passwordInput = document.getElementById('cfg-password')?.value.trim() || '';
    const allowDownload = document.getElementById('cfg-allow-download')?.checked ?? true;
    const showFilename = document.getElementById('cfg-show-filename')?.checked ?? true;
    const noteInput = document.getElementById('cfg-note')?.value.trim() || '';

    APP_STATE.albumConfig = {
        title: titleInput || folderMeta.name || 'Album Chọn Ảnh',
        studio: studioInput || 'Minimal Studio',
        folderId: folderId,
        maxSelect: isNaN(maxSelectInput) ? 0 : Math.max(0, maxSelectInput),
        password: passwordInput,
        allowDownload: allowDownload,
        showFilename: showFilename,
        note: noteInput,
        isDemo: false
    };

    const shareUrl = buildPayloadUrl();

    document.getElementById('share-empty-state')?.classList.add('hidden');
    document.getElementById('share-result-state')?.classList.remove('hidden');

    const urlInput = document.getElementById('generated-share-url');
    if (urlInput) urlInput.value = shareUrl;

    const qrContainer = document.getElementById('qrcode-canvas');
    if (qrContainer && window.QRCode) {
        qrContainer.innerHTML = '';
        new QRCode(qrContainer, {
            text: shareUrl,
            width: 176,
            height: 176,
            colorDark: '#060608',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.M
        });
    }

    if (btn) {
        btn.disabled = false;
        btn.classList.remove('opacity-70');
    }

    showToast('Đã tạo liên kết & mã QR giao diện khách!', 'success');
    refreshIcons();
}

function copyShareUrl() {
    const input = document.getElementById('generated-share-url');
    if (!input || !input.value) return;
    navigator.clipboard.writeText(input.value).then(() => {
        showToast('Đã copy đường dẫn gửi khách!', 'success');
    }).catch(() => {
        input.select();
        document.execCommand('copy');
        showToast('Đã copy đường dẫn!', 'success');
    });
}

function downloadQRCode() {
    const qrContainer = document.getElementById('qrcode-canvas');
    if (!qrContainer) return;
    const canvas = qrContainer.querySelector('canvas');
    const img = qrContainer.querySelector('img');

    let dataUrl = '';
    if (canvas) {
        dataUrl = canvas.toDataURL('image/png');
    } else if (img && img.src) {
        dataUrl = img.src;
    }

    if (!dataUrl) {
        showToast('Không tìm thấy ảnh QR để tải!', 'error');
        return;
    }

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `QR_${(APP_STATE.albumConfig.title || 'Album').replace(/\s+/g, '_')}.png`;
    a.click();
    showToast('Đã tải xuống ảnh mã QR!', 'success');
}

function previewClientGallery() {
    const shareUrl = document.getElementById('generated-share-url')?.value;
    if (shareUrl) {
        window.location.hash = new URL(shareUrl).hash;
    } else {
        openClientAlbumView();
    }
}

// ============================================================
// 3. URL HASH ROUTING & CLIENT GALLERY LOADER
// ============================================================
function handleUrlHashRouting() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#g=')) return;

    const encoded = hash.substring(3);
    try {
        let jsonStr = '';
        if (window.LZString) {
            jsonStr = LZString.decompressFromEncodedURIComponent(encoded);
        }
        if (!jsonStr) {
            jsonStr = decodeURIComponent(escape(atob(decodeURIComponent(encoded))));
        }

        const data = JSON.parse(jsonStr);
        APP_STATE.albumConfig = {
            title: data.t || 'Album Chọn Ảnh',
            studio: data.s || 'Minimal Studio',
            folderId: data.f || '',
            maxSelect: Number(data.m) || 0,
            password: data.p || '',
            allowDownload: data.d !== 0,
            showFilename: data.n !== 0,
            note: data.o || '',
            isDemo: data.dm === 1
        };

        APP_STATE.pendingSyncedSelections = Array.isArray(data.sel) ? data.sel : [];
        APP_STATE.pendingSyncedFeedbacks = Array.isArray(data.fb) ? data.fb : [];
        APP_STATE.isEditorReadOnly = (APP_STATE.pendingSyncedSelections.length > 0 || APP_STATE.pendingSyncedFeedbacks.length > 0);

        openClientAlbumView();
    } catch (e) {
        console.error('Lỗi giải mã link dự án:', e);
        showToast('Đường dẫn album bị lỗi hoặc không đầy đủ!', 'error');
    }
}

function loadDemoGallery(silent = false) {
    APP_STATE.albumConfig = {
        title: 'Minh & Lan — Wedding Story',
        studio: 'Minimal Atelier',
        folderId: 'DEMO_MODE',
        maxSelect: 6,
        password: '',
        allowDownload: true,
        showFilename: true,
        note: 'Anh/chị thả tim chọn 6 ảnh chỉnh sửa và ghi chú góp ý cho video bên tab Video, sau đó bấm "Hoàn Tất & Gửi" nhé!',
        isDemo: true
    };
    APP_STATE.isEditorReadOnly = false;
    APP_STATE.pendingSyncedSelections = [];
    APP_STATE.pendingSyncedFeedbacks = [];

    openClientAlbumView();
    if (!silent) {
        showToast('Đang hiển thị trang khách mẫu (Ảnh + Video)', 'info');
    }
}

async function openClientAlbumView() {
    switchTab('client');

    // Update Hero Metadata
    document.getElementById('gallery-studio-name').textContent = APP_STATE.albumConfig.studio || 'Minimal Studio';
    document.getElementById('gallery-album-title').textContent = APP_STATE.albumConfig.title || 'Album Chọn Ảnh';
    const noteEl = document.getElementById('gallery-client-note');
    if (noteEl) {
        noteEl.textContent = APP_STATE.albumConfig.note || 'Bấm biểu tượng trái tim trên từng khung hình để chọn ảnh yêu thích, sau đó nhấn "Hoàn Tất & Gửi" bên dưới.';
    }

    const dlSelectedBtn = document.getElementById('btn-download-selected');
    if (dlSelectedBtn) {
        dlSelectedBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);
    }

    // Check Password Gate
    const gateEl = document.getElementById('client-password-gate');
    const mainEl = document.getElementById('client-gallery-main');
    const bottomBar = document.getElementById('client-bottom-bar');

    if (APP_STATE.albumConfig.password) {
        gateEl?.classList.remove('hidden');
        mainEl?.classList.add('hidden');
        bottomBar?.classList.add('hidden');
        return;
    } else {
        gateEl?.classList.add('hidden');
        mainEl?.classList.remove('hidden');
        bottomBar?.classList.remove('hidden');
    }

    await fetchAndRenderDriveAssets();
}

function unlockClientAlbum() {
    const input = document.getElementById('client-password-input');
    if (!input) return;
    if (input.value === APP_STATE.albumConfig.password) {
        document.getElementById('client-password-gate')?.classList.add('hidden');
        document.getElementById('client-gallery-main')?.classList.remove('hidden');
        document.getElementById('client-bottom-bar')?.classList.remove('hidden');
        showToast('Mở khóa dự án thành công!', 'success');
        fetchAndRenderDriveAssets();
    } else {
        showToast('Mật khẩu không chính xác!', 'error');
        input.value = '';
        input.focus();
    }
}

async function fetchAndRenderDriveAssets() {
    const loadingEl = document.getElementById('gallery-loading-state');
    const errorEl = document.getElementById('gallery-error-state');
    const gridWrapper = document.getElementById('client-photo-grid-wrapper');
    const videoWrapper = document.getElementById('client-video-review-wrapper');

    errorEl?.classList.add('hidden');
    gridWrapper?.classList.add('hidden');
    videoWrapper?.classList.add('hidden');
    loadingEl?.classList.remove('hidden');

    APP_STATE.selectedIds.clear();
    APP_STATE.videoFeedbacks = [];
    APP_STATE.activeFolderTab = 'ALL';
    APP_STATE.currentFilter = 'all';

    try {
        if (APP_STATE.albumConfig.isDemo || APP_STATE.albumConfig.folderId === 'DEMO_MODE') {
            APP_STATE.photos = [...DEMO_PHOTOS];
            APP_STATE.videos = [...DEMO_VIDEOS];
        } else {
            const { photos, videos } = await scanDriveFolderRecursive(APP_STATE.albumConfig.folderId, APP_STATE.albumConfig.title || 'Thư mục chính');
            APP_STATE.photos = photos;
            APP_STATE.videos = videos;
        }

        if (APP_STATE.photos.length === 0 && APP_STATE.videos.length === 0) {
            throw new Error('Thư mục Google Drive hiện không có file ảnh hoặc video nào.');
        }

        // Restore saved local storage OR synced URL state
        restoreClientSessionState();

        // Build Folder & Video Tabs
        buildFolderAndVideoTabs();

        loadingEl?.classList.add('hidden');
        switchClientContentTab(APP_STATE.photos.length > 0 ? 'ALL' : 'VIDEO');
        updateSelectionCounters();
        setupEditorReviewBanner();
    } catch (err) {
        loadingEl?.classList.add('hidden');
        errorEl?.classList.remove('hidden');
        const msgEl = document.getElementById('gallery-error-message');
        if (msgEl) msgEl.textContent = err.message || 'Không thể tải dữ liệu từ Google Drive.';
    }
}

async function listDriveChildren(folderId) {
    let allFiles = [];
    let pageToken = '';

    do {
        const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
        const fields = encodeURIComponent('nextPageToken, files(id, name, mimeType, thumbnailLink, webContentLink, size)');
        const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=1000&orderBy=name&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${DEFAULT_GDRIVE_API_KEY}${pageToken ? `&pageToken=${pageToken}` : ''}`;

        const res = await fetch(url);
        if (!res.ok) {
            throw new Error('Không thể đọc danh sách file từ Google Drive. Hãy chắc chắn thư mục đã bật chế độ công khai.');
        }
        const data = await res.json();
        if (data.files) allFiles = allFiles.concat(data.files);
        pageToken = data.nextPageToken || '';
    } while (pageToken);

    return allFiles;
}

async function scanDriveFolderRecursive(rootFolderId, rootFolderName) {
    const photos = [];
    const videos = [];

    const rootItems = await listDriveChildren(rootFolderId);
    const subfolders = rootItems.filter(f => f.mimeType === 'application/vnd.google-apps.folder');

    const processItems = (items, folderLabel) => {
        items.forEach(item => {
            if (item.mimeType.startsWith('image/')) {
                const thumbUrl = item.thumbnailLink
                    ? item.thumbnailLink.replace(/=s\d+/, '=s800')
                    : `https://drive.google.com/thumbnail?id=${item.id}&sz=w800`;
                const fullUrl = item.thumbnailLink
                    ? item.thumbnailLink.replace(/=s\d+/, '=s2000')
                    : `https://drive.google.com/thumbnail?id=${item.id}&sz=w2000`;
                const downloadUrl = item.webContentLink || `https://drive.google.com/uc?export=download&id=${item.id}`;

                photos.push({
                    id: item.id,
                    name: item.name,
                    baseName: getBaseFileName(item.name),
                    folderName: folderLabel,
                    thumbUrl,
                    fullUrl,
                    downloadUrl
                });
            } else if (item.mimeType.startsWith('video/')) {
                videos.push({
                    id: item.id,
                    name: item.name,
                    folderName: folderLabel,
                    streamUrl: '',
                    embedUrl: `https://drive.google.com/file/d/${item.id}/preview`,
                    downloadUrl: item.webContentLink || `https://drive.google.com/uc?export=download&id=${item.id}`
                });
            }
        });
    };

    processItems(rootItems, subfolders.length > 0 ? 'Thư mục chính' : rootFolderName);

    for (const sub of subfolders) {
        const subItems = await listDriveChildren(sub.id);
        processItems(subItems, sub.name);
    }

    return { photos, videos };
}

function getStorageKey() {
    return `minimal_atelier_v1_${APP_STATE.albumConfig.folderId || 'demo'}`;
}

function saveClientSessionState() {
    if (APP_STATE.isEditorReadOnly) return;
    try {
        const payload = {
            selectedNames: APP_STATE.photos
                .filter(p => APP_STATE.selectedIds.has(p.id))
                .map(p => p.name),
            videoFeedbacks: APP_STATE.videoFeedbacks
        };
        localStorage.setItem(getStorageKey(), JSON.stringify(payload));
    } catch (e) {
        console.warn('LocalStorage save skipped:', e);
    }
}

function restoreClientSessionState() {
    // 1. Priority: Synced state from URL (#g=...)
    if (APP_STATE.pendingSyncedSelections.length > 0 || APP_STATE.pendingSyncedFeedbacks.length > 0) {
        const targetSet = new Set(APP_STATE.pendingSyncedSelections.map(n => n.toLowerCase()));
        APP_STATE.photos.forEach(p => {
            if (targetSet.has(p.name.toLowerCase()) || targetSet.has(p.baseName.toLowerCase())) {
                APP_STATE.selectedIds.add(p.id);
            }
        });
        APP_STATE.videoFeedbacks = [...APP_STATE.pendingSyncedFeedbacks];
        return;
    }

    // 2. Fallback: LocalStorage
    try {
        const raw = localStorage.getItem(getStorageKey());
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.selectedNames)) {
            const nameSet = new Set(parsed.selectedNames.map(n => n.toLowerCase()));
            APP_STATE.photos.forEach(p => {
                if (nameSet.has(p.name.toLowerCase())) {
                    APP_STATE.selectedIds.add(p.id);
                }
            });
        }
        if (Array.isArray(parsed.videoFeedbacks)) {
            APP_STATE.videoFeedbacks = parsed.videoFeedbacks;
        }
    } catch (e) {
        console.warn('LocalStorage restore skipped:', e);
    }
}

// ============================================================
// 4. FOLDER TABS, PHOTO GALLERY GRID & SELECTION LOGIC
// ============================================================
function buildFolderAndVideoTabs() {
    const bar = document.getElementById('client-folder-tabs-bar');
    if (!bar) return;

    const uniqueFolders = [...new Set(APP_STATE.photos.map(p => p.folderName))];
    APP_STATE.folderTabs = uniqueFolders;

    const hasMultipleFolders = uniqueFolders.length > 1;
    const hasVideos = APP_STATE.videos.length > 0;

    if (!hasMultipleFolders && !hasVideos) {
        bar.classList.add('hidden');
        return;
    }

    bar.classList.remove('hidden');
    let html = '';

    if (APP_STATE.photos.length > 0) {
        html += `
            <button type="button" onclick="switchClientContentTab('ALL')" data-folder-tab="ALL"
                class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-champagne-500 text-obsidian-950">
                <i data-lucide="images" class="w-3.5 h-3.5"></i>
                <span>Tất cả ảnh (${APP_STATE.photos.length})</span>
            </button>
        `;

        if (hasMultipleFolders) {
            uniqueFolders.forEach(folderName => {
                const count = APP_STATE.photos.filter(p => p.folderName === folderName).length;
                html += `
                    <button type="button" onclick="switchClientContentTab('${escapeHtml(folderName)}')" data-folder-tab="${escapeHtml(folderName)}"
                        class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-obsidian-900/90 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/35">
                        <i data-lucide="folder" class="w-3.5 h-3.5 text-champagne-400"></i>
                        <span>${escapeHtml(folderName)} (${count})</span>
                    </button>
                `;
            });
        }
    }

    if (hasVideos) {
        html += `
            <button type="button" onclick="switchClientContentTab('VIDEO')" data-folder-tab="VIDEO"
                class="folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25">
                <i data-lucide="film" class="w-3.5 h-3.5"></i>
                <span>Video Duyệt & Note (${APP_STATE.videos.length})</span>
            </button>
        `;
    }

    bar.innerHTML = html;
    refreshIcons();
}

function switchClientContentTab(tabKey) {
    APP_STATE.activeFolderTab = tabKey;

    document.querySelectorAll('.folder-tab-btn').forEach(btn => {
        const key = btn.getAttribute('data-folder-tab');
        if (key === tabKey) {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-champagne-500 text-obsidian-950 shadow-sm';
        } else if (key === 'VIDEO') {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25';
        } else {
            btn.className = 'folder-tab-btn px-3.5 py-2 rounded-xl text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap shrink-0 bg-obsidian-900/90 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/35';
        }
    });

    const photoToolbar = document.getElementById('client-photo-toolbar');
    const photoWrapper = document.getElementById('client-photo-grid-wrapper');
    const videoWrapper = document.getElementById('client-video-review-wrapper');

    if (tabKey === 'VIDEO') {
        photoToolbar?.classList.add('hidden');
        photoWrapper?.classList.add('hidden');
        videoWrapper?.classList.remove('hidden');
        initVideoReviewWorkspace();
    } else {
        photoToolbar?.classList.remove('hidden');
        photoWrapper?.classList.remove('hidden');
        videoWrapper?.classList.add('hidden');
        renderGalleryGrid();
    }

    refreshIcons();
}

function setGalleryFilter(filterMode) {
    APP_STATE.currentFilter = filterMode;

    ['all', 'selected', 'unselected'].forEach(mode => {
        const btn = document.getElementById(`filter-pill-${mode}`);
        if (!btn) return;
        if (mode === filterMode) {
            btn.classList.add('bg-zinc-800', 'text-white');
            btn.classList.remove('text-zinc-400');
        } else {
            btn.classList.remove('bg-zinc-800', 'text-white');
            btn.classList.add('text-zinc-400');
        }
    });

    renderGalleryGrid();
}

function renderGalleryGrid() {
    const grid = document.getElementById('gallery-photo-grid');
    if (!grid) return;

    const searchQuery = (document.getElementById('gallery-search-input')?.value || '').trim().toLowerCase();

    // Base folder slice
    const folderPhotos = APP_STATE.activeFolderTab === 'ALL'
        ? APP_STATE.photos
        : APP_STATE.photos.filter(p => p.folderName === APP_STATE.activeFolderTab);

    // Update pill counters
    const selectedInScope = folderPhotos.filter(p => APP_STATE.selectedIds.has(p.id)).length;
    document.getElementById('count-all').textContent = folderPhotos.length;
    document.getElementById('count-selected-pill').textContent = selectedInScope;
    document.getElementById('count-unselected').textContent = folderPhotos.length - selectedInScope;

    // Filter by status & search
    const filtered = folderPhotos.filter(photo => {
        const isSel = APP_STATE.selectedIds.has(photo.id);
        if (APP_STATE.currentFilter === 'selected' && !isSel) return false;
        if (APP_STATE.currentFilter === 'unselected' && isSel) return false;
        if (searchQuery && !photo.name.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    APP_STATE.filteredPhotosCache = filtered;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-16 text-center text-zinc-500 text-xs">
                Không tìm thấy khung hình nào phù hợp với bộ lọc hiện tại.
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map((photo, idx) => {
        const isSelected = APP_STATE.selectedIds.has(photo.id);
        return `
            <div data-photo-id="${photo.id}"
                class="photo-card group relative rounded-2xl overflow-hidden bg-obsidian-900 border ${isSelected ? 'border-rose-500/80 ring-2 ring-rose-500/30' : 'border-white/[0.07]'} flex flex-col">

                <!-- Image Thumbnail -->
                <div onclick="openLightbox(${idx})" class="relative aspect-[3/4] bg-obsidian-950 overflow-hidden cursor-zoom-in">
                    <img src="${photo.thumbUrl}" alt="${escapeHtml(photo.name)}" loading="lazy"
                        class="photo-card-img w-full h-full object-cover">

                    <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                    <!-- Heart Select Button -->
                    <button type="button" onclick="event.stopPropagation(); togglePhotoSelection('${photo.id}', this)"
                        aria-label="Chọn ảnh"
                        class="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition ${isSelected ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40' : 'bg-black/45 hover:bg-black/70 text-white/90 border border-white/15'}">
                        <i data-lucide="heart" class="w-4 h-4 ${isSelected ? 'fill-white' : ''}"></i>
                    </button>

                    <!-- Download Button (if allowed) -->
                    ${APP_STATE.albumConfig.allowDownload ? `
                        <a href="${photo.downloadUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()"
                            title="Tải ảnh gốc"
                            class="hidden sm:flex absolute top-2.5 left-2.5 z-10 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white/90 border border-white/15 backdrop-blur-md items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <i data-lucide="download" class="w-3.5 h-3.5"></i>
                        </a>
                    ` : ''}
                </div>

                <!-- Card Footer -->
                ${APP_STATE.albumConfig.showFilename ? `
                    <div onclick="togglePhotoSelection('${photo.id}')" class="px-2.5 py-2 bg-obsidian-900/95 flex items-center justify-between gap-1.5 cursor-pointer border-t border-white/[0.04]">
                        <span class="text-[11px] font-mono ${isSelected ? 'text-rose-300 font-semibold' : 'text-zinc-400'} truncate">${escapeHtml(photo.name)}</span>
                        <span class="w-2 h-2 rounded-full shrink-0 ${isSelected ? 'bg-rose-500' : 'bg-zinc-700'}"></span>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    refreshIcons();
}

function togglePhotoSelection(photoId, btnEl = null) {
    if (APP_STATE.selectedIds.has(photoId)) {
        APP_STATE.selectedIds.delete(photoId);
    } else {
        APP_STATE.selectedIds.add(photoId);
        if (btnEl) {
            btnEl.classList.add('animate-heart');
            setTimeout(() => btnEl.classList.remove('animate-heart'), 350);
        }
    }

    saveClientSessionState();
    updateSelectionCounters();
    renderGalleryGrid();
    updateLightboxSelectionUI();
}

function clearAllSelections() {
    if (APP_STATE.selectedIds.size === 0) return;
    APP_STATE.selectedIds.clear();
    saveClientSessionState();
    updateSelectionCounters();
    renderGalleryGrid();
    showToast('Đã bỏ chọn toàn bộ ảnh!', 'info');
}

function updateSelectionCounters() {
    const count = APP_STATE.selectedIds.size;
    const max = APP_STATE.albumConfig.maxSelect || 0;

    const countEl = document.getElementById('bar-selected-count');
    const limitTextEl = document.getElementById('bar-max-limit-text');
    const overBadge = document.getElementById('bar-over-limit-badge');
    const progressEl = document.getElementById('bar-progress-fill');
    const videoBadge = document.getElementById('bar-video-fb-badge');

    if (countEl) countEl.textContent = count;

    if (max > 0) {
        if (limitTextEl) limitTextEl.textContent = ` / ${max} ảnh`;
        const pct = Math.min(100, Math.round((count / max) * 100));
        if (progressEl) progressEl.style.width = `${pct}%`;
        if (overBadge) overBadge.classList.toggle('hidden', count <= max);
    } else {
        if (limitTextEl) limitTextEl.textContent = ` ảnh (Không giới hạn)`;
        const total = APP_STATE.photos.length || 1;
        const pct = Math.min(100, Math.round((count / total) * 100));
        if (progressEl) progressEl.style.width = `${pct}%`;
        if (overBadge) overBadge.classList.add('hidden');
    }

    if (videoBadge) {
        const fbCount = APP_STATE.videoFeedbacks.length;
        videoBadge.textContent = `${fbCount} note video`;
        videoBadge.classList.toggle('hidden', fbCount === 0);
    }
}

function downloadSelectedPhotos() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Bạn chưa chọn ảnh nào để tải!', 'warning');
        return;
    }

    showToast(`Đang mở tải xuống ${selected.length} ảnh đã chọn...`, 'info');
    selected.slice(0, 10).forEach((photo, index) => {
        setTimeout(() => {
            window.open(photo.downloadUrl, '_blank', 'noopener');
        }, index * 450);
    });

    if (selected.length > 10) {
        showToast('Trình duyệt giới hạn mở tối đa 10 tab tải cùng lúc. Hãy chọn theo từng đợt nhỏ.', 'warning');
    }
}

// ============================================================
// 5. LIGHTBOX FULLSCREEN VIEWER & TOUCH SWIPE
// ============================================================
function openLightbox(index) {
    if (!APP_STATE.filteredPhotosCache || APP_STATE.filteredPhotosCache.length === 0) return;
    APP_STATE.lightboxIndex = Math.max(0, Math.min(index, APP_STATE.filteredPhotosCache.length - 1));

    const modal = document.getElementById('lightbox-modal');
    modal?.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    renderLightboxCurrentPhoto();
    refreshIcons();
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    modal?.classList.add('hidden');
    document.body.style.overflow = '';
}

function navigateLightbox(delta) {
    const total = APP_STATE.filteredPhotosCache.length;
    if (total === 0) return;
    APP_STATE.lightboxIndex = (APP_STATE.lightboxIndex + delta + total) % total;
    renderLightboxCurrentPhoto();
}

function renderLightboxCurrentPhoto() {
    const list = APP_STATE.filteredPhotosCache;
    const photo = list[APP_STATE.lightboxIndex];
    if (!photo) return;

    const imgEl = document.getElementById('lightbox-img');
    const counterEl = document.getElementById('lightbox-counter');
    const nameEl = document.getElementById('lightbox-filename');
    const folderEl = document.getElementById('lightbox-folder-badge');
    const dlBtn = document.getElementById('lightbox-download-btn');

    if (imgEl) {
        imgEl.style.opacity = '0.4';
        imgEl.src = photo.fullUrl;
        imgEl.onload = () => { imgEl.style.opacity = '1'; };
    }
    if (counterEl) counterEl.textContent = `${APP_STATE.lightboxIndex + 1} / ${list.length}`;
    if (nameEl) nameEl.textContent = photo.name;
    if (folderEl) folderEl.textContent = photo.folderName;
    if (dlBtn) {
        dlBtn.href = photo.downloadUrl;
        dlBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);
    }

    updateLightboxSelectionUI();
}

function updateLightboxSelectionUI() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (!photo) return;

    const isSelected = APP_STATE.selectedIds.has(photo.id);
    const btn = document.getElementById('lightbox-select-btn');
    const label = document.getElementById('lightbox-select-label');
    const heart = document.getElementById('lightbox-heart-icon');

    if (btn) {
        if (isSelected) {
            btn.className = 'flex-1 sm:flex-initial justify-center px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-rose-500 text-white border border-rose-400 shadow-lg shadow-rose-500/30';
        } else {
            btn.className = 'flex-1 sm:flex-initial justify-center px-6 py-3 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm transition flex items-center gap-2 bg-zinc-800 text-white border border-zinc-700 hover:bg-zinc-700';
        }
    }
    if (label) label.textContent = isSelected ? 'Đã chọn ảnh này' : 'Chọn ảnh này';
    if (heart) {
        if (isSelected) heart.classList.add('fill-white');
        else heart.classList.remove('fill-white');
    }
}

function toggleCurrentLightboxSelection() {
    const photo = APP_STATE.filteredPhotosCache[APP_STATE.lightboxIndex];
    if (!photo) return;
    togglePhotoSelection(photo.id);
}

function setupKeyboardAndTouchListeners() {
    document.addEventListener('keydown', (e) => {
        const lb = document.getElementById('lightbox-modal');
        if (!lb || lb.classList.contains('hidden')) return;

        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') navigateLightbox(-1);
        else if (e.key === 'ArrowRight') navigateLightbox(1);
        else if (e.key === ' ') {
            e.preventDefault();
            toggleCurrentLightboxSelection();
        }
    });

    const stage = document.getElementById('lightbox-stage');
    if (stage) {
        let touchStartX = 0;
        stage.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        stage.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 45) {
                navigateLightbox(diff > 0 ? -1 : 1);
            }
        }, { passive: true });
    }
}

// ============================================================
// 6. VIDEO REVIEW & CLEAN NOTE FEEDBACK
// ============================================================
function initVideoReviewWorkspace() {
    if (APP_STATE.videos.length === 0) return;

    const playlistBar = document.getElementById('video-playlist-bar');
    if (playlistBar) {
        if (APP_STATE.videos.length > 1) {
            playlistBar.classList.remove('hidden');
            playlistBar.innerHTML = APP_STATE.videos.map((v, i) => `
                <button type="button" onclick="selectActiveVideo(${i})"
                    class="px-3.5 py-2 rounded-xl text-xs font-mono transition flex items-center gap-2 shrink-0 ${i === APP_STATE.activeVideoIndex ? 'bg-champagne-500 text-obsidian-950 font-bold' : 'bg-obsidian-900 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/40'}">
                    <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                    <span>${escapeHtml(v.name)}</span>
                </button>
            `).join('');
        } else {
            playlistBar.classList.add('hidden');
        }
    }

    selectActiveVideo(APP_STATE.activeVideoIndex);
}

function selectActiveVideo(index) {
    APP_STATE.activeVideoIndex = Math.max(0, Math.min(index, APP_STATE.videos.length - 1));
    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    if (!video) return;

    document.getElementById('active-video-name').textContent = video.name;
    const folderEl = document.getElementById('active-video-folder');
    if (folderEl) folderEl.textContent = video.folderName;

    const dlBtn = document.getElementById('active-video-download');
    if (dlBtn) {
        dlBtn.href = video.downloadUrl;
        dlBtn.classList.toggle('hidden', !APP_STATE.albumConfig.allowDownload);
    }

    const html5Player = document.getElementById('studio-video-player');
    const iframePlayer = document.getElementById('studio-video-iframe');

    if (video.streamUrl) {
        iframePlayer?.classList.add('hidden');
        if (iframePlayer) iframePlayer.src = '';
        html5Player?.classList.remove('hidden');
        if (html5Player) {
            html5Player.src = video.streamUrl;
            html5Player.load();
        }
    } else {
        html5Player?.classList.add('hidden');
        if (html5Player) {
            html5Player.pause();
            html5Player.src = '';
        }
        iframePlayer?.classList.remove('hidden');
        if (iframePlayer) iframePlayer.src = video.embedUrl;
    }

    if (APP_STATE.videos.length > 1) {
        const playlistBar = document.getElementById('video-playlist-bar');
        if (playlistBar) {
            playlistBar.innerHTML = APP_STATE.videos.map((v, i) => `
                <button type="button" onclick="selectActiveVideo(${i})"
                    class="px-3.5 py-2 rounded-xl text-xs font-mono transition flex items-center gap-2 shrink-0 ${i === APP_STATE.activeVideoIndex ? 'bg-champagne-500 text-obsidian-950 font-bold' : 'bg-obsidian-900 text-zinc-300 border border-white/[0.07] hover:border-champagne-400/40'}">
                    <i data-lucide="play-circle" class="w-3.5 h-3.5"></i>
                    <span>${escapeHtml(v.name)}</span>
                </button>
            `).join('');
        }
    }

    renderVideoFeedbackList();
    refreshIcons();
}

function addVideoFeedbackComment() {
    if (APP_STATE.isEditorReadOnly) {
        showToast('Đang ở chế độ xem của Editor. Bấm "Mở khóa thêm ghi chú mới" nếu muốn thêm.', 'warning');
        return;
    }

    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    const input = document.getElementById('video-feedback-input');
    const authorInput = document.getElementById('video-reviewer-name');
    if (!video || !input) return;

    const text = input.value.trim();
    if (!text) {
        showToast('Vui lòng nhập nội dung góp ý trước khi thêm!', 'warning');
        input.focus();
        return;
    }

    const author = (authorInput?.value || '').trim() || 'Khách hàng';
    const html5Player = document.getElementById('studio-video-player');
    let timestamp = '';
    if (html5Player && !html5Player.classList.contains('hidden') && !isNaN(html5Player.currentTime) && html5Player.currentTime > 0) {
        const mins = Math.floor(html5Player.currentTime / 60);
        const secs = Math.floor(html5Player.currentTime % 60);
        timestamp = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    APP_STATE.videoFeedbacks.push({
        id: 'fb_' + Date.now(),
        videoName: video.name,
        author: author,
        time: timestamp,
        text: text
    });

    input.value = '';
    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
    showToast('Đã lưu ghi chú sửa video!', 'success');
}

function deleteVideoFeedback(fbId) {
    if (APP_STATE.isEditorReadOnly) return;
    APP_STATE.videoFeedbacks = APP_STATE.videoFeedbacks.filter(f => f.id !== fbId);
    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
}

function clearVideoFeedbacks() {
    if (APP_STATE.isEditorReadOnly) return;
    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    if (!video) return;
    APP_STATE.videoFeedbacks = APP_STATE.videoFeedbacks.filter(f => f.videoName !== video.name);
    saveClientSessionState();
    renderVideoFeedbackList();
    updateSelectionCounters();
    showToast('Đã xóa ghi chú của video hiện tại!', 'info');
}

function renderVideoFeedbackList() {
    const listEl = document.getElementById('video-feedback-list');
    const countEl = document.getElementById('video-feedback-count');
    if (!listEl) return;

    const video = APP_STATE.videos[APP_STATE.activeVideoIndex];
    const items = video
        ? APP_STATE.videoFeedbacks.filter(f => f.videoName === video.name)
        : APP_STATE.videoFeedbacks;

    if (countEl) countEl.textContent = items.length;

    if (items.length === 0) {
        listEl.innerHTML = `
            <div class="py-10 text-center border border-dashed border-white/[0.07] rounded-2xl text-xs text-zinc-500 px-4">
                Chưa có ghi chú nào cho video này.<br>Nhập yêu cầu chỉnh sửa bên khung trái để thêm.
            </div>
        `;
        return;
    }

    listEl.innerHTML = items.map((fb, idx) => `
        <div class="pro-subcard rounded-2xl p-3.5 space-y-1.5 border border-white/[0.06]">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                    <span class="px-2 py-0.5 rounded bg-champagne-500/15 text-champagne-300 font-mono text-[10px] font-bold">#${idx + 1}</span>
                    ${fb.time ? `<span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[10px]">${escapeHtml(fb.time)}</span>` : ''}
                    <span class="text-[11px] font-semibold text-zinc-300">${escapeHtml(fb.author)}</span>
                </div>
                ${!APP_STATE.isEditorReadOnly ? `
                    <button type="button" onclick="deleteVideoFeedback('${fb.id}')" class="text-zinc-500 hover:text-rose-400 transition" title="Xóa note này">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                    </button>
                ` : ''}
            </div>
            <p class="text-xs text-zinc-200 leading-relaxed">${escapeHtml(fb.text)}</p>
        </div>
    `).join('');

    refreshIcons();
}

function setupEditorReviewBanner() {
    const banner = document.getElementById('editor-review-banner');
    const composer = document.getElementById('video-composer-box');
    const clearBtn = document.getElementById('btn-clear-video-fb');

    if (APP_STATE.isEditorReadOnly) {
        banner?.classList.remove('hidden');
        composer?.classList.add('hidden');
        clearBtn?.classList.add('hidden');
    } else {
        banner?.classList.add('hidden');
        composer?.classList.remove('hidden');
        clearBtn?.classList.remove('hidden');
    }
}

function exitEditorReadOnlyMode() {
    APP_STATE.isEditorReadOnly = false;
    setupEditorReviewBanner();
    renderVideoFeedbackList();
    showToast('Đã mở khóa chỉnh sửa ghi chú!', 'info');
}

function generateEditorSyncedUrl() {
    const selectedNames = APP_STATE.photos
        .filter(p => APP_STATE.selectedIds.has(p.id))
        .map(p => p.name);

    return buildPayloadUrl({
        sel: selectedNames,
        fb: APP_STATE.videoFeedbacks
    });
}

function copyEditorReviewLink() {
    const syncedUrl = generateEditorSyncedUrl();
    navigator.clipboard.writeText(syncedUrl).then(() => {
        showToast('Đã copy Link kèm sẵn ảnh chọn & note video gửi Studio!', 'success');
    }).catch(() => {
        showToast('Không thể copy tự động, vui lòng copy trong ô link!', 'warning');
    });
}

// ============================================================
// 7. EXPORT MODAL (UNIFIED PHOTO LIST + VIDEO NOTES)
// ============================================================
function openExportSelectionModal() {
    const selectedCount = APP_STATE.selectedIds.size;
    const fbCount = APP_STATE.videoFeedbacks.length;

    if (selectedCount === 0 && fbCount === 0) {
        showToast('Bạn chưa chọn ảnh hoặc thêm ghi chú video nào!', 'warning');
        return;
    }

    document.getElementById('export-modal-count').textContent = selectedCount;
    const syncedInput = document.getElementById('export-synced-url');
    if (syncedInput) {
        syncedInput.value = generateEditorSyncedUrl();
    }

    updateExportTextarea();
    document.getElementById('export-modal')?.classList.remove('hidden');
    refreshIcons();
}

function closeExportModal() {
    document.getElementById('export-modal')?.classList.add('hidden');
}

function updateExportTextarea() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea) return;

    const extMode = document.getElementById('export-ext-mode')?.value || 'with-ext';
    const sepMode = document.getElementById('export-sep-mode')?.value || 'newline';

    const selectedPhotos = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    const formatName = (p) => (extMode === 'no-ext' ? p.baseName : p.name);

    let photoSection = '';
    if (selectedPhotos.length > 0) {
        if (sepMode === 'comma') {
            photoSection = selectedPhotos.map(formatName).join(', ');
        } else if (sepMode === 'lightroom') {
            photoSection = selectedPhotos.map(p => p.baseName).join(', ');
        } else if (sepMode === 'by-folder') {
            const grouped = {};
            selectedPhotos.forEach(p => {
                if (!grouped[p.folderName]) grouped[p.folderName] = [];
                grouped[p.folderName].push(formatName(p));
            });
            photoSection = Object.entries(grouped)
                .map(([folder, names]) => `[${folder}] (${names.length} ảnh)\n${names.join('\n')}`)
                .join('\n\n');
        } else {
            photoSection = selectedPhotos.map(formatName).join('\n');
        }
    }

    let videoSection = '';
    if (APP_STATE.videoFeedbacks.length > 0) {
        const lines = APP_STATE.videoFeedbacks.map((fb, idx) => {
            const timeTag = fb.time ? `[${fb.time}] ` : '';
            return `${idx + 1}. (${fb.videoName}) ${timeTag}${fb.author}: ${fb.text}`;
        });
        videoSection = `\n\n--- GHI CHÚ CHỈNH SỬA VIDEO (${APP_STATE.videoFeedbacks.length}) ---\n${lines.join('\n')}`;
    }

    textarea.value = `${photoSection}${videoSection}`.trim();
}

function copyExportedList() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea || !textarea.value) return;
    navigator.clipboard.writeText(textarea.value).then(() => {
        showToast('Đã copy danh sách ảnh & ghi chú gửi Studio!', 'success');
    }).catch(() => {
        textarea.select();
        document.execCommand('copy');
        showToast('Đã copy nội dung!', 'success');
    });
}

function downloadTxtList() {
    const textarea = document.getElementById('export-result-textarea');
    if (!textarea || !textarea.value) return;

    const blob = new Blob([textarea.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Danh_Sach_Chon_${(APP_STATE.albumConfig.title || 'Album').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file .TXT!', 'success');
}

// ============================================================
// 8. TAB 3: LOCAL DESKTOP FILE FILTER & COPIER (FILE SYSTEM API)
// ============================================================
function importCurrentSessionSelections() {
    const selected = APP_STATE.photos.filter(p => APP_STATE.selectedIds.has(p.id));
    if (selected.length === 0) {
        showToast('Chưa có ảnh nào được chọn ở Tab 2!', 'warning');
        return;
    }
    const textarea = document.getElementById('filter-names-input');
    if (textarea) {
        textarea.value = selected.map(p => p.name).join('\n');
        parseFilterInputNames();
        showToast(`Đã nhập ${selected.length} mã ảnh từ Tab Khách!`, 'success');
    }
}

function parseFilterInputNames() {
    const raw = document.getElementById('filter-names-input')?.value || '';
    const tokens = raw
        .split(/[\n,;|\t]+/)
        .map(s => s.trim())
        .filter(s => s.length > 0 && !s.startsWith('---') && !s.startsWith('['));

    const targetSet = new Set();
    tokens.forEach(token => {
        const clean = token.replace(/^["']|["']$/g, '').trim();
        if (clean) {
            targetSet.add(clean.toLowerCase());
            targetSet.add(getBaseFileName(clean).toLowerCase());
        }
    });

    APP_STATE.parsedFilterTargets = targetSet;

    // Count unique base names for display
    const uniqueBaseCount = new Set(
        tokens.map(t => getBaseFileName(t.replace(/^["']|["']$/g, '').trim()).toLowerCase())
    ).size;

    const countEl = document.getElementById('parsed-target-count');
    if (countEl) countEl.textContent = uniqueBaseCount;
}

async function pickSourceDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục ổ cứng. Hãy dùng Chrome hoặc Edge!', 'error');
        return;
    }
    try {
        const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
        APP_STATE.sourceDirHandle = handle;
        const nameEl = document.getElementById('source-folder-name');
        if (nameEl) {
            nameEl.textContent = handle.name;
            nameEl.className = 'text-xs font-mono text-emerald-400 truncate font-semibold';
        }
        showToast(`Đã chọn thư mục nguồn: ${handle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') {
            showToast('Không thể mở thư mục nguồn!', 'error');
        }
    }
}

async function pickDestDirectory() {
    if (!('showDirectoryPicker' in window)) {
        showToast('Trình duyệt không hỗ trợ chọn thư mục ổ cứng!', 'error');
        return;
    }
    try {
        const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
        APP_STATE.destDirHandle = handle;
        const nameEl = document.getElementById('dest-folder-name');
        if (nameEl) {
            nameEl.textContent = handle.name;
            nameEl.className = 'text-xs font-mono text-emerald-400 truncate font-semibold';
        }
        showToast(`Đã chọn thư mục đích: ${handle.name}`, 'success');
    } catch (e) {
        if (e.name !== 'AbortError') {
            showToast('Không thể mở thư mục đích!', 'error');
        }
    }
}

function toggleDestFolderMode() {
    const mode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    document.getElementById('dest-subfolder-box')?.classList.toggle('hidden', mode !== 'subfolder');
    document.getElementById('dest-custom-box')?.classList.toggle('hidden', mode !== 'custom');
}

function appendFilterLog(message, colorClass = 'text-zinc-300') {
    const logBox = document.getElementById('filter-log-box');
    if (!logBox) return;
    const line = document.createElement('div');
    line.className = colorClass;
    line.textContent = message;
    logBox.appendChild(line);
    logBox.scrollTop = logBox.scrollHeight;
}

const RAW_EXTENSIONS = new Set(['cr2', 'cr3', 'arw', 'nef', 'nrw', 'raf', 'dng', 'orf', 'rw2', 'pef', 'srw']);
const IMG_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'heic', 'webp', 'tif', 'tiff']);

function matchesExtensionFilter(filename, extType) {
    if (extType === 'all') return true;
    const dot = filename.lastIndexOf('.');
    const ext = dot > 0 ? filename.substring(dot + 1).toLowerCase() : '';
    if (extType === 'raw-only') return RAW_EXTENSIONS.has(ext);
    if (extType === 'jpg-only') return IMG_EXTENSIONS.has(ext);
    return true;
}

async function collectFilesFromDirectory(dirHandle, recursive, filesOut = []) {
    for await (const entry of dirHandle.values()) {
        if (entry.kind === 'file') {
            filesOut.push(entry);
        } else if (entry.kind === 'directory' && recursive) {
            await collectFilesFromDirectory(entry, true, filesOut);
        }
    }
    return filesOut;
}

async function runLocalFileFilter(dryRun = false) {
    parseFilterInputNames();

    if (APP_STATE.parsedFilterTargets.size === 0) {
        showToast('Vui lòng nhập danh sách tên ảnh cần lọc!', 'warning');
        return;
    }
    if (!APP_STATE.sourceDirHandle) {
        showToast('Vui lòng chọn thư mục ảnh gốc (Nguồn)!', 'warning');
        return;
    }

    const destMode = document.querySelector('input[name="dest-mode"]:checked')?.value || 'subfolder';
    const subfolderName = (document.getElementById('filter-subfolder-name')?.value || '').trim() || 'Anh_Khach_Chon';
    const extType = document.getElementById('filter-ext-type')?.value || 'all';
    const overwriteMode = document.getElementById('filter-overwrite-mode')?.value || 'overwrite';
    const recursive = document.getElementById('filter-recursive')?.checked ?? true;
    const matchRaw = document.getElementById('filter-match-raw')?.checked ?? true;

    let targetDestHandle = null;
    if (!dryRun) {
        if (destMode === 'subfolder') {
            targetDestHandle = await APP_STATE.sourceDirHandle.getDirectoryHandle(subfolderName, { create: true });
        } else {
            if (!APP_STATE.destDirHandle) {
                showToast('Vui lòng chọn thư mục đích!', 'warning');
                return;
            }
            targetDestHandle = APP_STATE.destDirHandle;
        }
    }

    const logBox = document.getElementById('filter-log-box');
    if (logBox) logBox.innerHTML = '';

    const statusLabel = document.getElementById('filter-status-label');
    const progressBar = document.getElementById('filter-progress-bar');
    const progressPct = document.getElementById('filter-progress-percent');
    const missingBtn = document.getElementById('btn-copy-missing-list');
    missingBtn?.classList.add('hidden');

    if (statusLabel) statusLabel.textContent = 'Đang quét danh sách file trong thư mục nguồn...';
    appendFilterLog(`> Bắt đầu ${dryRun ? 'quét thử kiểm tra' : 'quét và sao chép'} trong "${APP_STATE.sourceDirHandle.name}"...`, 'text-champagne-300');

    const allFiles = await collectFilesFromDirectory(APP_STATE.sourceDirHandle, recursive);
    appendFilterLog(`> Tìm thấy tổng cộng ${allFiles.length} file trong thư mục nguồn.`, 'text-zinc-400');

    // Build exact & base target sets from raw textarea lines
    const rawLines = (document.getElementById('filter-names-input')?.value || '')
        .split(/[\n,;|\t]+/)
        .map(s => s.trim().replace(/^["']|["']$/g, ''))
        .filter(s => s.length > 0 && !s.startsWith('---') && !s.startsWith('['));

    const exactSet = new Set(rawLines.map(s => s.toLowerCase()));
    const baseSet = new Set(rawLines.map(s => getBaseFileName(s).toLowerCase()));

    const matchedHandles = [];
    const foundBases = new Set();

    for (const fileHandle of allFiles) {
        const fname = fileHandle.name;
        const lowerName = fname.toLowerCase();
        const lowerBase = getBaseFileName(fname).toLowerCase();

        const isMatched = matchRaw
            ? baseSet.has(lowerBase)
            : (exactSet.has(lowerName) || baseSet.has(lowerBase));

        if (isMatched && matchesExtensionFilter(fname, extType)) {
            matchedHandles.push(fileHandle);
            foundBases.add(lowerBase);
        }
    }

    // Check missing codes
    const missing = rawLines.filter(line => !foundBases.has(getBaseFileName(line).toLowerCase()));
    APP_STATE.lastMissingNames = [...new Set(missing)];

    if (APP_STATE.lastMissingNames.length > 0) {
        missingBtn?.classList.remove('hidden');
        appendFilterLog(`! Thiếu ${APP_STATE.lastMissingNames.length} mã không tìm thấy: ${APP_STATE.lastMissingNames.join(', ')}`, 'text-rose-400');
    }

    if (matchedHandles.length === 0) {
        if (statusLabel) statusLabel.textContent = 'Không tìm thấy file nào khớp danh sách.';
        if (progressBar) progressBar.style.width = '100%';
        if (progressPct) progressPct.textContent = '100%';
        appendFilterLog('! Hoàn tất: 0 file khớp.', 'text-rose-400');
        showToast('Không tìm thấy file nào khớp trong thư mục nguồn!', 'warning');
        return;
    }

    if (dryRun) {
        if (statusLabel) statusLabel.textContent = `Quét thử xong: Khớp ${matchedHandles.length} file.`;
        if (progressBar) progressBar.style.width = '100%';
        if (progressPct) progressPct.textContent = '100%';
        matchedHandles.forEach(h => appendFilterLog(`[KHỚP] ${h.name}`, 'text-emerald-400'));
        showToast(`Tìm thấy ${matchedHandles.length} file khớp!`, 'success');
        return;
    }

    // Copy matched files
    let copiedCount = 0;
    let skippedCount = 0;

    for (let i = 0; i < matchedHandles.length; i++) {
        const srcHandle = matchedHandles[i];
        const pct = Math.round(((i + 1) / matchedHandles.length) * 100);
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (progressPct) progressPct.textContent = `${pct}%`;
        if (statusLabel) statusLabel.textContent = `Đang chép (${i + 1}/${matchedHandles.length}): ${srcHandle.name}`;

        try {
            if (overwriteMode === 'skip') {
                try {
                    await targetDestHandle.getFileHandle(srcHandle.name, { create: false });
                    skippedCount++;
                    appendFilterLog(`[BỎ QUA] Đã tồn tại: ${srcHandle.name}`, 'text-zinc-500');
                    continue;
                } catch (_) {
                    // File does not exist, proceed to copy
                }
            }

            const fileData = await srcHandle.getFile();
            const destFileHandle = await targetDestHandle.getFileHandle(srcHandle.name, { create: true });
            const writable = await destFileHandle.createWritable();
            await writable.write(fileData);
            await writable.close();

            copiedCount++;
            appendFilterLog(`[ĐÃ CHÉP] ${srcHandle.name}`, 'text-emerald-400');
        } catch (err) {
            appendFilterLog(`[LỖI] ${srcHandle.name}: ${err.message}`, 'text-rose-400');
        }
    }

    if (statusLabel) {
        statusLabel.textContent = `Hoàn tất! Đã chép ${copiedCount} file${skippedCount > 0 ? `, bỏ qua ${skippedCount} file` : ''}.`;
    }
    showToast(`Hoàn tất! Đã chép ${copiedCount} file sang thư mục đích.`, 'success');
}

function copyMissingNames() {
    if (!APP_STATE.lastMissingNames || APP_STATE.lastMissingNames.length === 0) return;
    navigator.clipboard.writeText(APP_STATE.lastMissingNames.join('\n')).then(() => {
        showToast(`Đã copy ${APP_STATE.lastMissingNames.length} mã ảnh bị thiếu!`, 'success');
    });
}
