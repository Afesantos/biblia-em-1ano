import { TtsSession, remove, stored } from '@mintplex-labs/piper-tts-web';

const voiceId = 'pt_BR-faber-medium';
const modelBaseUrl = 'https://huggingface.co/diffusionstudio/piper-voices/resolve/main/pt/pt_BR/faber/medium';
const modelUrls = [
    `${modelBaseUrl}/${voiceId}.onnx`,
    `${modelBaseUrl}/${voiceId}.onnx.json`
];
const runtimeAssets = [
    {
        fileName: 'piper_phonemize.data',
        url: 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.data',
        type: 'piperData'
    },
    {
        fileName: 'piper_phonemize.wasm',
        url: 'https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/piper_phonemize.wasm',
        type: 'piperWasm'
    },
    {
        fileName: 'ort-wasm-simd.wasm',
        url: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/ort-wasm-simd.wasm',
        type: 'onnxWasm'
    },
    {
        fileName: 'ort-wasm-simd-threaded.wasm',
        url: 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/ort-wasm-simd-threaded.wasm',
        type: 'onnxWasm'
    }
];
let runtimeAssetsPromise = null;
let runtimeObjectUrls = null;

async function getPiperDirectory() {
    if (!navigator.storage || typeof navigator.storage.getDirectory !== 'function') {
        throw new Error('Este aparelho não oferece armazenamento local compatível com a voz Piper.');
    }
    return (await navigator.storage.getDirectory()).getDirectoryHandle('piper', { create: true });
}

async function getRuntimeDirectory() {
    return (await getPiperDirectory()).getDirectoryHandle('runtime', { create: true });
}

async function isAssetStored(directory, fileName) {
    try {
        const fileHandle = await directory.getFileHandle(fileName);
        return (await fileHandle.getFile()).size > 0;
    } catch (error) {
        if (error.name === 'NotFoundError') return false;
        throw error;
    }
}

async function downloadFile(url, directory, fileName, progress, details = {}) {
    const response = await fetch(url);
    if (!response.ok || !response.body) {
        throw new Error(`Falha ao baixar ${fileName}: HTTP ${response.status}`);
    }

    const file = await directory.getFileHandle(fileName, { create: true });
    const writable = await file.createWritable();
    const reader = response.body.getReader();
    const total = Number(response.headers.get('Content-Length')) || 0;
    let loaded = 0;

    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            await writable.write(value);
            loaded += value.byteLength;
            progress?.({ ...details, url, total, loaded });
        }
        await writable.close();
    } catch (error) {
        try {
            await writable.abort();
        } catch {}
        throw error;
    }
}

async function ensureRuntimeAssets(progress) {
    if (runtimeAssetsPromise) return runtimeAssetsPromise;
    runtimeAssetsPromise = (async () => {
        const directory = await getRuntimeDirectory();
        for (const asset of runtimeAssets) {
            if (await isAssetStored(directory, asset.fileName)) continue;
            await downloadFile(asset.url, directory, asset.fileName, progress, {
                stage: 'runtime',
                asset: asset.fileName
            });
        }
    })().finally(() => {
        runtimeAssetsPromise = null;
    });
    return runtimeAssetsPromise;
}

async function createRuntimeObjectUrls() {
    if (runtimeObjectUrls) return runtimeObjectUrls;
    const directory = await getRuntimeDirectory();
    const urls = { onnxWasm: {} };

    try {
        for (const asset of runtimeAssets) {
            const fileHandle = await directory.getFileHandle(asset.fileName);
            const file = await fileHandle.getFile();
            const type = asset.fileName.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream';
            const objectUrl = URL.createObjectURL(new Blob([file], { type }));
            if (asset.type === 'onnxWasm') {
                urls.onnxWasm[asset.fileName] = objectUrl;
            } else {
                urls[asset.type] = objectUrl;
            }
        }
    } catch (error) {
        Object.values(urls.onnxWasm).forEach(URL.revokeObjectURL);
        if (urls.piperData) URL.revokeObjectURL(urls.piperData);
        if (urls.piperWasm) URL.revokeObjectURL(urls.piperWasm);
        throw error;
    }

    runtimeObjectUrls = urls;
    return runtimeObjectUrls;
}

async function downloadVoice(progress) {
    await ensureRuntimeAssets(progress);
    const directory = await getPiperDirectory();
    if ((await stored()).includes(voiceId)) return;

    for (let index = 0; index < modelUrls.length; index++) {
        const url = modelUrls[index];
        const fileName = new URL(url).pathname.split('/').pop();
        await downloadFile(url, directory, fileName, index === 0 ? progress : null, {
            stage: 'model',
            asset: fileName
        });
    }
}

async function removeRuntimeAssets() {
    const root = await getPiperDirectory();
    let directory;
    try {
        directory = await root.getDirectoryHandle('runtime');
    } catch (error) {
        if (error.name === 'NotFoundError') return;
        throw error;
    }

    for (const asset of runtimeAssets) {
        try {
            await directory.removeEntry(asset.fileName);
        } catch (error) {
            if (error.name !== 'NotFoundError') throw error;
        }
    }
}

function revokeRuntimeObjectUrls() {
    if (!runtimeObjectUrls) return;
    Object.values(runtimeObjectUrls.onnxWasm).forEach(URL.revokeObjectURL);
    URL.revokeObjectURL(runtimeObjectUrls.piperData);
    URL.revokeObjectURL(runtimeObjectUrls.piperWasm);
    runtimeObjectUrls = null;
}

window.PiperTTS = {
    voiceId,
    createSession: async (progress) => {
        await ensureRuntimeAssets(progress);
        const wasmPaths = await createRuntimeObjectUrls();
        return TtsSession.create({ voiceId, progress, wasmPaths });
    },
    download: downloadVoice,
    remove: async () => {
        await remove(voiceId);
        await removeRuntimeAssets();
        revokeRuntimeObjectUrls();
    },
    resetSession: () => {
        TtsSession._instance = null;
        revokeRuntimeObjectUrls();
    },
    stored
};
