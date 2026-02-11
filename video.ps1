#!/usr/bin/env pwsh
# Convert all videos to web-optimized MP4 format
# all videos are stored in the "or_video" folder, output to "public/videos" folder. not include child folders.
# ffmpeg args -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -an
$inputFolder = "or_video"
$outputFolder = "public/videos"
$ffmpegPath = "ffmpeg"  # Ensure ffmpeg is in your PATH or provide the full path here
$ffmpegArgs = "-vf `"scale=-2:720`" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -an"
# Create output folder if it doesn't exist
if (-not (Test-Path -Path $outputFolder)) {
    New-Item -ItemType Directory -Path $outputFolder | Out-Null
}
# Get all video files in the input folder (not including child folders)
$videoFiles = Get-ChildItem -Path $inputFolder -File
foreach ($videoFile in $videoFiles) {
    $inputFilePath = $videoFile.FullName
    $outputFileName = [System.IO.Path]::GetFileNameWithoutExtension($videoFile.Name) + ".mp4"
    $outputFilePath = Join-Path -Path $outputFolder -ChildPath $outputFileName
    # Construct the ffmpeg command
    $ffmpegCommand = "$ffmpegPath -i `"$inputFilePath`" $ffmpegArgs `"$outputFilePath`""
    # Execute the ffmpeg command
    Write-Host "Converting '$inputFilePath' to '$outputFilePath'..."
    Invoke-Expression $ffmpegCommand
}
Write-Host "All videos have been converted and saved to '$outputFolder'."
