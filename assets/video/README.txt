Hero background video goes here.

Save your file as:  assets/video/hero-bg.mp4
(1080p, H.264, no audio, under 2 MB: ffmpeg -i in.mp4 -vf scale=-2:1080 -an -crf 28 -movflags +faststart hero-bg.mp4)

Until the file exists the hero shows a dark blue gradient. Nothing else needs changing:
index.html already points at this path (look for id="heroVideo").
