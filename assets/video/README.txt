Hero background video goes here.

Save your file as:  assets/video/hero-bg.mp4
(720p, H.264, no audio, under 1 MB: ffmpeg -i in.mp4 -vf scale=-2:720 -an -crf 28 -movflags +faststart hero-bg.mp4)

Until the file exists the hero shows a dark blue gradient. Nothing else needs changing:
index.html already points at this path (look for id="heroVideo").
