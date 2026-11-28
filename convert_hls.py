"""
Ani Adda - Anime HLS Converter Tool
Converts any MP4/MKV anime episode into an optimized HLS (.m3u8 + .ts segments) stream
ready to upload to your Cloudflare R2 Bucket.

Requirements:
- FFmpeg (already installed on your machine)
- Python 3

Usage:
    python convert_hls.py "path/to/episode1.mp4" [optional_output_folder]

Example:
    python convert_hls.py "SoloLeveling_Ep01_Hindi.mp4"
"""

import os
import sys
import subprocess
import shutil

def check_ffmpeg():
    if not shutil.which('ffmpeg'):
        print("[ERROR] FFmpeg is not found in your system PATH.")
        print("Please ensure FFmpeg is installed.")
        sys.exit(1)

def convert_video_to_hls(input_file, output_dir=None):
    if not os.path.exists(input_file):
        print(f"[ERROR] Input video file not found: {input_file}")
        sys.exit(1)

    file_basename = os.path.splitext(os.path.basename(input_file))[0]
    if not output_dir:
        output_dir = os.path.join(os.path.dirname(os.path.abspath(input_file)), f"hls_{file_basename}")

    os.makedirs(output_dir, exist_ok=True)
    playlist_path = os.path.join(output_dir, "playlist.m3u8")
    segment_pattern = os.path.join(output_dir, "segment_%03d.ts")

    print(f"\n=======================================================")
    print(f"🎬 Converting Anime Video to Cloudflare R2 HLS Stream")
    print(f"   Input:  {input_file}")
    print(f"   Output: {output_dir}")
    print(f"   Playlist: playlist.m3u8")
    print(f"=======================================================\n")

    # FFmpeg command for HLS packaging
    # -c:v copy preserves original visual quality without slow re-encoding if H.264
    # or encodes to H.264 + AAC audio with 6-second segment chunks
    cmd = [
        "ffmpeg",
        "-i", input_file,
        "-codec:v", "libx264",
        "-preset", "fast",
        "-crf", "22",
        "-codec:a", "aac",
        "-b:a", "128k",
        "-hls_time", "6",
        "-hls_list_size", "0",
        "-hls_segment_filename", segment_pattern,
        "-f", "hls",
        playlist_path,
        "-y"
    ]

    try:
        process = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace')
        for line in process.stdout:
            if "frame=" in line or "time=" in line:
                print(f"\r[Encoding] {line.strip()}", end="", flush=True)
        process.wait()
        print("\n\n✅ HLS Conversion Completed Successfully!")
    except Exception as e:
        print(f"\n[ERROR] FFmpeg conversion failed: {e}")
        sys.exit(1)

    print(f"\n📁 Generated HLS files in: {output_dir}")
    print(f"   • playlist.m3u8")
    print(f"   • segment_000.ts, segment_001.ts, etc.")
    print(f"\n☁️ Next Steps for Cloudflare R2:")
    print(f"   1. Go to your Cloudflare Dashboard -> R2 -> Your Bucket (e.g. 'aniadda-media').")
    print(f"   2. Create a folder (e.g. 'solo-leveling/ep1') and upload all files from:")
    print(f"      {output_dir}")
    print(f"   3. Your public streaming URL will be:")
    print(f"      https://<your-r2-public-domain>/solo-leveling/ep1/playlist.m3u8")
    print(f"   4. Paste that URL into data.js for the episode's 'videoUrl'!\n")

if __name__ == '__main__':
    check_ffmpeg()
    if len(sys.argv) > 1:
        video_input = sys.argv[1]
        out_dir = sys.argv[2] if len(sys.argv) > 2 else None
        convert_video_to_hls(video_input, out_dir)
    else:
        print("Usage: python convert_hls.py <video_file.mp4> [output_directory]")
        print("Example: python convert_hls.py sample_episode.mp4")
