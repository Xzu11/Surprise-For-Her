// Aesthetic Music Player Class
class AestheticMusicPlayer {
  constructor() {
    // Player elements
    this.player = document.getElementById("aestheticPlayer");
    this.audio = document.getElementById("mainAudioPlayer");
    this.playPauseBtn = document.getElementById("playPauseMini");
    this.playExpandedBtn = document.getElementById("playExpanded");
    this.prevBtn = document.getElementById("prevSongMini");
    this.nextBtn = document.getElementById("nextSongMini");
    this.prevExpandedBtn = document.getElementById("prevExpanded");
    this.nextExpandedBtn = document.getElementById("nextExpanded");
    this.expandBtn = document.getElementById("expandPlayer");
    this.closeExpandedBtn = document.getElementById("closeExpanded");
    this.playlistBtn = document.getElementById("playlistToggle");
    this.closePlaylistBtn = document.getElementById("closePlaylist");
    this.shuffleBtn = document.getElementById("shuffle");
    this.repeatBtn = document.getElementById("repeat");
    this.volumeSlider = document.getElementById("volumeSliderExpanded");

    // Song info elements
    this.currentSongTitle = document.getElementById("currentSongTitle");
    this.currentSongArtist = document.getElementById("currentSongArtist");
    this.expandedSongTitle = document.getElementById("expandedSongTitle");
    this.expandedSongArtist = document.getElementById("expandedSongArtist");
    this.expandedSongEvent = document.getElementById("expandedSongEvent");

    // Progress elements
    this.progressFill = document.getElementById("progressFill");
    this.currentTimeEl = document.getElementById("currentTime");
    this.totalTimeEl = document.getElementById("totalTime");

    // Playlist
    this.playlistModal = document.getElementById("playlistModal");
    this.playlistTracks = document.getElementById("playlistTracks");

    // State
    this.currentSongIndex = 0;
    this.isPlaying = false;
    this.isShuffled = false;
    this.isRepeating = false;
    this.lastScrollPosition = 0;
    this.playerHidden = false;
    this.volume = 0.7;
    this.audio.volume = this.volume;

    // Your songs playlist
    this.songs = [
      {
        title: "I Love You",
        artist: "Celine Dion",
        event: "Membuka Jendela Baru",
        audioSrc: "assets/music/Céline Dion - I Love You [x4LdudFsIFQ].mp3",
        duration: "4:20",
      },
      {
        title: "Hari Bersamanya",
        artist: "Sheila on 7",
        event: "Terbelalak di Antara Baris Kode",
        audioSrc: "assets/music/Sheila on 7 - Hari Bersamanya (Official Lyric Video) [XF9N1t7-qJw].mp3",
        duration: "4:05",
      },
      {
        title: "ILYSB",
        artist: "LANY",
        event: "Coffee & Confessions",
        audioSrc: "assets/music/LANY - ILYSB (Official Lyric Video) [RPvhItA3lIM].mp3",
        duration: "3:31",
      },
      {
        title: "Jatuh Suka",
        artist: "Tulus",
        event: "Dua Notifikasi dan Riuh Pasar Malam",
        audioSrc: "assets/music/TULUS - Jatuh Suka (Official Lyric Video) [2uJut6USftQ].mp3",
        duration: "3:45",
      },
      {
        title: "Right Here Waiting",
        artist: "Richard Marx",
        event: "Di Antara Nada Tulus dan Deru Roda",
        audioSrc: "assets/music/Richard Marx - Right Here Waiting (Official Music Video) [S_E2EHVxNAE].mp3",
        duration: "4:24",
      },
      {
        title: "Hati-Hati di Jalan",
        artist: "Tulus",
        event: "LDR Conquered",
        audioSrc: "assets/music/TULUS - Hati-Hati di Jalan (Official Lyric Video) [_N6vSc_mT6I].mp3",
        duration: "4:02",
      },
      {
        title: "Take Me To Your Heart",
        artist: "Michael Learns to Rock",
        event: "Di Bawah Bulan, Menanti Jawaban di Tunjungan",
        audioSrc: "assets/music/Michael Learns To Rock - Take Me To Your Heart [Official Video] (with Lyrics Closed Caption) [TbLT12eg-lw].mp3",
        duration: "3:58",
      },
      {
        title: "Out of My League",
        artist: "LANY",
        event: "'Iya, Aku Mau' di Tepi Jalan Tunjungan",
        audioSrc: "assets/music/LANY - Out Of My League (Official Lyric Video) [mZcoOmGLp4M].mp3",
        duration: "3:36",
      },
      {
        title: "Fallingforyou",
        artist: "The 1975",
        event: "Di Bawah Bulan, Menanti Jawaban di Tunjungan",
        audioSrc: "assets/music/The 1975 - fallingforyou [W3JJxS0gNkE].mp3",
        duration: "4:00",
      },
      {
        title: "Sampai Akhir Waktu",
        artist: "Yovie & Nuno",
        event: "'Iya, Aku Mau' di Tepi Jalan Tunjungan",
        audioSrc: "assets/music/Yovie _ Nuno - Sampai Akhir Waktu (Lyric Video) [O8OGaNMuDP4].mp3",
        duration: "4:15",
      },
    ];

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadSong(0);
    this.renderPlaylist();
    this.setupScrollHide();
  }

  setupEventListeners() {
    // Play/Pause buttons
    this.playPauseBtn.addEventListener("click", () => this.togglePlay());
    this.playExpandedBtn.addEventListener("click", () => this.togglePlay());

    // Navigation buttons
    this.prevBtn.addEventListener("click", () => this.prevSong());
    this.nextBtn.addEventListener("click", () => this.nextSong());
    this.prevExpandedBtn.addEventListener("click", () => this.prevSong());
    this.nextExpandedBtn.addEventListener("click", () => this.nextSong());

    // Player expansion
    this.expandBtn.addEventListener("click", () => this.expandPlayer());
    this.closeExpandedBtn.addEventListener("click", () => this.collapsePlayer());

    // Playlist
    this.playlistBtn.addEventListener("click", () => this.togglePlaylist());
    this.closePlaylistBtn.addEventListener("click", () => this.closePlaylist());

    // Audio events
    this.audio.addEventListener("play", () => this.onPlay());
    this.audio.addEventListener("pause", () => this.onPause());
    this.audio.addEventListener("ended", () => this.onSongEnd());
    this.audio.addEventListener("timeupdate", () => this.updateProgress());
    this.audio.addEventListener("loadedmetadata", () => this.updateDuration());

    // Progress bar click
    const progressBar = document.querySelector(".progress-bar");
    if (progressBar) {
      progressBar.addEventListener("click", (e) => this.seek(e));
    }

    // Volume control
    this.volumeSlider.addEventListener("input", (e) => {
      this.audio.volume = e.target.value;
      this.volume = e.target.value;
    });

    // Shuffle and repeat
    if (this.shuffleBtn) {
      this.shuffleBtn.addEventListener("click", () => this.toggleShuffle());
    }
    if (this.repeatBtn) {
      this.repeatBtn.addEventListener("click", () => this.toggleRepeat());
    }

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => this.handleKeyboardShortcuts(e));
  }

  setupScrollHide() {
    let ticking = false;
    const playerContainer = document.querySelector(".aesthetic-player-container");
    if (!playerContainer) return;

    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          this.handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  handleScroll() {
    const currentScroll = window.pageYOffset;
    const playerContainer = document.querySelector(".aesthetic-player-container");

    if (currentScroll > this.lastScrollPosition && currentScroll > 100) {
      // Scrolling down - hide player
      if (!this.playerHidden) {
        playerContainer.classList.add("hidden");
        this.playerHidden = true;
      }
    } else if (currentScroll < this.lastScrollPosition || currentScroll <= 100) {
      // Scrolling up or near top - show player
      if (this.playerHidden) {
        playerContainer.classList.remove("hidden");
        this.playerHidden = false;
      }
    }

    this.lastScrollPosition = currentScroll;
  }

  loadSong(index) {
    this.currentSongIndex = index;
    const song = this.songs[index];

    // Update audio source
    this.audio.src = song.audioSrc;

    // Update UI
    this.currentSongTitle.textContent = song.title;
    this.currentSongArtist.textContent = song.event;
    this.expandedSongTitle.textContent = song.title;
    this.expandedSongArtist.textContent = song.artist;
    this.expandedSongEvent.textContent = song.event;

    // Update active track in playlist
    this.updateActivePlaylistTrack();

    // Update timeline card play buttons
    this.updateTimelinePlayButtons();

    // Auto play if was playing
    if (this.isPlaying) {
      this.audio.play().catch((e) => {
        console.log("Auto-play prevented:", e);
        this.isPlaying = false;
        this.updatePlayButton();
      });
    }
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    this.audio.play().catch((e) => {
      console.log("Play failed:", e);
    });
  }

  pause() {
    this.audio.pause();
  }

  onPlay() {
    this.isPlaying = true;
    this.player.classList.add("playing");
    this.updatePlayButton();
  }

  onPause() {
    this.isPlaying = false;
    this.player.classList.remove("playing");
    this.updatePlayButton();
  }

  updatePlayButton() {
    const icon = this.isPlaying ? "fas fa-pause" : "fas fa-play";
    if (this.playPauseBtn) {
      this.playPauseBtn.innerHTML = `<i class="${icon}"></i>`;
    }
    if (this.playExpandedBtn) {
      this.playExpandedBtn.innerHTML = `<i class="${icon}"></i>`;
    }
  }

  prevSong() {
    let newIndex = this.currentSongIndex - 1;
    if (newIndex < 0) newIndex = this.songs.length - 1;

    if (this.isShuffled) {
      newIndex = this.getRandomSongIndex();
    }

    this.loadSong(newIndex);
    this.play();
  }

  nextSong() {
    let newIndex = this.currentSongIndex + 1;
    if (newIndex >= this.songs.length) newIndex = 0;

    if (this.isShuffled) {
      newIndex = this.getRandomSongIndex();
    }

    this.loadSong(newIndex);
    this.play();
  }

  getRandomSongIndex() {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * this.songs.length);
    } while (newIndex === this.currentSongIndex && this.songs.length > 1);
    return newIndex;
  }

  onSongEnd() {
    if (this.isRepeating) {
      this.audio.currentTime = 0;
      this.play();
    } else {
      this.nextSong();
    }
  }

  updateProgress() {
    if (!this.audio.duration) return;

    const progress = (this.audio.currentTime / this.audio.duration) * 100;
    if (this.progressFill) {
      this.progressFill.style.width = `${progress}%`;
    }

    // Update time display
    if (this.currentTimeEl) {
      this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
    }
  }

  updateDuration() {
    if (this.audio.duration && this.totalTimeEl) {
      this.totalTimeEl.textContent = this.formatTime(this.audio.duration);
    }
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  seek(e) {
    const progressBar = e.currentTarget;
    const clickPosition = e.offsetX;
    const progressBarWidth = progressBar.clientWidth;
    const percentage = clickPosition / progressBarWidth;

    this.audio.currentTime = percentage * this.audio.duration;
  }

  expandPlayer() {
    this.player.classList.add("expanded");
    this.closePlaylist(); // Close playlist if open
  }

  collapsePlayer() {
    this.player.classList.remove("expanded");
  }

  togglePlaylist() {
    this.playlistModal.classList.toggle("active");
    this.collapsePlayer(); // Collapse player if expanded
  }

  closePlaylist() {
    this.playlistModal.classList.remove("active");
  }

  renderPlaylist() {
    if (!this.playlistTracks) return;

    this.playlistTracks.innerHTML = "";

    this.songs.forEach((song, index) => {
      const trackElement = document.createElement("div");
      trackElement.className = `playlist-track ${index === this.currentSongIndex ? "active" : ""}`;
      trackElement.innerHTML = `
                <div class="track-number">${index + 1}</div>
                <div class="track-info">
                    <div class="track-title">${song.title}</div>
                    <div class="track-artist">${song.event}</div>
                </div>
                <div class="track-duration">${song.duration}</div>
            `;

      trackElement.addEventListener("click", () => {
        this.loadSong(index);
        this.play();
        this.closePlaylist();
      });

      this.playlistTracks.appendChild(trackElement);
    });
  }

  updateActivePlaylistTrack() {
    if (!this.playlistTracks) return;

    document.querySelectorAll(".playlist-track").forEach((track, index) => {
      if (index === this.currentSongIndex) {
        track.classList.add("active");
      } else {
        track.classList.remove("active");
      }
    });
  }

  updateTimelinePlayButtons() {
    const timelinePlayButtons = document.querySelectorAll(".song-play-btn");
    timelinePlayButtons.forEach((btn, index) => {
      if (index === this.currentSongIndex) {
        btn.classList.add("playing");
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = "fas fa-pause-circle";
        }
      } else {
        btn.classList.remove("playing");
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = "fas fa-play-circle";
        }
      }
    });
  }

  toggleShuffle() {
    this.isShuffled = !this.isShuffled;
    if (this.shuffleBtn) {
      this.shuffleBtn.style.color = this.isShuffled ? "var(--genz-purple)" : "var(--vintage-brown)";
    }
  }

  toggleRepeat() {
    this.isRepeating = !this.isRepeating;
    if (this.repeatBtn) {
      this.repeatBtn.style.color = this.isRepeating ? "var(--genz-purple)" : "var(--vintage-brown)";
    }
  }

  handleKeyboardShortcuts(e) {
    // Don't trigger if user is typing
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    switch (e.code) {
      case "Space":
        e.preventDefault();
        this.togglePlay();
        break;
      case "ArrowLeft":
        if (e.ctrlKey) {
          e.preventDefault();
          this.prevSong();
        }
        break;
      case "ArrowRight":
        if (e.ctrlKey) {
          e.preventDefault();
          this.nextSong();
        }
        break;
      case "KeyM":
        if (e.ctrlKey) {
          e.preventDefault();
          this.audio.muted = !this.audio.muted;
        }
        break;
    }
  }
}

// Her Wishes Read More Functionality
function initWishCards() {
  const wishCards = document.querySelectorAll(".wish-card");
  const readMoreButtons = document.querySelectorAll(".wish-read-more:not(:disabled)");

  readMoreButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();

      const card = this.closest(".wish-card");
      const isExpanded = card.classList.contains("expanded");

      // Close all other expanded wish cards
      wishCards.forEach((otherCard) => {
        if (otherCard !== card && otherCard.classList.contains("expanded")) {
          otherCard.classList.remove("expanded");
          const otherBtn = otherCard.querySelector(".wish-read-more");
          if (otherBtn) {
            const icon = otherBtn.querySelector("i");
            if (icon) {
              icon.className = "fas fa-book-open";
            }
          }
        }
      });

      // Toggle current card
      card.classList.toggle("expanded");

      // Animate icon
      const icon = this.querySelector("i");
      if (card.classList.contains("expanded")) {
        if (icon) {
          icon.className = "fas fa-book";
        }

        // Add subtle bounce animation
        card.style.animation = "cardExpand 0.5s ease forwards";

        // Scroll to view if not fully visible
        setTimeout(() => {
          card.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "nearest",
          });
        }, 300);

        // Add confetti effect for the first wish
        if (card.querySelector(".wish-title").textContent.includes("Eternal Love")) {
          createHeartConfetti();
        }
      } else {
        if (icon) {
          icon.className = "fas fa-book-open";
        }
        card.style.animation = "";
      }

      // Add subtle button animation
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "";
      }, 150);
    });
  });

  // Close wish cards when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".wish-card") && !e.target.closest(".wish-read-more")) {
      wishCards.forEach((card) => {
        if (card.classList.contains("expanded")) {
          card.classList.remove("expanded");
          const button = card.querySelector(".wish-read-more");
          if (button) {
            const icon = button.querySelector("i");
            if (icon) {
              icon.className = "fas fa-book-open";
            }
          }
        }
      });
    }
  });

  // Reaction button functionality
  const reactionButtons = document.querySelectorAll(".reaction-btn");
  reactionButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation();

      // Check which reaction button was clicked
      const isHeart = this.querySelector(".fa-heart");
      const isPray = this.querySelector(".fa-hands-praying");

      if (isHeart) {
        // Heart reaction
        const countElement = this.querySelector("span");
        let count = parseInt(countElement.textContent) || 0;
        countElement.textContent = count + 1;

        // Add heart animation
        createFloatingHeart(this);
      } else if (isPray) {
        // Prayer reaction
        this.classList.add("praying");
        setTimeout(() => {
          this.classList.remove("praying");
        }, 1000);

        // Show prayer notification
        showPrayerNotification();
      }

      // Add subtle animation
      this.style.transform = "scale(1.1)";
      setTimeout(() => {
        this.style.transform = "";
      }, 200);
    });
  });
}

// Create floating heart animation
function createFloatingHeart(element) {
  const heart = document.createElement("div");
  heart.innerHTML = '<i class="fas fa-heart"></i>';
  heart.style.cssText = `
        position: absolute;
        color: #ff4d8d;
        font-size: 1.2rem;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 1.5s ease-out forwards;
    `;

  const rect = element.getBoundingClientRect();
  heart.style.left = `${rect.left + rect.width / 2}px`;
  heart.style.top = `${rect.top}px`;

  document.body.appendChild(heart);

  // Remove after animation
  setTimeout(() => {
    heart.remove();
  }, 1500);
}

// Heart confetti effect for expanded wish
function createHeartConfetti() {
  const colors = ["#ff4d8d", "#ff8fab", "#ffb3c1", "#9d4edd", "#4cc9f0"];

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.cssText = `
            position: fixed;
            color: ${colors[Math.floor(Math.random() * colors.length)]};
            font-size: ${Math.random() * 20 + 10}px;
            pointer-events: none;
            z-index: 9999;
            opacity: ${Math.random() * 0.5 + 0.5};
            animation: confettiFall ${Math.random() * 2 + 2}s ease-in forwards;
        `;

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.top = `-50px`;

    document.body.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}

// Show prayer notification
function showPrayerNotification() {
  const notification = document.createElement("div");
  notification.className = "prayer-notification";
  notification.innerHTML = `
        <i class="fas fa-hands-praying"></i>
        <span>Aamiin, may all her wishes come true</span>
    `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.add("fade-out");
    setTimeout(() => {
      notification.remove();
    }, 500);
  }, 3000);
}

// Add CSS for animations
const wishStyles = document.createElement("style");
wishStyles.textContent = `
    /* Floating heart animation */
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0);
            opacity: 0;
        }
    }
    
    /* Confetti animation */
    @keyframes confettiFall {
        0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    /* Prayer notification */
    .prayer-notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #9d4edd, #4cc9f0);
        color: white;
        padding: 15px 20px;
        border-radius: 15px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: var(--font-mono);
        font-size: 0.9rem;
        z-index: 10000;
        animation: slideIn 0.5s ease forwards;
        box-shadow: 0 10px 30px rgba(157, 78, 221, 0.3);
    }
    
    .prayer-notification.fade-out {
        animation: slideOut 0.5s ease forwards;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    /* Prayer button animation */
    .reaction-btn.praying i {
        animation: pray 1s ease infinite;
    }
    
    @keyframes pray {
        0%, 100% {
            transform: rotate(0deg);
        }
        25% {
            transform: rotate(-15deg);
        }
        75% {
            transform: rotate(15deg);
        }
    }
    
    /* Bounce animation for tags */
    @keyframes bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-5px);
        }
    }
`;
document.head.appendChild(wishStyles);

// Photo Album Functionality
class PhotoAlbum {
  constructor() {
    this.photos = [];
    this.currentPage = 1;
    this.photosPerPage = 12;
    this.currentView = "grid";
    this.currentFilter = "all";
    this.favorites = new Set();
    this.currentLightboxIndex = 0;

    // DOM Elements
    this.photoGrid = document.getElementById("photoGrid");
    this.lightbox = document.getElementById("lightbox");
    this.lightboxImage = document.querySelector(".lightbox-image");
    this.lightboxTitle = document.querySelector(".lightbox-title");
    this.lightboxDate = document.querySelector(".lightbox-date");
    this.lightboxDesc = document.querySelector(".lightbox-desc");
    this.lightboxThumbnails = document.querySelector(".lightbox-thumbnails");

    this.init();
  }

  async init() {
    await this.loadPhotos();
    this.setupEventListeners();
    this.render();
    this.loadFavorites();
  }

  async loadPhotos() {
    // Generate 85 photo objects with your actual image paths
    const categories = ["together", "travel", "celebration", "casual", "special"];
    const descriptions = [
      "The beginning of our beautiful journey",
      "Smiles that speak volumes of happiness",
      "Hand in hand, exploring new adventures",
      "Quiet moments that mean the most",
      "Celebrating every small victory together",
      "Your laughter is my favorite sound",
      "Building memories one day at a time",
      "Together is our favorite place to be",
      "Capturing the magic in everyday moments",
      "Love written in every frame",
    ];

    const events = [
      "First date at the park",
      "Study sessions at Bento Kopi",
      "Pasar malam adventures",
      "Tulus concert night",
      "Moonlit confession",
      "Tunjungan Plaza memories",
      "Late night conversations",
      "Morning coffee together",
      "Weekend explorations",
      "Special celebrations",
    ];

    for (let i = 1; i <= 86; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const description = descriptions[Math.floor(Math.random() * descriptions.length)];
      const event = events[Math.floor(Math.random() * events.length)];

      // Calculate a realistic date from your timeline
      const month = String(Math.floor((i % 12) + 8)).padStart(2, "0");
      const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, "0");

      this.photos.push({
        id: i,
        title: `Memory #${i}`,
        date: `2025-${month}-${day}`,
        event: event,
        category: category,
        description: description,
        src: `assets/img/albumSection/photo${i}.jpg`,
        favorite: false,
      });
    }
  }

  setupEventListeners() {
    // View buttons
    document.querySelectorAll(".view-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".view-btn").forEach((b) => b.classList.remove("active"));
        e.currentTarget.classList.add("active");
        this.currentView = e.currentTarget.dataset.view;
        this.photoGrid.className = `photo-grid ${this.currentView}`;
        this.render();
      });
    });

    // Filter select
    document.getElementById("albumFilter").addEventListener("change", (e) => {
      this.currentFilter = e.target.value;
      this.currentPage = 1;
      this.render();
    });

    // Pagination
    document.querySelector(".prev-btn").addEventListener("click", () => {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.render();
      }
    });

    document.querySelector(".next-btn").addEventListener("click", () => {
      if (this.currentPage < this.getTotalPages()) {
        this.currentPage++;
        this.render();
      }
    });

    // Lightbox
    document.querySelector(".lightbox-close").addEventListener("click", () => {
      this.closeLightbox();
    });

    document.querySelector(".prev-photo").addEventListener("click", () => {
      this.prevPhoto();
    });

    document.querySelector(".next-photo").addEventListener("click", () => {
      this.nextPhoto();
    });

    // Keyboard navigation for lightbox
    document.addEventListener("keydown", (e) => {
      if (this.lightbox.classList.contains("active")) {
        switch (e.key) {
          case "Escape":
            this.closeLightbox();
            break;
          case "ArrowLeft":
            this.prevPhoto();
            break;
          case "ArrowRight":
            this.nextPhoto();
            break;
        }
      }
    });

    // Click outside lightbox to close
    this.lightbox.addEventListener("click", (e) => {
      if (e.target === this.lightbox) {
        this.closeLightbox();
      }
    });
  }

  getFilteredPhotos() {
    let filtered = this.photos;

    if (this.currentFilter !== "all") {
      if (this.currentFilter === "favorites") {
        filtered = filtered.filter((photo) => this.favorites.has(photo.id));
      } else {
        filtered = filtered.filter((photo) => photo.category === this.currentFilter);
      }
    }

    return filtered;
  }

  getCurrentPagePhotos() {
    const filtered = this.getFilteredPhotos();
    const startIndex = (this.currentPage - 1) * this.photosPerPage;
    const endIndex = startIndex + this.photosPerPage;
    return filtered.slice(startIndex, endIndex);
  }

  getTotalPages() {
    const filtered = this.getFilteredPhotos();
    return Math.ceil(filtered.length / this.photosPerPage);
  }

  render() {
    this.renderPhotoGrid();
    this.renderPagination();
    this.updateCounter();
  }

  renderPhotoGrid() {
    const photos = this.getCurrentPagePhotos();
    const totalPhotos = this.getFilteredPhotos().length;

    if (totalPhotos === 0) {
      this.photoGrid.innerHTML = `
        <div class="album-empty">
          <i class="fas fa-images"></i>
          <p>No photos found for this filter.</p>
        </div>
      `;
      return;
    }

    this.photoGrid.innerHTML = photos
      .map((photo, index) => {
        const globalIndex = (this.currentPage - 1) * this.photosPerPage + index + 1;
        const isFavorite = this.favorites.has(photo.id);

        return `
          <div class="photo-item" data-id="${photo.id}" data-index="${globalIndex - 1}">
            <div class="photo-number">${globalIndex}</div>
            <button class="photo-favorite ${isFavorite ? "active" : ""}" data-id="${photo.id}">
              <i class="${isFavorite ? "fas" : "far"} fa-heart"></i>
            </button>
            <img src="${photo.src}" alt="${photo.title}" class="photo-img" 
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            <div class="photo-overlay">
              <div class="photo-info">
                <div class="photo-title">${photo.title}</div>
                <div class="photo-date">${photo.date}</div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Add click event to photo items
    this.photoGrid.querySelectorAll(".photo-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        if (!e.target.closest(".photo-favorite")) {
          const photoId = parseInt(item.dataset.id);
          const filteredPhotos = this.getFilteredPhotos();
          const photoIndex = filteredPhotos.findIndex((p) => p.id === photoId);
          this.openLightbox(photoIndex);
        }
      });
    });

    // Add click event to favorite buttons
    this.photoGrid.querySelectorAll(".photo-favorite").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const photoId = parseInt(btn.dataset.id);
        this.toggleFavorite(photoId, btn);
      });
    });
  }

  renderPagination() {
    const totalPages = this.getTotalPages();
    const pageNumbers = document.querySelector(".page-numbers");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    // Update button states
    prevBtn.disabled = this.currentPage === 1;
    nextBtn.disabled = this.currentPage === totalPages;

    // Generate page numbers
    let pageNumbersHTML = "";
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbersHTML += `
          <button class="page-number ${i === this.currentPage ? "active" : ""}" data-page="${i}">
            ${i}
          </button>
        `;
      }
    } else {
      if (this.currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pageNumbersHTML += this.createPageButton(i);
        pageNumbersHTML += `<span class="page-ellipsis">...</span>`;
        pageNumbersHTML += this.createPageButton(totalPages);
      } else if (this.currentPage >= totalPages - 2) {
        pageNumbersHTML += this.createPageButton(1);
        pageNumbersHTML += `<span class="page-ellipsis">...</span>`;
        for (let i = totalPages - 3; i <= totalPages; i++) pageNumbersHTML += this.createPageButton(i);
      } else {
        pageNumbersHTML += this.createPageButton(1);
        pageNumbersHTML += `<span class="page-ellipsis">...</span>`;
        for (let i = this.currentPage - 1; i <= this.currentPage + 1; i++) pageNumbersHTML += this.createPageButton(i);
        pageNumbersHTML += `<span class="page-ellipsis">...</span>`;
        pageNumbersHTML += this.createPageButton(totalPages);
      }
    }

    pageNumbers.innerHTML = pageNumbersHTML;

    // Add click events to page numbers
    pageNumbers.querySelectorAll(".page-number").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.currentPage = parseInt(btn.dataset.page);
        this.render();
        window.scrollTo({ top: this.photoGrid.offsetTop - 100, behavior: "smooth" });
      });
    });
  }

  createPageButton(page) {
    return `
      <button class="page-number ${page === this.currentPage ? "active" : ""}" data-page="${page}">
        ${page}
      </button>
    `;
  }

  updateCounter() {
    const filtered = this.getFilteredPhotos();
    const start = (this.currentPage - 1) * this.photosPerPage + 1;
    const end = Math.min(start + this.photosPerPage - 1, filtered.length);

    document.getElementById("currentPhotos").textContent = `${start}-${end}`;
    document.getElementById("totalPhotos").textContent = filtered.length;
  }

  toggleFavorite(photoId, button) {
    if (this.favorites.has(photoId)) {
      this.favorites.delete(photoId);
      button.classList.remove("active");
      button.innerHTML = '<i class="far fa-heart"></i>';
    } else {
      this.favorites.add(photoId);
      button.classList.add("active");
      button.innerHTML = '<i class="fas fa-heart"></i>';

      // Add heart animation
      this.createHeartAnimation(button);
    }

    // Save to localStorage
    this.saveFavorites();

    // If we're in favorites filter and unfavorite, re-render
    if (this.currentFilter === "favorites") {
      this.currentPage = 1;
      this.render();
    }
  }

  createHeartAnimation(element) {
    const heart = document.createElement("div");
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.cssText = `
      position: absolute;
      color: #ff4757;
      font-size: 1.5rem;
      pointer-events: none;
      z-index: 1000;
      animation: floatHeart 1.5s ease-out forwards;
    `;

    const rect = element.getBoundingClientRect();
    heart.style.left = `${rect.left + rect.width / 2}px`;
    heart.style.top = `${rect.top}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1500);
  }

  openLightbox(photoIndex) {
    const filtered = this.getFilteredPhotos();
    if (!filtered[photoIndex]) return;

    this.currentLightboxIndex = photoIndex;
    const photo = filtered[photoIndex];

    // Update lightbox content
    this.lightboxImage.src = photo.src;
    this.lightboxImage.alt = photo.title;
    this.lightboxTitle.textContent = photo.title;
    this.lightboxDate.textContent = photo.date;
    this.lightboxDesc.textContent = photo.description;

    // Show lightbox
    this.lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

    // Render thumbnails
    this.renderLightboxThumbnails();
  }

  closeLightbox() {
    this.lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  prevPhoto() {
    const filtered = this.getFilteredPhotos();
    this.currentLightboxIndex = (this.currentLightboxIndex - 1 + filtered.length) % filtered.length;
    this.openLightbox(this.currentLightboxIndex);
  }

  nextPhoto() {
    const filtered = this.getFilteredPhotos();
    this.currentLightboxIndex = (this.currentLightboxIndex + 1) % filtered.length;
    this.openLightbox(this.currentLightboxIndex);
  }

  renderLightboxThumbnails() {
    const filtered = this.getFilteredPhotos();
    this.lightboxThumbnails.innerHTML = filtered
      .map(
        (photo, index) => `
          <div class="lightbox-thumbnail ${index === this.currentLightboxIndex ? "active" : ""}" 
               data-index="${index}">
            <img src="${photo.src}" alt="${photo.title}" 
                 onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
          </div>
        `
      )
      .join("");

    // Add click events to thumbnails
    this.lightboxThumbnails.querySelectorAll(".lightbox-thumbnail").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const index = parseInt(thumb.dataset.index);
        this.openLightbox(index);
      });
    });
  }

  saveFavorites() {
    localStorage.setItem("albumFavorites", JSON.stringify(Array.from(this.favorites)));
  }

  loadFavorites() {
    const saved = localStorage.getItem("albumFavorites");
    if (saved) {
      this.favorites = new Set(JSON.parse(saved));
    }
  }
}

// Days Together Counter
class TogetherCounter {
  constructor() {
    this.startDate = new Date("2025-10-23T00:00:00");
    this.counterElement = document.getElementById("togetherCounter");
    this.init();
  }

  init() {
    this.updateCounter();
    setInterval(() => this.updateCounter(), 60000); // Update every minute
  }

  updateCounter() {
    const now = new Date();
    const diff = Math.max(0, now - this.startDate);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    // Update display
    const elements = this.counterElement.querySelectorAll(".counter-number");
    elements[0].textContent = days.toString().padStart(2, "0");
    elements[1].textContent = hours.toString().padStart(2, "0");
    elements[2].textContent = minutes.toString().padStart(2, "0");
  }
}

// LDR Popup Manager
class LDRPopup {
  constructor(musicPlayer) {
    this.popup = document.getElementById("ldrPopup");
    this.closeBtn = document.getElementById("closePopup");
    this.playSongBtn = document.getElementById("playSpecialSong");
    this.musicPlayer = musicPlayer;
    this.hasShown = localStorage.getItem("ldrPopupShown");

    this.init();
  }

  init() {
    // Show popup if LDR period is over (after Dec 28, 2025)
    const ldrEndDate = new Date("2025-12-29T00:00:00");
    const now = new Date();

    if (now >= ldrEndDate && !this.hasShown) {
      setTimeout(() => {
        this.showPopup();
      }, 2000);
    }

    // Close button
    this.closeBtn.addEventListener("click", () => {
      this.hidePopup();
      localStorage.setItem("ldrPopupShown", "true");
    });

    // Play song button
    this.playSongBtn.addEventListener("click", () => {
      // Find Hati-Hati di Jalan song index
      const songIndex = this.musicPlayer.songs.findIndex((song) => song.title === "Hati-Hati di Jalan");

      if (songIndex !== -1) {
        this.musicPlayer.loadSong(songIndex);
        this.musicPlayer.play();
      }

      this.hidePopup();
      localStorage.setItem("ldrPopupShown", "true");
    });

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.popup.classList.contains("active")) {
        this.hidePopup();
      }
    });
  }

  showPopup() {
    this.popup.classList.add("active");
    document.body.style.overflow = "hidden";
    this.createConfetti();
  }

  hidePopup() {
    this.popup.classList.remove("active");
    document.body.style.overflow = "";
  }

  createConfetti() {
    const colors = ["#ff4d8d", "#ff8fab", "#9d4edd", "#4cc9f0", "#ffea00"];

    for (let i = 0; i < 30; i++) {
      const confetti = document.createElement("div");
      confetti.innerHTML = '<i class="fas fa-heart"></i>';
      confetti.style.cssText = `
        position: fixed;
        color: ${colors[Math.floor(Math.random() * colors.length)]};
        font-size: ${Math.random() * 20 + 15}px;
        pointer-events: none;
        z-index: 9999;
        opacity: ${Math.random() * 0.5 + 0.5};
        animation: confettiFall ${Math.random() * 2 + 2}s ease-in forwards;
      `;

      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.top = `-50px`;

      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 3000);
    }
  }
}

// Flower Bloom Animation for October 21 card
function initFlowerAnimation() {
  const oct21Card = document.querySelector(".timeline-item:nth-child(5)"); // Card for October 21
  const flowerIcon = oct21Card?.querySelector(".fa-gift");

  if (!flowerIcon) return;

  flowerIcon.addEventListener("mouseenter", function () {
    createFlowerBloom(this);
  });
}

function createFlowerBloom(element) {
  const flower = document.createElement("div");
  flower.innerHTML = '<i class="fas fa-spa"></i>';
  flower.style.cssText = `
    position: absolute;
    color: #ff4d8d;
    font-size: 1.5rem;
    pointer-events: none;
    z-index: 1000;
    animation: flowerBloom 2s ease-out forwards;
  `;

  const rect = element.getBoundingClientRect();
  flower.style.left = `${rect.left + rect.width / 2}px`;
  flower.style.top = `${rect.top}px`;

  document.body.appendChild(flower);

  // Create petals
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const petal = document.createElement("div");
      petal.innerHTML = '<i class="fas fa-circle"></i>';
      petal.style.cssText = `
        position: absolute;
        color: #ff8fab;
        font-size: 0.8rem;
        pointer-events: none;
        z-index: 999;
        animation: petalFloat ${Math.random() * 1 + 1}s ease-out forwards;
      `;

      petal.style.left = `${rect.left + rect.width / 2}px`;
      petal.style.top = `${rect.top}px`;

      document.body.appendChild(petal);

      setTimeout(() => {
        petal.remove();
      }, 2000);
    }, i * 100);
  }

  setTimeout(() => {
    flower.remove();
  }, 2000);
}

// Update PhotoAlbum to handle 85th special placeholder
function updateAlbumForSpecialPhoto() {
  // This will be called when the album renders
  const specialPhotoIndex = 84; // 85th photo (0-indexed)

  // Wait for album to render
  setTimeout(() => {
    const photoGrid = document.getElementById("photoGrid");
    const specialPhoto = photoGrid.querySelector(`.photo-item[data-id="85"]`);

    if (specialPhoto) {
      // Make it special
      specialPhoto.classList.add("special-photo");
      const img = specialPhoto.querySelector("img");
      const overlay = specialPhoto.querySelector(".photo-overlay");

      if (img && overlay) {
        // Create special content
        const specialContent = document.createElement("div");
        specialContent.className = "special-content";
        specialContent.innerHTML = `
          <i class="fas fa-camera"></i>
          <p>Reserved for our first selfie back in Surabaya</p>
        `;

        overlay.appendChild(specialContent);
      }
    }
  }, 100);
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Remove old timeline player if exists
  const oldPlayer = document.querySelector(".timeline-player-container");
  if (oldPlayer) {
    oldPlayer.remove();
  }

  // Initialize new aesthetic player
  const musicPlayer = new AestheticMusicPlayer();

  // Connect timeline card play buttons to the new player
  const songPlayButtons = document.querySelectorAll(".song-play-btn");
  songPlayButtons.forEach((button, index) => {
    button.addEventListener("click", function (e) {
      e.stopPropagation(); // Prevent triggering the card click

      // Remove playing class from all buttons
      songPlayButtons.forEach((btn) => {
        btn.classList.remove("playing");
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = "fas fa-play-circle";
        }
      });

      // Set current song and play
      musicPlayer.loadSong(index);
      musicPlayer.play();

      // Update button state
      this.classList.add("playing");
      const icon = this.querySelector("i");
      if (icon) {
        icon.className = "fas fa-pause-circle";
      }
    });
  });

  // Timeline item click to play song
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    item.addEventListener("click", function (e) {
      // Don't trigger if clicking on the play button or player
      if (e.target.closest(".song-play-btn") || e.target.closest(".aesthetic-player")) {
        return;
      }

      // Remove playing class from all buttons
      songPlayButtons.forEach((btn) => {
        btn.classList.remove("playing");
        const icon = btn.querySelector("i");
        if (icon) {
          icon.className = "fas fa-play-circle";
        }
      });

      // Set current song and play
      musicPlayer.loadSong(index);
      musicPlayer.play();

      // Update button state
      const playBtn = this.querySelector(".song-play-btn");
      if (playBtn) {
        playBtn.classList.add("playing");
        const icon = playBtn.querySelector("i");
        if (icon) {
          icon.className = "fas fa-pause-circle";
        }
      }
    });
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // Timeline animation on scroll
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          // Add delay for each item
          const index = Array.from(timelineItems).indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.1}s`;
        }
      });
    },
    { threshold: 0.1 }
  );

  timelineItems.forEach((item) => {
    timelineObserver.observe(item);
  });

  // Robust Typewriter Effect
  function initTypewriter() {
    const element = document.getElementById("typewriterText");
    if (!element) return;

    const textToType = element.getAttribute("data-text");
    element.textContent = ""; // Clear immediately on init
    let charIndex = 0;
    let isTyping = false;

    function type() {
      if (charIndex < textToType.length) {
        element.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, 50); // Speed of typing
      } else {
        // Optional: Remove blinking cursor after typing is done
        element.style.borderRight = "none";
      }
    }

    // Use IntersectionObserver to start typing only when visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isTyping) {
            isTyping = true;
            // Small delay before starting to ensure layout is settled
            setTimeout(type, 500);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
  }

  // Add active class to nav links on scroll
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").substring(1) === current) {
        link.classList.add("active");
      }
    });
  });

  // Set current year in footer
  const currentYear = new Date().getFullYear();
  const yearElement = document.querySelector(".footer-copyright");
  if (yearElement) {
    yearElement.textContent = yearElement.textContent.replace("2023", currentYear);
  }

  // Music toggle button in navbar
  const musicToggle = document.querySelector(".music-toggle");
  if (musicToggle) {
    musicToggle.addEventListener("click", function () {
      if (musicPlayer.isPlaying) {
        musicPlayer.pause();
        this.innerHTML = '<i class="fas fa-music-slash"></i>';
        this.style.backgroundColor = "#ccc";
      } else {
        musicPlayer.play();
        this.innerHTML = '<i class="fas fa-music"></i>';
        this.style.backgroundColor = "";
      }
    });
  }

  // Read More buttons functionality
  function initReadMoreButtons() {
    const readMoreButtons = document.querySelectorAll(".read-more-btn");
    const timelineCards = document.querySelectorAll(".timeline-card");

    readMoreButtons.forEach((button) => {
      button.addEventListener("click", function (e) {
        e.stopPropagation(); // Prevent triggering the card click

        const card = this.closest(".timeline-card");
        const isExpanded = card.classList.contains("expanded");

        // Close all other expanded cards
        timelineCards.forEach((otherCard) => {
          if (otherCard !== card && otherCard.classList.contains("expanded")) {
            otherCard.classList.remove("expanded");
            const otherBtn = otherCard.querySelector(".read-more-btn");
            const otherIcon = otherBtn.querySelector("i");
            otherIcon.className = "fas fa-chevron-down";
          }
        });

        // Toggle current card
        card.classList.toggle("expanded");

        // Animate icon
        const icon = this.querySelector("i");
        if (card.classList.contains("expanded")) {
          icon.className = "fas fa-chevron-up";

          // Scroll card into view if it's expanded
          setTimeout(() => {
            card.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
              inline: "nearest",
            });
          }, 300);
        } else {
          icon.className = "fas fa-chevron-down";
        }

        // Add subtle animation to the button
        this.style.transform = "scale(0.95)";
        setTimeout(() => {
          this.style.transform = "";
        }, 150);
      });
    });

    // Close expanded cards when clicking outside
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".timeline-card") && !e.target.closest(".read-more-btn")) {
        timelineCards.forEach((card) => {
          if (card.classList.contains("expanded")) {
            card.classList.remove("expanded");
            const button = card.querySelector(".read-more-btn");
            const icon = button.querySelector("i");
            icon.className = "fas fa-chevron-down";
          }
        });
      }
    });

    // Close card when Escape key is pressed
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        timelineCards.forEach((card) => {
          if (card.classList.contains("expanded")) {
            card.classList.remove("expanded");
            const button = card.querySelector(".read-more-btn");
            const icon = button.querySelector("i");
            icon.className = "fas fa-chevron-down";
          }
        });
      }
    });
  }

  // Image preloading
  function preloadImages() {
    const images = document.querySelectorAll(".timeline-img");

    images.forEach((img) => {
      // Add loading animation
      img.classList.add("loading");

      // Check if image is already loaded
      if (img.complete) {
        img.classList.remove("loading");
        img.classList.add("loaded");
      } else {
        img.addEventListener("load", function () {
          this.classList.remove("loading");
          this.classList.add("loaded");
        });

        img.addEventListener("error", function () {
          // If image fails to load, show placeholder
          this.style.display = "none";
          this.parentElement.style.background = "linear-gradient(135deg, var(--vintage-pink), var(--vintage-blue))";
          this.parentElement.innerHTML += '<div class="image-fallback">' + this.alt + "</div>";
        });
      }
    });
  }

  // Add CSS for image loading states
  const style = document.createElement("style");
  style.textContent = `
        .timeline-img.loading {
            filter: blur(10px);
            opacity: 0.5;
        }
        
        .timeline-img.loaded {
            filter: blur(0);
            opacity: 1;
            transition: filter 0.5s ease, opacity 0.5s ease;
        }
        
        .image-fallback {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--vintage-pink), var(--vintage-blue));
            color: white;
            font-family: var(--font-serif);
            font-size: 1.5rem;
            font-weight: bold;
            text-align: center;
            padding: 2rem;
        }
    `;
  document.head.appendChild(style);

  // Initialize functions
  initReadMoreButtons();

  initWishCards();

  initTypewriter();

  const togetherCounter = new TogetherCounter();
  const ldrPopup = new LDRPopup(musicPlayer);

  // Initialize flower animation
  initFlowerAnimation();

  // Initialize album
  const album = new PhotoAlbum();

  // Set up special photo handler
  setTimeout(() => {
    updateAlbumForSpecialPhoto();
  }, 500);

  // Add CSS for heart animation
  const albumStyles = document.createElement("style");
  albumStyles.textContent = `
        @keyframes floatHeart {
            0% {
                transform: translateY(0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) scale(0);
                opacity: 0;
            }
        }
        
        .page-ellipsis {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            color: var(--vintage-brown);
            font-family: var(--font-mono);
        }
        
        /* Carousel indicators */
        .carousel-indicators {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 20px;
        }
        
        .carousel-indicator {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: rgba(157, 78, 221, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .carousel-indicator.active {
            background: var(--genz-purple);
            transform: scale(1.3);
        }
    `;
  document.head.appendChild(albumStyles);

  // Call image preloading when window loads
  window.addEventListener("load", preloadImages);

  // Initialize Web Audio API for better audio control
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Resume audio context on user interaction
    document.addEventListener(
      "click",
      function initAudio() {
        if (audioContext.state === "suspended") {
          audioContext.resume();
        }
        document.removeEventListener("click", initAudio);
      },
      { once: true }
    );
  } catch (e) {
    console.log("Web Audio API not supported");
  }
});
