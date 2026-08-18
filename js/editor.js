(function () {
    'use strict';

    var canvasWrap = document.getElementById('canvasWrap');
    var canvas = document.getElementById('editorCanvas');
    var ctx = canvas ? canvas.getContext('2d') : null;
    var gridCanvas = document.getElementById('gridCanvas');
    var gctx = gridCanvas ? gridCanvas.getContext('2d') : null;
    var uploadZone = document.getElementById('uploadZone');
    var fileInput = document.getElementById('fileInput');
    var slotInput = document.getElementById('slotInput');
    var fileNameEl = document.getElementById('fileName');

    var btnReset = document.getElementById('btnReset');
    var btnDownload = document.getElementById('btnDownload');
    var btnRotateL = document.getElementById('btnRotateL');
    var btnRotateR = document.getElementById('btnRotateR');
    var btnFlipH = document.getElementById('btnFlipH');
    var btnFlipV = document.getElementById('btnFlipV');
    var btnCropStart = document.getElementById('btnCropStart');
    var btnCropApply = document.getElementById('btnCropApply');
    var btnCropCancel = document.getElementById('btnCropCancel');
    var cropOverlay = document.getElementById('cropOverlay');
    var cropBox = document.getElementById('cropBox');
    var cropRatio = document.getElementById('cropRatio');
    var btnUndo = document.getElementById('btnUndo');
    var btnRedo = document.getElementById('btnRedo');
    var btnCompare = document.getElementById('btnCompare');
    var btnAddText = document.getElementById('btnAddText');
    var btnDelText = document.getElementById('btnDelText');
    var textInput = document.getElementById('textInput');
    var textSize = document.getElementById('textSize');
    var textColor = document.getElementById('textColor');
    var dlFormat = document.getElementById('dlFormat');
    var btnReset2 = document.getElementById('btnReset2');

    var modeSingle = document.getElementById('modeSingle');
    var modeGrid = document.getElementById('modeGrid');
    var frameControls = document.getElementById('frameControls');
    var gridControls = document.getElementById('gridControls');
    var frameStyle = document.getElementById('frameStyle');
    var frameWidth = document.getElementById('frameWidth');
    var frameCorner = document.getElementById('frameCorner');
    var frameColor = document.getElementById('frameColor');
    var frameBg = document.getElementById('frameBg');
    var gridTemplate = document.getElementById('gridTemplate');
    var gridGap = document.getElementById('gridGap');
    var gridCorner = document.getElementById('gridCorner');
    var gridFrameW = document.getElementById('gridFrameW');
    var gridFrameColor = document.getElementById('gridFrameColor');
    var gridBg = document.getElementById('gridBg');
    var btnGridUseCurrent = document.getElementById('btnGridUseCurrent');
    var btnGridClear = document.getElementById('btnGridClear');
    var btnGridDownload = document.getElementById('btnGridDownload');

    var presetButtons = document.querySelectorAll('.preset-btn');
    var sliderRanges = document.querySelectorAll('input[type="range"][data-filter]');
    var emojiButtons = document.querySelectorAll('.emoji-btn');

    if (!canvas || !ctx) return;

    var MAX_W = 1000, MAX_H = 700;

    var PRESETS = {
        normal:    { exposure: 100, contrast: 100, saturate: 100, hue: 0,  blur: 0,  temp: 0,    vignette: 0 },
        auto:      { exposure: 105, contrast: 115, saturate: 130, hue: 0,  blur: 0,  temp: 15,   vignette: 20 },
        grayscale: { exposure: 100, contrast: 100, saturate: 0,   hue: 0,  blur: 0,  temp: 0,    vignette: 0 },
        sepia:     { exposure: 105, contrast: 95,  saturate: 55,  hue: -15, blur: 0,  temp: 30,   vignette: 15 },
        vintage:   { exposure: 108, contrast: 90,  saturate: 80,  hue: 5,  blur: 0,  temp: 40,   vignette: 35 },
        noir:      { exposure: 90,  contrast: 135, saturate: 0,   hue: 0,  blur: 0,  temp: 0,    vignette: 20 },
        warm:      { exposure: 106, contrast: 100, saturate: 110, hue: 0,  blur: 0,  temp: 35,   vignette: 0 },
        cool:      { exposure: 100, contrast: 100, saturate: 88,  hue: 0,  blur: 0,  temp: -35,  vignette: 0 },
        vivid:     { exposure: 100, contrast: 115, saturate: 160, hue: 0,  blur: 0,  temp: 0,    vignette: 0 },
        fade:      { exposure: 112, contrast: 85,  saturate: 80,  hue: 0,  blur: 0,  temp: 0,    vignette: 25 }
    };

    var TEMPLATES = {
        '1': [[0, 0, 1, 1]],
        '2': [[0, 0, 0.5, 1], [0.5, 0, 0.5, 1]],
        '3': [[0, 0, 1, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]],
        '4': [[0, 0, 0.5, 0.5], [0.5, 0, 0.5, 0.5], [0, 0.5, 0.5, 0.5], [0.5, 0.5, 0.5, 0.5]],
        '6': [[0, 0, 1 / 3, 0.5], [1 / 3, 0, 1 / 3, 0.5], [2 / 3, 0, 1 / 3, 0.5], [0, 0.5, 1 / 3, 0.5], [1 / 3, 0.5, 1 / 3, 0.5], [2 / 3, 0.5, 1 / 3, 0.5]],
        '9': [[0, 0, 1 / 3, 1 / 3], [1 / 3, 0, 1 / 3, 1 / 3], [2 / 3, 0, 1 / 3, 1 / 3], [0, 1 / 3, 1 / 3, 1 / 3], [1 / 3, 1 / 3, 1 / 3, 1 / 3], [2 / 3, 1 / 3, 1 / 3, 1 / 3], [0, 2 / 3, 1 / 3, 1 / 3], [1 / 3, 2 / 3, 1 / 3, 1 / 3], [2 / 3, 2 / 3, 1 / 3, 1 / 3]]
    };

    var state = {
        img: null,
        fileType: 'image/jpeg',
        rotation: 0,
        flipH: false,
        flipV: false,
        filters: { exposure: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, temp: 0, vignette: 0 },
        frame: { style: 'none', width: 12, color: '#c9a25f', corner: 0, bg: '#ffffff' },
        texts: [],
        grid: {
            active: false,
            template: '2',
            gap: 12,
            corner: 10,
            frameW: 0,
            frameColor: '#c9a25f',
            bg: '#0e0e10',
            images: []
        }
    };

    var history = [];
    var redoStack = [];
    var pendingSlot = null;

    /* ---------------- Helpers ---------------- */

    function rr(c, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }

    function filterString() {
        var f = state.filters;
        return 'exposure(' + f.exposure + '%) contrast(' + f.contrast + '%) saturate(' + f.saturate + '%) hue-rotate(' + f.hue + 'deg) blur(' + f.blur + 'px)';
    }

    /* ---------------- Rendering: Foto Tunggal ---------------- */

    function draw() {
        if (!state.img) return;
        var w = canvas.width, h = canvas.height;
        var fr = state.frame;

        ctx.clearRect(0, 0, w, h);

        if (fr.style === 'mat' && fr.width > 0) {
            ctx.fillStyle = fr.bg;
            ctx.fillRect(0, 0, w, h);
        }

        ctx.save();
        if (fr.style !== 'none' && fr.corner > 0) {
            rr(ctx, 0, 0, w, h, fr.corner);
            ctx.clip();
        }

        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(state.rotation * Math.PI / 180);
        ctx.scale(state.flipH ? -1 : 1, state.flipV ? -1 : 1);
        ctx.filter = filterString();

        var m = (fr.style === 'mat' && fr.width > 0) ? fr.width : 0;
        var iw = state.img.width, ih = state.img.height;
        ctx.drawImage(state.img, -iw / 2 + m, -ih / 2 + m, iw - 2 * m, ih - 2 * m);

        var f = state.filters;
        if (f.temp !== 0) {
            ctx.globalAlpha = Math.min(0.35, Math.abs(f.temp) / 100 * 0.28);
            ctx.globalCompositeOperation = 'overlay';
            ctx.fillStyle = f.temp > 0 ? 'rgb(255,150,60)' : 'rgb(70,130,255)';
            ctx.fillRect(-w / 2, -h / 2, w, h);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 1;
        }
        if (f.vignette > 0) {
            var vig = f.vignette / 100;
            var g = ctx.createRadialGradient(0, 0, Math.min(w, h) * 0.35, 0, 0, Math.max(w, h) * 0.75);
            g.addColorStop(0, 'rgba(0,0,0,0)');
            g.addColorStop(1, 'rgba(0,0,0,' + (0.65 * vig) + ')');
            ctx.fillStyle = g;
            ctx.fillRect(-w / 2, -h / 2, w, h);
        }
        ctx.restore();

        if (fr.style === 'solid' && fr.width > 0) {
            ctx.strokeStyle = fr.color;
            ctx.lineWidth = fr.width;
            rr(ctx, fr.width / 2, fr.width / 2, w - fr.width, h - fr.width, Math.max(0, fr.corner - fr.width / 2));
            ctx.stroke();
        } else if (fr.style === 'double' && fr.width > 0) {
            ctx.strokeStyle = fr.color;
            ctx.lineWidth = fr.width;
            rr(ctx, fr.width / 2, fr.width / 2, w - fr.width, h - fr.width, Math.max(0, fr.corner - fr.width / 2));
            ctx.stroke();
            ctx.lineWidth = Math.max(1, fr.width * 0.4);
            rr(ctx, fr.width * 2, fr.width * 2, w - fr.width * 4, h - fr.width * 4, Math.max(0, fr.corner - fr.width * 2));
            ctx.stroke();
        } else if (fr.style === 'mat' && fr.width > 0) {
            ctx.strokeStyle = fr.color;
            ctx.lineWidth = 3;
            rr(ctx, fr.width, fr.width, w - fr.width * 2, h - fr.width * 2, Math.max(0, fr.corner - fr.width));
            ctx.stroke();
        }
        ctx.restore();

        state.texts.forEach(function (t) {
            ctx.font = '600 ' + t.size + 'px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.shadowColor = 'rgba(0,0,0,0.55)';
            ctx.shadowBlur = 4;
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, t.x, t.y);
            ctx.shadowBlur = 0;
        });

        updateDims();
    }

    function drawOriginal() {
        if (!state.img) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(state.rotation * Math.PI / 180);
        ctx.scale(state.flipH ? -1 : 1, state.flipV ? -1 : 1);
        ctx.filter = 'none';
        ctx.drawImage(state.img, -state.img.width / 2, -state.img.height / 2, state.img.width, state.img.height);
        ctx.restore();
    }

    function fitCanvas() {
        if (!state.img) return;
        var scale = Math.min(MAX_W / state.img.width, MAX_H / state.img.height, 1);
        canvas.width = Math.max(1, Math.round(state.img.width * scale));
        canvas.height = Math.max(1, Math.round(state.img.height * scale));
    }

    var imgDimsEl = document.getElementById('imgDims');
    function updateDims() {
        if (!imgDimsEl || !state.img) return;
        var d = canvas.width + ' x ' + canvas.height + ' px';
        if (imgDimsEl.textContent !== d) imgDimsEl.textContent = d;
    }

    /* ---------------- Rendering: Grid / Kolase ---------------- */

    function drawGrid() {
        if (!gctx) return;
        var S = 1200;
        gridCanvas.width = S;
        gridCanvas.height = S;
        gctx.fillStyle = state.grid.bg;
        gctx.fillRect(0, 0, S, S);

        var cells = TEMPLATES[state.grid.template] || TEMPLATES['2'];
        var gap = state.grid.gap;
        var corner = state.grid.corner;
        var fw = state.grid.frameW;

        for (var i = 0; i < cells.length; i++) {
            var c = cells[i];
            var x = c[0] * S + gap / 2;
            var y = c[1] * S + gap / 2;
            var w = c[2] * S - gap;
            var h = c[3] * S - gap;
            var img = state.grid.images[i];

            gctx.save();
            if (corner > 0) {
                rr(gctx, x, y, w, h, corner);
                gctx.clip();
            }
            if (img) {
                var sc = Math.max(w / img.width, h / img.height);
                var dw = img.width * sc, dh = img.height * sc;
                gctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
            } else {
                gctx.fillStyle = 'rgba(255,255,255,0.04)';
                gctx.fillRect(x, y, w, h);
                gctx.strokeStyle = 'rgba(255,255,255,0.22)';
                gctx.setLineDash([10, 8]);
                gctx.lineWidth = 2;
                if (corner > 0) { rr(gctx, x, y, w, h, corner); gctx.stroke(); }
                else { gctx.strokeRect(x, y, w, h); }
                gctx.setLineDash([]);
                gctx.fillStyle = 'rgba(255,255,255,0.5)';
                gctx.font = '400 44px Inter, sans-serif';
                gctx.textAlign = 'center';
                gctx.textBaseline = 'middle';
                gctx.fillText('Foto ' + (i + 1), x + w / 2, y + h / 2);
            }
            gctx.restore();

            if (fw > 0 && img) {
                gctx.strokeStyle = state.grid.frameColor;
                gctx.lineWidth = fw;
                if (corner > 0) { rr(gctx, x, y, w, h, corner); gctx.stroke(); }
                else { gctx.strokeRect(x, y, w, h); }
            }
        }
    }

    /* ---------------- Mode: Single vs Grid ---------------- */

    function setMode(m) {
        var gridMode = (m === 'grid');
        state.grid.active = gridMode;
        if (modeSingle) modeSingle.classList.toggle('active', !gridMode);
        if (modeGrid) modeGrid.classList.toggle('active', gridMode);
        if (frameControls) frameControls.style.display = gridMode ? 'none' : '';
        if (gridControls) gridControls.style.display = gridMode ? '' : 'none';

        if (gridMode) {
            if (uploadZone) uploadZone.style.display = 'none';
            canvas.style.display = 'none';
            gridCanvas.style.display = '';
            cropOverlay.classList.remove('active');
            cropping = false;
            if (btnCropStart) btnCropStart.style.display = '';
            if (btnCropApply) btnCropApply.style.display = 'none';
            if (btnCropCancel) btnCropCancel.style.display = 'none';
            drawGrid();
        } else {
            gridCanvas.style.display = 'none';
            canvas.style.display = state.img ? '' : 'none';
            if (uploadZone) uploadZone.style.display = state.img ? 'none' : '';
            if (state.img) draw();
        }
    }

    if (modeSingle) modeSingle.addEventListener('click', function () { setMode('single'); });
    if (modeGrid) modeGrid.addEventListener('click', function () { setMode('grid'); });

    /* ---------------- History ---------------- */

    function currentEntry() {
        return {
            img: state.img,
            rotation: state.rotation,
            flipH: state.flipH,
            flipV: state.flipV,
            filters: Object.assign({}, state.filters),
            frame: Object.assign({}, state.frame),
            texts: state.texts.map(function (t) { return { text: t.text, x: t.x, y: t.y, size: t.size, color: t.color }; }),
            w: canvas.width,
            h: canvas.height
        };
    }

    function restoreEntry(entry) {
        state.img = entry.img;
        state.rotation = entry.rotation;
        state.flipH = entry.flipH;
        state.flipV = entry.flipV;
        state.filters = Object.assign({}, entry.filters);
        state.frame = Object.assign({}, entry.frame);
        state.texts = entry.texts.map(function (t) { return Object.assign({}, t); });
        canvas.width = entry.w;
        canvas.height = entry.h;
        syncSliders();
        syncFrameUI();
        draw();
        exitCrop();
    }

    function snapshot() {
        if (!state.img) return;
        history.push(currentEntry());
        if (history.length > 30) history.shift();
        redoStack = [];
        updateHistoryBtns();
    }

    function updateHistoryBtns() {
        if (btnUndo) btnUndo.disabled = history.length === 0;
        if (btnRedo) btnRedo.disabled = redoStack.length === 0;
    }

    function undo() {
        if (!history.length) return;
        redoStack.push(currentEntry());
        restoreEntry(history.pop());
        updateHistoryBtns();
    }

    function redo() {
        if (!redoStack.length) return;
        history.push(currentEntry());
        restoreEntry(redoStack.pop());
        updateHistoryBtns();
    }

    if (btnUndo) btnUndo.addEventListener('click', undo);
    if (btnRedo) btnRedo.addEventListener('click', redo);

    document.addEventListener('keydown', function (e) {
        if (!state.img) return;
        if (e.ctrlKey && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            if (e.shiftKey) redo(); else undo();
        } else if (e.ctrlKey && e.key.toLowerCase() === 'y') {
            e.preventDefault();
            redo();
        }
    });

    /* ---------------- Load image ---------------- */

    function loadImage(file) {
        if (!file.type.match(/^image\//)) {
            alert('File harus berupa gambar.');
            return;
        }
        var reader = new FileReader();
        reader.onload = function (e) {
            var img = new Image();
            img.onload = function () {
                state.img = img;
                state.fileType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
                state.rotation = 0;
                state.flipH = false;
                state.flipV = false;
                state.filters = { exposure: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, temp: 0, vignette: 0 };
                state.frame = { style: 'none', width: 12, color: '#c9a25f', corner: 0, bg: '#ffffff' };
                state.texts = [];
                history = [];
                redoStack = [];
                syncSliders();
                syncFrameUI();
                fitCanvas();
                draw();
                snapshot();
                updateHistoryBtns();
                fileNameEl.textContent = file.name;
                if (!state.grid.active) {
                    uploadZone.style.display = 'none';
                    canvas.style.display = '';
                }
                if (btnReset2) btnReset2.style.display = '';
                exitCrop();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    /* ---------------- Sliders ---------------- */

    function syncSliders() {
        sliderRanges.forEach(function (r) {
            var key = r.getAttribute('data-filter');
            r.value = state.filters[key];
            updateOutput(r);
        });
        presetButtons.forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-preset') === 'normal');
        });
    }

    function fmtValue(key, v) {
        if (key === 'blur') return v + ' px';
        if (key === 'hue') return v + ' deg';
        if (key === 'temp') return (v > 0 ? '+' : '') + v;
        return v + '%';
    }

    function updateOutput(r) {
        var key = r.getAttribute('data-filter');
        var out = r.parentElement.querySelector('output');
        if (out) out.textContent = fmtValue(key, parseInt(r.value, 10));
    }

    sliderRanges.forEach(function (r) {
        r.addEventListener('input', function () {
            var key = r.getAttribute('data-filter');
            state.filters[key] = parseInt(r.value, 10);
            updateOutput(r);
            presetButtons.forEach(function (b) { b.classList.remove('active'); });
            if (state.img) draw();
        });
        r.addEventListener('change', function () {
            if (state.img) snapshot();
        });
    });

    presetButtons.forEach(function (b) {
        b.addEventListener('click', function () {
            var name = b.getAttribute('data-preset');
            var p = PRESETS[name];
            if (!p) return;
            state.filters = { exposure: p.exposure, contrast: p.contrast, saturate: p.saturate, hue: p.hue, blur: p.blur, temp: p.temp, vignette: p.vignette };
            syncSliders();
            presetButtons.forEach(function (x) {
                x.classList.toggle('active', x === b);
            });
            if (state.img) {
                draw();
                snapshot();
            }
        });
    });

    /* ---------------- Frame (Bingkai) ---------------- */

    function syncFrameUI() {
        if (frameStyle) frameStyle.value = state.frame.style;
        if (frameWidth) frameWidth.value = state.frame.width;
        if (frameCorner) frameCorner.value = state.frame.corner;
        if (frameColor) frameColor.value = state.frame.color;
        if (frameBg) frameBg.value = state.frame.bg;
        var w = frameWidth && frameWidth.parentElement ? frameWidth.parentElement.querySelector('output') : null;
        if (w) w.textContent = state.frame.width + ' px';
        var c = frameCorner && frameCorner.parentElement ? frameCorner.parentElement.querySelector('output') : null;
        if (c) c.textContent = state.frame.corner + ' px';
    }

    if (frameStyle) frameStyle.addEventListener('change', function () {
        if (!state.img) return;
        state.frame.style = frameStyle.value;
        draw();
        snapshot();
    });
    if (frameWidth) frameWidth.addEventListener('input', function () {
        state.frame.width = parseInt(frameWidth.value, 10);
        var o = frameWidth.parentElement.querySelector('output');
        if (o) o.textContent = frameWidth.value + ' px';
        if (state.img) draw();
    });
    if (frameWidth) frameWidth.addEventListener('change', function () {
        if (state.img) snapshot();
    });
    if (frameCorner) frameCorner.addEventListener('input', function () {
        state.frame.corner = parseInt(frameCorner.value, 10);
        var o = frameCorner.parentElement.querySelector('output');
        if (o) o.textContent = frameCorner.value + ' px';
        if (state.img) draw();
    });
    if (frameCorner) frameCorner.addEventListener('change', function () {
        if (state.img) snapshot();
    });
    if (frameColor) frameColor.addEventListener('input', function () {
        state.frame.color = frameColor.value;
        if (state.img) draw();
    });
    if (frameColor) frameColor.addEventListener('change', function () {
        if (state.img) snapshot();
    });
    if (frameBg) frameBg.addEventListener('input', function () {
        state.frame.bg = frameBg.value;
        if (state.img) draw();
    });
    if (frameBg) frameBg.addEventListener('change', function () {
        if (state.img) snapshot();
    });

    /* ---------------- Grid controls ---------------- */

    function gridSizeFromTemplate() {
        return TEMPLATES[state.grid.template].length;
    }

    function syncGridUI() {
        if (gridTemplate) gridTemplate.value = state.grid.template;
        if (gridGap) gridGap.value = state.grid.gap;
        if (gridCorner) gridCorner.value = state.grid.corner;
        if (gridFrameW) gridFrameW.value = state.grid.frameW;
        if (gridFrameColor) gridFrameColor.value = state.grid.frameColor;
        if (gridBg) gridBg.value = state.grid.bg;
        state.grid.images = new Array(gridSizeFromTemplate()).fill(null);
        drawGrid();
    }

    if (gridTemplate) gridTemplate.addEventListener('change', function () {
        state.grid.template = gridTemplate.value;
        state.grid.images = new Array(gridSizeFromTemplate()).fill(null);
        drawGrid();
    });

    function bindGridSlider(el, key, suffix) {
        if (!el) return;
        function upd() {
            state.grid[key] = parseInt(el.value, 10);
            var o = el.parentElement.querySelector('output');
            if (o) o.textContent = el.value + suffix;
            drawGrid();
        }
        el.addEventListener('input', upd);
    }

    bindGridSlider(gridGap, 'gap', ' px');
    bindGridSlider(gridCorner, 'corner', ' px');
    bindGridSlider(gridFrameW, 'frameW', ' px');

    if (gridFrameColor) gridFrameColor.addEventListener('input', function () {
        state.grid.frameColor = gridFrameColor.value;
        drawGrid();
    });
    if (gridBg) gridBg.addEventListener('input', function () {
        state.grid.bg = gridBg.value;
        drawGrid();
    });

    gridCanvas.addEventListener('click', function (e) {
        if (!state.grid.active) return;
        var rect = gridCanvas.getBoundingClientRect();
        var S = gridCanvas.width;
        var px = (e.clientX - rect.left) * (S / rect.width);
        var py = (e.clientY - rect.top) * (S / rect.height);
        var cells = TEMPLATES[state.grid.template];
        var gap = state.grid.gap;
        for (var i = 0; i < cells.length; i++) {
            var c = cells[i];
            var x = c[0] * S + gap / 2, y = c[1] * S + gap / 2;
            var w = c[2] * S - gap, h = c[3] * S - gap;
            if (px >= x && px <= x + w && py >= y && py <= y + h) {
                pendingSlot = i;
                if (slotInput) slotInput.click();
                return;
            }
        }
    });

    if (slotInput) slotInput.addEventListener('change', function () {
        if (pendingSlot === null || !slotInput.files.length) return;
        var file = slotInput.files[0];
        if (!file.type.match(/^image\//)) { alert('File harus berupa gambar.'); return; }
        var reader = new FileReader();
        reader.onload = function (e) {
            var img = new Image();
            img.onload = function () {
                state.grid.images[pendingSlot] = img;
                pendingSlot = null;
                drawGrid();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
        slotInput.value = '';
    });

    if (btnGridUseCurrent) btnGridUseCurrent.addEventListener('click', function () {
        if (!state.img) { alert('Upload foto terlebih dahulu di mode Foto Tunggal.'); return; }
        for (var i = 0; i < state.grid.images.length; i++) {
            if (!state.grid.images[i]) {
                state.grid.images[i] = state.img;
                drawGrid();
                return;
            }
        }
        alert('Semua slot sudah terisi. Kosongkan dulu salah satu slot.');
    });

    if (btnGridClear) btnGridClear.addEventListener('click', function () {
        state.grid.images = new Array(gridSizeFromTemplate()).fill(null);
        drawGrid();
    });

    if (btnGridDownload) btnGridDownload.addEventListener('click', function () {
        var a = document.createElement('a');
        a.href = gridCanvas.toDataURL('image/jpeg', 0.92);
        a.download = 'izallensa-kolase-' + Date.now() + '.jpg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    /* ---------------- Transform ---------------- */

    function rotateBy(deg) {
        if (!state.img) return;
        state.rotation = (state.rotation + deg) % 360;
        if (Math.abs(deg) === 90) {
            var t = canvas.width;
            canvas.width = canvas.height;
            canvas.height = t;
        }
        draw();
        snapshot();
    }

    if (btnRotateL) btnRotateL.addEventListener('click', function () { rotateBy(-90); });
    if (btnRotateR) btnRotateR.addEventListener('click', function () { rotateBy(90); });

    if (btnFlipH) btnFlipH.addEventListener('click', function () {
        if (!state.img) return;
        state.flipH = !state.flipH;
        draw();
        snapshot();
    });
    if (btnFlipV) btnFlipV.addEventListener('click', function () {
        if (!state.img) return;
        state.flipV = !state.flipV;
        draw();
        snapshot();
    });

    /* ---------------- Crop ---------------- */

    var cropping = false;
    var dragStart = null;

    function enterCrop() {
        if (!state.img) return;
        cropping = true;
        cropOverlay.classList.add('active');
        if (btnCropStart) btnCropStart.style.display = 'none';
        if (btnCropApply) btnCropApply.style.display = '';
        if (btnCropCancel) btnCropCancel.style.display = 'none';
        resetCropBox();
    }

    function exitCrop() {
        cropping = false;
        cropOverlay.classList.remove('active');
        if (btnCropStart) btnCropStart.style.display = '';
        if (btnCropApply) btnCropApply.style.display = 'none';
        if (btnCropCancel) btnCropCancel.style.display = 'none';
    }

    function resetCropBox() {
        var cRect = canvas.getBoundingClientRect();
        var w = cRect.width * 0.8, h = cRect.height * 0.8;
        cropBox.style.left = cRect.width * 0.1 + 'px';
        cropBox.style.top = cRect.height * 0.1 + 'px';
        cropBox.style.width = w + 'px';
        cropBox.style.height = h + 'px';
    }

    function ratioValue() {
        var v = cropRatio.value;
        if (v === 'free') return 0;
        var parts = v.split(':');
        return parseFloat(parts[0]) / parseFloat(parts[1]);
    }

    function getPointerPos(e) {
        var cRect = canvas.getBoundingClientRect();
        return {
            x: Math.max(0, Math.min(e.clientX - cRect.left, cRect.width)),
            y: Math.max(0, Math.min(e.clientY - cRect.top, cRect.height))
        };
    }

    cropOverlay.addEventListener('pointerdown', function (e) {
        if (!cropping) return;
        dragStart = getPointerPos(e);
        cropOverlay.setPointerCapture(e.pointerId);
        e.preventDefault();
    });

    cropOverlay.addEventListener('pointermove', function (e) {
        if (!cropping || !dragStart) return;
        var pos = getPointerPos(e);
        var cRect = canvas.getBoundingClientRect();
        var x = Math.min(dragStart.x, pos.x);
        var y = Math.min(dragStart.y, pos.y);
        var w = Math.abs(pos.x - dragStart.x);
        var h = Math.abs(pos.y - dragStart.y);
        var ratio = ratioValue();
        if (ratio > 0) {
            if (w / h > ratio) h = w / ratio; else w = h * ratio;
        }
        if (x + w > cRect.width) { w = cRect.width - x; if (ratio > 0) h = w / ratio; }
        if (y + h > cRect.height) { h = cRect.height - y; if (ratio > 0) w = h * ratio; }
        if (w < 5 || h < 5) return;
        cropBox.style.left = x + 'px';
        cropBox.style.top = y + 'px';
        cropBox.style.width = w + 'px';
        cropBox.style.height = h + 'px';
    });

    cropOverlay.addEventListener('pointerup', function () {
        dragStart = null;
    });

    if (btnCropStart) btnCropStart.addEventListener('click', enterCrop);
    if (btnCropCancel) btnCropCancel.addEventListener('click', exitCrop);

    if (btnCropApply) btnCropApply.addEventListener('click', function () {
        if (!state.img) return;
        var cRect = canvas.getBoundingClientRect();
        var s = { x: canvas.width / cRect.width, y: canvas.height / cRect.height };
        var rect = cropBox.getBoundingClientRect();
        var x = Math.round((rect.left - cRect.left) * s.x);
        var y = Math.round((rect.top - cRect.top) * s.y);
        var w = Math.round(rect.width * s.x);
        var h = Math.round(rect.height * s.y);
        if (w < 2 || h < 2) return;

        var baked = document.createElement('canvas');
        baked.width = canvas.width;
        baked.height = canvas.height;
        baked.getContext('2d').drawImage(canvas, 0, 0);

        var cropped = document.createElement('canvas');
        cropped.width = w;
        cropped.height = h;
        cropped.getContext('2d').drawImage(baked, x, y, w, h, 0, 0, w, h);

        state.img = cropped;
        state.rotation = 0;
        state.flipH = false;
        state.flipV = false;
        state.filters = { exposure: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, temp: 0, vignette: 0 };
        state.frame = { style: 'none', width: 12, color: '#c9a25f', corner: 0, bg: '#ffffff' };
        state.texts = [];
        syncSliders();
        syncFrameUI();
        canvas.width = w;
        canvas.height = h;
        exitCrop();
        draw();
        snapshot();
    });

    /* ---------------- Text & Emoji ---------------- */

    var dragTextIndex = null;
    var dragOffset = null;

    if (btnAddText) btnAddText.addEventListener('click', function () {
        if (!state.img) return;
        var txt = textInput.value.trim();
        if (!txt) { alert('Tulis teks terlebih dahulu.'); return; }
        state.texts.push({
            text: txt,
            x: 20,
            y: 20,
            size: parseInt(textSize.value, 10),
            color: textColor.value
        });
        draw();
        snapshot();
    });

    if (btnDelText) btnDelText.addEventListener('click', function () {
        if (!state.img || !state.texts.length) return;
        state.texts.pop();
        draw();
        snapshot();
    });

    emojiButtons.forEach(function (b) {
        b.addEventListener('click', function () {
            if (!state.img) { alert('Upload foto terlebih dahulu.'); return; }
            var em = b.getAttribute('data-emoji');
            state.texts.push({
                text: em,
                x: canvas.width * 0.35,
                y: canvas.height * 0.4,
                size: Math.max(24, parseInt(textSize.value, 10) * 1.5),
                color: '#ffffff'
            });
            draw();
            snapshot();
        });
    });

    canvasWrap.addEventListener('pointerdown', function (e) {
        if (cropping || state.grid.active || !state.img || state.texts.length === 0) return;
        var cRect = canvas.getBoundingClientRect();
        var px = (e.clientX - cRect.left) * (canvas.width / cRect.width);
        var py = (e.clientY - cRect.top) * (canvas.height / cRect.height);
        for (var i = state.texts.length - 1; i >= 0; i--) {
            var t = state.texts[i];
            var w = t.text.length * t.size * 0.55;
            if (px >= t.x - 8 && px <= t.x + w + 8 && py >= t.y - 8 && py <= t.y + t.size + 8) {
                dragTextIndex = i;
                dragOffset = { x: px - t.x, y: py - t.y };
                canvasWrap.setPointerCapture(e.pointerId);
                e.preventDefault();
                return;
            }
        }
    });

    canvasWrap.addEventListener('pointermove', function (e) {
        if (dragTextIndex === null || !state.img) return;
        var cRect = canvas.getBoundingClientRect();
        var px = (e.clientX - cRect.left) * (canvas.width / cRect.width);
        var py = (e.clientY - cRect.top) * (canvas.height / cRect.height);
        var t = state.texts[dragTextIndex];
        t.x = Math.max(0, Math.min(px - dragOffset.x, canvas.width - 10));
        t.y = Math.max(0, Math.min(py - dragOffset.y, canvas.height - 10));
        draw();
    });

    function endTextDrag() {
        if (dragTextIndex !== null) {
            dragTextIndex = null;
            dragOffset = null;
            snapshot();
        }
    }

    canvasWrap.addEventListener('pointerup', endTextDrag);
    canvasWrap.addEventListener('pointercancel', endTextDrag);

    /* ---------------- Compare (before/after) ---------------- */

    if (btnCompare) {
        btnCompare.addEventListener('pointerdown', function (e) {
            if (state.img && !state.grid.active) drawOriginal();
            e.preventDefault();
        });
        btnCompare.addEventListener('pointerup', function () {
            if (state.img && !state.grid.active) draw();
        });
        btnCompare.addEventListener('pointerleave', function () {
            if (state.img && !state.grid.active) draw();
        });
    }

    /* ---------------- Actions ---------------- */

    if (btnReset) btnReset.addEventListener('click', function () {
        if (!state.img) return;
        fitCanvas();
        state.rotation = 0;
        state.flipH = false;
        state.flipV = false;
        state.filters = { exposure: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, temp: 0, vignette: 0 };
        state.frame = { style: 'none', width: 12, color: '#c9a25f', corner: 0, bg: '#ffffff' };
        state.texts = [];
        syncSliders();
        syncFrameUI();
        draw();
        snapshot();
    });

    if (btnDownload) btnDownload.addEventListener('click', function () {
        if (!state.img) return;
        var fmt = dlFormat ? dlFormat.value : 'jpeg';
        var mime = fmt === 'png' ? 'image/png' : 'image/jpeg';
        var ext = fmt === 'png' ? '.png' : '.jpg';
        var a = document.createElement('a');
        a.href = canvas.toDataURL(mime, 0.92);
        a.download = 'izallensa-' + Date.now() + ext;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });

    /* ---------------- Upload ---------------- */

    if (uploadZone) {
        uploadZone.addEventListener('click', function () { fileInput.click(); });
        uploadZone.addEventListener('dragover', function (e) {
            e.preventDefault();
            uploadZone.classList.add('dragover');
        });
        uploadZone.addEventListener('dragleave', function () {
            uploadZone.classList.remove('dragover');
        });
        uploadZone.addEventListener('drop', function (e) {
            e.preventDefault();
            uploadZone.classList.remove('dragover');
            if (e.dataTransfer.files.length) loadImage(e.dataTransfer.files[0]);
        });
    }

    if (fileInput) {
        fileInput.addEventListener('change', function () {
            if (fileInput.files.length) loadImage(fileInput.files[0]);
        });
    }

    if (btnReset2) btnReset2.addEventListener('click', function () {
        state.img = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = 'none';
        btnReset2.style.display = 'none';
        uploadZone.style.display = '';
        fileNameEl.textContent = 'Belum ada foto';
        state.rotation = 0;
        state.flipH = false;
        state.flipV = false;
        state.filters = { exposure: 100, contrast: 100, saturate: 100, hue: 0, blur: 0, temp: 0, vignette: 0 };
        state.frame = { style: 'none', width: 12, color: '#c9a25f', corner: 0, bg: '#ffffff' };
        state.texts = [];
        history = [];
        redoStack = [];
        updateHistoryBtns();
        syncSliders();
        syncFrameUI();
        fileInput.value = '';
        exitCrop();
    });
})();