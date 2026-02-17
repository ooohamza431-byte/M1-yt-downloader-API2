// M1 Hacks YouTube to MP3/MP4 Downloader
// WhatsApp Channel: https://whatsapp.com/channel/0029Vb7bRaeAYlUTWchwPV44
// Credit: M1 Hacks

const axios = require('axios');
const crypto = require('crypto');
                           
// Random hash generator
const ranHash = () => crypto.randomBytes(16).toString('hex');
                            
// XOR encryption
const xorEncrypt = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += String.fromCharCode(str.charCodeAt(i) ^ 1);
    }
    return result;
};
                
// URL encoding
const encUrl = (url) => {
    const charCodes = [];
    for (let i = 0; i < url.length; i++) {
        charCodes.push(url.charCodeAt(i));
    }
    return charCodes.reverse().join(',');
};
                
// Main download function
async function m1download(youtubeUrl, type = "mp3", quality = "128") {
    try {
        // Format conversion
        const format = type === "mp4" ? "1" : "0";
        
        // API selection
        let apiBase = "https://api3.apiapi.lat";
        if (type === "mp4") {
            apiBase = "https://api5.apiapi.lat";
        } else if (quality === "128") {
            apiBase = "https://api.apiapi.lat";
        }
                
        const headers = {
            "Content-Type": "application/json",
            "Origin": "https://ogmp3.pw",
            "Referer": "https://ogmp3.pw/",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        };
                
        const encryptedData = xorEncrypt(youtubeUrl);
        const urlPathPart = encUrl(youtubeUrl);
                
        const initUrl = `${apiBase}/${ranHash()}/init/${urlPathPart}/${ranHash()}/`;
                
        const payload = {
            data: encryptedData,
            format: format,
            mp3Quality: quality,
            mp4Quality: quality === "360" ? "360" : "720",
            referer: "https://ogmp3.pw/",
            userTimeZone: "-330"
        };
                
        const response = await axios.post(initUrl, payload, { headers });
                
        if (response.data && response.data.i) {
            const downloadUrl = `${apiBase}/${ranHash()}/download/${response.data.i}/${ranHash()}/`;
            
            // Simple response format for Daniyal Dasht
            return {
                success: true,
                title: response.data.t || "M1 Hacks Download",
                url: downloadUrl,
                quality: quality,
                format: type.toUpperCase(),
                credit: "M1 Hacks",
                channel: "https://whatsapp.com/channel/0029Vb7bRaeAYlUTWchwPV44"
            };
        }
        
        return {
            success: false,
            error: "Download failed",
            credit: "M1 Hacks"
        };
                
    } catch (error) {
        return {
            success: false,
            error: error.message,
            credit: "M1 Hacks"
        };
    }
}

// Simple test function
async function testDownload() {
    const videoUrl = "https://www.youtube.com/watch?v=sf6eRmInk1s";
    
    console.log("⚡ M1 Hacks Downloader Active");
    console.log("Channel: https://whatsapp.com/channel/0029Vb7bRaeAYlUTWchwPV44");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
    
    try {
        // MP3 Download
        console.log("📀 Testing MP3...");
        const mp3 = await m1download(videoUrl, "mp3", "128");
        console.log("✅ MP3 Ready:", mp3.title);
        console.log("📥 URL:", mp3.url);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
        
        // MP4 Download
        console.log("🎬 Testing MP4...");
        const mp4 = await m1download(videoUrl, "mp4", "360");
        console.log("✅ MP4 Ready:", mp4.title);
        console.log("📥 URL:", mp4.url);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━");
        
        console.log("👑 Credit: M1 Hacks");
        
    } catch (err) {
        console.log("❌ Error:", err.message);
    }
}

// Auto-run if not in module
if (require.main === module) {
    testDownload();
}

// Export for Daniyal Dasht
module.exports = { m1download, testDownload };