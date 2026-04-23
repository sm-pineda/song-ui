import React, { useEffect, useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Box, IconButton, InputBase, 
  List, ListItem, CardMedia, Divider, Button, Chip, Stack
} from '@mui/material';
import { 
  Menu as MenuIcon, Search as SearchIcon, YouTube as YouTubeIcon,
  Home as HomeIcon, Explore as ExploreIcon, Refresh as RefreshIcon,
  PlayArrow as PlayIcon, GraphicEq as EqualizerIcon
} from '@mui/icons-material';

const API_URL = "https://song-api-u1f7.onrender.com/pineda/songs";

function App() {
  const [allSongs, setAllSongs] = useState([]);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArtist, setSelectedArtist] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState('All');

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setAllSongs(data);
      setFilteredSongs(data);
      if (data.length > 0 && !currentSong) setCurrentSong(data[0]);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleSearch = async (e) => {
    if (e.key === 'Enter') {
      const url = searchQuery ? `${API_URL}/search/${searchQuery}` : API_URL;
      const res = await fetch(url);
      const data = await res.json();
      setAllSongs(data);
      setFilteredSongs(data);
      setSelectedArtist('All');
      setSelectedGenre('All');
    }
  };

  useEffect(() => {
    let tempSongs = allSongs;
    if (selectedArtist !== 'All') tempSongs = tempSongs.filter(s => s.artist === selectedArtist);
    if (selectedGenre !== 'All') tempSongs = tempSongs.filter(s => s.genre === selectedGenre);
    setFilteredSongs(tempSongs);
  }, [selectedArtist, selectedGenre, allSongs]);

  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url?.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const artists = ['All', ...new Set(allSongs.map(s => s.artist))];
  const genres = ['All', ...new Set(allSongs.map(s => s.genre))];

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh', 
      bgcolor: '#1a1a1a', // Lighter Dark Mode (Charcoal)
      color: '#ffffff',
      fontFamily: '"Inter", "Roboto", "Helvetica", sans-serif' // Improved Font
    }}>
      
      {/* HEADER */}
      <AppBar position="fixed" sx={{ bgcolor: '#1a1a1a', backgroundImage: 'none', boxShadow: 'none', borderBottom: '1px solid #2d2d2d', zIndex: 1201 }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton color="inherit"><MenuIcon /></IconButton>
            <EqualizerIcon sx={{ color: '#1db954', fontSize: 28, ml: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 800, ml: 1, letterSpacing: '-1.5px', color: '#fff' }}>SongUI</Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', bgcolor: '#2d2d2d', borderRadius: '8px', width: '40%', overflow: 'hidden', border: '1px solid #3d3d3d' }}>
              <InputBase 
                placeholder="Search songs or artists..." 
                sx={{ ml: 2, flex: 1, color: 'white', fontSize: '13px' }} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
              <IconButton sx={{ p: 1, color: '#aaa' }} onClick={() => handleSearch({key: 'Enter'})}>
                <SearchIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          <IconButton onClick={fetchSongs} color="inherit"><RefreshIcon fontSize="small" /></IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flexGrow: 1, pt: '64px' }}>
        
        {/* NAVIGATION SIDEBAR */}
        <Box sx={{ width: 220, p: 2, borderRight: '1px solid #2d2d2d', display: { xs: 'none', md: 'flex' }, flexDirection: 'column', gap: 1 }}>
          <List sx={{ p: 0 }}>
            {[{ icon: <HomeIcon />, label: 'Home' }, { icon: <ExploreIcon />, label: 'Discover' }].map((item) => (
              <ListItem key={item.label} sx={{ borderRadius: '8px', mb: 0.5, cursor: 'pointer', '&:hover': { bgcolor: '#2d2d2d' }, py: 1 }}>
                <Box sx={{ mr: 2, display: 'flex', color: '#aaa' }}>{item.icon}</Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.label}</Typography>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* MAIN AREA */}
        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* HORIZONTAL CHIP FILTERS */}
          <Box sx={{ p: 2, borderBottom: '1px solid #2d2d2d', display: 'flex', gap: 1, overflowX: 'auto', '&::-webkit-scrollbar': { display: 'none' } }}>
            <Stack direction="row" spacing={1} alignItems="center">
               <Typography variant="caption" sx={{ color: '#717171', fontWeight: 700, mr: 1 }}>GENRE:</Typography>
               {genres.map(g => (
                 <Chip 
                  key={g} 
                  label={g} 
                  clickable 
                  size="small"
                  onClick={() => setSelectedGenre(g)}
                  sx={{ 
                    bgcolor: selectedGenre === g ? '#fff' : '#2d2d2d', 
                    color: selectedGenre === g ? '#000' : '#fff',
                    fontWeight: 600,
                    '&:hover': { bgcolor: selectedGenre === g ? '#eee' : '#3d3d3d' }
                  }} 
                 />
               ))}
            </Stack>
            <Divider orientation="vertical" flexItem sx={{ bgcolor: '#3d3d3d', mx: 1 }} />
            <Stack direction="row" spacing={1} alignItems="center">
               <Typography variant="caption" sx={{ color: '#717171', fontWeight: 700, mr: 1 }}>ARTIST:</Typography>
               {artists.map(a => (
                 <Chip 
                  key={a} 
                  label={a} 
                  clickable 
                  size="small"
                  onClick={() => setSelectedArtist(a)}
                  sx={{ 
                    bgcolor: selectedArtist === a ? '#fff' : '#2d2d2d', 
                    color: selectedArtist === a ? '#000' : '#fff',
                    fontWeight: 600
                  }} 
                 />
               ))}
            </Stack>
          </Box>

          {/* CONTENT SPLIT */}
          <Box sx={{ display: 'flex', flexGrow: 1, p: 3, gap: 4, overflowY: 'auto' }}>
            
            {/* VIDEO PLAYER AREA */}
            <Box sx={{ flex: 2.5 }}>
              {currentSong && (
                <>
                  <Box sx={{ width: '100%', aspectRatio: '16/9', bgcolor: '#000', borderRadius: '12px', overflow: 'hidden', border: '1px solid #2d2d2d' }}>
                    <iframe width="100%" height="100%" src={`https://www.youtube.com/embed/${getYouTubeId(currentSong.url)}?autoplay=1`} frameBorder="0" allowFullScreen></iframe>
                  </Box>
                  <Box sx={{ mt: 3 }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff' }}>{currentSong.title}</Typography>
                      <Typography variant="body1" sx={{ color: '#aaa', mt: 0.5, fontWeight: 500 }}>
                        {currentSong.artist} <span style={{ color: '#4d4d4d', margin: '0 8px' }}>•</span> {currentSong.album}
                      </Typography>
                  </Box>
                </>
              )}
            </Box>

            {/* QUEUE SIDEBAR */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="overline" sx={{ fontWeight: 800, color: '#717171', letterSpacing: '1px' }}>Up Next</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {filteredSongs.map((song) => (
                  <Box 
                    key={song.id} 
                    onClick={() => setCurrentSong(song)}
                    sx={{ 
                      display: 'flex', alignItems: 'center', p: 1, borderRadius: '8px', cursor: 'pointer',
                      bgcolor: currentSong?.id === song.id ? '#2d2d2d' : 'transparent',
                      '&:hover': { bgcolor: '#2d2d2d' }
                    }}
                  >
                    <Box sx={{ position: 'relative', width: 100, height: 56, flexShrink: 0 }}>
                      <CardMedia
                        component="img"
                        sx={{ width: '100%', height: '100%', borderRadius: '4px', objectFit: 'cover' }}
                        image={`https://img.youtube.com/vi/${getYouTubeId(song.url)}/mqdefault.jpg`}
                      />
                      {currentSong?.id === song.id && (
                          <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.5)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <PlayIcon sx={{ color: '#fff', fontSize: 20 }} />
                          </Box>
                      )}
                    </Box>
                    <Box sx={{ ml: 1.5, overflow: 'hidden' }}>
                      <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '13px', color: currentSong?.id === song.id ? '#fff' : '#eee', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {song.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#717171', fontWeight: 600 }}>{song.artist}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>

          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default App;