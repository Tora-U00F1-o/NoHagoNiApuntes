#!/usr/bin/env python3
"""Generador de episodios en formato podcast a partir de guiones JSON.

Usa edge-tts (voces neuronales es-ES-AlvaroNeural y es-ES-ElviraNeural)
y el binario ffmpeg de imageio-ffmpeg para montar, normalizar y exportar MP3.
"""

from __future__ import annotations

import argparse
import array
import asyncio
import hashlib
import json
import math
import os
import subprocess
import sys
import tempfile
import wave
from pathlib import Path
from typing import Any

import edge_tts
import imageio_ffmpeg

SAMPLE_RATE = 24000
SAMPLE_WIDTH = 2  # 16-bit PCM
CHANNELS = 1
DEFAULT_CACHE_DIR = Path(
    r"C:\Users\jorge\.gemini\antigravity\brain\97ed935f-7f92-4c08-ba6d-1cf7ea3b2161\scratch\audio-cache"
)

VOICES: dict[str, tuple[str, str]] = {
    "alvaro": ("es-ES-AlvaroNeural", "+4%"),
    "elvira": ("es-ES-ElviraNeural", "+5%"),
}


def cache_key(voice: str, rate: str, text: str) -> str:
    payload = f"{voice}|{rate}|{text}".encode("utf-8")
    return hashlib.sha256(payload).hexdigest()


async def synthesize_turn(
    sem: asyncio.Semaphore,
    index: int,
    total: int,
    speaker: str,
    text: str,
    cache_dir: Path,
) -> Path:
    if speaker not in VOICES:
        raise ValueError(f"Hablante desconocido en turno {index + 1}: {speaker!r}")
    voice, rate = VOICES[speaker]
    out_path = cache_dir / f"{cache_key(voice, rate, text)}.mp3"
    if out_path.exists() and out_path.stat().st_size > 0:
        return out_path

    tmp_path = cache_dir / f"{out_path.stem}.{os.getpid()}.{index}.tmp.mp3"
    last_err: Exception | None = None

    async with sem:
        for attempt in range(4):
            try:
                if tmp_path.exists():
                    tmp_path.unlink()
                communicate = edge_tts.Communicate(text, voice, rate=rate)
                await communicate.save(str(tmp_path))
                if tmp_path.exists() and tmp_path.stat().st_size > 0:
                    tmp_path.replace(out_path)
                    if (index + 1) % 10 == 0 or index + 1 == total:
                        print(f"  Sintetizados {index + 1}/{total} turnos...", flush=True)
                    return out_path
                raise RuntimeError("Archivo TTS vacío (0 bytes)")
            except Exception as exc:  # noqa: BLE001
                last_err = exc
                if tmp_path.exists():
                    try:
                        tmp_path.unlink()
                    except OSError:
                        pass
                if attempt < 3:
                    await asyncio.sleep(1.5 * (2**attempt))

    raise RuntimeError(
        f"Falló la síntesis del turno {index + 1} ({speaker}) tras 4 intentos: {last_err}"
    )


def decode_mp3_to_pcm(ffmpeg_exe: str, mp3_path: Path) -> array.array:
    cmd = [
        ffmpeg_exe,
        "-v",
        "error",
        "-i",
        str(mp3_path),
        "-ar",
        str(SAMPLE_RATE),
        "-ac",
        str(CHANNELS),
        "-f",
        "s16le",
        "pipe:1",
    ]
    res = subprocess.run(cmd, capture_output=True, check=True)
    pcm = array.array("h")
    pcm.frombytes(res.stdout)
    if sys.byteorder != "little":
        pcm.byteswap()
    return pcm


def trim_silence(
    samples: array.array,
    block_ms: int = 10,
    threshold_rms: float = 180.0,
    margin_ms: int = 25,
) -> array.array:
    """Recorta silencio inicial y final dejando un margen natural."""
    block_len = max(1, (SAMPLE_RATE * block_ms) // 1000)
    margin_samples = (SAMPLE_RATE * margin_ms) // 1000
    n = len(samples)
    if n <= block_len:
        return samples

    def block_rms(start: int, end: int) -> float:
        seg = samples[start:end]
        if not seg:
            return 0.0
        total_sq = sum(s * s for s in seg)
        return math.sqrt(total_sq / len(seg))

    first_active = None
    last_active = None
    for pos in range(0, n, block_len):
        end = min(n, pos + block_len)
        if block_rms(pos, end) >= threshold_rms:
            if first_active is None:
                first_active = pos
            last_active = end

    if first_active is None or last_active is None:
        return samples

    start_idx = max(0, first_active - margin_samples)
    end_idx = min(n, last_active + margin_samples)
    return samples[start_idx:end_idx]


def make_silence(ms: int) -> array.array:
    count = max(0, (SAMPLE_RATE * ms) // 1000)
    return array.array("h", [0]) * count


def make_stinger(duration_s: float, is_outro: bool = False) -> array.array:
    """Genera una cortinilla musical cálida y suave en PCM 16-bit (~-22 dBFS)."""
    total_samples = int(SAMPLE_RATE * duration_s)
    out = array.array("h")
    # Acordes suaves (Cadd9 -> G/B en intro, Fmaj7 -> C en outro)
    if not is_outro:
        chords = [
            (261.63, 329.63, 392.00, 587.33),  # C E G D
            (246.94, 392.00, 493.88, 587.33),  # B G B D
        ]
    else:
        chords = [
            (349.23, 440.00, 523.25, 659.25),  # F A C E
            (261.63, 329.63, 392.00, 523.25),  # C E G C
        ]

    # Pico ~2500/32768 ≈ -22.3 dBFS
    peak_amp = 2500.0
    split_idx = int(total_samples * 0.48)
    xfade = int(SAMPLE_RATE * 0.18)
    fade_in = int(SAMPLE_RATE * 0.28)
    fade_out = int(SAMPLE_RATE * (0.75 if is_outro else 0.55))

    for i in range(total_samples):
        t = i / SAMPLE_RATE
        # Envolvente global
        env = 1.0
        if i < fade_in:
            env *= math.sin((i / fade_in) * (math.pi / 2))
        if i > total_samples - fade_out:
            rem = (total_samples - i) / fade_out
            env *= math.sin(max(0.0, rem) * (math.pi / 2))

        # Crossfade entre primer y segundo acorde
        if i < split_idx - xfade:
            w1, w2 = 1.0, 0.0
        elif i < split_idx + xfade:
            alpha = (i - (split_idx - xfade)) / (2 * xfade)
            w1, w2 = 1.0 - alpha, alpha
        else:
            w1, w2 = 0.0, 1.0

        val1 = sum(math.sin(2.0 * math.pi * f * t) for f in chords[0]) / len(chords[0])
        val2 = sum(math.sin(2.0 * math.pi * f * t) for f in chords[1]) / len(chords[1])
        # Ligero pulso cálido en la fundamental
        sample = int(peak_amp * env * (w1 * val1 + w2 * val2))
        sample = max(-32767, min(32767, sample))
        out.append(sample)

    return out


async def build_episode(script_path: Path, cache_dir: Path) -> None:
    data: dict[str, Any] = json.loads(script_path.read_text(encoding="utf-8"))
    title = str(data.get("title") or script_path.stem)
    album = str(data.get("album") or "NoHagoNiApuntes")
    artist = str(data.get("artist") or "NoHagoNiApuntes Podcast")
    output_path = Path(data["output"])
    if not output_path.is_absolute():
        output_path = (Path.cwd() / output_path).resolve()
    turns: list[dict[str, Any]] = data["turns"]

    cache_dir.mkdir(parents=True, exist_ok=True)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()

    print(f"\n==> Generando '{title}' ({len(turns)} turnos) -> {output_path}", flush=True)
    sem = asyncio.Semaphore(3)
    tasks = [
        synthesize_turn(
            sem,
            idx,
            len(turns),
            str(turn["speaker"]).strip().lower(),
            str(turn["text"]).strip(),
            cache_dir,
        )
        for idx, turn in enumerate(turns)
    ]
    turn_files = await asyncio.gather(*tasks)

    combined = array.array("h")
    combined.extend(make_stinger(1.8, is_outro=False))
    combined.extend(make_silence(260))

    for idx, (turn, mp3_file) in enumerate(zip(turns, turn_files)):
        pcm = decode_mp3_to_pcm(ffmpeg_exe, mp3_file)
        trimmed = trim_silence(pcm)
        combined.extend(trimmed)
        pause_ms = int(turn.get("pause_ms", 220))
        if idx < len(turns) - 1:
            combined.extend(make_silence(pause_ms))

    combined.extend(make_silence(340))
    combined.extend(make_stinger(2.2, is_outro=True))

    duration_s = len(combined) / SAMPLE_RATE

    with tempfile.NamedTemporaryFile(
        suffix=".wav", prefix="podcast_", dir=str(cache_dir), delete=False
    ) as tmp_wav:
        wav_path = Path(tmp_wav.name)

    try:
        with wave.open(str(wav_path), "wb") as wf:
            wf.setnchannels(CHANNELS)
            wf.setsampwidth(SAMPLE_WIDTH)
            wf.setframerate(SAMPLE_RATE)
            if sys.byteorder != "little":
                combined.byteswap()
            wf.writeframes(combined.tobytes())

        cmd = [
            ffmpeg_exe,
            "-y",
            "-v",
            "error",
            "-i",
            str(wav_path),
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "96k",
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            str(CHANNELS),
            "-metadata",
            f"title={title}",
            "-metadata",
            f"artist={artist}",
            "-metadata",
            f"album={album}",
            str(output_path),
        ]
        subprocess.run(cmd, check=True)
    finally:
        if wav_path.exists():
            wav_path.unlink()

    size_mb = output_path.stat().st_size / (1024 * 1024)
    mins = int(duration_s // 60)
    secs = int(round(duration_s % 60))
    if secs == 60:
        mins += 1
        secs = 0
    print(
        f"    Listo: {output_path.name} | {len(turns)} turnos | {mins:02d}:{secs:02d} ({duration_s:.1f}s) | {size_mb:.2f} MB",
        flush=True,
    )


async def main_async(scripts: list[Path], cache_dir: Path) -> None:
    for script in scripts:
        await build_episode(script, cache_dir)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Genera episodios MP3 en formato podcast desde guiones JSON."
    )
    parser.add_argument("scripts", nargs="+", type=Path, help="Rutas a archivos JSON de guion")
    parser.add_argument(
        "--cache-dir",
        type=Path,
        default=DEFAULT_CACHE_DIR,
        help="Directorio de caché temporal para turnos TTS y WAV intermedios",
    )
    args = parser.parse_args()
    for p in args.scripts:
        if not p.exists():
            print(f"Error: no existe el archivo {p}", file=sys.stderr)
            return 1
    asyncio.run(main_async(args.scripts, args.cache_dir))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
