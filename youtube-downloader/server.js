const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');
const app = express();

app.use(cors());

app.get('/download', async (req, res) => {
    try {
        const videoURL = req.query.url;
        if (!ytdl.validateURL(videoURL)) return res.status(400).send('رابط غير صحيح');

        const info = await ytdl.getInfo(videoURL);
        const title = info.videoDetails.title.replace(/[^\w\s]/gi, '');

        res.header('Content-Disposition', `attachment; filename="${title}.mp4"`);
        ytdl(videoURL, { format: 'mp4', quality: 'highestvideo' }).pipe(res);
    } catch (err) {
        res.status(500).send('خطأ في معالجة الفيديو');
    }
});

app.listen(3000, () => console.log("Server Running on Port 3000"));