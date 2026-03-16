// Mock data structure following TMDB API format for easy backend integration later

export const mockMovies = {
  trending: [
    {
      id: 1,
      title: "The Quantum Paradox",
      backdrop_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1280",
      poster_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
      overview: "A mind-bending thriller where a physicist discovers parallel universes colliding with our reality.",
      vote_average: 8.5,
      release_date: "2024-06-15",
      genre_ids: [878, 53],
      video_url: null // Will be populated when user uploads
    },
    {
      id: 2,
      title: "Neon Nights",
      backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280",
      poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      overview: "A cyberpunk adventure through the streets of Neo Tokyo where hackers fight for freedom.",
      vote_average: 7.8,
      release_date: "2024-08-22",
      genre_ids: [28, 878],
      video_url: null
    },
    {
      id: 3,
      title: "The Last Symphony",
      backdrop_path: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1280",
      poster_path: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500",
      overview: "An aging composer creates his final masterpiece while battling his inner demons.",
      vote_average: 9.1,
      release_date: "2024-11-03",
      genre_ids: [18, 10402],
      video_url: null
    },
    {
      id: 4,
      title: "Crimson Horizon",
      backdrop_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1280",
      poster_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
      overview: "On Mars, colonists must survive when their oxygen supply is sabotaged.",
      vote_average: 8.2,
      release_date: "2024-09-18",
      genre_ids: [878, 53],
      video_url: null
    },
    {
      id: 5,
      title: "Echoes of Tomorrow",
      backdrop_path: "https://images.pexels.com/photos/14746411/pexels-photo-14746411.jpeg?w=1280",
      poster_path: "https://images.pexels.com/photos/14746411/pexels-photo-14746411.jpeg?w=500",
      overview: "A time traveler tries to prevent a catastrophic event that destroys humanity.",
      vote_average: 8.7,
      release_date: "2024-12-01",
      genre_ids: [878, 12],
      video_url: null
    }
  ],
  topRated: [
    {
      id: 6,
      title: "Midnight in Paris Reimagined",
      backdrop_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1280",
      poster_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
      overview: "A romantic journey through time as an artist discovers inspiration in 1920s Paris.",
      vote_average: 9.3,
      release_date: "2023-05-20",
      genre_ids: [10749, 14],
      video_url: null
    },
    {
      id: 7,
      title: "The Silent Ocean",
      backdrop_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1280",
      poster_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
      overview: "Deep underwater, scientists discover an ancient civilization that challenges everything we know.",
      vote_average: 9.0,
      release_date: "2023-07-15",
      genre_ids: [878, 9648],
      video_url: null
    },
    {
      id: 8,
      title: "Legacy of Fire",
      backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280",
      poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      overview: "An epic fantasy tale of dragons, kingdoms, and the quest for ultimate power.",
      vote_average: 8.9,
      release_date: "2023-12-25",
      genre_ids: [14, 12],
      video_url: null
    }
  ],
  action: [
    {
      id: 9,
      title: "Rogue Protocol",
      backdrop_path: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1280",
      poster_path: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500",
      overview: "A rogue AI agent must stop a global cyber attack while being hunted by her creators.",
      vote_average: 7.9,
      release_date: "2024-03-10",
      genre_ids: [28, 878],
      video_url: null
    },
    {
      id: 10,
      title: "Thunder Strike",
      backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280",
      poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      overview: "Elite special forces team on a mission to stop international terrorists.",
      vote_average: 7.5,
      release_date: "2024-07-04",
      genre_ids: [28, 53],
      video_url: null
    }
  ],
  comedy: [
    {
      id: 11,
      title: "The Misadventures of Bob",
      backdrop_path: "https://images.pexels.com/photos/14746411/pexels-photo-14746411.jpeg?w=1280",
      poster_path: "https://images.pexels.com/photos/14746411/pexels-photo-14746411.jpeg?w=500",
      overview: "An ordinary guy accidentally becomes a superhero and hilariously fails at saving the day.",
      vote_average: 7.2,
      release_date: "2024-04-01",
      genre_ids: [35, 878],
      video_url: null
    },
    {
      id: 12,
      title: "Wedding Crashers 2.0",
      backdrop_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1280",
      poster_path: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
      overview: "Two friends discover a virtual reality wedding app and chaos ensues.",
      vote_average: 6.8,
      release_date: "2024-06-28",
      genre_ids: [35, 10749],
      video_url: null
    }
  ],
  drama: [
    {
      id: 13,
      title: "Broken Wings",
      backdrop_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1280",
      poster_path: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
      overview: "A fallen pilot finds redemption through an unlikely friendship with a young orphan.",
      vote_average: 8.6,
      release_date: "2024-02-14",
      genre_ids: [18],
      video_url: null
    }
  ],
  scifi: [
    {
      id: 14,
      title: "Stellar Drift",
      backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280",
      poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500",
      overview: "A crew of space explorers discovers a wormhole that leads to an alternate dimension.",
      vote_average: 8.4,
      release_date: "2024-10-20",
      genre_ids: [878, 12],
      video_url: null
    }
  ]
};

export const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" }
];

// Helper function to get genre names from IDs
export const getGenreNames = (genreIds) => {
  return genreIds.map(id => {
    const genre = genres.find(g => g.id === id);
    return genre ? genre.name : '';
  }).filter(name => name).join(', ');
};

// Get all movies as flat array
export const getAllMovies = () => {
  return [
    ...mockMovies.trending,
    ...mockMovies.topRated,
    ...mockMovies.action,
    ...mockMovies.comedy,
    ...mockMovies.drama,
    ...mockMovies.scifi
  ];
};