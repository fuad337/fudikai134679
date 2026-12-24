// Fudik AI Image Studio — browser-only model manager and text-to-image UI.
// Model inference runs on the user's device through WebGPU. No inference API/server.
const LIBRARY_URL = "https://esm.sh/web-txt2img@0.3.1?bundle";
const XENOVA_URL = "https://esm.sh/@xenova/transformers@2.17.2?bundle";
const HF_TRANSFORMERS_URL = "https://esm.sh/@huggingface/transformers@3.7.2?bundle";
const INSTALLED_KEY = "fudikAIImageModelsV1";
const SELECTED_KEY = "fudikAIImageSelectedModelV1";

const $ = (id) => document.getElementById(id);
const ui = {
  webgpu: $("webgpuStatus"),
  adapter: $("gpuAdapterName"),
  f16: $("gpuF16"),
  memory: $("systemMemory"),
  advice: $("deviceAdvice"),
  runtime: $("runtimeStatus"),
  meter: $("runtimeMeter"),
  sdState: $("sdTurboState"),
  janusState: $("janusState"),
  sdInstall: $("installSdTurbo"),
  janusInstall: $("installJanus"),
  sdRemove: $("removeSdTurbo"),
  janusRemove: $("removeJanus"),
  sdWrap: $("sdTurboProgressWrap"),
  janusWrap: $("janusProgressWrap"),
  sdProgress: $("sdTurboProgress"),
  janusProgress: $("janusProgress"),
  sdProgressText: $("sdTurboProgressText"),
  janusProgressText: $("janusProgressText"),
  select: $("imageModelSelect"),
  prompt: $("imagePrompt"),
  seed: $("imageSeed"),
  generate: $("generateImage"),
  unload: $("unloadImageModel"),
  cancel: $("cancelImageGeneration"),
  status: $("generationStatus"),
  output: $("generatedOutput"),
  image: $("generatedImage"),
  download: $("downloadGeneratedImage"),
  activeLabel: $("activeModelLabel")
};

let client = null;
let libraryPromise = null;
let activeModel = null;
let busy = false;
let currentAbort = null;
let currentObjectUrl = null;
let deviceCaps = null;
let modelRegistry = [];

function readInstalled() {
  try {
    const value = JSON.parse(localStorage.getItem(INSTALLED_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
function writeInstalled(ids) {
  localStorage.setItem(INSTALLED_KEY, JSON.stringify([...new Set(ids)]));
}
function setInstalled(id, yes) {
  const ids = readInstalled().filter(x => x !== id);
  if (yes) ids.push(id);
  writeInstalled(ids);
  renderModelStates();
}
function modelName(id) {
  return id === "sd-turbo" ? "SD-Turbo" : "Janus-Pro-1B";
}
function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  let n = bytes, i = 0;
  while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i > 1 ? 2 : 1)} ${units[i]}`;
}
function setStatus(message, kind = "") {
  ui.status.textContent = message;
  ui.status.dataset.kind = kind;
}
function setRuntime(message, percent = 0) {
  ui.runtime.textContent = message;
  ui.meter.style.width = `${Math.max(0, Math.min(100, percent))}%`;
}
function setProgress(id, progress) {
  const isSd = id === "sd-turbo";
  const wrap = isSd ? ui.sdWrap : ui.janusWrap;
  const bar = isSd ? ui.sdProgress : ui.janusProgress;
  const text = isSd ? ui.sdProgressText : ui.janusProgressText;
  wrap.hidden = false;
  if (Number.isFinite(progress?.pct)) bar.style.width = `${Math.max(0, Math.min(100, progress.pct))}%`;
  const downloaded = formatBytes(progress?.bytesDownloaded);
  const total = formatBytes(progress?.totalBytesExpected);
  const size = downloaded ? ` · ${downloaded}${total ? ` / ${total}` : ""}` : "";
  text.textContent = `${progress?.message || progress?.phase || "Загрузка модели"}${Number.isFinite(progress?.pct) ? ` · ${Math.round(progress.pct)}%` : ""}${size}`;
}
function clearProgress(id) {
  const isSd = id === "sd-turbo";
  (isSd ? ui.sdWrap : ui.janusWrap).hidden = true;
  (isSd ? ui.sdProgress : ui.janusProgress).style.width = "0%";
}
function renderModelStates() {
  const installed = readInstalled();
  for (const [id, state, install, remove] of [
    ["sd-turbo", ui.sdState, ui.sdInstall, ui.sdRemove],
    ["janus-pro-1b", ui.janusState, ui.janusInstall, ui.janusRemove]
  ]) {
    const yes = installed.includes(id);
    state.textContent = activeModel === id ? "Загружена в GPU" : yes ? "В кэше браузера" : "Не установлена";
    state.classList.toggle("ready", yes || activeModel === id);
    install.textContent = activeModel === id ? "Загружена" : yes ? "Загрузить в GPU" : "Установить / загрузить";
    install.disabled = busy || activeModel === id;
    remove.disabled = busy || (!yes && activeModel !== id);
  }
  ui.generate.disabled = busy || !activeModel;
  ui.unload.disabled = busy || !activeModel;
  ui.activeLabel.textContent = activeModel ? `${modelName(activeModel)} активна` : "Модель не выбрана";
  ui.select.value = localStorage.getItem(SELECTED_KEY) || "sd-turbo";
}
async function detectDevice() {
  const supported = !!navigator.gpu;
  deviceCaps = { webgpu: false, shaderF16: false };
  ui.webgpu.textContent = supported ? "Доступен — проверка адаптера…" : "Не поддерживается";
  ui.adapter.textContent = "Не определён";
  ui.f16.textContent = "Неизвестно";
  ui.memory.textContent = Number.isFinite(navigator.deviceMemory) ? `≈ ${navigator.deviceMemory} GB RAM (не VRAM)` : "Не раскрывается браузером";
  if (!supported) {
    ui.advice.textContent = "Для локальной генерации нужен браузер с WebGPU. Используй актуальный Chrome или Edge и включённое аппаратное ускорение.";
    return deviceCaps;
  }
  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) throw new Error("Браузер не нашёл GPU-адаптер.");
    deviceCaps.webgpu = true;
    deviceCaps.shaderF16 = adapter.features?.has("shader-f16") || false;
    const info = adapter.info || (adapter.requestAdapterInfo ? await adapter.requestAdapterInfo() : null);
    const parts = [info?.vendor, info?.architecture, info?.device].filter(Boolean);
    ui.adapter.textContent = parts.length ? parts.join(" · ") : "Адаптер найден (название скрыто браузером)";
    ui.webgpu.textContent = "Поддерживается";
    ui.f16.textContent = deviceCaps.shaderF16 ? "Да" : "Нет";
    ui.advice.textContent = deviceCaps.shaderF16
      ? "WebGPU и shader-f16 доступны. Это хороший признак совместимости, но реальный запуск зависит от драйвера и свободной видеопамяти."
      : "WebGPU доступен, но shader-f16 не обнаружен. Некоторые модели могут не запуститься или работать медленнее.";
  } catch (error) {
    ui.webgpu.textContent = "Ошибка доступа";
    ui.advice.textContent = error.message || "Не удалось получить GPU-адаптер.";
  }
  return deviceCaps;
}
async function getLibrary() {
  if (!libraryPromise) {
    libraryPromise = (async () => {
      setStatus("Загружаю браузерный движок генерации…");
      const mod = await import(LIBRARY_URL);
      if (!mod.Txt2ImgWorkerClient) throw new Error("В библиотеке не найден Txt2ImgWorkerClient.");
      client = mod.Txt2ImgWorkerClient.createDefault();
      return client;
    })().catch(error => {
      libraryPromise = null;
      throw error;
    });
  }
  return libraryPromise;
}
async function ensureModelDependencies(id) {
  if (id === "sd-turbo") {
    const transformers = await import(XENOVA_URL);
    return {
      tokenizerProvider: async () => {
        const tokenizer = await transformers.AutoTokenizer.from_pretrained("Xenova/clip-vit-base-patch16");
        tokenizer.pad_token_id = 0;
        return (text, options) => tokenizer(text, options);
      }
    };
  }
  const transformers = await import(HF_TRANSFORMERS_URL);
  window.transformers = transformers;
  return {};
}
async function loadModel(id) {
  if (busy) return;
  busy = true;
  renderModelStates();
  setRuntime("Загрузка модели", 18);
  try {
    const caps = await detectDevice();
    if (!caps.webgpu) throw new Error("WebGPU недоступен. Модель нельзя запустить на этом устройстве в текущем браузере.");
    const engine = await getLibrary();
    if (activeModel && activeModel !== id) {
      await engine.unload();
      activeModel = null;
    }
    const deps = await ensureModelDependencies(id);
    const result = await engine.load(id, { backendPreference: ["webgpu"], ...deps }, p => setProgress(id, p));
    if (!result?.ok) throw new Error(result?.message || result?.reason || "Не удалось загрузить модель.");
    activeModel = id;
    localStorage.setItem(SELECTED_KEY, id);
    setInstalled(id, true);
    setRuntime("Модель загружена", 100);
    const measured = formatBytes(result.bytesDownloaded);
    setStatus(`${modelName(id)} готова к генерации.${measured ? ` Загружено: ${measured}.` : ""} Файлы модели кэшируются браузером.`, "success");
  } catch (error) {
    setRuntime("Ошибка загрузки", 0);
    setStatus(`Не удалось загрузить ${modelName(id)}: ${error.message || error}. Проверь WebGPU, свободную память и доступ к источнику модели.`, "error");
  } finally {
    busy = false;
    renderModelStates();
  }
}
async function unloadModel() {
  if (!client || !activeModel || busy) return;
  busy = true;
  renderModelStates();
  try {
    await client.unload();
    activeModel = null;
    setRuntime("Выгружена из GPU", 0);
    setStatus("Модель выгружена из видеопамяти. Её файлы остаются в браузерном кэше.");
  } catch (error) {
    setStatus(`Не удалось выгрузить модель: ${error.message || error}`, "error");
  } finally {
    busy = false;
    renderModelStates();
  }
}
async function removeModel(id) {
  if (busy) return;
  busy = true;
  renderModelStates();
  try {
    const engine = await getLibrary();
    if (activeModel === id) {
      await engine.unload();
      activeModel = null;
    }
    await engine.purge(id);
    setInstalled(id, false);
    setRuntime("Модель удалена", 0);
    setStatus(`${modelName(id)} удалена из кэша web-txt2img. Браузерные копии, загруженные другими механизмами, могут потребовать отдельной очистки.`);
  } catch (error) {
    setStatus(`Не удалось удалить модель: ${error.message || error}`, "error");
  } finally {
    busy = false;
    renderModelStates();
  }
}
async function generateImage() {
  const prompt = ui.prompt.value.trim();
  if (!prompt) { setStatus("Сначала введи описание изображения.", "error"); return; }
  if (!activeModel) { setStatus("Сначала установи и загрузи модель.", "error"); return; }
  if (busy) return;
  busy = true;
  renderModelStates();
  ui.output.hidden = true;
  setRuntime("Генерация", 55);
  setStatus("Генерация выполняется локально на GPU…");
  const seedValue = ui.seed.value.trim();
  const params = { prompt };
  if (activeModel === "sd-turbo" && seedValue !== "") params.seed = Number(seedValue);
  try {
    const { promise, abort } = client.generate(params, event => {
      const phase = event?.phase || "inference";
      setStatus(`Генерация: ${phase}${Number.isFinite(event?.pct) ? ` · ${Math.round(event.pct)}%` : ""}`);
      if (Number.isFinite(event?.pct)) setRuntime("Генерация", event.pct);
    });
    currentAbort = abort;
    ui.cancel.disabled = false;
    const result = await promise;
    if (!result?.ok) throw new Error(result?.message || result?.reason || "Генерация завершилась ошибкой.");
    if (currentObjectUrl) URL.revokeObjectURL(currentObjectUrl);
    currentObjectUrl = URL.createObjectURL(result.blob);
    ui.image.src = currentObjectUrl;
    ui.download.href = currentObjectUrl;
    ui.output.hidden = false;
    setRuntime("Готово", 100);
    const elapsed = Number.isFinite(result.timeMs) ? ` за ${(result.timeMs / 1000).toFixed(1)} с` : "";
    setStatus(`Изображение создано${elapsed}. Оно создано на твоём устройстве.`, "success");
  } catch (error) {
    setRuntime("Ошибка генерации", 0);
    setStatus(`Ошибка генерации: ${error.message || error}`, "error");
  } finally {
    currentAbort = null;
    ui.cancel.disabled = true;
    busy = false;
    renderModelStates();
  }
}
async function cancelGeneration() {
  if (!currentAbort) return;
  try {
    await currentAbort();
    setStatus("Запрос на отмену генерации отправлен.");
  } catch (error) {
    setStatus(`Не удалось отменить: ${error.message || error}`, "error");
  }
}

ui.sdInstall.addEventListener("click", () => loadModel("sd-turbo"));
ui.janusInstall.addEventListener("click", () => loadModel("janus-pro-1b"));
ui.sdRemove.addEventListener("click", () => removeModel("sd-turbo"));
ui.janusRemove.addEventListener("click", () => removeModel("janus-pro-1b"));
ui.generate.addEventListener("click", generateImage);
ui.unload.addEventListener("click", unloadModel);
ui.cancel.addEventListener("click", cancelGeneration);
$("refreshDevice").addEventListener("click", detectDevice);
ui.select.addEventListener("change", () => {
  localStorage.setItem(SELECTED_KEY, ui.select.value);
  if (activeModel && activeModel !== ui.select.value) {
    setStatus(`Выбрана ${modelName(ui.select.value)}. Для переключения загрузи её — текущая модель будет выгружена.`);
  }
});
ui.prompt.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") generateImage();
});

(async function initImageStudio() {
  renderModelStates();
  await detectDevice();
  try {
    const engine = await getLibrary();
    const listed = await engine.listModels();
    modelRegistry = Array.isArray(listed) ? listed : [];
    for (const item of modelRegistry) {
      const id = item.id;
      if (!["sd-turbo", "janus-pro-1b"].includes(id)) continue;
      const size = item.sizeBytesApprox || (item.sizeGBApprox ? item.sizeGBApprox * 1024 ** 3 : 0);
      if (size) {
        const card = document.querySelector(`[data-model-card="${id}"] .model-meta b`);
        if (card) card.textContent = `≈ ${formatBytes(size)} (оценка)`;
      }
    }
    setStatus("Движок готов. Выбери модель и нажми «Установить / загрузить».");
  } catch (error) {
    setStatus(`Движок пока не инициализирован: ${error.message || error}. Проверь подключение к CDN. После загрузки движка модели будут скачиваться отдельно.`, "error");
  }
  renderModelStates();
})();
