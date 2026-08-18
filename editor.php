<?php
$page_title = 'Editor Foto';
require_once __DIR__ . '/includes/header.php';
?>
<section class="page-hero editor-hero">
    <div class="container">
        <span class="section-eyebrow">Studio Edit Online</span>
        <h1>Edit Foto, <em>Tampil Elegan</em></h1>
        <p>Ubah foto Anda menjadi karya yang indah dengan sentuhan profesional, langsung dari browser, tanpa perlu instalasi apa pun.</p>
        <div class="hero-badges">
            <span class="badge">Gratis</span>
            <span class="badge">100% di Browser</span>
            <span class="badge">Tanpa Upload Server</span>
            <span class="badge">Ekspor JPEG / PNG</span>
        </div>
    </div>
</section>

<section class="section" style="padding-top:46px;">
    <div class="container">
        <div class="editor-layout">
            <!-- ===== Panel Kontrol ===== -->
            <aside class="editor-panel" id="editorPanel">
                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">1</span>
                        <h3>Filter & Preset</h3>
                    </div>
                    <div class="filter-presets">
                        <button type="button" class="preset-btn active" data-preset="normal">Normal</button>
                        <button type="button" class="preset-btn" data-preset="auto">Auto</button>
                        <button type="button" class="preset-btn" data-preset="grayscale">Hitam Putih</button>
                        <button type="button" class="preset-btn" data-preset="sepia">Sepia</button>
                        <button type="button" class="preset-btn" data-preset="vintage">Vintage</button>
                        <button type="button" class="preset-btn" data-preset="noir">Noir</button>
                        <button type="button" class="preset-btn" data-preset="warm">Warm</button>
                        <button type="button" class="preset-btn" data-preset="cool">Cool</button>
                        <button type="button" class="preset-btn" data-preset="vivid">Vivid</button>
                        <button type="button" class="preset-btn" data-preset="fade">Fade</button>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">2</span>
                        <h3>Penyesuaian Warna &amp; Cahaya</h3>
                    </div>
                    <div class="range-group">
                        <label>Exposure <output>100%</output></label>
                        <input type="range" data-filter="exposure" min="0" max="200" value="100" step="1">
                    </div>
                    <div class="range-group">
                        <label>Kontras <output>100%</output></label>
                        <input type="range" data-filter="contrast" min="0" max="200" value="100" step="1">
                    </div>
                    <div class="range-group">
                        <label>Kejenuhan <output>100%</output></label>
                        <input type="range" data-filter="saturate" min="0" max="300" value="100" step="1">
                    </div>
                    <div class="range-group">
                        <label>Hue <output>0&deg;</output></label>
                        <input type="range" data-filter="hue" min="0" max="360" value="0" step="1">
                    </div>
                    <div class="range-group">
                        <label>Blur <output>0 px</output></label>
                        <input type="range" data-filter="blur" min="0" max="20" value="0" step="1">
                    </div>
                    <div class="range-group">
                        <label>Temperature <output>0</output></label>
                        <input type="range" data-filter="temp" min="-100" max="100" value="0" step="1">
                    </div>
                    <div class="range-group">
                        <label>Vignette <output>0%</output></label>
                        <input type="range" data-filter="vignette" min="0" max="100" value="0" step="1">
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">3</span>
                        <h3>Transformasi</h3>
                    </div>
                    <div class="tool-grid">
                        <button type="button" class="tool-btn" id="btnRotateL"><span class="tool-ico">&#8635;</span>Putar Kiri</button>
                        <button type="button" class="tool-btn" id="btnRotateR"><span class="tool-ico">&#8634;</span>Putar Kanan</button>
                        <button type="button" class="tool-btn" id="btnFlipH"><span class="tool-ico">&#8644;</span>Flip H</button>
                        <button type="button" class="tool-btn" id="btnFlipV"><span class="tool-ico">&#8645;</span>Flip V</button>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">4</span>
                        <h3>Crop</h3>
                    </div>
                    <div class="editor-tools">
                        <button type="button" class="btn btn-dark" id="btnCropStart">Mulai Crop</button>
                        <button type="button" class="btn btn-dark" id="btnCropApply" style="display:none;">Terapkan</button>
                        <button type="button" class="btn btn-dark" id="btnCropCancel" style="display:none;">Batal</button>
                    </div>
                    <div class="range-group" style="margin-top:12px;">
                        <label>Rasio Crop</label>
                        <select id="cropRatio" class="editor-select">
                            <option value="free">Bebas</option>
                            <option value="1:1">1:1 Persegi</option>
                            <option value="4:3">4:3 Landscape</option>
                            <option value="3:4">3:4 Potret</option>
                            <option value="16:9">16:9 Wide</option>
                            <option value="9:16">9:16 Story</option>
                        </select>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">5</span>
                        <h3>Tambah Teks</h3>
                    </div>
                    <div class="range-group">
                        <label>Kalimat Teks</label>
                        <input type="text" id="textInput" class="editor-text" placeholder="Contoh: Prewedding &copy; 2026">
                    </div>
                    <div class="editor-tools" style="margin-bottom:12px; align-items:flex-end;">
                        <div style="flex:1;">
                            <label class="mini-label">Ukuran</label>
                            <input type="range" id="textSize" min="16" max="120" value="36">
                        </div>
                        <div style="width:74px;">
                            <label class="mini-label">Warna</label>
                            <input type="color" id="textColor" value="#ffffff" class="color-pick">
                        </div>
                    </div>
                    <div class="editor-tools">
                        <button type="button" class="btn btn-gold" id="btnAddText" style="flex:1;">Tambah Teks</button>
                        <button type="button" class="btn btn-dark" id="btnDelText">Hapus</button>
                    </div>
                    <p class="panel-hint">Seret teks pada gambar untuk mengubah posisinya.</p>
                    <div class="emoji-row" id="emojiRow">
                        <button type="button" class="emoji-btn" data-emoji="💞">💞</button>
                        <button type="button" class="emoji-btn" data-emoji="❤️">❤️</button>
                        <button type="button" class="emoji-btn" data-emoji="💍">💍</button>
                        <button type="button" class="emoji-btn" data-emoji="🌹">🌹</button>
                        <button type="button" class="emoji-btn" data-emoji="🎂">🎂</button>
                        <button type="button" class="emoji-btn" data-emoji="🥂">🥂</button>
                        <button type="button" class="emoji-btn" data-emoji="✨">✨</button>
                        <button type="button" class="emoji-btn" data-emoji="🎀">🎀</button>
                        <button type="button" class="emoji-btn" data-emoji="🕊️">🕊️</button>
                        <button type="button" class="emoji-btn" data-emoji="🌅">🌅</button>
                        <button type="button" class="emoji-btn" data-emoji="📸">📸</button>
                        <button type="button" class="emoji-btn" data-emoji="🎬">🎬</button>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">6</span>
                        <h3>Grid &amp; Bingkai</h3>
                    </div>
                    <div class="mode-toggle">
                        <button type="button" class="mode-btn active" id="modeSingle">Foto Tunggal</button>
                        <button type="button" class="mode-btn" id="modeGrid">Grid / Kolase</button>
                    </div>

                    <div id="frameControls">
                        <div class="range-group" style="margin-top:14px;">
                            <label>Gaya Bingkai</label>
                            <select id="frameStyle" class="editor-select">
                                <option value="none">Tanpa Bingkai</option>
                                <option value="solid">Bingkai Solid</option>
                                <option value="double">Bingkai Ganda</option>
                                <option value="mat">Bingkai Mat</option>
                            </select>
                        </div>
                        <div class="range-group">
                            <label>Ketebalan Bingkai <output>12 px</output></label>
                            <input type="range" id="frameWidth" min="0" max="60" value="12">
                        </div>
                        <div class="range-group">
                            <label>Sudut Membulat <output>0 px</output></label>
                            <input type="range" id="frameCorner" min="0" max="80" value="0">
                        </div>
                        <div class="editor-tools" style="margin-bottom:8px; align-items:flex-end;">
                            <div style="flex:1;">
                                <label class="mini-label">Warna Bingkai</label>
                                <input type="color" id="frameColor" value="#c9a25f" class="color-pick">
                            </div>
                            <div style="flex:1;">
                                <label class="mini-label">Warna Mat / Latar</label>
                                <input type="color" id="frameBg" value="#ffffff" class="color-pick">
                            </div>
                        </div>
                    </div>

                    <div id="gridControls" style="display:none;">
                        <div class="range-group" style="margin-top:8px;">
                            <label>Template Kolase</label>
                            <select id="gridTemplate" class="editor-select">
                                <option value="1">1 Foto</option>
                                <option value="2" selected>2 Foto</option>
                                <option value="3">3 Foto</option>
                                <option value="4">4 Foto</option>
                                <option value="6">6 Foto</option>
                                <option value="9">9 Foto</option>
                            </select>
                        </div>
                        <div class="range-group">
                            <label>Jarak Antar Foto <output>12 px</output></label>
                            <input type="range" id="gridGap" min="0" max="60" value="12">
                        </div>
                        <div class="range-group">
                            <label>Sudut Membulat <output>10 px</output></label>
                            <input type="range" id="gridCorner" min="0" max="60" value="10">
                        </div>
                        <div class="range-group">
                            <label>Ketebalan Bingkai <output>0 px</output></label>
                            <input type="range" id="gridFrameW" min="0" max="40" value="0">
                        </div>
                        <div class="editor-tools" style="margin-bottom:8px; align-items:flex-end;">
                            <div style="flex:1;">
                                <label class="mini-label">Warna Bingkai</label>
                                <input type="color" id="gridFrameColor" value="#c9a25f" class="color-pick">
                            </div>
                            <div style="flex:1;">
                                <label class="mini-label">Warna Latar</label>
                                <input type="color" id="gridBg" value="#0e0e10" class="color-pick">
                            </div>
                        </div>
                        <div class="editor-tools">
                            <button type="button" class="btn btn-dark" id="btnGridUseCurrent" style="flex:1;">Isi dengan Foto Editor</button>
                            <button type="button" class="btn btn-dark" id="btnGridClear">Kosongkan</button>
                        </div>
                        <p class="panel-hint">Klik kotak kolase untuk memilih foto. Tiap slot dapat diisi foto yang berbeda.</p>
                        <div class="editor-tools" style="margin-top:10px;">
                            <button type="button" class="btn btn-gold" id="btnGridDownload" style="flex:1;">Unduh Kolase</button>
                        </div>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">7</span>
                        <h3>Riwayat Perubahan</h3>
                    </div>
                    <div class="editor-tools">
                        <button type="button" class="btn btn-dark" id="btnUndo" disabled>Undo (Ctrl+Z)</button>
                        <button type="button" class="btn btn-dark" id="btnRedo" disabled>Redo (Ctrl+Y)</button>
                    </div>
                </div>

                <div class="panel-sec">
                    <div class="panel-sec-head">
                        <span class="panel-sec-num">8</span>
                        <h3>Ekspor Hasil</h3>
                    </div>
                    <div class="editor-tools" style="margin-bottom:12px;">
                        <select id="dlFormat" class="editor-select">
                            <option value="jpeg">Format JPEG</option>
                            <option value="png">Format PNG</option>
                        </select>
                    </div>
                    <div class="editor-tools">
                        <button type="button" class="btn btn-outline" id="btnReset" style="flex:1;">Reset</button>
                        <button type="button" class="btn btn-gold" id="btnDownload" style="flex:2;">Unduh Hasil</button>
                    </div>
                </div>
            </aside>

            <!-- ===== Area Kerja ===== -->
            <div class="editor-stage">
                <div class="stage-topbar">
                    <div class="stage-file">
                        <span class="file-dot"></span>
                        <span id="fileName">Belum ada foto</span>
                        <span class="file-dims" id="imgDims"></span>
                    </div>
                    <div class="editor-tools" style="gap:8px;">
                        <button type="button" class="btn btn-dark" id="btnCompare">Tahan: Lihat Asli</button>
                        <input type="file" id="fileInput" accept="image/*" style="display:none;">
                        <input type="file" id="slotInput" accept="image/*" style="display:none;">
                        <button type="button" class="btn btn-dark" id="btnReset2" style="display:none;">Foto Baru</button>
                    </div>
                </div>

                <div class="canvas-frame">
                    <div class="canvas-wrap" id="canvasWrap">
                        <div class="upload-zone" id="uploadZone">
                            <div class="upload-ico">&#128247;</div>
                            <strong>Upload Foto di Sini</strong>
                            <span>Klik untuk memilih, atau seret &amp; letakkan file (JPG / PNG)</span>
                        </div>
                        <canvas id="editorCanvas"></canvas>
                        <canvas id="gridCanvas" style="display:none; max-width:100%; max-height:72vh;"></canvas>
                        <div class="crop-overlay" id="cropOverlay">
                            <div class="crop-box" id="cropBox">
                                <span class="crop-handle nw"></span>
                                <span class="crop-handle se"></span>
                                <span class="crop-handle sw"></span>
                                <span class="crop-handle ne"></span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="stage-hint">
                    <span>Tips:</span> Atur Exposure lalu tambahkan filter favorit, selaraskan dengan Temperature, dan selesaikan dengan vignette halus untuk kesan foto prewedding yang romantis.
                </div>
            </div>
        </div>
    </div>
</section>

<script src="js/editor.js"></script>
<?php require_once __DIR__ . '/includes/footer.php'; ?>