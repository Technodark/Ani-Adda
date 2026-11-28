/**
 * Ani Adda - Anime Database & Seed Data
 * Contains comprehensive anime catalog with Indian regional dubs (Hindi, Telugu, Tamil, Malayalam, Bengali, Multi-audio)
 */

const ANIME_DATABASE = [
  {
    id: "solo-leveling",
    title: "Solo Leveling",
    japaneseTitle: "Ore dake Level Up na Ken (俺だけレベルアップな件)",
    slug: "solo-leveling",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37yfQA3ym8PA.jpg",
    synopsis: "In a world where hunters must battle deadly monsters to protect humanity, Sung Jinwoo, notoriously known as 'the weakest hunter of all mankind,' finds himself in a mysterious double dungeon. After barely surviving, he awakens with a unique interface that allows him to level up indefinitely—something no other hunter can do.",
    rating: 8.9,
    views: "1.8M",
    status: "Airing",
    type: "TV",
    season: "Winter 2025",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "A-1 Pictures",
    genres: ["Action", "Adventure", "Fantasy"],
    dubs: ["Hindi", "Telugu", "Tamil", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 17,
    currentEpisode: 17,
    isSpotlight: true,
    spotlightRank: 1,
    top10Rank: 1,
    isTrending: true,
    isPopular: true,
    videoUrl: "https://filemoon.org/dZxG5M5bGVjK/embed",
    directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
    watchUrl: "https://filemoon.org/dZxG5M5bGVjK/watch",
    downloadUrl: "https://filemoon.org/dZxG5M5bGVjK/file",
    episodes: [
      { num: 1, title: "I'm Used to It", duration: "23:45", videoUrl: "https://filemoon.org/9QWmpddkmEB6/embed", directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4", watchUrl: "https://filemoon.org/9QWmpddkmEB6/watch", downloadUrl: "https://filemoon.org/9QWmpddkmEB6/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 2, title: "If I Had One More Chance", duration: "24:10", videoUrl: "https://filemoon.org/Pbe3PjbYGlX6/embed", directVideoUrl: "https://cdn.jsdelivr.net/npm/video-media-samples@1.0.0/big-buck-bunny-1080p-30sec.mp4", watchUrl: "https://filemoon.org/Pbe3PjbYGlX6/watch", downloadUrl: "https://filemoon.org/Pbe3PjbYGlX6/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 3, title: "It's Like a Game", duration: "23:55", videoUrl: "https://filemoon.org/k0embXNozVb4/embed", directVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", watchUrl: "https://filemoon.org/k0embXNozVb4/watch", downloadUrl: "https://filemoon.org/k0embXNozVb4/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 4, title: "I've Gotta Get Stronger", duration: "24:20", videoUrl: "https://filemoon.org/E1x3AXXnmyk6/embed", directVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4", watchUrl: "https://filemoon.org/E1x3AXXnmyk6/watch", downloadUrl: "https://filemoon.org/E1x3AXXnmyk6/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 5, title: "A Pretty Good Deal", duration: "23:30", videoUrl: "https://filemoon.org/rk9zKggZz0lY/embed", directVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4", watchUrl: "https://filemoon.org/rk9zKggZz0lY/watch", downloadUrl: "https://filemoon.org/rk9zKggZz0lY/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 6, title: "The Real Hunt Begins", duration: "24:15", videoUrl: "https://filemoon.org/qw1ze66jGXyn/embed", directVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4", watchUrl: "https://filemoon.org/qw1ze66jGXyn/watch", downloadUrl: "https://filemoon.org/qw1ze66jGXyn/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 7, title: "Let's See How Far I Can Go", duration: "24:00", videoUrl: "https://filemoon.org/2bJG8AA7mOBE/embed", directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4", watchUrl: "https://filemoon.org/2bJG8AA7mOBE/watch", downloadUrl: "https://filemoon.org/2bJG8AA7mOBE/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 8, title: "This Is Frustrating", duration: "24:00", videoUrl: "https://filemoon.org/LK0G1PPNz917/embed", directVideoUrl: "https://cdn.jsdelivr.net/npm/video-media-samples@1.0.0/big-buck-bunny-1080p-30sec.mp4", watchUrl: "https://filemoon.org/LK0G1PPNz917/watch", downloadUrl: "https://filemoon.org/LK0G1PPNz917/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 9, title: "You've Been Hiding Your Skills", duration: "24:00", videoUrl: "https://filemoon.org/5pVzNJbbz7wv/embed", directVideoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", watchUrl: "https://filemoon.org/5pVzNJbbz7wv/watch", downloadUrl: "https://filemoon.org/5pVzNJbbz7wv/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 10, title: "What Is This, a Picnic?", duration: "24:00", videoUrl: "https://filemoon.org/dZxG5M5bGVjK/embed", directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4", watchUrl: "https://filemoon.org/dZxG5M5bGVjK/watch", downloadUrl: "https://filemoon.org/dZxG5M5bGVjK/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 11, title: "A Knight Who Defends an Empty Throne", duration: "24:00", videoUrl: "https://filemoon.org/LJlGnBrRG15w/embed", directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4", watchUrl: "https://filemoon.org/LJlGnBrRG15w/watch", downloadUrl: "https://filemoon.org/LJlGnBrRG15w/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" },
      { num: 12, title: "Arise", duration: "24:00", videoUrl: "https://filemoon.org/ZvqzlLRazaD2/embed", directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4", watchUrl: "https://filemoon.org/ZvqzlLRazaD2/watch", downloadUrl: "https://filemoon.org/ZvqzlLRazaD2/file", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx151807-it355ZgzquUd.png" }
    ],
    downloads: {
      "file": "https://filemoon.org/9QWmpddkmEB6/file",
      "watch": "https://filemoon.org/9QWmpddkmEB6/watch",
      "480p": "https://filemoon.org/9QWmpddkmEB6/file",
      "720p": "https://filemoon.org/9QWmpddkmEB6/file",
      "1080p": "https://filemoon.org/9QWmpddkmEB6/file"
    }
  },
  {
    id: "jujutsu-kaisen-s2",
    title: "Jujutsu Kaisen Season 2 (Hindi Dubbed)",
    japaneseTitle: "Jujutsu Kaisen 2nd Season (呪術廻戦)",
    slug: "jujutsu-kaisen-s2",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/145064-esDtAY2He7sk.jpg",
    synopsis: "The past comes to light as Satoru Gojo and Suguru Geto's days as students at Jujutsu High unfold, leading directly into the catastrophic Shibuya Incident on Halloween night where sorcerers collide with curses in all-out urban warfare.",
    rating: 9.1,
    views: "2.4M",
    status: "Completed",
    type: "TV",
    season: "Fall 2023",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "MAPPA",
    genres: ["Action", "Supernatural", "Fantasy", "Shounen"],
    dubs: ["Hindi", "Telugu", "Tamil", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 12,
    currentEpisode: 12,
    isSpotlight: true,
    spotlightRank: 2,
    top10Rank: 2,
    isTrending: true,
    isPopular: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Hidden Inventory", duration: "24:00", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg" },
      { num: 2, title: "Hidden Inventory 2", duration: "23:50", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg" },
      { num: 3, title: "Hidden Inventory 3", duration: "24:12", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg" },
      { num: 4, title: "Premature Death", duration: "24:05", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx145064-hSNRJM03pvv1.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "jujutsu-kaisen-s1",
    title: "Jujutsu Kaisen Season 1 (Hindi Dubbed)",
    japaneseTitle: "Jujutsu Kaisen (呪術廻戦)",
    slug: "jujutsu-kaisen-s1",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/113415-hT5Az9l2gWRL.jpg",
    synopsis: "Yuji Itadori joins Tokyo Jujutsu High to learn jujutsu sorcery after swallowing a powerful cursed object and becoming host to Ryomen Sukuna.",
    rating: 8.8,
    views: "2.2M",
    status: "Completed",
    type: "TV",
    season: "Fall 2020",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "MAPPA",
    genres: ["Action", "Supernatural", "Fantasy", "Shounen"],
    dubs: ["Hindi", "Telugu", "Tamil", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 4,
    currentEpisode: 4,
    isSpotlight: false,
    top10Rank: 4,
    isTrending: true,
    isPopular: true,
    videoUrl: "https://filemoon.org/N2p3D9k9zMa5/embed",
    directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
    watchUrl: "https://filemoon.org/N2p3D9k9zMa5/watch",
    downloadUrl: "https://filemoon.org/N2p3D9k9zMa5/file",
    episodes: [
      {
        num: 1,
        title: "Ryomen Sukuna",
        duration: "24:00",
        videoUrl: "https://filemoon.org/N2p3D9k9zMa5/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/N2p3D9k9zMa5/watch",
        downloadUrl: "https://filemoon.org/N2p3D9k9zMa5/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 2,
        title: "For Myself",
        duration: "24:00",
        videoUrl: "https://filemoon.org/0rpmvxrBzRgZ/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/0rpmvxrBzRgZ/watch",
        downloadUrl: "https://filemoon.org/0rpmvxrBzRgZ/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 3,
        title: "Girl of Steel",
        duration: "24:00",
        videoUrl: "https://filemoon.org/E9Qz9b1wGOL2/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/E9Qz9b1wGOL2/watch",
        downloadUrl: "https://filemoon.org/E9Qz9b1wGOL2/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 4,
        title: "Curse Womb Must Die",
        duration: "24:00",
        videoUrl: "https://filemoon.org/LK0G1geY3917/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/LK0G1geY3917/watch",
        downloadUrl: "https://filemoon.org/LK0G1geY3917/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 5,
        title: "Curse Womb Must Die -II-",
        duration: "24:00",
        videoUrl: "https://filemoon.org/Y2xm0rD0zRO1/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/Y2xm0rD0zRO1/watch",
        downloadUrl: "https://filemoon.org/Y2xm0rD0zRO1/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 6,
        title: "After Rain",
        duration: "24:00",
        videoUrl: "https://filemoon.org/2bJG8PpgGOBE/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/2bJG8PpgGOBE/watch",
        downloadUrl: "https://filemoon.org/2bJG8PpgGOBE/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 7,
        title: "Assault",
        duration: "24:00",
        videoUrl: "https://filemoon.org/jar3XjqgG2dD/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/jar3XjqgG2dD/watch",
        downloadUrl: "https://filemoon.org/jar3XjqgG2dD/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 8,
        title: "Boredom",
        duration: "24:00",
        videoUrl: "https://filemoon.org/dkD3YpVJmLQK/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/dkD3YpVJmLQK/watch",
        downloadUrl: "https://filemoon.org/dkD3YpVJmLQK/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 9,
        title: "Small Fry and Reverse Retribution",
        duration: "24:00",
        videoUrl: "https://filemoon.org/7d5GL6EL3xRJ/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/7d5GL6EL3xRJ/watch",
        downloadUrl: "https://filemoon.org/7d5GL6EL3xRJ/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 10,
        title: "Idle Transfiguration",
        duration: "24:00",
        videoUrl: "https://filemoon.org/5pVzNDPZm7wv/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/5pVzNDPZm7wv/watch",
        downloadUrl: "https://filemoon.org/5pVzNDPZm7wv/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 11,
        title: "Narrow-minded",
        duration: "24:00",
        videoUrl: "https://filemoon.org/dZxG5dZ9zVjK/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/dZxG5dZ9zVjK/watch",
        downloadUrl: "https://filemoon.org/dZxG5dZ9zVjK/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 12,
        title: "To You, Someday",
        duration: "24:00",
        videoUrl: "https://filemoon.org/APVmaAJRmXo8/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/APVmaAJRmXo8/watch",
        downloadUrl: "https://filemoon.org/APVmaAJRmXo8/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 13,
        title: "Tomorrow",
        duration: "24:00",
        videoUrl: "https://filemoon.org/LJlGn6q4G15w/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/LJlGn6q4G15w/watch",
        downloadUrl: "https://filemoon.org/LJlGn6q4G15w/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 14,
        title: "Kyoto Sister School Exchange Event - Group Battle 0 -",
        duration: "24:00",
        videoUrl: "https://filemoon.org/wgWGqvqPm4oy/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/wgWGqvqPm4oy/watch",
        downloadUrl: "https://filemoon.org/wgWGqvqPm4oy/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 15,
        title: "Kyoto Sister School Exchange Event - Group Battle 1 -",
        duration: "24:00",
        videoUrl: "https://filemoon.org/0PdzydWr3eAR/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/0PdzydWr3eAR/watch",
        downloadUrl: "https://filemoon.org/0PdzydWr3eAR/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 16,
        title: "Kyoto Sister School Exchange Event - Group Battle 2 -",
        duration: "24:00",
        videoUrl: "https://filemoon.org/0JgG7p0nmoYW/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/0JgG7p0nmoYW/watch",
        downloadUrl: "https://filemoon.org/0JgG7p0nmoYW/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      },
      {
        num: 17,
        title: "Kyoto Sister School Exchange Event - Group Battle 3 -",
        duration: "24:00",
        videoUrl: "https://filemoon.org/9AqGQwRJ3Mn6/embed",
        directVideoUrl: "https://vjs.zencdn.net/v/oceans.mp4",
        watchUrl: "https://filemoon.org/9AqGQwRJ3Mn6/watch",
        downloadUrl: "https://filemoon.org/9AqGQwRJ3Mn6/file",
        thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-LHBAeoZDIsnF.jpg"
      }
    ],
    downloads: {
      "480p": "https://filemoon.org/N2p3D9k9zMa5/file",
      "720p": "https://filemoon.org/N2p3D9k9zMa5/file",
      "1080p": "https://filemoon.org/N2p3D9k9zMa5/file"
    }
  },
  {
    id: "demon-slayer-s4",
    title: "Demon Slayer: Hashira Training Arc",
    japaneseTitle: "Kimetsu no Yaiba: Hashira Geiko-hen (鬼滅の刃)",
    slug: "demon-slayer-s4",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166240-PBV7zukIHW7V.png",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/166240-YdxoEhrfwNk0.jpg",
    synopsis: "In preparation for the impending final confrontation against Muzan Kibutsuji, Tanjiro and the Demon Slayer Corps undertake rigorous training sessions directly under the highest-ranking combatants: the Hashira.",
    rating: 8.8,
    views: "1.9M",
    status: "Completed",
    type: "TV",
    season: "Spring 2024",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "PG-13",
    studio: "ufotable",
    genres: ["Action", "Historical", "Supernatural", "Shounen"],
    dubs: ["Hindi", "Tamil", "Telugu", "Bengali"],
    primaryDub: "Hindi",
    totalEpisodes: 2,
    currentEpisode: 2,
    isSpotlight: true,
    spotlightRank: 3,
    top10Rank: 3,
    isTrending: true,
    isPopular: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "To Defeat Muzan Kibutsuji", duration: "48:30", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166240-PBV7zukIHW7V.png" },
      { num: 2, title: "Water Hashira Giyu Tomioka's Pain", duration: "23:45", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx166240-PBV7zukIHW7V.png" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "chainsaw-man",
    title: "Chainsaw Man (Hindi Dubbed)",
    japaneseTitle: "Chainsaw Man (チェンソーマン)",
    slug: "chainsaw-man",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/127230-o8IRwCGVr9KW.jpg",
    synopsis: "Denji is a young man trapped in poverty, paying off his deceased father's debt by hunting devils with Pochita, the Chainsaw Devil. After a brutal betrayal, he fuses with Pochita to become Chainsaw Man, joining the Public Safety Devil Hunters.",
    rating: 8.6,
    views: "1.5M",
    status: "Completed",
    type: "TV",
    season: "Fall 2022",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "MAPPA",
    genres: ["Action", "Supernatural", "Gore"],
    dubs: ["Hindi", "Telugu", "Tamil"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    top10Rank: 7,
    isTrending: false,
    isPopular: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Dog & Chainsaw", duration: "24:15", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx127230-DdP4vAdssLoz.png" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "death-note",
    title: "Death Note (Full Hindi Dub)",
    japaneseTitle: "Death Note (デスノート)",
    slug: "death-note",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1535-kUgkcrfOrkUM.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/1535.jpg",
    synopsis: "Light Yagami, a brilliant high school student, stumbles upon a mysterious notebook that can kill anyone whose name is written in it. As he sets out to rid the world of criminals under the moniker 'Kira', world-renowned detective 'L' initiates a mind game to catch him.",
    rating: 9.0,
    views: "3.8M",
    status: "Completed",
    type: "TV",
    season: "Classic",
    duration: "23m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "Madhouse",
    genres: ["Mystery", "Psychological", "Supernatural", "Thriller"],
    dubs: ["Hindi", "Tamil", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    top10Rank: 8,
    isTrending: false,
    isPopular: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Rebirth", duration: "23:30", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx1535-kUgkcrfOrkUM.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "bleach-thousand-year",
    title: "Bleach: Thousand-Year Blood War",
    japaneseTitle: "Bleach: Sennen Kessen-hen (BLEACH 千年血戦篇)",
    slug: "bleach-thousand-year",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx116674-p3zK4PUX2Aag.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/116674-l2YlIyJzvGSV.jpg",
    synopsis: "The Quincy king Yhwach awakens after nine centuries to bring ruin to the Soul Society. Ichigo Kurosaki and the Gotei 13 must push their Bankai beyond all previous limits to protect the balance of the realms.",
    rating: 8.9,
    views: "1.2M",
    status: "Airing",
    type: "TV",
    season: "Fall 2024",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "Pierrot Films",
    genres: ["Action", "Adventure", "Supernatural"],
    dubs: ["Hindi", "Telugu", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    top10Rank: 9,
    isTrending: true,
    isPopular: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "The Blood Warfare", duration: "24:10", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx116674-p3zK4PUX2Aag.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "jujutsu-kaisen-0",
    title: "Jujutsu Kaisen 0: The Movie (Hindi Dub)",
    japaneseTitle: "Gekijouban Jujutsu Kaisen 0 (劇場版 呪術廻戦 0)",
    slug: "jujutsu-kaisen-0",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx131573-rpl82vDEDRm6.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/131573-3veuVz5p0z2I.jpg",
    synopsis: "Yuta Okkotsu is haunted by the curse of his childhood friend Rika Orimoto. Enrolling in Tokyo Jujutsu High under Satoru Gojo's mentorship, Yuta learns to wield the curse to save others when curse user Suguru Geto attacks.",
    rating: 8.7,
    views: "1.9M",
    status: "Completed",
    type: "Movie",
    season: "Movie",
    duration: "1h 45m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "MAPPA",
    genres: ["Action", "Fantasy", "Supernatural"],
    dubs: ["Hindi", "Tamil", "Telugu", "Multi-Audio"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    isTrending: false,
    isPopular: true,
    isMovie: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Full Movie (Hindi Dubbed)", duration: "105:00", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx131573-rpl82vDEDRm6.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "demon-slayer-mugen-train",
    title: "Demon Slayer: Mugen Train (Movie)",
    japaneseTitle: "Kimetsu no Yaiba Movie: Mugen Ressha-hen",
    slug: "demon-slayer-mugen-train",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx112151-1qlQwPB1RrJe.png",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/112151-eHCBz19nf2yC.jpg",
    synopsis: "Tanjiro, Nezuko, Zenitsu, and Inosuke join Flame Hashira Kyojuro Rengoku aboard the Mugen Train to face Enmu, a Lower Rank Demon of the Twelve Kizuki, before an unexpected Upper Rank demon arrives.",
    rating: 8.9,
    views: "2.8M",
    status: "Completed",
    type: "Movie",
    season: "Movie",
    duration: "1h 57m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "ufotable",
    genres: ["Action", "Historical", "Supernatural"],
    dubs: ["Hindi", "Tamil", "Telugu", "Bengali"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    isTrending: false,
    isPopular: true,
    isMovie: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Full Movie (Hindi Audio)", duration: "117:00", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx112151-1qlQwPB1RrJe.png" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "suzume",
    title: "Suzume no Tojimari (Hindi Dubbed)",
    japaneseTitle: "Suzume (すずめの戸締まり)",
    slug: "suzume",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx142770-dDaDIRnsv5jN.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/142770-YgESt2HJXlNg.jpg",
    synopsis: "A 17-year-old girl named Suzume meets a young traveler who is searching for a mysterious door. Upon opening it in an abandoned mountain resort, doors all across Japan begin opening, releasing catastrophes unless closed in time.",
    rating: 8.4,
    views: "1.4M",
    status: "Completed",
    type: "Movie",
    season: "Movie",
    duration: "2h 02m",
    quality: "1080p HD",
    ageRating: "PG-13",
    studio: "CoMix Wave Films",
    genres: ["Adventure", "Fantasy", "Drama"],
    dubs: ["Hindi", "Tamil", "Telugu"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    isTrending: false,
    isPopular: true,
    isMovie: true,
    videoUrl: "",
    episodes: [
      { num: 1, title: "Full Film", duration: "122:00", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx142770-dDaDIRnsv5jN.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "tokyo-revengers",
    title: "Tokyo Revengers: Tenjiku Arc",
    japaneseTitle: "Tokyo Revengers: Tenjiku-hen (東京リベンジャーズ)",
    slug: "tokyo-revengers",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx163329-lGJRnYV9dcjc.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/163329-SLDIMqtukB7B.jpg",
    synopsis: "Takemichi travels back to the past once again to unravel the conflict between the Tokyo Manji Gang and Yokohama Tenjiku, confronting Izana Kurokawa and Kisaki Tetta to save Hinata and Mikey.",
    rating: 8.2,
    views: "980K",
    status: "Completed",
    type: "TV",
    season: "Fall 2023",
    duration: "23m",
    quality: "1080p HD",
    ageRating: "R - 17+",
    studio: "LIDENFILMS",
    genres: ["Action", "Drama", "Supernatural", "Time Travel"],
    dubs: ["Hindi", "Telugu", "Tamil"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    isTrending: false,
    isPopular: false,
    videoUrl: "",
    episodes: [
      { num: 1, title: "The Longest Day", duration: "23:40", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx163329-lGJRnYV9dcjc.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  },
  {
    id: "kaiju-no-8",
    title: "Kaiju No. 8 (Hindi Dubbed)",
    japaneseTitle: "Kaijuu 8-gou (怪獣8号)",
    slug: "kaiju-no-8",
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153288-25FBfFJzEQ5O.jpg",
    banner: "https://s4.anilist.co/file/anilistcdn/media/anime/banner/153288-JNsWuMPMAuJL.jpg",
    synopsis: "Kafka Hibino cleans up after monster battles while dreaming of joining the elite Defense Force. After a miniature kaiju enters his body, he gains the ability to transform into a catastrophic humanoid kaiju while pursuing his dream.",
    rating: 8.4,
    views: "890K",
    status: "Completed",
    type: "TV",
    season: "Spring 2024",
    duration: "24m",
    quality: "1080p HD",
    ageRating: "PG-13",
    studio: "Production I.G",
    genres: ["Action", "Sci-Fi", "Military"],
    dubs: ["Hindi", "Telugu", "Tamil"],
    primaryDub: "Hindi",
    totalEpisodes: 1,
    currentEpisode: 1,
    isSpotlight: false,
    isTrending: true,
    isPopular: false,
    videoUrl: "",
    episodes: [
      { num: 1, title: "The Man Who Became a Kaiju", duration: "24:10", thumbnail: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx153288-25FBfFJzEQ5O.jpg" }
    ],
    downloads: {
      "480p": null,
      "720p": null,
      "1080p": null
    }
  }
];

const LANGUAGE_META = [
  { name: "Hindi", code: "hin", flag: "🇮🇳" },
  { name: "Telugu", code: "tel", flag: "🇮🇳" },
  { name: "Tamil", code: "tam", flag: "🇮🇳" },
  { name: "Malayalam", code: "mal", flag: "🇮🇳" },
  { name: "Bengali", code: "ben", flag: "🇮🇳" },
  { name: "Multi-Audio", code: "multi", flag: "🌐" },
  { name: "English", code: "eng", flag: "🇺🇸" },
  { name: "Japanese", code: "jpn", flag: "🇯🇵" }
];

const REGIONAL_LANGUAGES = LANGUAGE_META.map(meta => ({
  ...meta,
  count: ANIME_DATABASE.filter(anime =>
    anime.primaryDub === meta.name ||
    (anime.dubs || []).some(dub => dub.toLowerCase() === meta.name.toLowerCase())
  ).length
}));

const genreCounts = new Map();
ANIME_DATABASE.forEach(anime => {
  (anime.genres || []).forEach(genre => {
    genreCounts.set(genre, (genreCounts.get(genre) || 0) + 1);
  });
});

const GENRES_LIST = [...genreCounts.entries()] 
  .map(([name, count]) => ({ name, count }))
  .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

const STREAMING_SERVERS = [
  { id: "filemoon", name: "Filemoon (Primary HD)", type: "DUB", speed: "Ultra Fast", quality: "1080p", status: "online" },
  { id: "sruby", name: "SRuby (Fast Mirror)", type: "DUB", speed: "Fast", quality: "1080p", status: "online" },
  { id: "vidara", name: "Vidara (Stream)", type: "DUB", speed: "Normal", quality: "720p", status: "online" },
  { id: "vmoly", name: "VMoly (Cloud)", type: "DUB", speed: "Fast", quality: "1080p", status: "online" },
  { id: "sub1", name: "SubStream Alpha", type: "SUB", speed: "Fast", quality: "1080p", status: "online" },
  { id: "sub2", name: "SubStream Beta", type: "SUB", speed: "Normal", quality: "720p", status: "online" }
];
