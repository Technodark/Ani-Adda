/**
 * Ani Adda - Backend Server & Database
 * Built with Node.js native modules: node:http, node:sqlite, node:crypto, node:fs, node:path
 * Provides persistent SQLite storage for all user accounts, credentials, watchlists, and settings.
 */

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'aniadda_users.db');

// ==================== DATABASE INITIALIZATION ====================
const db = new DatabaseSync(DB_PATH);

// Create Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    password_salt TEXT NOT NULL,
    preferred_lang TEXT DEFAULT 'Hindi',
    avatar TEXT DEFAULT 'O',
    role TEXT DEFAULT 'VIP Otaku',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login DATETIME
  );

  CREATE TABLE IF NOT EXISTS watchlists (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    anime_id TEXT NOT NULL,
    added_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, anime_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id INTEGER PRIMARY KEY,
    default_server TEXT DEFAULT 'Abyss (Primary HD)',
    default_quality TEXT DEFAULT '1080p',
    autoplay_next INTEGER DEFAULT 1,
    alerts_enabled INTEGER DEFAULT 1,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS custom_episodes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    anime_id TEXT NOT NULL,
    episode_num INTEGER NOT NULL,
    title TEXT NOT NULL,
    video_url TEXT NOT NULL,
    watch_url TEXT,
    download_url TEXT,
    duration TEXT DEFAULT '24:00',
    thumbnail TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(anime_id, episode_num)
  );

  CREATE TABLE IF NOT EXISTS custom_anime (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    japanese_title TEXT,
    poster TEXT,
    banner TEXT,
    synopsis TEXT,
    type TEXT DEFAULT 'TV',
    quality TEXT DEFAULT '1080p HD',
    rating REAL DEFAULT 8.9,
    primary_dub TEXT DEFAULT 'Hindi',
    dubs TEXT DEFAULT 'Hindi, Tamil, Telugu',
    genres TEXT DEFAULT 'Action, Adventure',
    status TEXT DEFAULT 'Airing',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

console.log(`[Database] SQLite database initialized at ${DB_PATH}`);

// ==================== ADMIN SECURITY & CONFIGURATION ====================
const ADMIN_SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'AcerNitro@992726';

// Ensure default admin user account exists and has updated password
try {
  const defaultSalt = crypto.randomBytes(16).toString('hex');
  const defaultHash = crypto.pbkdf2Sync('AcerNitro@992726', defaultSalt, 1000, 64, 'sha512').toString('hex');
  const adminUser = db.prepare(`SELECT id FROM users WHERE username = 'admin'`).get();
  if (!adminUser) {
    db.prepare(`
      INSERT INTO users (username, email, password_hash, password_salt, preferred_lang, avatar, role)
      VALUES ('admin', 'admin@aniadda.me', ?, ?, 'Hindi', 'A', 'admin')
    `).run(defaultHash, defaultSalt);
    console.log('[Database] Default admin account seeded: username "admin"');
  } else {
    db.prepare(`
      UPDATE users SET password_hash = ?, password_salt = ?, role = 'admin' WHERE username = 'admin'
    `).run(defaultHash, defaultSalt);
    console.log('[Database] Admin user credentials updated with master code');
  }
} catch (e) {
  console.warn('[Database] Admin seed notice:', e.message);
}

function isAdminRequest(req, user) {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey && adminKey === ADMIN_SECRET_KEY) return true;
  if (user && (user.role === 'admin' || (user.username && user.username.toLowerCase() === 'admin'))) return true;
  return false;
}

// ==================== CRYPTO & AUTH HELPERS ====================
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return { hash, salt };
}

function verifyPassword(password, hash, salt) {
  const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return hash === verifyHash;
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

function getSessionUser(token) {
  if (!token) return null;
  const sessionStmt = db.prepare(`SELECT user_id FROM sessions WHERE token = ?`);
  const session = sessionStmt.get(token);
  if (!session) return null;

  const userStmt = db.prepare(`
    SELECT id, username, email, preferred_lang, avatar, role, created_at, last_login 
    FROM users WHERE id = ?
  `);
  return userStmt.get(session.user_id);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 1e6) { // 1MB limit
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// ==================== STATIC FILE SERVER ====================
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function serveStaticFile(req, res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('500 Internal Server Error');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
}

// ==================== HTTP SERVER ====================
const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    return res.end();
  }

  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;

  // Extract Bearer token
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  // ==================== API ROUTING ====================
  if (pathname.startsWith('/api/')) {
    try {
      // 1. REGISTER: POST /api/auth/register
      if (pathname === '/api/auth/register' && req.method === 'POST') {
        const { username, email, password, preferredLang } = await parseJsonBody(req);

        if (!username || !email || !password) {
          return sendJson(res, 400, { error: 'Username, email and password are required.' });
        }

        // Check if user already exists
        const existingStmt = db.prepare(`SELECT id FROM users WHERE username = ? OR email = ?`);
        const existing = existingStmt.get(username, email);
        if (existing) {
          return sendJson(res, 409, { error: 'Username or email already registered.' });
        }

        // Hash password & store
        const { hash, salt } = hashPassword(password);
        const insertStmt = db.prepare(`
          INSERT INTO users (username, email, password_hash, password_salt, preferred_lang, avatar)
          VALUES (?, ?, ?, ?, ?, ?)
        `);
        const avatarInitial = username.charAt(0).toUpperCase();
        const info = insertStmt.run(username, email, hash, salt, preferredLang || 'Hindi', avatarInitial);
        const userId = Number(info.lastInsertRowid);

        // Initialize user settings
        const settingsStmt = db.prepare(`
          INSERT INTO user_settings (user_id, default_server, default_quality, autoplay_next, alerts_enabled)
          VALUES (?, 'Abyss (Primary HD)', '1080p', 1, 1)
        `);
        settingsStmt.run(userId);

        // Create session
        const sessionToken = generateToken();
        const sessionStmt = db.prepare(`INSERT INTO sessions (token, user_id) VALUES (?, ?)`);
        sessionStmt.run(sessionToken, userId);

        const newUserStmt = db.prepare(`
          SELECT id, username, email, preferred_lang, avatar, role, created_at 
          FROM users WHERE id = ?
        `);
        const user = newUserStmt.get(userId);

        return sendJson(res, 201, {
          success: true,
          message: 'Account created successfully!',
          token: sessionToken,
          user,
          watchlist: [],
          settings: {
            default_server: 'Abyss (Primary HD)',
            default_quality: '1080p',
            autoplay_next: 1,
            alerts_enabled: 1
          }
        });
      }

      // 2. LOGIN: POST /api/auth/login
      if (pathname === '/api/auth/login' && req.method === 'POST') {
        const { usernameOrEmail, password } = await parseJsonBody(req);

        if (!usernameOrEmail || !password) {
          return sendJson(res, 400, { error: 'Username/email and password required.' });
        }

        const findStmt = db.prepare(`
          SELECT * FROM users WHERE username = ? OR email = ?
        `);
        const user = findStmt.get(usernameOrEmail, usernameOrEmail);

        if (!user || !verifyPassword(password, user.password_hash, user.password_salt)) {
          return sendJson(res, 401, { error: 'Invalid username/email or password.' });
        }

        // Update last login
        const updateLoginStmt = db.prepare(`UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?`);
        updateLoginStmt.run(user.id);

        // Create session token
        const sessionToken = generateToken();
        const sessionStmt = db.prepare(`INSERT INTO sessions (token, user_id) VALUES (?, ?)`);
        sessionStmt.run(sessionToken, user.id);

        // Get user's watchlist
        const watchlistStmt = db.prepare(`SELECT anime_id FROM watchlists WHERE user_id = ?`);
        const watchlistRows = watchlistStmt.all(user.id);
        const watchlist = watchlistRows.map(r => r.anime_id);

        // Get settings
        const settingsStmt = db.prepare(`SELECT * FROM user_settings WHERE user_id = ?`);
        const settings = settingsStmt.get(user.id) || {};

        return sendJson(res, 200, {
          success: true,
          message: 'Logged in successfully!',
          token: sessionToken,
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            preferred_lang: user.preferred_lang,
            avatar: user.avatar,
            role: user.role,
            created_at: user.created_at
          },
          watchlist,
          settings
        });
      }

      // 3. CURRENT USER / ME: GET /api/auth/me
      if (pathname === '/api/auth/me' && req.method === 'GET') {
        const user = getSessionUser(token);
        if (!user) {
          return sendJson(res, 401, { error: 'Unauthorized or session expired.' });
        }

        const watchlistStmt = db.prepare(`SELECT anime_id FROM watchlists WHERE user_id = ?`);
        const watchlistRows = watchlistStmt.all(user.id);
        const watchlist = watchlistRows.map(r => r.anime_id);

        const settingsStmt = db.prepare(`SELECT * FROM user_settings WHERE user_id = ?`);
        const settings = settingsStmt.get(user.id) || {};

        return sendJson(res, 200, {
          success: true,
          user,
          watchlist,
          settings
        });
      }

      // 4. LOGOUT: POST /api/auth/logout
      if (pathname === '/api/auth/logout' && req.method === 'POST') {
        if (token) {
          const deleteStmt = db.prepare(`DELETE FROM sessions WHERE token = ?`);
          deleteStmt.run(token);
        }
        return sendJson(res, 200, { success: true, message: 'Logged out successfully.' });
      }

      // 5. UPDATE PROFILE: PUT /api/user/profile
      if (pathname === '/api/user/profile' && req.method === 'PUT') {
        const user = getSessionUser(token);
        if (!user) return sendJson(res, 401, { error: 'Unauthorized.' });

        const { username, email, preferredLang } = await parseJsonBody(req);
        const newAvatar = (username || user.username).charAt(0).toUpperCase();

        const updateStmt = db.prepare(`
          UPDATE users 
          SET username = ?, email = ?, preferred_lang = ?, avatar = ? 
          WHERE id = ?
        `);
        updateStmt.run(
          username || user.username, 
          email || user.email, 
          preferredLang || user.preferred_lang, 
          newAvatar, 
          user.id
        );

        const updatedUserStmt = db.prepare(`
          SELECT id, username, email, preferred_lang, avatar, role, created_at 
          FROM users WHERE id = ?
        `);
        const updatedUser = updatedUserStmt.get(user.id);

        return sendJson(res, 200, { success: true, user: updatedUser });
      }

      // 6. UPDATE SETTINGS: PUT /api/user/settings
      if (pathname === '/api/user/settings' && req.method === 'PUT') {
        const user = getSessionUser(token);
        if (!user) return sendJson(res, 401, { error: 'Unauthorized.' });

        const { defaultServer, defaultQuality, autoplayNext, alertsEnabled } = await parseJsonBody(req);

        const updateSettingsStmt = db.prepare(`
          INSERT INTO user_settings (user_id, default_server, default_quality, autoplay_next, alerts_enabled, updated_at)
          VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
          ON CONFLICT(user_id) DO UPDATE SET
            default_server = excluded.default_server,
            default_quality = excluded.default_quality,
            autoplay_next = excluded.autoplay_next,
            alerts_enabled = excluded.alerts_enabled,
            updated_at = CURRENT_TIMESTAMP
        `);
        updateSettingsStmt.run(
          user.id,
          defaultServer || 'Abyss (Primary HD)',
          defaultQuality || '1080p',
          autoplayNext ? 1 : 0,
          alertsEnabled ? 1 : 0
        );

        return sendJson(res, 200, { success: true, message: 'Settings saved successfully.' });
      }

      // 7. WATCHLIST TOGGLE: POST /api/user/watchlist/toggle
      if (pathname === '/api/user/watchlist/toggle' && req.method === 'POST') {
        const user = getSessionUser(token);
        if (!user) return sendJson(res, 401, { error: 'Unauthorized.' });

        const { animeId } = await parseJsonBody(req);
        if (!animeId) return sendJson(res, 400, { error: 'animeId is required.' });

        const checkStmt = db.prepare(`SELECT id FROM watchlists WHERE user_id = ? AND anime_id = ?`);
        const existing = checkStmt.get(user.id, animeId);

        let added = false;
        if (existing) {
          const deleteStmt = db.prepare(`DELETE FROM watchlists WHERE user_id = ? AND anime_id = ?`);
          deleteStmt.run(user.id, animeId);
          added = false;
        } else {
          const insertStmt = db.prepare(`INSERT INTO watchlists (user_id, anime_id) VALUES (?, ?)`);
          insertStmt.run(user.id, animeId);
          added = true;
        }

        const watchlistStmt = db.prepare(`SELECT anime_id FROM watchlists WHERE user_id = ?`);
        const updatedList = watchlistStmt.all(user.id).map(r => r.anime_id);

        return sendJson(res, 200, { success: true, added, watchlist: updatedList });
      }

      // 8. ADMIN / DIRECTORY OF ALL USERS: GET /api/admin/users
      if (pathname === '/api/admin/users' && req.method === 'GET') {
        if (!isAdminRequest(req, user)) {
          return sendJson(res, 403, { error: 'Access denied: Admin privileges required.' });
        }
        const allUsersStmt = db.prepare(`
          SELECT 
            u.id, 
            u.username, 
            u.email, 
            u.preferred_lang, 
            u.avatar, 
            u.role, 
            u.created_at, 
            u.last_login,
            (SELECT COUNT(*) FROM watchlists w WHERE w.user_id = u.id) as watchlist_count
          FROM users u
          ORDER BY u.id DESC
        `);
        const allUsers = allUsersStmt.all();
        return sendJson(res, 200, { success: true, count: allUsers.length, users: allUsers });
      }

      // 9. FILEMOON HLS STREAM PROXY: GET /api/stream/filemoon/:fileId
      if (pathname.startsWith('/api/stream/filemoon/') && req.method === 'GET') {
        const fileId = pathname.replace('/api/stream/filemoon/', '').replace(/\.m3u8$/, '').trim();
        if (!fileId) return sendJson(res, 400, { error: 'File ID is required' });

        const HEADERS = {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Referer': `https://filemoon.org/${fileId}/embed`,
          'Accept': '*/*',
          'Origin': 'https://filemoon.org'
        };

        try {
          // Fetch the master HLS playlist
          const hlsUrl = `https://filemoon.org/en/${fileId}/stream?hls=1`;
          const hlsRes = await fetch(hlsUrl, { headers: HEADERS });

          if (!hlsRes.ok) {
            return sendJson(res, 502, { error: `Filemoon returned HTTP ${hlsRes.status}` });
          }

          const playlistText = await hlsRes.text();

          // Rewrite variant playlist URLs to go through our proxy
          const rewritten = playlistText.replace(
            /^(https?:\/\/[^\s]+)$/gm,
            (url) => `/api/stream/proxy?url=${encodeURIComponent(url)}`
          );

          res.writeHead(200, {
            'Content-Type': 'application/vnd.apple.mpegurl',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Access-Control-Allow-Headers': '*',
            'Cache-Control': 'no-cache'
          });
          return res.end(rewritten);
        } catch (err) {
          console.error('[Filemoon Proxy Error]', err);
          return sendJson(res, 500, { error: 'Failed to proxy Filemoon stream', details: err.message });
        }
      }

      // 9b. GENERIC STREAM SEGMENT PROXY: GET /api/stream/proxy?url=...
      if (pathname === '/api/stream/proxy' && req.method === 'GET') {
        const targetUrl = urlObj.searchParams.get('url');
        if (!targetUrl || !targetUrl.startsWith('http')) {
          return sendJson(res, 400, { error: 'Missing or invalid url parameter' });
        }

        // Extract fileId from URL to set a proper Referer
        const fmMatch = targetUrl.match(/filemoon\.[a-z]+\/en\/([a-zA-Z0-9_-]+)\//);
        const referer = fmMatch ? `https://filemoon.org/${fmMatch[1]}/embed` : 'https://filemoon.org/';

        try {
          const segRes = await fetch(targetUrl, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
              'Referer': referer,
              'Origin': 'https://filemoon.org',
              'Accept': '*/*'
            }
          });

          if (!segRes.ok) {
            res.writeHead(segRes.status); return res.end();
          }

          const contentType = segRes.headers.get('content-type') || 'application/octet-stream';
          const isPlaylist = contentType.includes('mpegurl') || targetUrl.includes('.m3u8');

          if (isPlaylist) {
            // Rewrite nested segment URLs in variant playlists too
            const text = await segRes.text();
            const base = targetUrl.substring(0, targetUrl.lastIndexOf('/') + 1);
            const rewritten = text.replace(/^(?!#)(.+)$/gm, (seg) => {
              const absolute = seg.startsWith('http') ? seg : base + seg;
              return `/api/stream/proxy?url=${encodeURIComponent(absolute)}`;
            });
            res.writeHead(200, {
              'Content-Type': contentType,
              'Access-Control-Allow-Origin': '*',
              'Cache-Control': 'no-cache'
            });
            return res.end(rewritten);
          }

          // Binary segment (TS chunks) — pipe directly
          res.writeHead(200, {
            'Content-Type': contentType,
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=3600'
          });
          segRes.body.pipeTo(new WritableStream({
            write(chunk) { res.write(chunk); },
            close() { res.end(); },
            abort(err) { console.error('[Segment Proxy abort]', err); res.end(); }
          }));
        } catch (err) {
          console.error('[Segment Proxy Error]', err);
          res.writeHead(500); res.end();
        }
        return;
      }

      // 10. GET EPISODES: GET /api/episodes (optional ?animeId=...)
      if (pathname === '/api/episodes' && req.method === 'GET') {
        const animeId = urlObj.searchParams.get('animeId');
        let episodes;
        if (animeId) {
          episodes = db.prepare(`SELECT * FROM custom_episodes WHERE anime_id = ? ORDER BY episode_num ASC`).all(animeId);
        } else {
          episodes = db.prepare(`SELECT * FROM custom_episodes ORDER BY anime_id, episode_num ASC`).all();
        }
        return sendJson(res, 200, { success: true, count: episodes.length, episodes });
      }

      // 11. PUSH / CREATE EPISODE: POST /api/episodes
      if (pathname === '/api/episodes' && req.method === 'POST') {
        if (!isAdminRequest(req, user)) {
          return sendJson(res, 403, { error: 'Access denied: Admin privileges required to push episodes.' });
        }
        const data = await parseJsonBody(req);
        const anime_id = (data.anime_id || data.animeId || '').trim();
        const episode_num = parseInt(data.episode_num || data.num, 10);
        const title = (data.title || '').trim();
        const video_url = (data.video_url || data.videoUrl || '').trim();
        const watch_url = (data.watch_url || data.watchUrl || video_url).trim();
        const download_url = (data.download_url || data.downloadUrl || '').trim();
        const duration = (data.duration || '24:00').trim();
        const thumbnail = (data.thumbnail || '').trim();

        if (!anime_id || isNaN(episode_num) || !title || !video_url) {
          return sendJson(res, 400, { error: 'anime_id, episode_num, title, and video_url are required.' });
        }

        const stmt = db.prepare(`
          INSERT INTO custom_episodes (anime_id, episode_num, title, video_url, watch_url, download_url, duration, thumbnail)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(anime_id, episode_num) DO UPDATE SET
            title = excluded.title,
            video_url = excluded.video_url,
            watch_url = excluded.watch_url,
            download_url = excluded.download_url,
            duration = excluded.duration,
            thumbnail = excluded.thumbnail
        `);

        stmt.run(
          anime_id.trim(),
          parseInt(episode_num, 10),
          title.trim(),
          video_url.trim(),
          watch_url ? watch_url.trim() : (video_url.includes('/embed') ? video_url.replace('/embed', '/watch') : video_url),
          download_url ? download_url.trim() : (video_url.includes('/embed') ? video_url.replace('/embed', '/file') : video_url),
          duration ? duration.trim() : '24:00',
          thumbnail ? thumbnail.trim() : ''
        );

        const inserted = db.prepare(`SELECT * FROM custom_episodes WHERE anime_id = ? AND episode_num = ?`).get(anime_id.trim(), parseInt(episode_num, 10));
        return sendJson(res, 201, { success: true, message: `Episode ${episode_num} pushed successfully!`, episode: inserted });
      }

      // 12. DELETE EPISODE: DELETE /api/episodes/:id
      if (pathname.startsWith('/api/episodes/') && req.method === 'DELETE') {
        if (!isAdminRequest(req, user)) {
          return sendJson(res, 403, { error: 'Access denied: Admin privileges required to delete episodes.' });
        }
        const epId = pathname.replace('/api/episodes/', '').trim();
        if (!epId) return sendJson(res, 400, { error: 'Episode ID is required.' });

        db.prepare(`DELETE FROM custom_episodes WHERE id = ?`).run(epId);
        return sendJson(res, 200, { success: true, message: 'Episode deleted successfully.' });
      }

      // 13. GET ALL CUSTOM ANIME: GET /api/custom-anime
      if (pathname === '/api/custom-anime' && req.method === 'GET') {
        const list = db.prepare(`SELECT * FROM custom_anime ORDER BY created_at DESC`).all();
        return sendJson(res, 200, { success: true, count: list.length, anime: list });
      }

      // 14. PUSH / CREATE CUSTOM ANIME: POST /api/custom-anime
      if (pathname === '/api/custom-anime' && req.method === 'POST') {
        if (!isAdminRequest(req, user)) {
          return sendJson(res, 403, { error: 'Access denied: Admin privileges required to add new anime.' });
        }
        const data = await parseJsonBody(req);
        const { id, title, japanese_title, poster, banner, synopsis, type, quality, rating, primary_dub, dubs, genres, status } = data;

        if (!id || !title) {
          return sendJson(res, 400, { error: 'id and title are required.' });
        }

        const stmt = db.prepare(`
          INSERT INTO custom_anime (id, title, japanese_title, poster, banner, synopsis, type, quality, rating, primary_dub, dubs, genres, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            japanese_title = excluded.japanese_title,
            poster = excluded.poster,
            banner = excluded.banner,
            synopsis = excluded.synopsis,
            type = excluded.type,
            quality = excluded.quality,
            rating = excluded.rating,
            primary_dub = excluded.primary_dub,
            dubs = excluded.dubs,
            genres = excluded.genres,
            status = excluded.status
        `);

        stmt.run(
          id.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          title.trim(),
          japanese_title || '',
          poster || 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png',
          banner || 'https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-35718.jpg',
          synopsis || 'Exciting anime series now streaming on Ani Adda in Indian regional languages.',
          type || 'TV',
          quality || '1080p HD',
          rating ? parseFloat(rating) : 8.9,
          primary_dub || 'Hindi',
          dubs || 'Hindi, Tamil, Telugu',
          genres || 'Action, Adventure',
          status || 'Airing'
        );

        const inserted = db.prepare(`SELECT * FROM custom_anime WHERE id = ?`).get(id.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'));
        return sendJson(res, 201, { success: true, message: `Anime "${title}" saved successfully!`, anime: inserted });
      }

      // Endpoint not found
      return sendJson(res, 404, { error: 'API endpoint not found.' });
    } catch (err) {
      console.error('[API Error]', err);
      return sendJson(res, 500, { error: 'Internal server error', details: err.message });
    }
  }

  // ==================== STATIC ASSETS ====================
  let safePath = path.normalize(decodeURIComponent(pathname)).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = '/index.html';
  }
  const fullPath = path.join(__dirname, safePath);

  // Serve file or 404
  serveStaticFile(req, res, fullPath);
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🔥 Ani Adda Server & Database Running on:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   SQLite DB: aniadda_users.db`);
  console.log(`   API Base: http://localhost:${PORT}/api/`);
  console.log(`====================================================`);
});
