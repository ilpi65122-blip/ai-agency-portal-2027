# Bellangio CRM card clip

The CRM screenshots (dash.png, sale.png, integ.png) are not committed: they hold real listing data and stay in the project files. Put them next to clip.html, run `node render.mjs`, then:

    ffmpeg -framerate 30 -i /tmp/crm-fr/%04d.jpg -vf "scale=960:600:flags=lanczos,format=yuv420p" -c:v libx264 -crf 22 -movflags +faststart -an site/previews/crm.mp4
