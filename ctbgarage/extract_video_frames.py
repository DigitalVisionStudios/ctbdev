"""
Extract frames from hero videos and compress them as placeholder images.
This script extracts a frame from each hero video, compresses it, and saves it as a placeholder.
"""

import os
import subprocess
import sys
from pathlib import Path

# Set UTF-8 encoding for Windows console output
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

def check_ffmpeg():
    """Check if ffmpeg is available."""
    try:
        subprocess.run(['ffmpeg', '-version'], 
                      capture_output=True, 
                      check=True)
        return True
    except (subprocess.CalledProcessError, FileNotFoundError):
        return False

def extract_frame(video_path, output_path, frame_time='00:00:01'):
    """
    Extract a frame from video at specified time.
    
    Args:
        video_path: Path to input video file
        output_path: Path to output image file
        frame_time: Time in format HH:MM:SS (default: 1 second)
    """
    try:
        # Extract frame at specified time
        # -ss: seek to time
        # -i: input file
        # -vframes 1: extract 1 frame
        # -q:v 2: high quality (lower number = higher quality)
        subprocess.run([
            'ffmpeg',
            '-ss', frame_time,
            '-i', str(video_path),
            '-vframes', '1',
            '-q:v', '2',
            str(output_path)
        ], check=True, capture_output=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error extracting frame from {video_path}: {e}")
        return False

def compress_image(input_path, output_path, quality=85):
    """
    Compress image using ffmpeg.
    
    Args:
        input_path: Path to input image
        output_path: Path to output compressed image
        quality: JPEG quality (1-100, lower = more compression)
    """
    try:
        # Convert and compress to JPEG
        # -q:v: quality (1-31, lower = higher quality)
        # Converting to quality scale: q:v = 100 - quality / 100 * 31
        q_scale = max(1, int(31 - (quality / 100 * 30)))
        
        subprocess.run([
            'ffmpeg',
            '-i', str(input_path),
            '-q:v', str(q_scale),
            '-vf', 'scale=1920:-1',  # Scale to max width 1920, maintain aspect ratio
            str(output_path)
        ], check=True, capture_output=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"Error compressing image {input_path}: {e}")
        return False

def get_video_duration(video_path):
    """Get video duration in seconds."""
    try:
        result = subprocess.run([
            'ffprobe',
            '-v', 'error',
            '-show_entries', 'format=duration',
            '-of', 'default=noprint_wrappers=1:nokey=1',
            str(video_path)
        ], capture_output=True, text=True, check=True)
        return float(result.stdout.strip())
    except (subprocess.CalledProcessError, ValueError):
        return None

def main():
    """Main function to extract and compress frames from hero videos."""
    
    # Check if ffmpeg is available
    if not check_ffmpeg():
        print("ERROR: ffmpeg is not installed or not in PATH.")
        print("Please install ffmpeg first:")
        print("  Windows: Download from https://ffmpeg.org/download.html")
        print("  Mac: brew install ffmpeg")
        print("  Linux: sudo apt-get install ffmpeg")
        sys.exit(1)
    
    # Setup paths
    script_dir = Path(__file__).parent
    videos_dir = script_dir / 'assets' / 'videos' / 'optimized'
    placeholders_dir = script_dir / 'assets' / 'images' / 'video_placeholders'
    
    # Create placeholders directory if it doesn't exist
    placeholders_dir.mkdir(parents=True, exist_ok=True)
    
    # Hero videos to process
    hero_videos = [
        ('hero_1.mp4', 'hero_1_poster.jpg'),
        ('hero_2.mp4', 'hero_2_poster.jpg'),
        ('hero_3.mp4', 'hero_3_poster.jpg')
    ]
    
    print("Extracting frames from hero videos...")
    print("=" * 50)
    
    for video_file, poster_file in hero_videos:
        video_path = videos_dir / video_file
        temp_frame = placeholders_dir / f"temp_{poster_file.replace('.jpg', '.png')}"
        poster_path = placeholders_dir / poster_file
        
        if not video_path.exists():
            print(f"WARNING: Video not found: {video_path}")
            continue
        
        print(f"\nProcessing: {video_file}")
        
        # Get video duration to extract frame from middle of video
        duration = get_video_duration(video_path)
        if duration:
            # Extract frame from middle of video for better representation
            frame_time_seconds = duration / 2
            hours = int(frame_time_seconds // 3600)
            minutes = int((frame_time_seconds % 3600) // 60)
            seconds = int(frame_time_seconds % 60)
            frame_time = f"{hours:02d}:{minutes:02d}:{seconds:02d}"
            print(f"  Video duration: {duration:.2f}s, extracting frame at: {frame_time}")
        else:
            # Default to 1 second if we can't get duration
            frame_time = '00:00:01'
            print(f"  Could not get duration, extracting frame at: {frame_time}")
        
        # Extract frame
        print(f"  Extracting frame...")
        if not extract_frame(video_path, temp_frame, frame_time):
            print(f"  FAILED: Could not extract frame from {video_file}")
            continue
        
        # Get original frame size
        original_size = temp_frame.stat().st_size / 1024  # KB
        
        # Compress image
        print(f"  Compressing image...")
        if not compress_image(temp_frame, poster_path, quality=75):
            print(f"  FAILED: Could not compress frame from {video_file}")
            if temp_frame.exists():
                temp_frame.unlink()
            continue
        
        # Get compressed size
        compressed_size = poster_path.stat().st_size / 1024  # KB
        
        # Clean up temp file
        if temp_frame.exists():
            temp_frame.unlink()
        
        compression_ratio = (1 - compressed_size / original_size) * 100 if original_size > 0 else 0
        
        print(f"  SUCCESS!")
        print(f"     Original: {original_size:.1f} KB")
        print(f"     Compressed: {compressed_size:.1f} KB")
        print(f"     Compression: {compression_ratio:.1f}%")
        print(f"     Output: {poster_path}")
    
    print("\n" + "=" * 50)
    print("Frame extraction complete!")
    print(f"\nPlaceholder images saved to: {placeholders_dir}")

if __name__ == '__main__':
    main()

